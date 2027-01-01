import { GetText } from '../i18n/fill-text';
import { Settings } from './field-values';

// The controller's CAN bus settings are in one byte. EM_V3-40 uses it to find the
// controller, and writes it as it was read. It isn't one of the fields, because
// it can't be edited here: with a wrong one, no adapter may reach the controller.
// Controllers without CAN bus probably don't fill it, and send what was left there
// by another page. Nobody can tell for sure, so every text says "probably".
export const CAN_BYTE = 101;

// The model, the versions and the byte above. The controller doesn't send them on the
// CAN bus. The usual blue adapter has them from somewhere else, and Revvia CAN Bridge
// doesn't.
const VERSION_BYTES = [49, 50];
const NOT_ON_CAN = [0, ...VERSION_BYTES, CAN_BYTE];

// If these came over the CAN bus. Then nobody knows what the bytes above are. This is
// also true for a damaged or made up file with zeros there, and that is fine, because
// they say nothing either.
export const isFromCan = (settings: Settings) =>
    NOT_ON_CAN.every((i) => !settings[i]);

// If this byte can be compared. A number that nobody read is no difference.
export const isKnownByte = (a: Settings, b: Settings, byte: number) =>
    VERSION_BYTES.includes(byte)
        ? hasVersions(a) && hasVersions(b)
        : !NOT_ON_CAN.includes(byte) || !(isFromCan(a) || isFromCan(b));

// What the usual blue adapter always says about the model, the versions, a byte without
// a known meaning, and the byte above, see docs/blue-adapter.md. The versions alone are
// not enough, because a controller on the serial connector had the same.
const BLUE_ADAPTER = new Map([
    [0, 20],
    [49, 232],
    [50, 113],
    [67, 3],
    [CAN_BYTE, 32],
]);

// If the versions are from the controller, and not from a CAN adapter or nowhere
export const hasVersions = (settings: Settings) =>
    !isFromCan(settings) &&
    [...BLUE_ADAPTER].some(([i, value]) => settings[i] !== value);

const SPEEDS = ['1 Mbit/s', '500 kbit/s', '250 kbit/s', '125 kbit/s'];

// Such as "channel A, 250 kbit/s (number 32)"
export const canText = (settings: Settings, text: GetText) => {
    if (isFromCan(settings)) {
        return text('can.unknown');
    }

    const value = settings[CAN_BYTE];
    const id = 'ABCDEFGH'[value & 0x0f] ?? `? (${value & 0x0f})`;

    return text(value & 0x80 ? 'can.automatic' : 'can.setting', {
        id,
        // Bit 6 has no known meaning, so the number is shown too.
        raw: value,
        speed: SPEEDS[(value >> 4) & 0x03],
    });
};
