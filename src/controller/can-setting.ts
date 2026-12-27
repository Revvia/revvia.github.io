import { GetText } from '../i18n/fill-text';
import { Settings } from './field-values';

// The controller's CAN bus settings are in one byte. EM_V3-40 uses it to find the
// controller, and writes it as it was read. It isn't one of the fields, because
// it can't be edited here: with a wrong one, no adapter may reach the controller.
// Controllers without CAN bus probably don't fill it, and send what was left there
// by another page. Nobody can tell for sure, so every text says "probably".
export const CAN_BYTE = 101;

const SPEEDS = ['1 Mbit/s', '500 kbit/s', '250 kbit/s', '125 kbit/s'];

// Such as "channel A, 250 kbit/s (number 32)"
export const canText = (settings: Settings, text: GetText) => {
    const value = settings[CAN_BYTE];
    const id = 'ABCDEFGH'[value & 0x0f] ?? `? (${value & 0x0f})`;

    return text(value & 0x80 ? 'can.automatic' : 'can.setting', {
        id,
        // Bit 6 has no known meaning, so the number is shown too.
        raw: value,
        speed: SPEEDS[(value >> 4) & 0x03],
    });
};
