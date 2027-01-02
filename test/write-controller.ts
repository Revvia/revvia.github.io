import { BehaviorSubject, Subject } from 'rxjs';
import { fromHex } from './helpers';

// A simulated controller for writing. It is made from the documentation
// (/docs/en/revvia/writing/ and the protocol page), and uses nothing of the app's code for
// messages, so that a mistake there is noticed here. Everything that no source
// says can be chosen: when it stores, what it answers, and what it refuses.
//
// "memory" and "running" are what LDGET answers. The pages for writing have the
// calibration for flux weakening in another place, so they are converted here.

const SETTINGS = 119;
const PAGE = 17;
// It has no settings there, and sends something else each time.
const LEFT = [112, 113, 114, 115, 116, 117, 118];
// The calibration for flux weakening, when reading and when writing
const FLUX_READ = 84;
const FLUX_WRITTEN = 67;

export const without = (settings: readonly number[]) =>
    settings.map((x, i) => (LEFT.includes(i) || i === FLUX_WRITTEN ? 0 : x));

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
    // What it has at byte 67 after a write. No source says it. This is as before.
    flux: (written: number, now: number) => number = (_written, now) => now;
    // The least time between two pages, in ms. The original software waits 100.
    gap = 0;
    // What happens to a frame. Both directions.
    loss: (direction: 'in' | 'out', bytes: number[]) => Loss = () => 'ok';
    memory: number[];
    // The settings that it uses until it is restarted, if they are different
    running: number[];
    ready = new BehaviorSubject(true);
    rpm = 0;
    // After the last page. Otherwise after each one.
    storesAtEnd = true;
    // How many may have started the factory mode
    factoryWrites = 0;
    // Every write sets fault 9 until a restart.
    setsFault = false;
    // New settings are only used, and returned, after a restart.
    usesLater = false;
    // Hidden upper limits, for the first byte of a number. They cut what is stored,
    // and no answer has them. From the firmware of two versions, like the factory
    // mode below.
    limits: Record<number, number> = {};
    // Which firmware its factory mode is like. Without one, that mode stores nothing at
    // all. "other" is none that anybody knows: it keeps the brand 15 like version 94,
    // and uses an undervoltage of 2.1 V like version 30.
    version: '30' | '94' | 'other' | null = null;
    // What RESET does, and how long after its answer. Until then, the settings are
    // still the ones that were sent.
    rebooted = () => this.restart();
    rebootDelay = 10;
    // Some never answer RESET.
    answersReset = true;
    // It can also refuse, without saying so.
    obeysReset = true;
    // How often RESET arrived
    resets = 0;
    // The user can also restart it without a write before.
    mayReset = false;
    // How often RESTT arrived. Only the blue adapter knows it, and the controller
    // never gets it.
    adapterRestarts = 0;
    // The CAN channels of the controller and of the blue adapter. When they differ, the
    // controller hears nothing. The adapter keeps its own, also without power.
    channel = 'A';
    adapterChannel = 'A';
    // Port PD15 selects it, from the next start. Some versions only store it.
    usesChannel = true;
    // How long the adapter needs to change it, in ms. It hears nothing until then.
    channelDelay = 10;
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
    private _deafUntil = -Infinity;
    private _draft = new Map<number, number[]>();
    private _lastPage = -Infinity;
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

        if (this.usesChannel) {
            this.channel = 'HGFEDCBA'[(this.memory[100] & 0x7f) - 120] ?? 'A';
        }

        if (this.setsFault) {
            this.faults &= ~(1 << 9);
        }
    }

    private _receive(bytes: number[]) {
        this.received.push(bytes);
        const text = String.fromCharCode(...bytes.slice(3, 8));
        // An error here would only look like a broken adapter.
        try {
            this.before(this.received.length, text);
        } catch (error) {
            this.wrong.push(String(error));
        }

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

        if (/^SH[O-V][W-Z]/.test(text) && text.slice(0, 4) !== 'SHOW') {
            this._deafUntil = performance.now() + this.channelDelay;
            this.adapterChannel = String.fromCharCode(
                text.charCodeAt(2) - 'O'.charCodeAt(0) + 'A'.charCodeAt(0)
            );

            // Another speed would disturb the bus. The controller gets the rest as SHOW,
            // and byte 17 says what to do with the calibration: aa is use, 55 is store.
            if (
                text[3] !== 'Y' ||
                bytes[12] !== 0xaa ||
                bytes.slice(13, 22).some(Boolean)
            ) {
                this.wrong.push(`Channel with something else: ${bytes}`);
            }

            if (this.adapterChannel === this.channel) {
                setTimeout(() => this._sendLive(), this.channelDelay);
            }

            return;
        }

        if (performance.now() < this._deafUntil) {
            return;
        }

        if (this.adapterChannel !== this.channel && text !== 'RESTT') {
            return;
        }

        if (text === 'LDGET') {
            if (bytes.slice(8, 22).some(Boolean)) {
                this.wrong.push(`LDGET with something else: ${bytes}`);
            }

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

            // It may use the calibration in it. Without an answer to LDGET, the
            // app can't know the right one.
            const own = [FLUX_READ, 13, 14, 15, 16].map((x) => this.running[x]);

            if (
                !this.silent &&
                [16, 18, 19, 20, 21].some((x, i) => bytes[x] !== own[i])
            ) {
                this.wrong.push(`SHOW with other calibration: ${bytes}`);
            }

            this._sendLive();
        } else if (text === 'RESET') {
            this.resets += 1;

            if (bytes.slice(8, 22).some(Boolean)) {
                this.wrong.push(`RESET with something else: ${bytes}`);
            }

            // Also pages that got lost on the way
            const last = this.received.findLast((x) => x[3] === 0x50);

            if (this.rpm || (last?.[4] !== 7 && !this.mayReset)) {
                this.wrong.push('RESET at the wrong time');
            }

            if (this.obeysReset) {
                // Before it restarts, so this alone proves nothing
                const data = new Array<number>(20).fill(0);
                data.splice(0, 3, 0x0d, 0xfe, 0xef);
                if (this.answersReset) {
                    this._send(frame(data));
                }

                setTimeout(() => this.rebooted(), this.rebootDelay);
            }
        } else if (text === 'RESTT') {
            this.adapterRestarts += 1;

            if (bytes.slice(8, 22).some(Boolean)) {
                this.wrong.push(`RESTT with something else: ${bytes}`);
            }
        } else if (bytes[3] === 0x50 && bytes[4] >= 1 && bytes[4] <= 7) {
            this._program(bytes[4], bytes.slice(5, 22));
        } else {
            this.wrong.push(`Another command: ${bytes}`);
        }
    }

    private _program(page: number, bytes: number[]) {
        const now = performance.now();

        // A timer can be early by a part of a millisecond.
        if (now - this._lastPage < this.gap - 2) {
            this.wrong.push(`Page ${page} came too early`);
        }

        this._lastPage = now;
        this.pages.push({ bytes, page });
        this._draft.set(page, bytes);

        if (this.storesAtEnd && (page !== 7 || this._draft.size !== 7)) {
            return;
        }

        const next = [...this.running];

        for (const [number, part] of this._draft) {
            for (const [i, x] of part.entries()) {
                const at = (number - 1) * PAGE + i;

                if (at === FLUX_WRITTEN) {
                    next[FLUX_READ] = x;
                    next[FLUX_WRITTEN] = this.flux(x, next[FLUX_WRITTEN]);
                } else if (at !== FLUX_READ) {
                    next[at] = x;
                }
            }
        }

        const isDone = page === 7 && this._draft.size === 7;
        const kept = this.stores(next, this.running);
        this.running = this.usesLater ? this.running : kept;

        // The brand 15 or an undervoltage of 2.1 V: no settings are stored.
        const isFactory =
            next[1] >> 4 === 15 ||
            (next[11] * 256 + next[12] === 21 &&
                this.version !== '30' &&
                this.version !== 'other');

        if (isDone && isFactory) {
            this.factoryWrites += 1;

            if (this.version) {
                const at = (i: number) => next[i] * 256 + next[i + 1];
                // The sport mode current has the limit of the battery current.
                this.limits = {
                    2: at(2),
                    7: at(7),
                    9: at(9),
                    17: at(7),
                    22: at(22),
                };
            }

            if (this.version === '94') {
                this.memory[1] = (this.memory[1] & 15) | (next[1] & 0xf0);
            }
        }

        if (!this.forgets && !isFactory) {
            // A brand of 15 that is stored stays, and nobody sees that yet.
            const brand =
                this.memory[1] >> 4 === 15 && this.version !== '30' ? 0xf0 : 0;
            this.memory = [...kept];
            this.memory[1] |= brand;

            for (const [at, limit] of Object.entries(this.limits)) {
                if (this.memory[+at] * 256 + this.memory[+at + 1] > limit) {
                    this.memory.splice(+at, 2, limit >> 8, limit & 0xff);
                }
            }
        }

        if (isDone) {
            this._draft.clear();

            if (this.setsFault) {
                this.faults |= 1 << 9;
            }

            if (this.answer) {
                this._send(this.answer);
            }
        }
    }

    private _sendLive() {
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
