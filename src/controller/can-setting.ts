import { FieldName } from '../fields';
import { GetText } from '../i18n/fill-text';
import { Settings } from './field-values';

// The controller's CAN bus settings are in one byte. EM_V3-40 uses it to find the
// controller, and writes it as it was read. It isn't one of the fields, because
// it can't be edited here: with a wrong one, no adapter may reach the controller.
// Controllers without CAN bus probably don't fill it, and send what was left there
// by another page. Nobody can tell for sure, so every text says "probably".
export const CAN_BYTE = 101;

export const VERSIONS: FieldName[] = ['hardwareVersion', 'softwareVersion'];

// The model, the versions and the byte above. The controller doesn't send real ones on the
// CAN bus: usually 0, but the model can be one that a blue adapter wrote, such as 46. The
// blue adapter fills in its own. For the others, settingsFromCan() makes them 0.
const MODEL_BYTE = 0;
export const NOT_ON_CAN: readonly number[] = [MODEL_BYTE, 49, 50, CAN_BYTE];

// If these came over the CAN bus. Then nobody knows what the bytes above are. This is
// also true for a damaged or made up file with zeros there, and that is fine, because
// they say nothing either. The model doesn't count, because settings that an older Revvia
// read and saved can have one from a blue adapter.
export const isFromCan = (settings: Settings) =>
    NOT_ON_CAN.every((i) => i === MODEL_BYTE || !settings[i]);

// What the usual blue adapter puts into all settings, whatever the controller says: the
// model, the versions, a byte without a known meaning, and the byte above. See
// /docs/en/adapters/blue/.
export const BLUE_ADAPTER: readonly (readonly [number, number])[] = [
    [0, 20],
    [49, 232],
    [50, 113],
    [67, 3],
    [CAN_BYTE, 0x20],
];

// Only for settings as they were read, not for a mix of two. The versions alone are not
// enough, because controllers on the serial connector had the same. Byte 67 doesn't
// count, because the original software puts something else there when it saves a file.
export const isFromBlueAdapter = (settings: Settings) =>
    BLUE_ADAPTER.every(
        ([i, x]) =>
            i === 67 ||
            // The last three bits are its channel.
            (i === CAN_BYTE ? settings[i] & ~0x07 : settings[i]) === x
    );

// If the versions are from the controller, and not from a CAN adapter or nowhere
export const hasVersions = (settings: Settings) =>
    !isFromCan(settings) && !isFromBlueAdapter(settings);

// If this byte can be compared. A number that nobody read is no difference. The model of
// a blue adapter is compared, because most controllers behind one have that.
export const isKnownByte = (a: Settings, b: Settings, byte: number) =>
    !NOT_ON_CAN.includes(byte) ||
    ![a, b].some(
        (x) => isFromCan(x) || (byte !== MODEL_BYTE && isFromBlueAdapter(x))
    );

// The same settings with the versions and the byte above of other ones
export const withVersionsOf = (other: Settings, settings: Settings) =>
    settings.map((x, i) =>
        i !== MODEL_BYTE && NOT_ON_CAN.includes(i) ? other[i] : x
    );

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
