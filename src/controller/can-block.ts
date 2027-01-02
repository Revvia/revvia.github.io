import { FieldDef, fieldNames, fields } from '../fields';
import { NOT_ON_CAN } from './can-setting';
import { isSettings, Settings } from './field-values';
import { portIds } from './port-functions';
import { WEAK_FLUX_BYTE, WRITTEN_WEAK_FLUX_BYTE } from './write-layout';

// The CAN bus has the same settings as the serial messages, but not all in the same
// place. The usual blue adapter translates that by itself. For adapters that only
// pass on frames, this does it. The places are in /docs/en/protocol/read-and-write/.

// Numbers with 16 bits have their low byte first there. A port counts as one number.
const swapped: readonly number[] = [
    ...fieldNames
        .map((name): FieldDef => fields[name])
        .filter((field) => field.word)
        .map((field) => field.byte),
    ...portIds.map((id) => fields[`port${id}Sw`].byte),
];

const swap = (bytes: readonly number[]) => {
    const result = [...bytes];

    for (const i of swapped) {
        result[i] = bytes[i + 1];
        result[i + 1] = bytes[i];
    }

    return result;
};

// Page 7 ends with leftovers from the memory. Here they are the calibration.
const LEFTOVERS = 112;
const CURRENT_CALIBRATION = 112;
const VOLTAGE_CALIBRATION = 114;

// From what the controller sends when it is read. The model, the versions and the CAN
// bus settings aren't there. They become 0, because nobody can tell if a number there
// is real. See /docs/en/adapters/blue/.
export const settingsFromCan = (bytes: readonly number[]): Settings => {
    const result = swap(bytes).fill(0, LEFTOVERS);

    for (const i of NOT_ON_CAN) {
        result[i] = 0;
    }

    result[WEAK_FLUX_BYTE] = bytes[WRITTEN_WEAK_FLUX_BYTE];
    result[WRITTEN_WEAK_FLUX_BYTE] = 0;
    result[13] = bytes[VOLTAGE_CALIBRATION + 1];
    result[14] = bytes[VOLTAGE_CALIBRATION];
    result[15] = bytes[CURRENT_CALIBRATION + 1];
    result[16] = bytes[CURRENT_CALIBRATION];

    if (!isSettings(result)) {
        throw new Error('REV_6301 Not settings');
    }

    return Object.freeze(result);
};

// CRC-16/XMODEM
export const crc16 = (bytes: readonly number[]) => {
    let crc = 0;

    for (const byte of bytes) {
        crc ^= byte << 8;

        for (let bit = 0; bit < 8; bit += 1) {
            crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff;
        }
    }

    return crc;
};

// The bytes of the 7 pages for writing, as the controller wants them. The weak flux
// calibration is in its place already, see toWriteLayout().
export const canFromPages = (pages: readonly number[]) => {
    if (!isSettings(pages)) {
        throw new Error('REV_6302 Not settings');
    }

    return swap(pages);
};
