import {
    ANSWER_ID,
    BIT_RATE,
    RemoteValues,
    REQUEST_ID,
} from '../controller/votol-can';
import { BATTERY_ID, BatteryLevel } from '../controller/battery-level';
import type { CanAdapter } from './can-adapter';
import { CHANNELS, idOffset, USUAL_CHANNEL } from '../controller/channels';
import { canFromPages, settingsFromCan } from '../controller/can-block';
import type { CanFrame, IdRange } from '../recording/frames';
import {
    isReadRequest,
    ldgetPayload,
    PAGE_BYTES,
    PAGES,
    programPayload,
    resetPayload,
    toHex,
} from '../controller/protocol';
import type { FirmwareImage } from '../firmware/image';
import { filter, map, mergeMap } from 'rxjs/operators';
import { pause, unlessAborted, within } from '../controller/async';
import { Problem } from '../controller/problem';
import { remoteValuesOf, Unanswered } from '../controller/remote-control';
import { steadyNow } from '../controller/clock';
import { CanUploadOptions, updateOverCan } from '../firmware/can-upload';
import { VotolReply, VotolRequest, VotolTalk } from '../controller/votol-talk';

// The IDs of all channels
const WANTED_IDS: readonly IdRange[] = [
    {
        first: ANSWER_ID - Math.max(...[...CHANNELS].map(idOffset)),
        last: REQUEST_ID,
    },
    { first: BATTERY_ID, last: BATTERY_ID },
];

// A whole write, and one part of a firmware file
const WRITE_FRAMES = 17;
const FIRMWARE_FRAMES = 129;

const isSame = (a: Uint8Array, b: Uint8Array) => toHex(a) === toHex(b);

const LIVE_REPLY = [0x0d, 0x59, 0x42];

const unanswered = (why: string) =>
    new Unanswered(`REV_6337 Remote control: ${why}`);

// With the envelope that MessageService expects
const envelope = (payload: readonly number[]) => {
    const message = [0xc0, 0x14, ...payload];

    return Uint8Array.of(
        ...message,
        message.reduce((sum, x) => sum ^ x, 0),
        0x0d
    );
};

// A Votol controller behind an adapter that only passes on CAN frames. Everything else in
// this app talks like the usual blue adapter, and this translates it, so there is only one
// way to read, check, write and compare. VotolTalk makes everything that it sends, except for
// an update of the firmware.
export class VotolConnection {
    private _batteryLevel = new BatteryLevel();
    // Questions whose answer is passed on already
    private _forwarded = new WeakSet<Promise<VotolReply>>();
    // VotolTalk only knows the IDs of channel A.
    private _offset = idOffset(USUAL_CHANNEL);
    private _pages: number[] = [];
    private _sendsFirmware = false;
    private _talk: VotolTalk;

    constructor(
        private _adapter: CanAdapter,
        private _receive: (message: Uint8Array) => void,
        private _log: (text: string) => void
    ) {
        this._talk = new VotolTalk((frames) =>
            _adapter.send(
                frames.map((x) => ({ ...x, id: x.id - this._offset }))
            )
        );
        _adapter.packets.subscribe(({ frames }) =>
            frames.forEach((x) => this._receiveFrame(x))
        );
    }

    // In %, or null when the battery doesn't send it
    get batteryLevel() {
        return this._batteryLevel.value(steadyNow());
    }

    close() {
        this._adapter.close();
    }

    // For a ride, which keeps everything
    hearAll(wantsAll: boolean) {
        this._adapter.hearAll(wantsAll);
    }

    get hint() {
        return this._adapter.hint.asObservable();
    }

    leave() {
        return this._adapter.leave();
    }

    // Everything that the adapter passes on, for a ride. The firmware that this sends isn't part
    // of it, because a ride can be shared, and the file could be made again from it.
    get packets() {
        return this._adapter.packets.pipe(
            map((packet) =>
                this._sendsFirmware
                    ? {
                          ...packet,
                          frames: packet.frames.filter(
                              (x) => !x.isOwn || x.id !== REQUEST_ID
                          ),
                      }
                    : packet
            )
        );
    }

    start() {
        return this._adapter.start(BIT_RATE, WANTED_IDS);
    }

    // For a controller on another CAN channel. Nothing is sent for that.
    async useChannel(channel: string) {
        await this._talk.forget();
        this._pages = [];
        this._offset = idOffset(channel);
    }

    // Before a write, while nothing has changed yet
    async checkWrite() {
        // Reading can't help after the bus failed, and checkSend() says so.
        if (!this._talk.canWrite && this._adapter.hint.value !== 'busFailed') {
            throw new Problem(
                'bridgeReadFirst',
                'REV_6313 Nothing was read on this connection'
            );
        }

        await this._adapter.checkSend(WRITE_FRAMES);
    }

    // Resolves like with the blue adapter, when the adapter has it. An answer comes later,
    // or never. But writing and restarting wait for the result, because the adapter knows
    // more about them.
    async send(message: Uint8Array<ArrayBuffer>) {
        const payload = message.slice(2, 22);
        const remote = remoteValuesOf(payload);

        if (isSame(payload, ldgetPayload())) {
            await this._forward({ kind: 'read' }, (answer) => {
                const settings = settingsFromCan(answer);

                for (let page = PAGES; page > 0; page -= 1) {
                    const start = (page - 1) * PAGE_BYTES;
                    this._reply([
                        ...[0x05, 0x52, page],
                        ...settings.slice(start, start + PAGE_BYTES),
                    ]);
                }
            });
        } else if (isReadRequest(payload)) {
            // VotolTalk has its own calibration for this, from the same settings.
            await this._forward(
                { kind: 'live', value: payload[13] },
                (answer) => this._reply([...LIVE_REPLY, ...answer])
            );
        } else if (remote) {
            await this._control(remote);
        } else if (isSame(payload, resetPayload())) {
            await this._restart();
        } else {
            await this._addPage(payload);
        }
    }

    // As updateOverCan()
    async updateFirmware(image: FirmwareImage, options: CanUploadOptions) {
        const { packets, signal } = this._adapter;
        await this._adapter.checkSend(FIRMWARE_FRAMES);
        const isConfirmed = await this._talk.alone(() => {
            this._sendsFirmware = true;

            return updateOverCan(
                image,
                {
                    answers: packets.pipe(
                        mergeMap(({ frames }) => frames),
                        filter((x) => x.id === ANSWER_ID && x.data.length > 0),
                        map((x) => x.data[0])
                    ),
                    check: () => this._adapter.checkSend(1),
                    log: (text) => this._log(`FIRMWARE ${text}`),
                    pause: (ms) => unlessAborted(signal, pause(ms)),
                    send: (frames, goesOn) =>
                        this._adapter.send(frames, goesOn),
                },
                options
            ).finally(() => (this._sendsFirmware = false));
        });

        if (isConfirmed === null) {
            this._hintAt('otherAdapter');
            throw new Problem('firmwareNotSent', 'REV_6338 Another adapter');
        }

        return isConfirmed;
    }

    // This waits for the answer, so that there is never more than one on its way. Without an
    // answer, nobody may go on: the controller could take the next message as the rest of
    // this one. It ends remote control by itself then. The limit here includes the time until
    // the adapter has sent it. VotolTalk has its own one, to get ready for the next message.
    private async _control(values: RemoteValues) {
        const request: VotolRequest = { kind: 'remote', ...values };
        const { data, result } = await within(
            this._talk.ask(request).answer,
            VotolTalk.timing.remote,
            () => unanswered('too late')
        );
        this._notice(request, result);

        if (result !== 'ok') {
            throw unanswered(result);
        }

        this._reply([...LIVE_REPLY, ...data]);
    }

    // The controller only takes all pages at once here, so nothing is sent before the last one.
    private async _addPage(payload: Uint8Array) {
        const page = payload[2];
        const bytes = [...payload.slice(3)];
        const start = (page - 1) * PAGE_BYTES;
        const all = [...this._pages.slice(0, start), ...bytes];

        if (
            page < 1 ||
            page > PAGES ||
            // Pages are missing before it. The comparison refuses that too.
            all.length !== start + PAGE_BYTES ||
            !isSame(payload, programPayload(all, page))
        ) {
            throw new Problem(
                'bridgeUnsupported',
                `REV_6314 Not possible with this adapter: ${toHex(payload)}`
            );
        }

        this._pages = page === PAGES ? [] : all;

        if (page === PAGES) {
            await this._write(all);
        }
    }

    // This waits for the result, because it says more than an answer or none.
    private async _write(pages: readonly number[]) {
        const result = await this._resultOf({
            kind: 'write',
            settings: canFromPages(pages),
        });

        if (result === 'ok') {
            this._reply([0x0d, 0x50, 0x4e]);
        } else if (result === 'refused') {
            throw new Problem('bridgeRefused', 'REV_6324 Refused');
        } else if (result === 'incomplete') {
            throw new Problem('bridgeIncomplete', 'REV_6325 Incomplete');
        } else if (result !== 'notAnswered') {
            throw new Problem('bridgeNotSent', `REV_6326 Result ${result}`);
        }
    }

    private async _restart() {
        const result = await this._resultOf({ kind: 'restart' });

        if (result === 'ok') {
            this._reply([0x0d, 0xfe, 0xef]);
        } else if (result !== 'notAnswered') {
            throw new Problem(
                'bridgeNotRestarted',
                `REV_6327 Result ${result}`
            );
        }
    }

    // When it could not even be sent, this fails like with the blue adapter.
    private async _resultOf(
        request: VotolRequest
    ): Promise<VotolReply['result']> {
        const { result } = await this._talk.ask(request).answer;
        this._notice(request, result);

        return result;
    }

    // Asks the controller. What happens then is the same as with the blue adapter:
    // there is an answer, or none.
    private async _forward(
        request: VotolRequest,
        answered: (answer: number[]) => void
    ) {
        const { answer, written } = this._talk.ask(request);

        // Its answer is for both.
        if (!this._forwarded.has(answer)) {
            this._forwarded.add(answer);
            answer
                .then(({ data, result }) => {
                    this._notice(request, result);

                    if (result === 'ok') {
                        answered(data);
                    }
                })
                .catch((error) => this._log(`${request.kind}: ${error}`));
        }

        return written;
    }

    private _notice({ kind }: VotolRequest, result: VotolReply['result']) {
        if (result !== 'ok') {
            this._log(`CAN, ${kind}: ${result}`);
        }

        if (result === 'otherAdapter') {
            this._hintAt('otherAdapter');
        } else if (result === 'ok') {
            this._hintAt(null);
        }
    }

    private _hintAt(hint: 'otherAdapter' | null) {
        // That one stays.
        if (
            this._adapter.hint.getValue() !== 'busFailed' &&
            !this._adapter.signal.aborted
        ) {
            this._adapter.hint.next(hint);
        }
    }

    private _receiveFrame(frame: CanFrame) {
        const id = frame.id + this._offset;

        if (id === ANSWER_ID || id === REQUEST_ID) {
            this._talk.receive({ ...frame, id });
        } else {
            this._batteryLevel.receive(frame, steadyNow());
        }
    }

    private _reply(payload: readonly number[]) {
        const full = [...payload, ...new Array(20 - payload.length).fill(0)];
        this._receive(envelope(full));
    }
}
