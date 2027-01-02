// A simulated Votol controller on the CAN bus, made from /docs/en/revvia/can/. It uses nothing
// of the app's code for messages, so that a mistake there is noticed here.

import { READ_ANSWER } from './recorded-can';
import type { RemoteController } from './remote-controller';

// The settings of a Sondors Metacycle as they were on the CAN bus, without the start and
// the checksum
export const RECORDED = READ_ANSWER.slice(12, 131);

// 0 when read, and ignored when written. Only the model, byte 0, can be another number:
// one that a blue adapter wrote.
const IGNORED = [0, 13, 14, 15, 16, 49, 50, 84, 101, 116, 117, 118];

const crc = (bytes: number[]) =>
    bytes.reduce((sum, byte) => {
        let x = sum ^ (byte << 8);

        for (let i = 0; i < 8; i += 1) {
            x = ((x << 1) ^ (x & 0x8000 ? 0x1021 : 0)) & 0xffff;
        }

        return x;
    }, 0);

const hex = (bytes: number[]) =>
    bytes.map((x) => x.toString(16).padStart(2, '0')).join(' ');

export class SimController {
    // The next answers have a wrong byte.
    damaged = 0;
    // Fault 9 is in the live values.
    hasMemoryFault = false;
    // Hidden upper limits, for the first byte of a number, and which firmware its factory
    // mode is like. See test/write-controller.ts, which has the same for the serial
    // connector.
    limits: Record<number, number> = {};
    version: '30' | '94' | null = null;
    // With a motor, it also has remote control, and this answers the live values.
    motor: RemoteController | null = null;
    // How often the undervoltage of 2.1 V arrived
    magics = 0;
    // How often the last frame of live values comes again
    liveRepeats = 0;
    // How many frames of live values it sends
    liveFrames = 3;
    // The settings that stay without power, and the ones that it uses
    memory = [...RECORDED];
    running = [...RECORDED];
    // The next writes are refused, whatever they are.
    refusals = 0;
    // It misses the frame with this number in the next write, counted from 0.
    misses: number | null = null;
    rebootTime = 10;
    // Port PD15 selects it, from the next start: 7f is 3ff, and 78 is 3f1. Some versions
    // only store it.
    requestId = 0x3ff;
    usesChannel = true;
    restarts = 0;
    // It never answers to these first bytes.
    silent: number[] = [];
    storingTime = 10;
    // It takes everything within this time as the rest of an unfinished message.
    unfinishedTime = 100;
    writes = 0;
    writingTime = 1;
    // Everything that was asked, by the first byte, and when
    asked: number[] = [];
    times: number[] = [];
    kinds: number[] = [];
    private _last = -Infinity;
    private _message: number[][] = [];
    private _offUntil = 0;
    private _storingUntil = 0;

    constructor(
        private _answer: (frames: number[][]) => void,
        // What the app must never do
        private _wrong: string[]
    ) {}

    receive(frame: number[]) {
        const now = performance.now();

        if (now < this._offUntil) {
            return;
        }

        if (now - this._last > this.unfinishedTime) {
            this._message = [];
        }

        this._last = now;

        if (!this._message.length) {
            this._begin(frame);
        } else {
            this._message.push(frame);
        }

        if (this._message[0]?.[0] === 0x07) {
            this._collectWrite();
        } else if (this._message.length === 2) {
            this._sayLive();
        }
    }

    private _begin(frame: number[]) {
        this.asked.push(frame[0]);
        this.times.push(performance.now());

        switch (hex(frame)) {
            case '0a 55 aa aa 00 00 00 00':
                this._say(0x0a, this._block());
                break;
            case '02 55 aa aa 00 aa 00 00':
                this._restart();
                break;
            case '07 55 aa aa 00 aa 00 00':
            case '09 55 aa aa 00 aa 00 00':
                this._message = [frame];
                break;
            default:
                if (
                    this.motor &&
                    hex(frame.slice(0, 6)) === '09 55 aa aa 00 55'
                ) {
                    this._message = [frame];
                    break;
                }

                this._wrong.push(`Not a message: ${hex(frame)}`);
        }
    }

    private _block() {
        const sum = crc(this.running);

        return [
            ...[0x07, 0x55, 0xaa, 0xaa, 1, 2, 3, 4, 0x37, 0x5a, 0, 0],
            ...this.running,
            ...[sum & 0xff, sum >> 8, 0, 0, 0],
        ];
    }

    private _collectWrite() {
        const count = this._message.length;

        if (this.misses === count - 1) {
            this.misses = null;
            this._message.pop();

            return;
        }

        const bytes = this._message.flat();

        // It collects them where it reads from.
        for (let i = 12; i < Math.min(bytes.length, 131); i += 1) {
            if (!IGNORED.includes(i - 12)) {
                this.running[i - 12] = bytes[i];
            }
        }

        if (count < 17) {
            return;
        }

        this._message = [];
        const isRight =
            crc(bytes.slice(12, 131)) === (bytes[131] | (bytes[132] << 8)) &&
            bytes[8] === 0x37 &&
            bytes[9] === 0x5a;

        if (!isRight) {
            this._wrong.push('A wrong checksum');
        }

        if (performance.now() < this._storingUntil) {
            this._wrong.push('Written while it stores');
        }

        if (!isRight || this.refusals) {
            this.refusals = Math.max(0, this.refusals - 1);
            this._say(0x07, [0xaa, 0, 0, 0, 0, 0, 0, 0]);

            return;
        }

        this.writes += 1;
        this._storingUntil = performance.now() + this.storingTime;
        this._store();
        setTimeout(
            () => this._say(0x07, [0x55, 0, 0, 0, 0, 0, 0, 0]),
            this.writingTime
        );
    }

    private _restart() {
        if (performance.now() < this._storingUntil) {
            this._wrong.push('Restarted while it stores');
        }

        this.restarts += 1;
        this.hasMemoryFault = false;
        this._offUntil = performance.now() + this.rebootTime;
        this.running = [...this.memory];
        this._say(0x02, [0x02, 0x55, 0, 0, 0, 0, 0, 0]);
        const number = this.memory[99] & 0x7f;

        if (this.usesChannel) {
            this.requestId = 0x3ff - 2 * (number >= 0x78 ? 0x7f - number : 0);
        }
    }

    private _store() {
        const next = this.running;
        // Every write sets it until a restart.
        this.hasMemoryFault ||= !!this.version;
        // The low byte is first.
        const at = (i: number) => next[i] + next[i + 1] * 256;
        const isMagic = at(11) === 21;
        this.magics += isMagic ? 1 : 0;

        // The brand 15, or 2.1 V in version 94: no settings are stored.
        if (
            this.version &&
            (next[1] >> 4 === 15 || (isMagic && this.version === '94'))
        ) {
            // The sport mode current has the limit of the battery current.
            this.limits = {
                2: at(2),
                7: at(7),
                9: at(9),
                17: at(7),
                22: at(22),
            };

            if (this.version === '94') {
                this.memory[1] = (this.memory[1] & 15) | (next[1] & 0xf0);
            }

            return;
        }

        // A brand of 15 that is stored stays in version 94.
        const brand =
            this.version === '94' && this.memory[1] >> 4 === 15 ? 0xf0 : 0;
        // It keeps its own calibration.
        this.memory = [...next.slice(0, 112), ...this.memory.slice(112)];
        this.memory[1] |= brand;

        for (const [place, limit] of Object.entries(this.limits)) {
            const i = Number(place);

            if (this.memory[i] + this.memory[i + 1] * 256 > limit) {
                this.memory.splice(i, 2, limit & 0xff, limit >> 8);
            }
        }
    }

    private _say(first: number, bytes: number[]) {
        if (this.silent.includes(first)) {
            return;
        }

        const all = [...bytes];

        if (this.damaged) {
            this.damaged -= 1;
            all[20] ^= 1;
        }

        this._answer(
            Array.from({ length: all.length / 8 }, (_, i) =>
                all.slice(i * 8, i * 8 + 8)
            )
        );
    }

    private _sayLive() {
        const [, second] = this._message;
        const message = this._message.flat();
        this._message = [];
        this.kinds.push(second[0]);
        const [low, high, lowVoltage, highVoltage] = this.memory.slice(112);
        const sum = message.slice(4, 15).reduce((a, b) => a ^ b, 0xdc);
        const expected = [
            second[0],
            this.running[67],
            0xaa,
            highVoltage,
            lowVoltage,
            high,
            low,
            sum,
        ];

        if (hex(second) !== hex(expected)) {
            this._wrong.push(`Live: ${hex(second)}, not ${hex(expected)}`);
        }

        if (this.motor) {
            // The same request and the same answer as on the serial connector
            const [answer] = this.motor.receive(
                [
                    2,
                    0x53,
                    0x48,
                    0x4f,
                    0x57,
                    0,
                    0,
                    0,
                    0,
                    ...message.slice(4, 15),
                ],
                performance.now()
            );

            if (answer) {
                const bytes = [
                    ...[0x09, 0x55, 0xaa, 0xaa, 1, 2, 3],
                    ...answer.slice(3),
                ];
                const last = bytes.slice(16);
                this._say(0x09, [
                    ...bytes,
                    ...Array(this.liveRepeats).fill(last).flat(),
                ]);
            }

            return;
        }

        this._say(
            0x09,
            [
                ...[0x09, 0x55, 0xaa, 0xaa, 1, 2, 3],
                // As recorded
                ...[0x02, 0xf5, 0xff, 0xff, 0, 0, 0],
                ...[this.hasMemoryFault ? 0x02 : 0, 0, 0, 0],
                ...[0x33, 0x32, 0, 0, 0x09, 0],
            ].slice(0, 8 * this.liveFrames)
        );
    }
}
