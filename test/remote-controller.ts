import { BehaviorSubject, Subject } from 'rxjs';
import { envelope, EXAMPLE_PAGES } from './helpers';

// A simulated controller for remote control. It is made from recordings of a
// Metacycle and the program of the controller, see /docs/en/revvia/remote-control/, and uses
// nothing of the app's code. The motor is invented. Never make it accept something
// because the app sends it.

const word = (x: number) => [(x >> 8) & 0xff, x & 0xff];
const xor = (bytes: number[]) => bytes.reduce((a, b) => a ^ b, 0);

export interface RemoteMessage {
    gear: number;
    isRemote: boolean;
    isReverse: boolean;
    payload: number[];
    throttle: number;
    time: number;
}

export class RemoteController {
    // More than what the motor needs
    current = 0;
    // The bits that live data shows. They stay when the fault is gone.
    faults = 0;
    gear = 1;
    // The brake is on. Then a throttle fault isn't noticed, and the status is idle.
    isBraking = false;
    brakeFlag = 0x10;
    isParked = true;
    // It never accepts remote control.
    isRefusing = false;
    isRemote = false;
    // Answers nothing
    isSilent = false;
    maxRpm = 0;
    // RPM for each percent of throttle, like the Metacycle
    power = 29;
    received: RemoteMessage[] = [];
    rpm = 0;
    readonly settings = EXAMPLE_PAGES.flat();
    voltage = 767;
    // What the app must never do
    wrong: string[] = [];
    // The faults that are active now
    private _active = 0;
    private _calmTime = 0;
    private _isReverse = false;
    private _last = 0;
    private _remoteEnd = 0;
    private _value = 0;
    private _noise = 1;

    // A fault that stays
    fail(bit: number) {
        this._calmTime = 0;
        this._active |= 1 << bit;
        this.faults |= 1 << bit;
    }

    // Returns the payloads of the answers.
    receive(payload: number[], now: number): number[][] {
        this.step(now);
        const text = String.fromCharCode(...payload.slice(1, 6));

        if (text === 'LDGET') {
            return this.isSilent ? [] : this._pages();
        }

        // Saving the calibration, or another one
        if (
            payload.length !== 20 ||
            !text.startsWith('SHOW\0') ||
            payload.slice(6, 10).some(Boolean) ||
            payload[14] !== this.settings[84] ||
            payload[15] !== 0xaa ||
            payload.slice(16).some((x, i) => x !== this.settings[13 + i])
        ) {
            this.wrong.push(`${payload}`);

            return [];
        }

        const isRemote = payload[10] === 0x55;
        const message = {
            gear: payload[13] & 0x03,
            isRemote,
            isReverse: !!(payload[13] & 0x40),
            payload,
            throttle: payload[11] * 256 + payload[12],
            time: now,
        };
        this.received.push(message);

        if (!this.isRefusing) {
            this._setRemote(isRemote);
        }

        if (this.isRemote) {
            this._remoteEnd = now + 480;
            this._value = message.throttle;
            this._isReverse = message.isReverse;
            this.gear = message.gear;
        } else if (!isRemote && payload.slice(11, 14).some(Boolean)) {
            this.wrong.push(`A normal request with a throttle: ${payload}`);
        }

        return this.isSilent ? [] : [this._show()];
    }

    step(now: number) {
        // In small steps, because remote control ends by itself between two requests
        for (; this._last < now; this._last = Math.min(now, this._last + 10)) {
            if (this._last > this._remoteEnd) {
                this._setRemote(false);
            }

            this._move();
        }
    }

    private get _percent() {
        const [start, end] = [102, 103].map((x) => this.settings[x] * 128);

        return this.isRemote
            ? Math.max(0, ((this._value - start) * 100) / (end - start))
            : 0;
    }

    private _move() {
        const [low, high] = [104, 105].map((x) => this.settings[x] * 128);
        const isBroken =
            this.isRemote && (this._value < low || this._value > high);

        if (isBroken) {
            this.fail(7);
        }

        const isCalm =
            Math.abs(this.rpm) < 1 && !isBroken && this._percent === 0;
        this._calmTime = isCalm ? this._calmTime + 10 : 0;

        if (this._calmTime >= 600) {
            // Only the throttle fault goes away by itself.
            this._active &= ~0x80;
        }

        const isDriven = !this._active && !this.isBraking && this._percent > 0;

        if (isDriven) {
            this.faults = 0;
        }

        const target = isDriven
            ? this._percent * this.power * (this._isReverse ? -1 : 1)
            : 0;
        this.rpm += (target - this.rpm) * 0.02;

        if (Math.abs(this.rpm) < 0.5 && !target) {
            this.rpm = 0;
        }

        this.maxRpm = Math.max(this.maxRpm, Math.abs(this.rpm));
    }

    private _pages() {
        return [7, 6, 5, 4, 3, 2, 1].map((page) => {
            const bytes = this.settings.slice((page - 1) * 17, page * 17);

            if (page === 7) {
                // The rest of another message, no settings
                bytes.splice(
                    10,
                    7,
                    ...Array.from({ length: 7 }, () => {
                        this._noise = (this._noise * 75 + 74) % 65537;

                        return this._noise & 0xff;
                    })
                );
            }

            return [0x05, 0x52, page, ...bytes];
        });
    }

    // Each change is a throttle fault, until the wheel stands for a while.
    private _setRemote(isRemote: boolean) {
        if (this.isRemote !== isRemote) {
            this.isRemote = isRemote;

            if (!this.isBraking) {
                this.fail(7);
            }
        }
    }

    private _show() {
        const status = this.isBraking
            ? 0
            : this._active
              ? 7
              : this._percent > 0
                ? 3
                : 0;

        return [
            ...[0x0d, 0x59, 0x42],
            ...word(this.voltage),
            ...word(Math.round((this.current + this.rpm / 200) * 10)),
            0,
            ...[24, 16, 8, 0].map((x) => (this.faults >>> x) & 0xff),
            ...word(Math.round(this.rpm)),
            ...[0x35, 0x33, 0, 0],
            this.gear |
                (this.isBraking ? this.brakeFlag : 0) |
                (this.isParked && !this.isRemote ? 0x08 : 0) |
                (this.isRemote && this._isReverse ? 0x04 : 0),
            status,
        ];
    }
}

// The side of the adapter. The answers come a little later.
export const remotePort = (controller: RemoteController, delay = 30) => {
    const bytes = new Subject<Uint8Array>();
    const ready = new BehaviorSubject(true);

    return {
        ready,
        port: {
            ready: () => ready.asObservable(),
            receive: () => bytes.asObservable(),
            sendBytes: async (data: Uint8Array) => {
                if (!ready.getValue()) {
                    throw new Error('The adapter is out');
                }

                const message = [...data];

                if (
                    message.length !== 24 ||
                    `${message.slice(0, 2)}` !== `${[0xc9, 0x14]}` ||
                    message[22] !== xor(message.slice(0, 22)) ||
                    message[23] !== 0x0d
                ) {
                    controller.wrong.push(`Not a message: ${message}`);
                }

                const answers = controller.receive(
                    message.slice(2, 22),
                    performance.now()
                );
                setTimeout(() => {
                    for (const answer of ready.getValue() ? answers : []) {
                        bytes.next(Uint8Array.from(envelope(answer)));
                    }
                }, delay);
            },
        },
    };
};
