import { Problem } from '../controller/problem';
import { toHex } from '../controller/protocol';

// A firmware file for a controller with a CAN bus, such as the versions 30 and 94.
// Revvia has no firmware and links to none. What is known is in /docs/en/guides/firmware-upload/.

// The program starts at this address, and all known files of this kind have this size.
const START = 0x08001800;
export const FIRMWARE_SIZE = 57340;
// The last 4 bytes are the CRC of everything before them.
const CRC_AT = FIRMWARE_SIZE - 4;
const RAM_START = 0x20000000;
const RAM_END = 0x20005000;

export interface KnownFirmware {
    // As in the name of the file. The seller of a vehicle may call it something else.
    controller: string;
    version: string;
}

// By their SHA-256
const KNOWN = new Map<string, KnownFirmware>([
    [
        '842d9f27e3d04d3def4275cfe750bec75ece06673596aca3b0c2d7b802cd8ed7',
        { controller: 'EM150-3', version: '30' },
    ],
    [
        '9e02d58faa90c451ace6a72d85761cd78cd83b7d28afbd31e652e87b0db856c2',
        { controller: 'EM150-3', version: '94' },
    ],
]);

export const knownFirmware = (hash: string) => KNOWN.get(hash) ?? null;

const KEY = Symbol('checked');

// The CRC-32 of the STM32 hardware, over words with the low byte first. The adapter
// and the boot program of the controller check it, too.
export const imageCrc = (bytes: Uint8Array) => {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.length);
    let crc = 0xffffffff;

    for (let i = 0; i < bytes.length; i += 4) {
        crc ^= view.getUint32(i, true);

        for (let k = 0; k < 32; k += 1) {
            crc = crc & 0x80000000 ? (crc << 1) ^ 0x04c11db7 : crc << 1;
        }
    }

    return crc >>> 0;
};

// A file that can be sent. Only checkFirmware() makes one.
export class FirmwareImage {
    readonly #bytes: Uint8Array;

    constructor(
        key: symbol,
        bytes: Uint8Array,
        readonly hash: string,
        readonly known: KnownFirmware | null
    ) {
        if (key !== KEY) {
            throw new Error('REV_4801 Not checked');
        }

        this.#bytes = bytes;
    }

    // A copy, so that nothing changes what was checked
    bytes() {
        return this.#bytes.slice();
    }
}

const reject = (message: string): never => {
    throw new Problem('firmwareFile', message);
};

// Rejects with a Problem when this can't be firmware for such a controller. It can't
// find out if it is for this one: nothing in the file says so.
export const checkFirmware = async (file: Blob): Promise<FirmwareImage> => {
    if (file.size !== FIRMWARE_SIZE) {
        reject(`REV_4802 The file has ${file.size} bytes`);
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const view = new DataView(bytes.buffer);

    if (imageCrc(bytes.subarray(0, CRC_AT)) !== view.getUint32(CRC_AT, true)) {
        reject('REV_4803 The checksum is wrong');
    }

    // Where the memory for variables ends, and where the program begins. The lowest
    // bit of the second one is always set.
    const stack = view.getUint32(0, true);
    const entry = view.getUint32(4, true);

    if (
        stack <= RAM_START ||
        stack > RAM_END ||
        !(entry & 1) ||
        entry < START ||
        entry >= START + CRC_AT
    ) {
        reject('REV_4804 The addresses are not of such a program');
    }

    const digest = await crypto.subtle.digest('SHA-256', bytes);
    const hash = toHex(new Uint8Array(digest)).replace(/ /g, '');

    return new FirmwareImage(KEY, bytes, hash, knownFirmware(hash));
};
