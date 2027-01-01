// The commands of the Revvia CAN Bridge for the controller, as described in
// docs/protocol.md of its firmware. What is only for recording is in
// recording/adapter-protocol.ts.

export const TALKS_TO_VOTOL = 0x08;

export enum BridgeCommand {
    PERMISSION = 0x06,
    READ = 0x10,
    LIVE = 0x11,
    WRITE = 0x12,
    RESTART = 0x13,
}

export enum BridgeResult {
    OK = 0,
    UNKNOWN_COMMAND = 1,
    WRONG_LENGTH = 2,
    WRONG_VALUE = 3,
    BUSY = 4,
    // A command has to allow it first.
    NOT_ALLOWED = 6,
    // It hears too little on the CAN bus.
    NO_TRAFFIC = 7,
    NOT_ANSWERED = 9,
    REFUSED = 11,
    READ_FIRST = 12,
    OTHER_ADAPTER = 13,
    INCOMPLETE = 14,
    MTU_TOO_SMALL = 15,
    // Too many errors on the CAN bus. It sends nothing until this disconnects.
    BUS_FAILED = 16,
    // Another program uses it, over Bluetooth or USB.
    IN_USE = 17,
}

export const BIT_RATE = 250;
export const MAX_SECONDS = 60;

export const bridgeCommands = {
    // Until this disconnects. Ends the permission to write.
    allowReading: () => [BridgeCommand.PERMISSION, 2, 0],
    allowWriting: () => [BridgeCommand.PERMISSION, 1, MAX_SECONDS],
    live: (kind: number) => [BridgeCommand.LIVE, kind],
    read: () => [BridgeCommand.READ],
    restart: () => [BridgeCommand.RESTART],
    // With the checksum, see canFromPages()
    write: (settings: readonly number[]) => [BridgeCommand.WRITE, ...settings],
};
