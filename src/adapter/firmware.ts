import { Problem } from '../controller/problem';

// The firmware of the homemade Bluetooth CAN adapter, which is published together
// with the app. The file has everything from the first byte of the adapter's memory
// on, see tools/package.py in github.com/Revvia/can-bridge. A new file needs its size and
// hash here, and the start of the hash in its name, so that an older version of the app
// never gets it. Its commit is in the README, in "License".
export const FIRMWARE = {
    bytes: 567392,
    path: '/firmware/can-bridge-atoms3-lite-4fa78635.bin',
    sha256: '4fa78635c6ef07b0dbc6436d76fb27fae57359901a00f16f096a0640df7f194e',
};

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
