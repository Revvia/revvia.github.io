// CAN frames, and how a recording keeps them.

// Bits next to the ID, the same as in linux/can.h
export const EXTENDED = 0x80000000;
export const REMOTE = 0x40000000;
export const ERROR = 0x20000000;

export interface CanFrame {
    // 0 to 8 bytes. A remote frame has none.
    data: Uint8Array;
    // The length code in the frame. Above 8, it also means 8 bytes.
    dlc: number;
    // With the bits above, never negative
    id: number;
    // The adapter sent it itself.
    isOwn?: boolean;
    // Microseconds on the adapter's clock, which never start over here
    time: number;
}

// IDs to listen to. One has the EXTENDED bit when it is extended.
export interface IdRange {
    first: number;
    last: number;
}

// A data frame for the bus: remote frames are not possible here.
export interface FrameToSend extends Pick<CanFrame, 'id'> {
    data: readonly number[];
    // At least this many ms after the frame before it
    pause: number;
}

export interface StoredFrame extends CanFrame {
    // Which clock the time is from. See ClockRelation.
    segment: number;
}

// Time (8 bytes), ID (4), segment (2), length code with OWN (1), length (1), data (8)
export const FRAME_BYTES = 24;
// Next to the length code
export const OWN = 0x80;

// Collects frames until they are stored. An hour can have millions of them, so
// this makes no object for each.
export class FrameBuffer {
    private _bytes = new Uint8Array(256 * FRAME_BYTES);
    private _length = 0;

    get count() {
        return this._length / FRAME_BYTES;
    }

    add({ data, dlc, id, isOwn, time }: CanFrame, segment: number) {
        if (this._length === this._bytes.length) {
            const larger = new Uint8Array(this._bytes.length * 2);
            larger.set(this._bytes);
            this._bytes = larger;
        }

        const view = new DataView(
            this._bytes.buffer,
            this._length,
            FRAME_BYTES
        );
        view.setFloat64(0, time);
        view.setUint32(8, id);
        view.setUint16(12, segment);
        view.setUint8(14, isOwn ? dlc | OWN : dlc);
        view.setUint8(15, data.length);
        this._bytes.set(data, this._length + 16);
        this._length += FRAME_BYTES;
    }

    // Gives everything away and begins again.
    take() {
        const bytes = this._bytes.slice(0, this._length);
        this._length = 0;

        return bytes;
    }
}

export const readFrame = (bytes: Uint8Array, index: number): StoredFrame => {
    const start = bytes.byteOffset + index * FRAME_BYTES;
    const view = new DataView(bytes.buffer, start, FRAME_BYTES);

    return {
        data: new Uint8Array(bytes.buffer, start + 16, view.getUint8(15)),
        dlc: view.getUint8(14) & ~OWN,
        id: view.getUint32(8),
        ...(view.getUint8(14) & OWN && { isOwn: true }),
        segment: view.getUint16(12),
        time: view.getFloat64(0),
    };
};
