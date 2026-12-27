import { BehaviorSubject, Subject } from 'rxjs';
import { fromHex } from './helpers';

// A simulated controller for writing. It is made from the documentation
// (docs/writing.md and the protocol page), and uses nothing of the app's code for
// messages, so that a mistake there is noticed here. Everything that no source
// says can be chosen: when it stores, what it answers, and what it refuses.

const SETTINGS = 119;
const PAGE = 17;
// It has no settings there, and sends something else each time.
export const LEFT = [84, 101, 112, 113, 114, 115, 116, 117, 118];

export const without = (settings: readonly number[]) =>
    settings.map((x, i) => (LEFT.includes(i) ? 0 : x));

// Two real frames from recordings of other people
export const REAL_ANSWERS = [
    'c0 14 0d 50 4e 01 23 00 00 00 00 00 00 0c 00 00 56 4b 00 00 01 07 f2 0d',
    'c0 14 0d 50 4e 00 00 00 00 02 00 00 00 04 00 00 55 4b 00 00 01 07 d9 0d',
].map(fromHex);

const xor = (bytes: number[]) => bytes.reduce((a, b) => a ^ b, 0);
const frame = (bytes: number[]) => {
    const start = [0xc0, 0x14, ...bytes];

    return [...start, xor(start), 0x0d];
};

type Loss = 'damaged' | 'lost' | 'ok';

export class SimulatedController {
    // What it confirms. Null is no answer.
    answer: number[] | null = REAL_ANSWERS[0];
    // Called with every message of the app, before it does anything
    before: (count: number, text: string) => void = () => {};
    chunk = 24;
    delay = 0;
    faults = 0;
    // What happens to a frame. Both directions.
    loss: (direction: 'in' | 'out', bytes: number[]) => Loss = () => 'ok';
    memory: number[];
    // The settings that it uses until it is restarted, if they are different
    running: number[];
    ready = new BehaviorSubject(true);
    rpm = 0;
    // Null after each page. Otherwise after the last one.
    storesAtEnd = true;
    // It only keeps what this returns.
    stores: (next: number[], now: number[]) => number[] = (next) => next;
    // Restarting forgets what was written.
    forgets = false;
    silent = false;
    // Everything that arrived
    received: number[][] = [];
    // Pages of settings, as they arrived
    pages: { bytes: number[]; page: number }[] = [];
    // What the app must never do
    wrong: string[] = [];
    private _bytes = new Subject<Uint8Array>();
    private _draft = new Map<number, number[]>();
    private _noise = 1;

    constructor(settings: readonly number[]) {
        this.memory = [...settings];
        this.running = [...settings];
    }

    // The side of the adapter
    readonly port = {
        ready: () => this.ready.asObservable(),
        receive: () => this._bytes.asObservable(),
        sendBytes: async (data: Uint8Array) => {
            if (!this.ready.getValue()) {
                throw new Error('The cable is out');
            }

            this._receive([...data]);
        },
    };

    restart() {
        this._draft.clear();
        this.running = [...this.memory];
    }

    private _receive(bytes: number[]) {
        this.received.push(bytes);
        const text = String.fromCharCode(...bytes.slice(3, 8));
        this.before(this.received.length, text);
        const isValid =
            bytes.length === 24 &&
            bytes[0] === 0xc9 &&
            bytes[1] === 0x14 &&
            bytes[2] === 0x02 &&
            bytes[22] === xor(bytes.slice(0, 22)) &&
            bytes[23] === 0x0d;

        if (!isValid) {
            this.wrong.push(`Not a message: ${bytes}`);
        }

        if (!this.ready.getValue() || this.loss('in', bytes) !== 'ok') {
            return;
        }

        if (text === 'LDGET') {
            for (let i = 0; i < 7; i += 1) {
                const page = Array.from({ length: PAGE }, (_ignore, j) => {
                    const at = i * PAGE + j;
                    this._noise = (this._noise * 75 + 74) % 65537;

                    return LEFT.includes(at)
                        ? this._noise & 0xff
                        : this.running[at];
                });
                this._send(frame([0x05, 0x52, i + 1, ...page]));
            }
        } else if (text.startsWith('SHOW')) {
            // Remote control, and storing the calibration
            if (bytes[12] !== 0xaa || bytes[17] !== 0xaa) {
                this.wrong.push(`SHOW that changes something: ${bytes}`);
            }

            const data = new Array<number>(20).fill(0);
            data.splice(0, 3, 0x0d, 0x59, 0x42);
            // Bytes 10 to 13 of the frame are the faults, 14 and 15 the RPM.
            data.splice(
                8,
                4,
                ...[24, 16, 8, 0].map((x) => (this.faults >>> x) & 0xff)
            );
            data.splice(12, 2, (this.rpm >> 8) & 0xff, this.rpm & 0xff);
            this._send(frame(data));
        } else if (bytes[3] === 0x50 && bytes[4] >= 1 && bytes[4] <= 7) {
            this._program(bytes[4], bytes.slice(5, 22));
        } else {
            this.wrong.push(`Another command: ${bytes}`);
        }
    }

    private _program(page: number, bytes: number[]) {
        this.pages.push({ bytes, page });
        this._draft.set(page, bytes);

        if (this.storesAtEnd && (page !== 7 || this._draft.size !== 7)) {
            return;
        }

        const next = [...this.running];

        for (const [number, part] of this._draft) {
            next.splice((number - 1) * PAGE, PAGE, ...part);
        }

        const isDone = page === 7 && this._draft.size === 7;
        this.running = this.stores(next, this.running);

        if (!this.forgets) {
            this.memory = [...this.running];
        }

        if (isDone) {
            this._draft.clear();

            if (this.answer) {
                this._send(this.answer);
            }
        }
    }

    private _send(bytes: number[]) {
        const loss = this.loss('out', bytes);

        if (this.silent || loss === 'lost') {
            return;
        }

        const sent = [...bytes];

        if (loss === 'damaged') {
            sent[9] ^= 0x10;
        }

        if (sent.length !== 24 || SETTINGS !== this.memory.length) {
            throw new Error('A mistake in the simulation');
        }

        setTimeout(() => {
            for (let i = 0; i < sent.length; i += this.chunk) {
                this._bytes.next(
                    Uint8Array.from(sent.slice(i, i + this.chunk))
                );
            }
        }, this.delay);
    }
}
