import { Problem } from '../controller/problem';

// The firmware of the homemade Bluetooth CAN adapter, which is published together
// with the app. The file has everything from the first byte of the adapter's memory
// on, see tools/package.py in github.com/Revvia/can-bridge. A new file needs its size and
// hash here, and the start of the hash in its name, so that an older version of the app
// never gets it. Its program also goes into PROGRAMS. Its commit is in the README, in
// "License".
export const FIRMWARE = {
    bytes: 606032,
    path: '/firmware/can-bridge-atoms3-lite-1748ae6c.bin',
    sha256: '1748ae6c82d49c12e8e8517ecb2e5deb8de3411fdf72b47f782c8a99d3fe9f92',
};

// Where the adapter stores its pairings. The file is empty there.
export const PAIRINGS = { start: 0x9000, end: 0xe000 };
export const PROGRAM_START = 0x10000;

export interface Program {
    bytes: number;
    // The only hash that the loader can calculate
    md5: string;
}

// The part of each file from PROGRAM_START on, of every published version. An adapter with
// one of them keeps its pairings when it gets another one. Never remove one.
export const PROGRAMS: Program[] = [
    // Version 1, which only recorded
    { bytes: 501856, md5: 'fd8d8373178ececea86417eacce2545d' },
    // Version 2
    { bytes: 506192, md5: '81a2998226a38b71526dfc95585efe69' },
    // Version 2.2, which also works over USB
    { bytes: 544608, md5: '3e07aaecd5d47fd68e8b10fe68c7bd69' },
    // Version 3, which sends any frames
    { bytes: 540496, md5: '692aaf2517391b275a60f7daa7fd2034' },
];

const toHex = (bytes: Uint8Array) =>
    Array.from(bytes, (x) => x.toString(16).padStart(2, '0')).join('');

// Rejects anything that isn't exactly the file that was reviewed.
export const checkFirmware = async (
    data: Uint8Array<ArrayBuffer>,
    expected = FIRMWARE
) => {
    const hash = toHex(
        new Uint8Array(await crypto.subtle.digest('SHA-256', data))
    );

    if (data.length !== expected.bytes || hash !== expected.sha256) {
        throw new Problem(
            'firmwareDamaged',
            `REV_7201 Wrong firmware file: ${data.length} bytes, ${hash}`
        );
    }
};

export const loadFirmware = async (expected = FIRMWARE) => {
    let data: Uint8Array<ArrayBuffer>;

    try {
        const response = await fetch(expected.path, { cache: 'no-cache' });

        if (!response.ok) {
            throw new Error(`Status ${response.status}`);
        }

        data = new Uint8Array(await response.arrayBuffer());
    } catch (error) {
        throw new Problem(
            'firmwareMissing',
            `REV_7202 Loading the firmware failed: ${error}`
        );
    }

    await checkFirmware(data, expected);

    return data;
};
