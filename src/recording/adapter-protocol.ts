// The Bluetooth protocol of the homemade adapter, as described in
// docs/protocol.md of the project revvia-adapter. Numbers have the lowest byte
// first.

import { CanFrame, EXTENDED, REMOTE } from './frames';

export const ADAPTER_NAME = 'BLE Adapter';
export const ADAPTER_SERVICE = '66672b05-00fb-4821-8b46-04de55caecf4';
export const STATUS_CHARACTERISTIC = 'a7cbf861-3ae6-41d6-9f03-8ccd1135b6b8';
export const FRAMES_CHARACTERISTIC = '2ec34966-91c5-486c-bf1b-13dad0a9e9ac';
export const COMMAND_CHARACTERISTIC = 'cfb37bcc-2fe4-41b6-89f0-cfcaa285dec1';

const FRAME_FORMAT = 0xc3;
const STATUS_FORMAT = 1;
const STATUS_BYTES = 43;
const PACKET_HEADER_BYTES = 23;

// The only commands that there are here. None of them sends on the bus. The one
// that asks to allow sending (06) isn't among them.
export const commands = {
    version: () => Uint8Array.of(0x01),
    bitRate: (kbit: number) => Uint8Array.of(0x02, kbit & 0xff, kbit >> 8),
    // With history, the frames that are still in the adapter's memory come first.
    start: (history: boolean) => Uint8Array.of(0x03, history ? 1 : 0),
    stop: () => Uint8Array.of(0x04),
    recordAllIds: () => Uint8Array.of(0x07),
};

const isCommand = (bytes: Uint8Array) =>
    bytes.length === ({ 1: 1, 2: 3, 3: 2, 4: 1, 7: 1 } as any)[bytes[0]];

// Checked right before writing, whoever asks for it.
export const assertCommand = (bytes: Uint8Array) => {
    if (!isCommand(bytes)) {
        throw new Error(`REV_6201 Refused to send ${bytes}`);
    }
};

export interface AdapterStatus {
    bitRate: number;
    busErrors: number;
    // The ID filter leaves something out.
    filtered: boolean;
    // Lost before they had a number. The others are missing in the numbers.
    lostEarly: number;
    // Bluetooth messages are too short for frames.
    mtuTooSmall: boolean;
    running: boolean;
    // The hardware confirmed that it only listens, and nothing else is allowed.
    silent: boolean;
    // Microseconds since the adapter was switched on
    time: number;
}

const readTime = (view: DataView, at: number) =>
    view.getUint32(at + 4, true) * 2 ** 32 + view.getUint32(at, true);

// Null when it is empty, which means that pairing isn't finished, or unknown
export const parseStatus = (view: DataView): AdapterStatus | null => {
    // Newer versions may add something at the end.
    if (view.byteLength < STATUS_BYTES || view.getUint8(0) !== STATUS_FORMAT) {
        return null;
    }

    const bits = view.getUint8(1);

    return {
        bitRate: view.getUint16(4, true),
        busErrors: view.getUint32(18, true),
        filtered: !!(bits & 0x20),
        lostEarly: view.getUint32(22, true),
        mtuTooSmall: !!(bits & 0x04),
        running: view.getUint8(2) === 1,
        silent: !!(bits & 0x10) && !(bits & 0x02) && view.getUint8(3) === 0,
        time: readTime(view, 30),
    };
};

// The firmware's version, or null when it uses other formats than this
export const parseVersion = (answer: DataView) =>
    answer.byteLength >= 7 &&
    answer.getUint8(5) === STATUS_FORMAT &&
    answer.getUint8(6) === FRAME_FORMAT
        ? [2, 3, 4].map((at) => answer.getUint8(at)).join('.')
        : null;

export interface FramePacket {
    frames: CanFrame[];
    // The number of the first frame
    sequence: number;
}

// Null when it is damaged. Accepts exactly what tools/ble2candump.py accepts.
export const parsePacket = (view: DataView): FramePacket | null => {
    const size = view.byteLength;

    if (
        size < PACKET_HEADER_BYTES ||
        view.getUint8(0) !== FRAME_FORMAT ||
        view.getUint8(14) > 2
    ) {
        return null;
    }

    const count = view.getUint8(1);
    const frames: CanFrame[] = [];
    let time = readTime(view, 15);
    let at = PACKET_HEADER_BYTES;

    for (let i = 0; i < count; i += 1) {
        const isExtended = at + 3 <= size && !!(view.getUint8(at + 2) & 0x80);
        const start = at + (isExtended ? 7 : 5);

        if (start > size) {
            return null;
        }

        const bits = view.getUint8(at + 2);
        const isRemote = !!(bits & 0x40);
        const dlc = bits & 0x0f;
        const length = isRemote ? 0 : Math.min(dlc, 8);
        const id = isExtended
            ? view.getUint32(at + 3, true)
            : view.getUint16(at + 3, true);

        if (start + length > size || id > (isExtended ? 0x1fffffff : 0x7ff)) {
            return null;
        }

        time += view.getUint16(at, true);
        frames.push({
            data: new Uint8Array(view.buffer, view.byteOffset + start, length),
            dlc,
            id: id + (isExtended ? EXTENDED : 0) + (isRemote ? REMOTE : 0),
            time,
        });
        at = start + length;
    }

    return at === size ? { frames, sequence: view.getUint32(2, true) } : null;
};

// Finds what is missing or came twice in the numbers of the frames. They start
// over after 32 bits.
export class FrameNumbers {
    private _next: number | null = null;

    // For another start of the adapter
    reset() {
        this._next = null;
    }

    // How many frames are missing before this packet, and how many at its start
    // are known already, because the adapter sent its memory again.
    add(first: number, count: number) {
        const ahead = this._next === null ? 0 : (first - this._next) >>> 0;
        const behind = ahead >= 0x80000000 ? 2 ** 32 - ahead : 0;
        const known = Math.min(behind, count);

        if (known < count || !behind) {
            this._next = (first + count) >>> 0;
        }

        return { known, missing: behind ? 0 : ahead };
    }
}
