import { BehaviorSubject, Subject } from 'rxjs';
import { envelope, EXAMPLE_PAGES } from './helpers';

// A simulated blue adapter with a controller behind it, for uploading firmware. It is
// made from the bench and the recorded update of 2026-12-31, see /docs/en/guides/firmware-upload/, and
// uses nothing of the app's code. Never make it accept something because the app sends
// it. The real times are divided by SPEED.

export const SPEED = 20;
const SIZE = 57340;

const ascii = (bytes: number[]) => String.fromCharCode(...bytes);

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

// As the hardware of the STM32 does it, word by word
export const crc32 = (bytes: number[]) => {
    let crc = 0xffffffffn;

    for (let i = 0; i < bytes.length; i += 4) {
        const word =
            BigInt(bytes[i]) |
            (BigInt(bytes[i + 1]) << 8n) |
            (BigInt(bytes[i + 2]) << 16n) |
            (BigInt(bytes[i + 3]) << 24n);

        for (let bit = 31n; bit >= 0n; bit -= 1n) {
            const isSet = ((crc >> 31n) & 1n) !== ((word >> bit) & 1n);
            crc = ((crc << 1n) & 0xffffffffn) ^ (isSet ? 0x04c11db7n : 0n);
        }
    }

    return Number(crc);
};

const littleEndian = (x: number) => [0, 8, 16, 24].map((n) => (x >>> n) & 0xff);

// An invented file that looks like firmware. Never put a real one in here.
export const inventFirmware = (
    change: (bytes: number[]) => void = () => {}
) => {
    const bytes = Array.from(
        { length: SIZE - 4 },
        (_, i) => (i * 7 + (i >> 8) * 13) & 0xff
    );
    bytes.splice(
        0,
        8,
        ...littleEndian(0x20002000),
        ...littleEndian(0x0800f001)
    );
    change(bytes);

    return Uint8Array.from([...bytes, ...littleEndian(crc32(bytes))]);
};

export class FirmwareAdapter {
    readonly bytes = new Subject<Uint8Array>();
    // What the controller runs. Null is a boot program that waits for a file.
    installed: number[] | null = [1];
    isBlue = true;
    // Still sends to the controller, and listens to nothing
    isBusy = false;
    // Answers nothing, such as when the vehicle is off
    isOff = false;
    readonly ready = new BehaviorSubject(true);
    // Everything that was sent, piece by piece
    readonly received: number[][] = [];
    rpm = 0;
    readonly settings = EXAMPLE_PAGES.flat();
    stored: number[] | null = null;
    // What must never happen
    readonly wrong: string[] = [];
    // To make something fail. Gets the number of the part, 1 for the header, and returns
    // the answer instead of the usual one. An empty one is silence.
    answer: (part: number) => number[] | null = () => null;
    // If the update of the controller works
    works = true;
    private _file: number[] | null = null;
    private _isInstalling = false;
    private _next = -1;
    private _part = 0;
    private _timer?: ReturnType<typeof setInterval>;

    readonly port = {
        isBlueAdapter: () => this.isBlue,
        ready: () => this.ready.asObservable(),
        receive: () => this.bytes.asObservable(),
        sendBytes: async (data: Uint8Array) => {
            if (!this.ready.getValue()) {
                throw new Error('The adapter is out');
            }

            const bytes = [...data];
            this.received.push(bytes);
            this._receive(bytes);
        },
    };

    // The real one does it after about 3 seconds without data.
    giveUp() {
        this._next = -1;
        clearInterval(this._timer);
    }

    // Without power, it can't finish anything.
    unplug() {
        clearInterval(this._timer);
        this.ready.next(false);
    }

    get isUploading() {
        return this._next >= 0;
    }

    private _fail(bytes: number[]) {
        this.giveUp();
        this._say(bytes);
    }

    private _install() {
        // Nothing comes on the CAN bus when its CRC is wrong.
        if (this.isOff || !this.stored || crc32(this.stored)) {
            return;
        }

        this._isInstalling = true;
        this.installed = null;
        setTimeout(() => {
            this._isInstalling = false;

            if (this.ready.getValue()) {
                this.installed = this.works ? this.stored : null;
            }
        }, 7600 / SPEED);
    }

    private _receive(bytes: number[]) {
        if (this.isBusy) {
            return;
        }

        if (this._isInstalling) {
            this.wrong.push(`Sent during the update: ${ascii(bytes)}`);
        } else if (this.isUploading) {
            this._take(bytes);
        } else {
            this._receiveMessage(bytes);
        }
    }

    private _receiveMessage(bytes: number[]) {
        const text = ascii(bytes.slice(3, 8));

        if (bytes.length !== 24 || bytes.reduce((a, b) => a ^ b) !== 0x0d) {
            this.wrong.push(`Not a message: ${bytes}`);
        } else if (text === 'BLOOD') {
            this._next = 0;
            this._part = 0;
            this._file = null;
            this._timer = setInterval(() => this._say([0x43]), 466 / SPEED);
        } else if (text !== 'LDGET' && text !== 'SHOW\0') {
            this.wrong.push(`Unknown message: ${text}`);
        } else if (!this.isOff && this.installed) {
            const answers = text === 'LDGET' ? this._pages() : [this._live()];
            setTimeout(() => answers.forEach((x) => this._say(envelope(x))), 1);
        }
    }

    private _live() {
        const [high, low] = [this.rpm >> 8, this.rpm & 0xff];

        return [
            ...[0x0d, 0x59, 0x42, 2, 0xff, 0, 0, 0, 0, 0, 0, 0],
            ...[high, low, 0x35, 0x33, 0, 0, 1, 0],
        ];
    }

    private _pages() {
        return [7, 6, 5, 4, 3, 2, 1].map((page) => [
            ...[0x05, 0x52, page],
            ...this.settings.slice((page - 1) * 17, page * 17),
        ]);
    }

    private _say(bytes: number[]) {
        if (this.ready.getValue()) {
            this.bytes.next(Uint8Array.from(bytes));
        }
    }

    private _take(bytes: number[]) {
        this._part += 1;
        const other = this.answer(this._part);

        if (`${bytes}` === `${[0x18, 0x18]}`) {
            setTimeout(() => this._fail([0x06, 0x45]));
        } else if (other) {
            if (other.length) {
                setTimeout(() => this._say(other));
            }
        } else {
            setTimeout(() => this._takePart(bytes), 1);
        }
    }

    private _takePart(bytes: number[]) {
        const [head, number, complement] = bytes;
        const data = bytes.slice(3, -2);

        if (bytes.length === 1 && head === 0x04) {
            this._say([0x06]);
            this._next = 0;

            return;
        }

        const isBlock =
            data.length === { 1: 128, 2: 1024 }[head] &&
            number === (~complement & 0xff) &&
            crc16(data) === bytes.at(-2)! + bytes.at(-1)! * 256;

        if (!isBlock || number !== this._next) {
            this.wrong.push(`Part ${this._part} is no block ${this._next}`);
        } else if (number) {
            clearInterval(this._timer);
            this._file!.push(...data);
            this._next += 1;
            this._say([0x06]);
        } else if (data[0]) {
            this.stored = null;
            this._file = [];
            this._next = 1;
            this._say([0x06, 0x43]);
        } else {
            this._next = -1;
            this.stored = this._file!.slice(0, SIZE);
            this._say([0x06]);
            this._say([0x44]);
            this._install();
        }
    }
}
