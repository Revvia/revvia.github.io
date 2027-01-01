// How the Revvia CAN Bridge sends, as described in docs/protocol.md of its firmware. It
// knows nothing about what it sends. What is also for recording is in
// recording/adapter-protocol.ts.

import { CanFrame, EXTENDED } from '../recording/frames';

// Bit 4 of the features
export const SENDS_FRAMES = 0x10;

export enum BridgeCommand {
    MODE = 0x06,
    FILTER_BEGIN = 0x08,
    FILTER_ADD = 0x09,
    FILTER_USE = 0x0a,
    SEND = 0x14,
}

export enum BridgeResult {
    OK = 0,
    UNKNOWN_COMMAND = 1,
    WRONG_LENGTH = 2,
    WRONG_VALUE = 3,
    BUSY = 4,
    // A command has to allow it first.
    NOT_ALLOWED = 6,
    // Maybe some of the frames were sent.
    NOT_SENT = 14,
    // Too many errors on the CAN bus
    BUS_FAILED = 16,
    // Another program uses it, over Bluetooth or USB.
    IN_USE = 17,
}

// An ID has the EXTENDED bit when it is one.
export interface IdRange {
    first: number;
    last: number;
}

// A data frame: remote frames are not possible here.
export interface FrameToSend extends Pick<CanFrame, 'id'> {
    data: readonly number[];
    // At least this many ms after the frame before it
    pause: number;
}

const littleEndian = (value: number, size: number) =>
    Array.from({ length: size }, (_, i) => Math.floor(value / 256 ** i) % 256);

const isExtended = (id: number) => id >= EXTENDED;

export const bridgeCommands = {
    // Until this disconnects
    allowSending: () => [BridgeCommand.MODE, 1],
    // Its frames are only these. One command for each part, in this order
    filter: (ranges: readonly IdRange[]) => [
        [BridgeCommand.FILTER_BEGIN, 0],
        ...ranges.map(({ first, last }) => [
            BridgeCommand.FILTER_ADD,
            isExtended(first) ? 1 : 0,
            ...littleEndian(first % EXTENDED, 4),
            ...littleEndian(last % EXTENDED, 4),
        ]),
        [BridgeCommand.FILTER_USE, ranges.length],
    ],
    onlyListen: () => [BridgeCommand.MODE, 0],
    // Up to 20 frames and 244 bytes. They go out in this order, without others of this
    // adapter between them, and also when this disconnects meanwhile.
    send: (frames: readonly FrameToSend[]) => [
        BridgeCommand.SEND,
        ...frames.flatMap(({ data, id, pause }) => [
            pause,
            (isExtended(id) ? 0x80 : 0) | data.length,
            ...littleEndian(id % EXTENDED, isExtended(id) ? 4 : 2),
            ...data,
        ]),
    ],
};
