import {
    ACK,
    Answers,
    ASK,
    BIG,
    block,
    CANCEL,
    DONE,
    EOT,
    FAILED,
    NAK,
    SMALL,
} from './ymodem';
import type { FirmwareImage } from './image';
import type { FrameToSend } from '../recording/frames';
import type { Observable } from 'rxjs';
import { Problem } from '../controller/problem';
import { REQUEST_ID } from '../controller/votol-can';
import type { Sending } from '../services/can-adapter';
import { steadyNow } from '../controller/clock';

// Updates the firmware of a controller through an adapter that only passes on CAN frames.
// This does what the blue adapter does by itself after it has the file, and talks to the
// boot program of the controller. See /docs/en/firmware/update/.
//
// The boot program asks with ASK about every 0.7 seconds while nothing arrives. It keeps
// waiting for a file, also without power in between, until it has a complete one. So
// everything can be repeated, and only its answers say what comes next.

const FRAME = 8;
// The size that the recorded update has, and the most that fits
const SIZE = 56 * BIG;
// As in flash memory that was erased
const FILLER = 0xff;
// How often one part is sent. After 6 mistakes in a row, the boot program starts over.
const TRIES = 3;
// How often the whole file is sent. A pause of Bluetooth in the middle of a block costs one of
// these, and the controller has no firmware until one of them works.
const TRANSFERS = 10;

const inFrames = (bytes: readonly number[]): FrameToSend[] =>
    Array.from({ length: Math.ceil(bytes.length / FRAME) }, (_, i) => ({
        data: Array.from(
            { length: FRAME },
            (_, k) => bytes[i * FRAME + k] ?? 0
        ),
        id: REQUEST_ID,
        pause: 0,
    }));

// The controller restarts into its boot program. When that runs already, it only asks again.
const START = inFrames([0x06, 0x55, 0xaa, 0xaa]);
// Each one begins a new frame.
const STOP = [...inFrames([CANCEL]), ...inFrames([CANCEL])];
// The first byte stands for a name. Then comes the size, with its low byte first. The old
// firmware is erased after this. The rest means nothing, and is the same as in the recorded
// update.
const HEADER = block(
    0,
    SMALL,
    [0xaa, SIZE & 0xff, SIZE >> 8, ...Array(59).fill(0)],
    0x1a
);
const END = inFrames([EOT]);
const NO_OTHER_FILE = inFrames(block(0, SMALL, [], 0));

// Without the empty header after them
const partsOf = (image: FirmwareImage) => {
    const file = image.bytes();

    return [
        inFrames(HEADER),
        ...Array.from({ length: SIZE / BIG }, (_, i) =>
            inFrames(
                block(
                    i + 1,
                    BIG,
                    [...file.slice(i * BIG, (i + 1) * BIG)],
                    FILLER
                )
            )
        ),
        END,
    ];
};

export interface CanUploadPort {
    // The first byte of every message from the controller
    answers: Observable<number>;
    // Rejects when nothing can be sent any more.
    check(): Promise<void>;
    log(text: string): void;
    // Rejects when the connection ends.
    pause(ms: number): Promise<void>;
    // As in CanAdapter
    send(frames: readonly FrameToSend[], goesOn?: () => boolean): Sending;
}

export interface CanUploadOptions {
    // After each part, from 0 to 1. It starts over when the file has to be sent again.
    progress(part: number): void;
    // Before the first message. Unless this rejects with "firmwareNotSent", the controller may
    // wait for a file now.
    started(): void;
}

// In milliseconds
export const canUploadTiming = {
    // For each answer. In the recorded update, the longest one took 0.1 seconds.
    answer: 3000,
    // It asks after each frame that it doesn't expect. It is over when it says nothing for this
    // long, which is less than it usually waits.
    quiet: 300,
    // The most to wait for that, such as when somebody else sends all the time
    noise: 5000,
    // Until the controller asks for the file. In the recorded update, 1.3 seconds.
    start: 10000,
    // The same after it became silent, such as when it has no power for a moment
    recover: 30000,
};

class CanUpload {
    private readonly _answers: Answers;
    private readonly _parts: FrameToSend[][];

    constructor(
        image: FirmwareImage,
        private readonly _port: CanUploadPort,
        private readonly _options: CanUploadOptions
    ) {
        this._answers = new Answers(_port.pause);
        this._parts = partsOf(image);
    }

    // Resolves to true when the controller said that it has the right file.
    async run() {
        const subscription = this._port.answers.subscribe((x) =>
            this._answers.add(Uint8Array.of(x))
        );

        try {
            await this._start();

            for (let i = 1; ; i += 1) {
                const isConfirmed = await this._transfer();

                if (isConfirmed !== null) {
                    return isConfirmed;
                }

                if (i === TRANSFERS) {
                    throw new Problem(
                        'firmwareStopped',
                        'REV_4822 It did not take the file'
                    );
                }

                this._port.log('sending the file again');
                await this._startOver();
            }
        } finally {
            subscription.unsubscribe();
        }
    }

    private async _start() {
        // When the connection ends from here on, nobody knows.
        this._options.started();
        const { reached, written } = this._port.send(START);
        await written;

        if (!(await reached)) {
            throw new Problem('firmwareNotSent', 'REV_4820 Nothing was sent');
        }

        if (!(await this._hasBegun())) {
            throw new Problem(
                'firmwareNoStart',
                'REV_4821 It asks for no file'
            );
        }
    }

    // The program that runs the motor can also send a frame that looks like ASK. But that one
    // doesn't confirm the start as well, or send it twice. A boot program that runs already only
    // asks.
    private async _hasBegun() {
        const end = steadyNow() + canUploadTiming.start;
        let isSure = false;

        for (;;) {
            const answer = await this._answers.next(
                Math.max(0, end - steadyNow())
            );

            if (answer === null || (answer === ASK && isSure)) {
                return answer !== null;
            }

            isSure ||= answer === ACK || answer === ASK;
        }
    }

    // Null when everything has to be sent again. False when the controller got everything, but
    // what it said about that is missing.
    private async _transfer() {
        this._options.progress(0);

        for (const [i, part] of this._parts.entries()) {
            const answer = await this._give(part);

            if (answer !== ACK) {
                this._port.log(`part ${i}: answer ${answer}`);

                return null;
            }

            this._options.progress((i + 1) / (this._parts.length + 1));
        }

        return this._finish();
    }

    // The controller checks the file after this. As _transfer()
    private async _finish() {
        let answer = await this._give(NO_OTHER_FILE);

        // In the recorded update, the end is sent once more, so this does that, too.
        if (answer === ACK) {
            await this._send(END);
            answer = await this._answer();
        }

        // The answer can be lost.
        if (answer === null || answer === DONE) {
            this._options.progress(1);

            return answer === DONE;
        }

        this._port.log(`the end: answer ${answer}`);

        return null;
    }

    // Sends one part until the controller has it. Gives its answer, or null without one.
    private async _give(part: readonly FrameToSend[]) {
        for (let i = 1; ; i += 1) {
            this._answers.clear();
            // An answer before the end means that something is missing. It counts each further
            // frame as a mistake.
            await this._send(part, () => this._answers.isEmpty);
            const answer = await this._answer();

            // It had it already, and only its answer was lost.
            if (answer === NAK && i > 1) {
                return ACK;
            }

            if (answer !== ASK || i === TRIES) {
                return answer;
            }

            // After too many mistakes, it waits for the header again.
            if (!(await this._quiet())) {
                return FAILED;
            }

            this._port.log('sending a part again');
        }
    }

    // False when it gave up meanwhile. A timer can be late on a hidden page, so this looks at
    // the time, too.
    private async _quiet() {
        const end = steadyNow() + canUploadTiming.noise;
        let goesOn = true;

        for (;;) {
            const begin = steadyNow();
            const answer = await this._answers.next(canUploadTiming.quiet);
            const now = steadyNow();
            goesOn &&= answer !== CANCEL && answer !== FAILED;

            if (
                answer === null ||
                now - begin >= canUploadTiming.quiet ||
                now > end
            ) {
                return goesOn;
            }
        }
    }

    private async _send(
        frames: readonly FrameToSend[],
        goesOn?: () => boolean
    ) {
        const { reached, written } = this._port.send(frames, goesOn);
        await written;

        if (!(await reached)) {
            await this._port.check();
        }
    }

    // Null without one. The first ASK can be from before the part arrived. The controller
    // only asks twice when it waits for more, and then nothing else is on its way.
    private async _answer() {
        let hasAsked = false;

        for (;;) {
            const answer = await this._answers.next(canUploadTiming.answer);

            if (answer !== ASK || hasAsked) {
                return answer;
            }

            hasAsked = true;
        }
    }

    // The controller can be at any place in the file, or have no power.
    private async _startOver() {
        this._answers.clear();
        await this._needAsk(canUploadTiming.recover);
        await this._send(STOP);
        await this._needAsk(canUploadTiming.start);
    }

    private async _needAsk(ms: number) {
        if (!(await this._waitForAsk(ms))) {
            throw new Problem(
                'firmwareStopped',
                'REV_4823 It does not ask for the file any more'
            );
        }

        await this._quiet();
    }

    private async _waitForAsk(ms: number) {
        const end = steadyNow() + ms;

        for (;;) {
            const answer = await this._answers.next(
                Math.max(0, end - steadyNow())
            );

            if (answer === ASK || answer === null) {
                return answer === ASK;
            }
        }
    }
}

// Resolves to true when the controller confirmed the whole file, and to false when it may
// have done that. When this rejects after "started", it may have no working firmware.
export const updateOverCan = (
    image: FirmwareImage,
    port: CanUploadPort,
    options: CanUploadOptions
) => new CanUpload(image, port, options).run();
