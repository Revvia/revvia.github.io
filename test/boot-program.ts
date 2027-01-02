import { crc32 } from './firmware-adapter';
import type { SimController } from './votol-controller';
import { wait } from './helpers';

// The boot program of a controller with a CAN bus, which takes new firmware. It follows
// step by step what was read in the program of a very similar controller, and the recorded
// update of 2026-12-31, see docs/firmware.md. It uses nothing of the app's code. Never make
// it accept something because the app sends it.

const PROGRAM = 57340;

const crc16 = (bytes: number[]) => {
    let crc = 0;

    for (const byte of bytes) {
        for (let bit = 7; bit >= 0; bit -= 1) {
            const isSet = ((crc >> 15) & 1) !== ((byte >> bit) & 1);
            crc = ((crc << 1) & 0xffff) ^ (isSet ? 0x1021 : 0);
        }
    }

    return crc;
};

interface Item {
    // Only for a block
    data: number[];
    kind: 'abort' | 'block' | 'cancel' | 'end' | 'failed';
    number: number;
}

const only = (kind: Item['kind']): Item => ({ data: [], kind, number: 0 });

export class BootProgram {
    // What the controller runs. Null is none that works.
    installed: number[] | null = [1];
    isRunning = false;
    // How long it waits for a frame, and how often it asks. 740 ms in a real one
    static patience = 60;
    // Until it runs, and until the new firmware does
    static restart = 15;
    // Every frame that it got
    received: number[][] = [];
    // The bus loses a frame to the controller (true), or changes it.
    disturb: (frame: number[], index: number) => boolean | number[] = () =>
        false;
    // The bus loses an answer.
    isDeaf: (answer: number, index: number) => boolean = () => false;
    answers: number[] = [];
    // Ignores the message that starts an update, such as while the motor turns
    refuses = false;
    private _frames: number[][] = [];
    private _memory: number[] | null = null;
    // Changes when the power is gone
    private _power = 0;
    private _wake = () => {};

    constructor(private _say: (frame: number[]) => void) {}

    // Everything for a controller with this. "program" is what runs without an update.
    hear(frame: number[], program: (frame: number[]) => void) {
        const change = this.disturb(frame, this.received.length);
        this.received.push(frame);

        if (change === true) {
            return;
        }

        const data = change || frame;

        if (this.isRunning) {
            this._frames.push(data);
            this._wake();
        } else if (!this.installed) {
            // It has no power, or restarts.
        } else if (`${data.slice(0, 4)}` === `${[6, 0x55, 0xaa, 0xaa]}`) {
            if (!this.refuses) {
                this._answer(0x06, 0x55);
                this.begin();
            }
        } else {
            program(data);
        }
    }

    // As after the message that starts an update, or when it has no working firmware
    async begin() {
        const power = this._power;
        this.installed = null;
        await wait(BootProgram.restart);

        if (power === this._power) {
            this.isRunning = true;
            this._frames = [];
            this._say([0]);
            void this._run(power);
        }
    }

    // It forgets nothing that is stored.
    cutPower() {
        this._power += 1;
        this.isRunning = false;
        this._wake();
    }

    private _answer(...bytes: number[]) {
        const index = this.answers.length;
        this.answers.push(bytes[0]);

        if (!this.isDeaf(bytes[0], index)) {
            // The rest is what was in its memory.
            this._say([...bytes, 0, 0, 0, 0x2b, 4, 0, 8].slice(0, 8));
        }
    }

    // 0130
    private async _frame(power: number) {
        if (!this._frames.length) {
            let timer: ReturnType<typeof setTimeout> | undefined;
            await new Promise<void>((done) => {
                this._wake = done;
                timer = setTimeout(done, BootProgram.patience);
            });
            clearTimeout(timer);
        }

        if (power !== this._power) {
            throw new Error('No power');
        }

        return this._frames.shift() ?? null;
    }

    // 015e
    private async _item(power: number): Promise<Item> {
        const first = await this._frame(power);
        const head = first?.[0];

        if (head === 0x04) {
            return only('end');
        }

        if (head === 0x18) {
            const second = await this._frame(power);

            return only(second?.[0] === 0x18 ? 'cancel' : 'failed');
        }

        if (head === 0x41 || head === 0x61) {
            return only('abort');
        }

        if (!first || (head !== 1 && head !== 2)) {
            return only('failed');
        }

        const size = head === 1 ? 128 : 1024;
        const bytes = [...first];

        while (bytes.length < size + 7) {
            const next = await this._frame(power);

            if (!next) {
                return only('failed');
            }

            bytes.push(...next);
        }

        const data = bytes.slice(3, 3 + size);
        const isRight =
            bytes[1] === (bytes[2] ^ 0xff) &&
            crc16(data) === bytes[3 + size] + bytes[4 + size] * 256;

        return isRight
            ? { data, kind: 'block', number: bytes[1] }
            : only('failed');
    }

    // 0544 and 0ae8
    private async _run(power: number) {
        try {
            while (!(await this._receive(power)) || !this._isRight()) {
                this._answer(0x45);
            }
        } catch {
            // No power
            return;
        }

        this._answer(0x44);
        this.isRunning = false;
        await wait(BootProgram.restart);
        this.installed = this._memory;
    }

    private _isRight() {
        return !!this._memory && !crc32(this._memory.slice(0, PROGRAM));
    }

    // 0260. If a whole file came
    private async _receive(power: number) {
        let size = 0;
        let hasBegun = false;
        let mistakes = 0;
        let next = 0;

        for (;;) {
            const item = await this._item(power);

            if (item.kind === 'abort') {
                this._answer(0x18);
                this._answer(0x18);

                return false;
            }

            if (item.kind === 'failed') {
                mistakes += hasBegun ? 1 : 0;

                if (mistakes > 5) {
                    this._answer(0x18);
                    this._answer(0x18);

                    return false;
                }

                this._answer(0x43);
                continue;
            }

            mistakes = 0;

            if (item.kind === 'cancel') {
                this._answer(0x06);

                return false;
            }

            if (item.kind === 'end') {
                this._answer(0x06);
                next = 0;
                continue;
            }

            if (item.number !== (next & 0xff)) {
                this._answer(0x15);
                continue;
            }

            if (next === 0) {
                if (!item.data[0]) {
                    this._answer(0x06);

                    return size > 0;
                }

                size =
                    item.data[1] |
                    (item.data[2] << 8) |
                    (item.data[3] << 16) |
                    (item.data[4] << 24);

                if (size < 0x800 || size > 0xe000) {
                    this._answer(0x18);
                    this._answer(0x18);

                    return false;
                }

                this._memory = [];
            } else if (this._memory!.length < size) {
                this._memory!.push(...item.data);
            }

            this._answer(0x06);
            next += 1;
            hasBegun = true;
        }
    }
}

// Gives one to a simulated controller, behind any simulated adapter
export const addBootProgram = (controller: SimController) => {
    const inside = controller as unknown as {
        _answer(frames: number[][]): void;
    };
    const boot = new BootProgram((frame) => inside._answer([frame]));
    const receive = controller.receive.bind(controller);
    controller.receive = (frame) => boot.hear(frame, receive);

    return boot;
};
