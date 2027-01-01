import { FieldDef, FieldName, fieldNames, fields, formats } from '../fields';
import { isKnownByte } from './can-setting';
import { PAGE_BYTES, PAGES } from './protocol';
import { Problem } from './problem';

// Reads, checks, shows and changes values of fields. Everything here is a pure
// function. A "value" is the controller's number with its sign and decimals,
// so 860 with 1 decimal is 86. Values with a format are only converted to text.

export type Settings = readonly number[];

export const isSettings = (x: unknown): x is Settings =>
    Array.isArray(x) &&
    x.length === PAGES * PAGE_BYTES &&
    x.every((y) => Number.isInteger(y) && y >= 0 && y <= 255);

export interface FieldText {
    // The ID of the text in the language file, for a choice from a list
    option: string | null;
    // The number that the controller has, when that isn't what is shown
    stored: number | null;
    // The number, also when the option isn't known
    text: string;
    unit: string;
}

export interface FieldRange {
    max: number;
    // The limits come from a manual. Otherwise this is only what can be stored,
    // and nobody knows which values are safe.
    known: boolean;
    min: number;
}

const ON_OFF: Record<number, string> = { 0: 'option.off', 1: 'option.on' };

const decimalsOf = (field: FieldDef) =>
    (field.type === 'number' && field.decimals) || 0;

const widthMask = (field: FieldDef) =>
    field.mask ?? (field.word ? 0xffff : 0xff);

const isSigned = (field: FieldDef) => field.type === 'number' && !!field.signed;

const readRaw = (settings: Settings, field: FieldDef) => {
    const stored = field.word
        ? (settings[field.byte] << 8) | settings[field.byte + 1]
        : settings[field.byte];

    return (stored >> (field.shift || 0)) & widthMask(field);
};

// Only changes the bits of this field, in a copy.
const writeRaw = (settings: Settings, field: FieldDef, raw: number) => {
    const shift = field.shift || 0;
    const mask = widthMask(field) << shift;
    const result = [...settings];

    if (field.word) {
        result[field.byte] = raw >> 8;
        result[field.byte + 1] = raw & 0xff;
    } else {
        result[field.byte] = (settings[field.byte] & ~mask) | (raw << shift);
    }

    return Object.freeze(result);
};

export const fieldOptions = (field: FieldDef) =>
    field.type === 'number' ? null : (field.options ?? ON_OFF);

export const fieldRange = (field: FieldDef): FieldRange => {
    const mask = widthMask(field);
    const scale = 10 ** decimalsOf(field);
    const [low, high] = isSigned(field)
        ? [-(mask + 1) / 2, (mask - 1) / 2]
        : [0, mask];
    const { max, min } = field.type === 'number' ? field : {};

    return {
        known: min !== undefined || max !== undefined,
        max: max ?? high / scale,
        min: min ?? low / scale,
    };
};

export const readField = (settings: Settings, field: FieldDef) => {
    const raw = readRaw(settings, field);
    const mask = widthMask(field);
    const number = isSigned(field) && raw > mask >> 1 ? raw - mask - 1 : raw;

    return number / 10 ** decimalsOf(field);
};

// Throws a Problem when this value can't be chosen.
export const checkField = (field: FieldDef, value: number) => {
    if (field.readOnly) {
        throw new Problem('readOnly', 'REV_4021 This can not be changed');
    }

    if (!Number.isFinite(value)) {
        throw new Problem('notANumber', `REV_4022 Not a number: ${value}`);
    }

    const options = fieldOptions(field);

    if (options) {
        if (options[value] === undefined) {
            throw new Problem(
                'notAnOption',
                `REV_4023 Not an option: ${value}`
            );
        }

        return;
    }

    const decimals = decimalsOf(field);
    const scaled = value * 10 ** decimals;

    // Multiplying isn't exact, 0.29 * 100 = 28.999999999999996.
    if (Math.abs(scaled - Math.round(scaled)) > 1e-6) {
        throw new Problem(
            decimals ? 'tooManyDecimals' : 'notWhole',
            `REV_4024 Too many decimals: ${value}`,
            { decimals }
        );
    }

    const { max, min } = fieldRange(field);

    if (value < min || value > max) {
        const limit = value < min ? min : max;
        const { text, unit } = describeField(field, limit);
        throw new Problem(
            value < min ? 'tooLow' : 'tooHigh',
            `REV_4025 Out of range ${min} - ${max}: ${value}`,
            { limit: `${text} ${unit}`.trim() }
        );
    }
};

// Returns changed settings. Throws a Problem, and never stores something else
// than what was asked. Keeping what is there is always possible.
export const writeField = (
    settings: Settings,
    field: FieldDef,
    value: number
): Settings => {
    if (value === readField(settings, field)) {
        return settings;
    }

    checkField(field, value);
    const raw = Math.round(value * 10 ** decimalsOf(field));

    // This removes the sign. checkField() made sure that everything else fits.
    return writeRaw(settings, field, raw & widthMask(field));
};

// Takes the bits of one field from other settings, whatever they are.
export const copyField = (from: Settings, to: Settings, field: FieldDef) =>
    writeRaw(to, field, readRaw(from, field));

export const describeField = (field: FieldDef, value: number): FieldText => {
    const options = fieldOptions(field);

    if (field.type !== 'number') {
        return {
            option: options?.[value] ?? null,
            stored: null,
            text: String(value),
            unit: '',
        };
    }

    return {
        option: null,
        stored: field.format ? value : null,
        text: field.format
            ? formats[field.format].show(value)
            : value.toFixed(decimalsOf(field)),
        unit: field.unit || '',
    };
};

// How many digits a user can type after the point
const typedDecimals = (field: FieldDef) =>
    field.type === 'number' && field.format
        ? formats[field.format].decimals
        : decimalsOf(field);

// Number() accepts "", "0x10" and "1e3". One comma is a point, because some
// keyboards of phones only have that. But "1,000" and "1.000" mean 1 or 1000,
// depending on the country, so more digits than the field has are refused. This
// is only for what a user types. Files have the bytes, see ini.ts.
export const parseTyped = (text: string, decimals: number) => {
    // Copied from the app, a number can have invisible marks for its direction.
    const plain = text.replace(/[\u200e\u200f\u2066-\u2069]/g, '').trim();
    const [, sign, digits, rest] = /^(-?)(\d*)[.,]?(\d*)$/.exec(plain) ?? [];

    if (!digits && !rest) {
        throw new Problem('notANumber', 'REV_4026 Not a number');
    }

    if (rest.length > decimals) {
        throw new Problem(
            decimals ? 'tooManyDecimals' : 'notWhole',
            'REV_4028 Too many decimals',
            { decimals }
        );
    }

    return Number(`${sign}${digits}.${rest}`);
};

export const parseNumber = (field: FieldDef, text: string) =>
    parseTyped(text, typedDecimals(field));

// The value for text from a user. Throws a Problem when it isn't a number or
// can't be chosen. The text of an option is its number. This isn't the opposite
// of describeField(), which leaves out some of the value: use writeText() to
// change settings.
export const parseField = (field: FieldDef, text: string): number => {
    let value = parseNumber(field, text);

    if (field.type === 'number' && field.format) {
        value = formats[field.format].parse(value);
    }

    checkField(field, value);

    return value;
};

// Changes a field to text from a user. Texts can have less than the value, such
// as "10" for 3276 and also for 3300. So text that is the same as the shown one
// keeps the value, and the text of the original brings back exactly that.
export const writeText = (
    settings: Settings,
    field: FieldDef,
    text: string,
    original = settings
): Settings => {
    const number = parseNumber(field, text);
    const isShown = (from: Settings) =>
        number === Number(describeField(field, readField(from, field)).text);

    if (isShown(settings)) {
        return settings;
    }

    return isShown(original)
        ? copyField(original, settings, field)
        : writeField(settings, field, parseField(field, text));
};

// The bits of each byte that these fields use
export const fieldBits = (names: readonly FieldName[], count: number) => {
    const bits = new Array<number>(count).fill(0);

    for (const name of names) {
        const field = fields[name];

        if (field.word) {
            bits[field.byte] = 0xff;
            bits[field.byte + 1] = 0xff;
        } else {
            bits[field.byte] |= widthMask(field) << (field.shift || 0);
        }
    }

    return bits;
};

// The fields with other numbers, also when nobody knows if they are right
export const unequalFields = (from: Settings, to: Settings): FieldName[] =>
    fieldNames.filter(
        (name) => readRaw(from, fields[name]) !== readRaw(to, fields[name])
    );

// The fields that are different. Ignores bytes that no field uses, because some of
// them are leftovers from the memory of the controller. When settings are
// written, differentBytes() finds the others.
export const changedFields = (from: Settings, to: Settings): FieldName[] =>
    unequalFields(from, to).filter((name) =>
        isKnownByte(from, to, fields[name].byte)
    );
