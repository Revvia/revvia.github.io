// The protocol of the homemade adapter, as described in
// docs/protocol.md of its firmware, CAN Bridge. Numbers have the lowest byte
// first.

import { CanFrame, EXTENDED, REMOTE } from './frames';

export const ADAPTER_NAME = 'Revvia CAN Bridge';
export const ADAPTER_SERVICE = '66672b05-00fb-4821-8b46-04de55caecf4';
export const STATUS_CHARACTERISTIC = 'a7cbf861-3ae6-41d6-9f03-8ccd1135b6b8';
export const FRAMES_CHARACTERISTIC = '2ec34966-91c5-486c-bf1b-13dad0a9e9ac';
export const COMMAND_CHARACTERISTIC = 'cfb37bcc-2fe4-41b6-89f0-cfcaa285dec1';

const FRAME_FORMAT = 0xc3;
const STATUS_FORMAT = 1;
const STATUS_BYTES = 43;
const PACKET_HEADER_BYTES = 23;
// How many frames fit into the adapter's memory in version 1
const DEFAULT_MEMORY = 4096;

// The only commands that there are here. None of them sends on the bus, or allows it.
export const commands = {
    version: () => Uint8Array.of(0x01),
    bitRate: (kbit: number) => Uint8Array.of(0x02, kbit & 0xff, kbit >> 8),
    // With history, the frames that are still in the adapter's memory come first.
    start: (history: boolean) => Uint8Array.of(0x03, history ? 1 : 0),
    stop: () => Uint8Array.of(0x04),
    onlyListen: () => Uint8Array.of(0x06, 0),
    recordAllIds: () => Uint8Array.of(0x07),
};

const isCommand = (bytes: Uint8Array) =>
    bytes.length ===
        ({ 1: 1, 2: 3, 3: 2, 4: 1, 6: 2, 7: 1 } as any)[bytes[0]] &&
    (bytes[0] !== 6 || bytes[1] === 0);

// Checked right before writing, whoever asks for it.
export const assertCommand = (bytes: Uint8Array) => {
    if (!isCommand(bytes)) {
        throw new Error(`REV_6201 Refused to send ${bytes}`);
    }
};

export interface AdapterStatus {
    bitRate: number;
    busErrors: number;
    // It looks for the bit rate.
    detecting: boolean;
    // The ID filter leaves something out.
    filtered: boolean;
    // Another program uses the adapter, over Bluetooth or USB.
    inUse: boolean;
    // Lost before they had a number. The others are missing in the numbers.
    lostEarly: number;
    // Nothing confirms that it only listens. The adapter only checks that while the
    // bus is open. A closed one can't send, and says nothing about it.
    maySend: boolean;
    // Bluetooth messages are too short for frames.
    mtuTooSmall: boolean;
    // All frames that arrived, also those that the filter left out
    received: number;
    running: boolean;
    // How many frames got a number since the start. When another program cleared the
    // memory, since then. The numbers themselves only go on.
    stored: number;
    // It sends frames.
    streaming: boolean;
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
    const running = view.getUint8(2) === 1;

    return {
        bitRate: view.getUint16(4, true),
        busErrors: view.getUint32(18, true),
        detecting: !!(bits & 0x08),
        filtered: !!(bits & 0x20),
        inUse: !!(bits & 0x80),
        lostEarly: view.getUint32(22, true),
        maySend:
            !!(bits & 0x02) ||
            view.getUint8(3) !== 0 ||
            (running && !(bits & 0x10)),
        mtuTooSmall: !!(bits & 0x04),
        received: view.getUint32(10, true),
        running,
        // Received and sent frames, without those that the filter left out
        stored:
            view.getUint32(10, true) +
            view.getUint32(14, true) -
            view.getUint32(39, true),
        streaming: !!(bits & 0x01),
        time: readTime(view, 30),
    };
};

// Bit 1 of the features: the adapter can send the frames in its memory.
export const HAS_HISTORY = 0x02;

export interface AdapterVersion {
    // Also with bits that are unknown here. Null when the adapter doesn't say it,
    // which doesn't mean that it has none.
    features: number | null;
    firmware: string;
    // How many frames fit into the memory
    memory: number;
}

// Null when it uses other formats than this
export const parseVersion = (answer: DataView): AdapterVersion | null =>
    answer.byteLength >= 9 &&
    answer.getUint8(5) === STATUS_FORMAT &&
    answer.getUint8(6) === FRAME_FORMAT
        ? {
              features:
                  answer.byteLength >= 14 ? answer.getUint32(10, true) : null,
              firmware: [2, 3, 4].map((at) => answer.getUint8(at)).join('.'),
              memory: answer.getUint16(7, true) || DEFAULT_MEMORY,
          }
        : null;

export interface FramePacket {
    // An ID filter left something out while these were recorded.
    filtered: boolean;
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
        const frame: CanFrame = {
            data: new Uint8Array(view.buffer, view.byteOffset + start, length),
            dlc,
            id: id + (isExtended ? EXTENDED : 0) + (isRemote ? REMOTE : 0),
            time,
        };

        if (bits & 0x20) {
            frame.isOwn = true;
        }

        frames.push(frame);
        at = start + length;
    }

    return at === size
        ? {
              filtered: view.getUint8(14) !== 0,
              frames,
              sequence: view.getUint32(2, true),
          }
        : null;
};

interface KnownFrames {
    // Null before the first frame
    next: number | null;
    // By the lowest bits of the number. NaN for those that never came.
    times: Float64Array;
}

export interface NumberedFrames {
    // After restart(): these are other frames than before, so it was right.
    confirmed: boolean;
    // This many at the start of the packet were recorded before, because the
    // adapter sent its memory again.
    known: number;
    // This many never came, before the packet.
    missing: number;
    // These numbers and times are from another start of the adapter.
    restarted: boolean;
}

// Finds what is missing or came twice in the numbers of the frames. They start
// over after 32 bits, and when the adapter starts again.
//
// It remembers the time of each frame that can still be in the adapter's memory.
// A frame that comes twice has the same number and exactly the same time. The
// same number with another time is another frame, so the adapter started again.
export class FrameNumbers {
    // Before the adapter seemed to start again, until frames confirm that
    private _earlier: KnownFrames | null = null;
    private _known!: KnownFrames;
    private _memory = 0;

    constructor() {
        this.reset();
    }

    get next() {
        return this._known.next;
    }

    // The time of the newest frame, or NaN
    get newest() {
        const { next, times } = this._known;

        return next === null
            ? NaN
            : times[(next + times.length - 1) % times.length];
    }

    // For another recording. The adapter's memory has this many frames.
    reset(memory = DEFAULT_MEMORY) {
        this._earlier = null;
        this._memory = memory;
        this._forget();
    }

    // Something else than the frames says that the adapter started again. If that
    // is wrong, its frames show it, so none of them is recorded twice.
    restart() {
        if (this._known.next !== null) {
            this._earlier = this._known;
        }

        this._forget();
    }

    // For one packet: the number of its first frame, and the times of all
    add(first: number, times: number[]): NumberedFrames {
        if (!times.length) {
            return {
                confirmed: false,
                known: 0,
                missing: 0,
                restarted: false,
            };
        }

        const confirmed = this._checkEarlier(first, times);
        const { next } = this._known;
        const behind = next === null ? 0 : (next - first) >>> 0;
        const isBehind = behind > 0 && behind < 2 ** 31;
        const restarted = isBehind
            ? behind > this._memory ||
              this._isSame(this._known, first, times) === false
            : times[0] < this.newest;

        if (restarted) {
            this._forget();
        }

        const isFirst = this._known.next === null;
        const known =
            isBehind && !restarted ? Math.min(behind, times.length) : 0;
        const missing =
            isFirst || isBehind ? 0 : (first - this._known.next!) >>> 0;
        const { length } = this._known.times;

        // They must not be taken for others that had these places.
        for (let i = 1; i <= Math.min(missing, length); i += 1) {
            this._known.times[(first + length - i) % length] = NaN;
        }

        for (let i = known; i < times.length; i += 1) {
            this._known.times[(first + i) % length] = times[i];
        }

        if (known < times.length) {
            this._known.next = (first + times.length) >>> 0;
        }

        return { confirmed, known, missing, restarted };
    }

    // Goes back when the adapter still has the same frames. True when it has others.
    private _checkEarlier(first: number, times: number[]) {
        const earlier = this._earlier;
        const isSame = earlier && this._isSame(earlier, first, times);

        if (isSame) {
            this._known = earlier;
        }

        if (isSame !== null) {
            this._earlier = null;
        }

        return isSame === false;
    }

    // If the frames that have known numbers are the known ones. Null when there is
    // nothing to compare.
    private _isSame(known: KnownFrames, first: number, times: number[]) {
        const { next, times: before } = known;

        for (let i = 0; i < times.length; i += 1) {
            const time = before[(first + i) % before.length];
            const isAfter = (first + i - next!) >>> 0 < 2 ** 31;

            if (!isAfter && !isNaN(time)) {
                return time === times[i];
            }
        }

        return null;
    }

    private _forget() {
        // A power of 2, so that it still fits when the numbers start over
        const size = 2 ** Math.ceil(Math.log2(this._memory));
        this._known = { next: null, times: new Float64Array(size).fill(NaN) };
    }
}
