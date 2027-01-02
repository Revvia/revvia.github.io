import {
    ANSWER_ID,
    Calibration,
    calibrationOf,
    First,
    isStart,
    liveMessage,
    liveValuesOf,
    readMessage,
    remoteMessage,
    RemoteValues,
    REQUEST_ID,
    restartMessage,
    settingsOf,
    WEAK_FLUX_AT,
    writeMessage,
} from './votol-can';
import type { CanAdapter } from '../services/can-adapter';
import type { CanFrame, FrameToSend } from '../recording/frames';
import { pause } from './async';
import { steadyNow } from './clock';

export type VotolRequest =
    | { kind: 'live'; value: number }
    | { kind: 'read' }
    | ({ kind: 'remote' } & RemoteValues)
    | { kind: 'restart' }
    // As in writeMessage()
    | { kind: 'write'; settings: readonly number[] };

export type Send = CanAdapter['send'];

export interface VotolReply {
    // The settings, or the live values
    data: number[];
    result:
        | 'damaged'
        // Only a part of the message was sent.
        | 'incomplete'
        // Nobody knows whether it was done.
        | 'notAnswered'
        // The controller got nothing of it.
        | 'notSent'
        | 'ok'
        // Somebody else asks the controller too, so nothing was sent, or the answer can be
        // for them.
        | 'otherAdapter'
        // It did nothing of it.
        | 'refused';
}

export interface VotolQuestion {
    answer: Promise<VotolReply>;
    written: Promise<void>;
}

type Result = VotolReply['result'];

// An answer that is on its way
interface Waiting {
    finish(result: Result): void;
    frames: readonly FrameToSend[];
    kind: VotolRequest['kind'];
    // Something arrived.
    progress(): void;
    received: number[];
    // How many of these frames were seen on the bus
    seen: number;
}

const LIVE_ANSWER = { first: First.LIVE, frames: 3 };
const ANSWERS = {
    live: LIVE_ANSWER,
    read: { first: First.SETTINGS, frames: 17 },
    remote: LIVE_ANSWER,
};

const isChange = ({ kind }: VotolRequest) =>
    kind === 'restart' || kind === 'write';

// Talks to a Votol controller with frames, one question at a time. /docs/en/revvia/can/ has
// the messages, and why it waits. It never makes one for storing a calibration. For a
// firmware update it only waits, see alone(), and can-upload.ts makes the messages. Remote
// control is only for what remote-control.ts decided just now.
export class VotolTalk {
    static timing = {
        // After the last frame that was sent or received. The controller needs up to 0.3 s,
        // and Bluetooth some time.
        answer: 1500,
        // A message of remote control that waited for longer is not sent any more. The
        // controller may have ended it by itself, and would begin it again.
        late: 100,
        // How long somebody else who asks the controller is remembered
        other: 1500,
        // The controller takes everything within 0.5 s as the rest of an unfinished message,
        // even as its calibration.
        quiet: 800,
        // For an answer to remote control. The controller needs 5 ms, and Bluetooth more. Later
        // than this, the next message would come too late, see MAX_GAP.
        remote: 300,
        // It confirms a write before it stores it. A restart must not interrupt that.
        storing: 3500,
        // For an answer to a write
        write: 3000,
    };
    private _calibration: Calibration | null = null;
    private _otherUntil = -Infinity;
    private _pending = new Map<string, VotolQuestion>();
    private _queue: Promise<unknown> = Promise.resolve();
    // The last connection can have ended in the middle of a message.
    private _quietUntil = steadyNow() + VotolTalk.timing.quiet;
    private _storingUntil = steadyNow() + VotolTalk.timing.storing;
    private _waiting: Waiting | null = null;

    constructor(private _send: Send) {}

    // Before another controller may answer. Resolves when nothing waits for the last one
    // any more.
    async forget() {
        await this._queue;
        this._calibration = null;
    }

    // Everything except reading needs settings that were read before.
    get canWrite() {
        return !!this._calibration;
    }

    // An equal question that still waits gets the same answer.
    ask(request: VotolRequest): VotolQuestion {
        const key = JSON.stringify(request);
        const earlier = this._pending.get(key);

        if (earlier) {
            return earlier;
        }

        let begun = (_written: Promise<void>) => {};
        const sending = new Promise<void>((resolve) => (begun = resolve));
        const asked = steadyNow();
        const answer = this._queue
            .then(() => this._talk(request, begun, asked))
            .finally(() => this._pending.delete(key));
        const written = Promise.race([sending, answer.then(() => {})]);
        const question = { answer, written };
        this._pending.set(key, question);
        this._queue = answer.catch(() => {});
        // Not everybody waits for both.
        written.catch(() => {});

        return question;
    }

    // For an update of the firmware, which has messages of its own. Nothing else is asked until
    // the task ends. Null when somebody else asks the controller, and then it doesn't begin.
    alone<T>(task: () => Promise<T>): Promise<T | null> {
        const result = this._queue.then(async () => {
            if (!(await this._isQuiet(true))) {
                return null;
            }

            try {
                return await task();
            } finally {
                this._calibration = null;
                this._quietUntil = steadyNow() + VotolTalk.timing.quiet;
            }
        });
        this._queue = result.catch(() => {});

        return result;
    }

    // Every frame with these IDs, in the order of the bus, also the own ones
    receive({ data, id, isOwn }: CanFrame) {
        const waiting = this._waiting;

        if (id === ANSWER_ID) {
            if (waiting && data.length === 8) {
                this._collect(waiting, [...data]);
            }
        } else if (id === REQUEST_ID) {
            const expected = waiting?.frames[waiting.seen]?.data;

            if (isOwn && expected?.join() === data.join()) {
                waiting!.seen += 1;
                waiting!.progress();

                return;
            }

            // It can have been a write, also one of this app on the last connection.
            this._storingUntil = steadyNow() + VotolTalk.timing.storing;

            if (!isOwn) {
                this._otherUntil = steadyNow() + VotolTalk.timing.other;
                waiting?.finish('otherAdapter');
            }
        }
    }

    private _collect(waiting: Waiting, data: number[]) {
        const { finish, frames, kind, received, seen } = waiting;
        // Before that, it can only be for an earlier question.
        const isAsked = seen === frames.length;

        if (kind === 'write') {
            // It refuses at once, and accepts after the last frame.
            if (data[0] === 0xaa && seen > 0) {
                finish('refused');
            } else if (data[0] === 0x55 && isAsked) {
                finish('ok');
            }
        } else if (kind === 'restart') {
            if (isAsked && data[0] === First.RESTART && data[1] === 0x55) {
                finish('ok');
            }
        } else if (
            isAsked &&
            (received.length || isStart(data, ANSWERS[kind].first))
        ) {
            const length = ANSWERS[kind].frames * 8;

            // The bus can repeat the last frame.
            if (received.length < length) {
                received.push(...data);
                waiting.progress();
            }

            if (received.length === length) {
                finish('ok');
            }
        }
    }

    // Null when nothing may be sent
    private _messageFor(request: VotolRequest) {
        const calibration = this._calibration;

        switch (request.kind) {
            case 'live':
                return calibration && liveMessage(request.value, calibration);
            case 'read':
                return readMessage();
            case 'remote':
                return calibration && remoteMessage(request, calibration);
            case 'restart':
                return restartMessage();
            case 'write':
                return (
                    calibration && writeMessage(request.settings, calibration)
                );
        }
    }

    private _isTooLate({ kind }: VotolRequest, asked: number) {
        const now = steadyNow();

        return (
            kind === 'remote' &&
            (now < this._quietUntil || now > asked + VotolTalk.timing.late)
        );
    }

    // Resolves to false when somebody else asks the controller, too.
    private async _isQuiet(isForChange: boolean) {
        // Somebody else can write meanwhile, and then it takes longer.
        for (;;) {
            const until = isForChange
                ? Math.max(this._quietUntil, this._storingUntil)
                : this._quietUntil;
            await pause(Math.max(0, until - steadyNow()));

            // Two who ask at once would mix their frames.
            if (steadyNow() < this._otherUntil) {
                return false;
            }

            if (!isForChange || steadyNow() >= this._storingUntil) {
                return true;
            }
        }
    }

    private async _talk(
        request: VotolRequest,
        begun: (written: Promise<void>) => void,
        asked: number
    ): Promise<VotolReply> {
        if (this._isTooLate(request, asked)) {
            return { data: [], result: 'notSent' };
        }

        if (!(await this._isQuiet(isChange(request)))) {
            return { data: [], result: 'otherAdapter' };
        }

        // The page may have been asleep meanwhile.
        if (this._isTooLate(request, asked)) {
            return { data: [], result: 'notSent' };
        }

        const frames = this._messageFor(request);

        if (!frames) {
            return { data: [], result: 'notSent' };
        }

        let reply: VotolReply = { data: [], result: 'notAnswered' };

        try {
            const { received, result } = await this._exchange(
                request,
                frames,
                begun
            );
            reply = this._understand(request, result, received);
        } finally {
            this._remember(request, frames, reply);
        }

        return reply;
    }

    private async _exchange(
        request: VotolRequest,
        frames: readonly FrameToSend[],
        begun: (written: Promise<void>) => void
    ) {
        const { answer, remote, write } = VotolTalk.timing;
        const limit = {
            live: answer,
            read: answer,
            restart: answer,
            remote,
            write,
        };
        let timer: ReturnType<typeof setTimeout> | undefined;
        // Only after all frames were sent
        let isTimed = false;
        let finish = (_result: Result) => {};
        const finished = new Promise<Result>((resolve) => (finish = resolve));
        const waiting: Waiting = {
            finish,
            frames,
            kind: request.kind,
            progress: () => {
                if (isTimed) {
                    clearTimeout(timer);
                    timer = setTimeout(
                        () =>
                            finish(
                                waiting.received.length
                                    ? 'damaged'
                                    : 'notAnswered'
                            ),
                        limit[request.kind]
                    );
                }
            },
            received: [],
            seen: 0,
        };
        this._waiting = waiting;

        try {
            const { reached, written } = this._send(frames);
            begun(written);
            await written;
            // A late answer of the adapter can be for an earlier message. What was on the bus
            // is certain.
            const count = Math.max(await reached, waiting.seen);

            if (count < frames.length) {
                finish(count ? 'incomplete' : 'notSent');
            }

            isTimed = true;
            waiting.progress();

            return { received: waiting.received, result: await finished };
        } finally {
            clearTimeout(timer);
            this._waiting = null;
        }
    }

    private _understand(
        request: VotolRequest,
        result: Result,
        received: number[]
    ): VotolReply {
        // Whoever disturbed it, the controller may have done it.
        if (isChange(request) && result === 'otherAdapter') {
            return { data: [], result: 'notAnswered' };
        }

        if (result !== 'ok') {
            return { data: [], result };
        }

        if (request.kind === 'live' || request.kind === 'remote') {
            return { data: liveValuesOf(received), result };
        }

        if (request.kind === 'read') {
            const settings = settingsOf(received);

            return settings
                ? { data: settings, result }
                : { data: [], result: 'damaged' };
        }

        return { data: [], result };
    }

    // What has to be known for the next questions
    private _remember(
        request: VotolRequest,
        frames: readonly FrameToSend[],
        { data, result }: VotolReply
    ) {
        const now = steadyNow();

        if (frames.length > 1 && result !== 'ok') {
            this._quietUntil = now + VotolTalk.timing.quiet;
        }

        if (request.kind === 'read' && result === 'ok') {
            this._calibration = calibrationOf(data);
        }

        if (request.kind === 'write') {
            // The rest of an incomplete one can still be on its way.
            if (result !== 'notSent' && result !== 'refused') {
                this._storingUntil = now + VotolTalk.timing.storing;
            }

            if (result === 'ok') {
                this._calibration &&= {
                    ...this._calibration,
                    weakFlux: request.settings[WEAK_FLUX_AT],
                };
            } else if (result === 'notAnswered') {
                // Nobody knows which weak flux calibration it has now.
                this._calibration = null;
            }
        }
    }
}
