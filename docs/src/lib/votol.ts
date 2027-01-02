// The rules of the Votol messages, for the table of settings and the examples on the
// pages that are called calculated. crc16() and answerToSerial() are only here to
// check the other rules with recorded messages. Recorded frames are typed on the
// pages as they were.

/** XOR of all bytes, the check byte of the serial messages. */
export function xor(bytes: number[]): number {
    return bytes.reduce((sum, byte) => sum ^ byte, 0);
}

/** CRC-16/XMODEM: polynomial 0x1021, start 0, nothing reflected or inverted. */
export function crc16(bytes: number[]): number {
    let crc = 0;

    for (const byte of bytes) {
        crc ^= byte << 8;

        for (let bit = 0; bit < 8; bit += 1) {
            crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff;
        }
    }

    return crc;
}

export function parseHex(text: string): number[] {
    return text
        .trim()
        .split(/\s+/)
        .map((byte) => parseInt(byte, 16));
}

export function toHex(bytes: number[]): string {
    return bytes.map((byte) => byte.toString(16).padStart(2, '0')).join(' ');
}

export interface Calibration {
    weakFlux: number;
    voltage: number;
    current: number;
}

/** A request for the normal live data, as a 24-byte serial message. */
export function showRequest({
    weakFlux,
    voltage,
    current,
}: Calibration): number[] {
    const message = [
        ...parseHex('c9 14 02 53 48 4f 57 00 00 00 00 00 aa 00 00 00'),
        weakFlux,
        0xaa,
        voltage >> 8,
        voltage & 0xff,
        current >> 8,
        current & 0xff,
    ];

    return [...message, xor(message), 0x0d];
}

/** The 16 bytes that a SHOW request becomes on the CAN bus. */
export function showToCan(serial: number[]): number[] {
    return [...parseHex('09 55 aa aa'), ...serial.slice(11, 23)];
}

/** The serial message that an adapter makes from the 24 bytes of an answer. */
export function answerToSerial(can: number[]): number[] {
    const message = [...parseHex('c0 14 0d 59 42'), ...can.slice(7, 24)];

    return [...message, xor(message), 0x0d];
}

/** The 24 bytes on the CAN bus that became a serial answer, the other way. */
export function answerToCan(serial: number[]): number[] {
    return [...parseHex('09 55 aa aa 00 00 00'), ...serial.slice(5, 22)];
}

/** Settings bytes, 0 to 118. `isWord`: 16 bits, the other way around on CAN. */
export interface Setting {
    first: number;
    last: number;
    name: string;
    isWord?: boolean;
}

function words(first: number, names: string[]): Setting[] {
    return names.map((name, index) => ({
        first: first + 2 * index,
        last: first + 2 * index + 1,
        name,
        isWord: true,
    }));
}

function bytes(first: number, names: string[]): Setting[] {
    return names.map((name, index) => ({
        first: first + index,
        last: first + index,
        name,
    }));
}

// The names say what the newer firmware does. Older names, and what differs, are on
// the page "Settings".
export const settings: Setting[] = [
    ...bytes(0, ['Model', 'Brand and nominal voltage']),
    ...words(2, ['Overvoltage, 0.1 V', 'Soft undervoltage, 0.1 V']),
    ...bytes(6, ['Undervoltage variation, 0.1 V']),
    ...words(7, [
        'Charging current limit, 1 A',
        'Phase current limit, no fixed unit',
        'Undervoltage, 0.1 V',
        'Voltage calibration',
        'Current calibration',
        'Battery current limit while driving, 1 A',
    ]),
    ...bytes(19, [
        'Low gear speed, %',
        'Mid gear speed, %',
        'High gear speed, %',
    ]),
    ...words(22, [
        'Flux weakening',
        'KP of the current regulators',
        'Starting phase current',
    ]),
    ...bytes(28, [
        'Flags: speed limiter, starting gear, soft start and others',
        'Speed limiter, %',
        'Soft start grade, 1 to 16',
        'Sport mode time, 1 s',
        'Sport mode recovery time, 1 s',
        'Flux weakening compensation (MTPA)',
    ]),
    ...words(34, ['Hall shift angle, 1°, signed']),
    ...bytes(36, [
        'Motor temperature, power starts to fall, 1 °C',
        'Motor temperature, stop, 1 °C',
        'Motor temperature, end of the reduction, 1 °C',
    ]),
    ...words(39, [
        'TC1, controller temperature limit, 1 °C',
        'TC2, damping',
        'TC3, speed output correction',
    ]),
    ...bytes(45, [
        'Reverse speed, %',
        'Flags: hill hold, wires, direction and others',
        'Pole pairs',
        'Regenerative braking (EBS), %',
        'Software version, 0.01',
        'Hardware version, 0.01',
        'Flags: speed limits, cruise control and others',
    ]),
    ...words(52, [
        'Walk assist, speed, 32768 is 100 %',
        'Walk assist, torque',
        'Highest motor speed, 1 rpm',
    ]),
    ...bytes(58, [
        'Low gear current, %',
        'Mid gear current, %',
        'Overmodulation, %',
    ]),
    ...words(61, [
        'KI of the current regulators',
        'Continuous phase current',
        'Time until the continuous phase current, no known unit',
    ]),
    ...bytes(67, ['Unknown when read. Weak flux calibration when written']),
    ...words(68, [
        'Port PD0',
        'Port JTCK',
        'Port SWD',
        'Port PA11',
        'Port PB3',
        'Port PD1',
        'Port PA12',
        'Port PC15',
    ]),
    ...bytes(84, ['Weak flux calibration when read']),
    ...words(85, [
        'Port PA0',
        'Port PB9',
        'Port PB4',
        'Port PA15',
        'Port PB2',
        'Port PC14',
        'Port PB5',
        'Port PD15',
    ]),
    ...bytes(101, [
        'CAN channel and speed',
        'Throttle, start voltage',
        'Throttle, end voltage',
        'Throttle, low protection',
        'Throttle, high protection',
        'Rate of decline',
        'Rate of rise',
    ]),
    ...words(108, ['Starting torque', 'Torque smoothing']),
    {
        first: 112,
        last: 118,
        name: 'Leftovers on serial. On CAN, 112-113 are the current calibration and 114-115 the voltage calibration',
    },
];

/** First settings byte of every value that has its two bytes swapped on CAN. */
export const swappedWords = settings
    .filter((setting) => setting.isWord)
    .map((setting) => setting.first);

/** Changes 119 settings bytes between the serial and the CAN byte order. */
export function swapWords(page: number[]): number[] {
    const result = [...page];

    for (const first of swappedWords) {
        [result[first], result[first + 1]] = [result[first + 1], result[first]];
    }

    return result;
}

/**
 * The 119 settings as a Metacycle sends them on CAN, made from what the blue
 * adapter gave on serial. Besides the swapped values, the calibration and the
 * weak flux value are at other places, and the adapter fills in some bytes.
 */
export function settingsToCan(serial: number[]): number[] {
    const result = swapWords(serial);

    for (const byte of [0, 13, 14, 15, 16, 49, 50, 84, 101, 116, 117, 118]) {
        result[byte] = 0;
    }

    result[67] = serial[84];
    result.splice(112, 4, serial[16], serial[15], serial[14], serial[13]);

    return result;
}

// Read from a Metacycle through the blue adapter on 2026-12-26.
export const metacycleSettings = parseHex(`
    14 02 03 5c 02 3a 0a 00 78 26 e8 02 26 05 d2 00 51
    00 fa 50 64 64 0b b8 2e e0 17 70 04 25 08 78 1e 0a
    00 78 8c af b4 00 69 24 54 24 d4 0a 70 10 23 e8 71
    04 0c cc 03 e8 04 b0 51 5a 14 01 2c 13 88 00 28 03
    c0 00 c0 00 c8 80 c0 0b c0 25 c3 11 c0 00 58 00 0a
    c0 00 c0 0f c0 8a c2 09 c1 10 c2 07 c0 00 cb 92 20
    3a c7 0f df 52 ff 00 00 00 00 00 00 00 00 00 00 00
`);

// The settings start at byte 12 of the block on CAN.
const BLOCK_START = 12;

/** Where a setting is: page and bytes of a serial message, and frame.byte on CAN. */
export function settingPlaces({ first, last }: Setting) {
    const can = (byte: number) =>
        `${Math.floor((byte + BLOCK_START) / 8) + 1}.${(byte + BLOCK_START) % 8}`;

    return {
        canFrom: can(first),
        canTo: can(last),
        page: Math.floor(first / 17) + 1,
        serialFrom: (first % 17) + 5,
        serialTo: (last % 17) + 5,
    };
}

const metacycleCan = settingsToCan(metacycleSettings);

/** The bytes of a setting in the settings of the Metacycle. */
export function samples({ first, last }: Setting) {
    return {
        can: metacycleCan.slice(first, last + 1),
        serial: metacycleSettings.slice(first, last + 1),
    };
}
