// The messages of a Votol controller on the CAN bus, see /docs/en/revvia/can/.

import { crc16 } from './can-block';
import type { FrameToSend } from '../recording/frames';

export const REQUEST_ID = 0x3ff;
export const ANSWER_ID = 0x3fe;
// kbit/s
export const BIT_RATE = 250;

const SETTINGS = 119;
// A block has the start, the settings, their checksum and 3 zeros.
const SETTINGS_AT = 12;
const BLOCK = 136;
const CRC_AT = SETTINGS_AT + SETTINGS;
export const WEAK_FLUX_AT = 67;
const CALIBRATION_AT = 112;
const LIVE_AT = 7;
const MARK = [0x55, 0xaa, 0xaa];
const BLOCK_MARK = [0x37, 0x5a];

// The first byte of a message. Others are dangerous: 06 starts a firmware update.
export enum First {
    RESTART = 0x02,
    SETTINGS = 0x07,
    LIVE = 0x09,
    READ = 0x0a,
}

// The controller measures with these, and uses what a request for live values has at
// once. So they only ever come from the settings that it sent itself.
export interface Calibration {
    // Current and voltage, as in the settings
    bytes: readonly number[];
    weakFlux: number;
}

// What a message of remote control changes, see remote-control.ts
export interface RemoteValues {
    // The gear and the direction
    bits: number;
    throttle: number;
}

export const isStart = (frame: readonly number[], first: First) =>
    frame[0] === first && MARK.every((x, i) => frame[i + 1] === x);

const inFrames = (bytes: readonly number[], pauses: number[]): FrameToSend[] =>
    Array.from({ length: bytes.length / 8 }, (_, i) => ({
        data: bytes.slice(i * 8, i * 8 + 8),
        id: REQUEST_ID,
        pause: pauses[Math.min(i, pauses.length - 1)],
    }));

export const readMessage = () =>
    inFrames([First.READ, ...MARK, 0, 0, 0, 0], [0]);

export const restartMessage = () =>
    inFrames([First.RESTART, ...MARK, 0, 0xaa, 0, 0], [0]);

const showMessage = (
    control: readonly number[],
    { bytes, weakFlux }: Calibration
) => {
    const content = [
        // In place of the last AA, 55 would store the calibration.
        ...[0, ...control, weakFlux, 0xaa],
        // The voltage is first here, with its high byte.
        ...[bytes[3], bytes[2], bytes[1], bytes[0]],
    ];

    return inFrames(
        [
            First.LIVE,
            ...MARK,
            ...content,
            content.reduce((sum, x) => sum ^ x, 0xdc),
        ],
        [0]
    );
};

export const liveMessage = (kind: number, calibration: Calibration) =>
    showMessage([0xaa, 0, 0, kind], calibration);

// Controls the motor, and has the same answer
export const remoteMessage = (
    { bits, throttle }: RemoteValues,
    calibration: Calibration
) => showMessage([0x55, throttle >> 8, throttle & 0xff, bits], calibration);

// Null for settings that can't be written. The calibration at their end is replaced with
// the one that the controller has: it ignores that, but gives it back until a restart.
export const writeMessage = (
    settings: readonly number[],
    { bytes }: Calibration
) => {
    const all = [...settings];
    all.splice(CALIBRATION_AT, bytes.length, ...bytes);
    const crc = crc16(all);
    const frames = inFrames(
        [
            ...[First.SETTINGS, ...MARK, 0, 0xaa, 0, 0],
            ...[...BLOCK_MARK, 0, 0],
            ...all,
            ...[crc & 0xff, crc >> 8, 0, 0, 0],
        ],
        // The blue adapter also waits after the first one.
        [0, 3, 1]
    );

    // Without the first frame, the controller would take these as commands.
    const isCommand = frames
        .slice(1)
        .some(({ data }) => MARK.every((x, i) => data[i + 1] === x));

    return settings.length === SETTINGS && settings.some((x) => x) && !isCommand
        ? frames
        : null;
};

// From all frames of the answer. Null when it is damaged.
export const settingsOf = (block: readonly number[]) => {
    const settings = block.slice(SETTINGS_AT, CRC_AT);

    return block.length === BLOCK &&
        BLOCK_MARK.every((x, i) => block[8 + i] === x) &&
        settings.some((x) => x) &&
        crc16(settings) === (block[CRC_AT] | (block[CRC_AT + 1] << 8))
        ? settings
        : null;
};

export const liveValuesOf = (answer: readonly number[]) =>
    answer.slice(LIVE_AT);

// Null when it can't be one, such as zeros, with which the controller measures 0 V. The
// limits are far from every known calibration.
export const calibrationOf = (
    settings: readonly number[]
): Calibration | null => {
    const bytes = settings.slice(CALIBRATION_AT, CALIBRATION_AT + 4);
    const current = bytes[0] | (bytes[1] << 8);
    const voltage = bytes[2] | (bytes[3] << 8);

    return current >= 5 && current <= 3000 && voltage >= 300 && voltage <= 6000
        ? { bytes, weakFlux: settings[WEAK_FLUX_AT] }
        : null;
};
