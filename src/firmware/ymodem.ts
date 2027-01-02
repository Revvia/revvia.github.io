import { crc16 } from '../controller/can-block';

// YMODEM as Votol uses it: for the blue adapter, which stores a file, and for the boot
// program of a controller. Only the CRC is different, with its low byte first.

const SOH = 0x01;
const STX = 0x02;
export const EOT = 0x04;
export const ACK = 0x06;
// The number of the block isn't the next one.
export const NAK = 0x15;
export const CANCEL = 0x18;
// It waits for data, or could not read what came.
export const ASK = 0x43;
export const DONE = 0x44;
export const FAILED = 0x45;

export const BIG = 1024;
export const SMALL = 128;

export const block = (
    number: number,
    size: typeof BIG | typeof SMALL,
    data: readonly number[],
    filler: number
) => {
    const filled = [
        ...data,
        ...new Array<number>(size - data.length).fill(filler),
    ];
    const crc = crc16(filled);

    return [
        size === BIG ? STX : SOH,
        number,
        ~number & 0xff,
        ...filled,
        crc & 0xff,
        crc >> 8,
    ];
};

// The answers, one byte after the other
export class Answers {
    private _bytes: number[] = [];
    private _wake = () => {};

    // "pause" rejects when the connection ends.
    constructor(private readonly _pause: (ms: number) => Promise<void>) {}

    add(bytes: Uint8Array) {
        if (bytes.length) {
            this._bytes.push(...bytes);
            this._wake();
        }
    }

    clear() {
        this._bytes = [];
    }

    get isEmpty() {
        return !this._bytes.length;
    }

    // Null when nothing came in time. Rejects when the connection ends.
    async next(ms: number): Promise<number | null> {
        if (!this._bytes.length) {
            await Promise.race([
                new Promise<void>((resolve) => (this._wake = resolve)),
                this._pause(ms),
            ]);
        }

        return this._bytes.shift() ?? null;
    }
}
