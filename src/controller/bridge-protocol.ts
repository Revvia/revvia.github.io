// The commands of the Revvia CAN Bridge for the controller, as described in
// docs/protocol.md of its firmware. What is only for recording is in
// recording/adapter-protocol.ts.

export const TALKS_TO_VOTOL = 0x08;

export enum BridgeCommand {
    VERSION = 0x01,
    BIT_RATE = 0x02,
    PERMISSION = 0x06,
    READ = 0x10,
    LIVE = 0x11,
    WRITE = 0x12,
    RESTART = 0x13,
}

export enum BridgeResult {
    OK = 0,
    BUSY = 4,
    NEEDS_BUTTON = 6,
    // It hears too little on the CAN bus.
    NO_TRAFFIC = 7,
    NOT_ANSWERED = 9,
    REFUSED = 11,
    OTHER_ADAPTER = 13,
    INCOMPLETE = 14,
    MTU_TOO_SMALL = 15,
}

export const BIT_RATE = 250;
export const MAX_SECONDS = 60;

export const bridgeCommands = {
    allowNothing: () => [BridgeCommand.PERMISSION, 0, 0],
    // Until Bluetooth disconnects. Ends the permission to write.
    allowReading: () => [BridgeCommand.PERMISSION, 2, 0],
    allowWriting: () => [BridgeCommand.PERMISSION, 1, MAX_SECONDS],
    bitRate: () => [BridgeCommand.BIT_RATE, BIT_RATE & 0xff, BIT_RATE >> 8],
    live: (kind: number) => [BridgeCommand.LIVE, kind],
    read: () => [BridgeCommand.READ],
    restart: () => [BridgeCommand.RESTART],
    version: () => [BridgeCommand.VERSION],
    // With the checksum, see canFromPages()
    write: (settings: readonly number[]) => [BridgeCommand.WRITE, ...settings],
};

// For how many seconds it may still write
export const secondsToWrite = (status: DataView) =>
    status.byteLength > 43 ? status.getUint8(43) : 0;
