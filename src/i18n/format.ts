// How numbers, dates and times look in the shown language. This is only for the
// screen. Files, stored data, the problem report and everything that is parsed
// again use their own fixed forms. Values of settings always have a decimal
// point and never a separator for thousands, because they are next to fields
// where they are typed, see parseTyped() in controller/field-values.ts.

let decimalSign = '.';
let group = new Intl.NumberFormat('en-US');
let rightToLeft = false;
let timeLocale: string | undefined;

// The digits are always 0 to 9, because fields only take those.
const withLatinDigits = (locale: string) => {
    try {
        return new Intl.Locale(locale, { numberingSystem: 'latn' }).toString();
    } catch (_ignore) {
        // Not a real language, such as from a changed browser
        return 'en-US';
    }
};

const baseOf = (tag: string) => tag.toLowerCase().split('-')[0];

// The same language as it is used where the user lives, when the browser knows
// it: British English keeps its dates.
export const regionalLocale = (
    language: string,
    preferences: readonly string[]
) => preferences.find((x) => baseOf(x) === baseOf(language)) ?? language;

export const setFormat = (numbers: string, times: string, isRtl: boolean) => {
    group = new Intl.NumberFormat(withLatinDigits(numbers));
    decimalSign =
        group.formatToParts(1.5).find((x) => x.type === 'decimal')?.value ??
        '.';
    timeLocale = withLatinDigits(times);
    rightToLeft = isRtl;
};

export const isRightToLeft = () => rightToLeft;

// Between a value and the one that replaces it
export const arrow = () => (rightToLeft ? '←' : '→');

// True for a text that is made only of others with their own direction, such as
// "120 A" and "90 A" with an arrow between them
const hasOnlyIsolated = (text: string) => {
    let rest = text;
    let before = '';

    // From the inside to the outside
    while (rest !== before) {
        before = rest;
        rest = rest.replace(/[\u2066-\u2068][^\u2066-\u2069]*\u2069/g, '');
    }

    return rest !== text && !/\p{L}/u.test(rest);
};

// Invisible marks around a text that has its own direction. Without them, text
// from right to left shows "-5 A" as "A 5-". The browser finds the direction with
// the first letter, but not inside of other marks. Without a letter it would be
// from left to right, and the arrow would point from the new value to the old one.
export const isolate = (text: string) => {
    if (!rightToLeft) {
        return text;
    }

    return `${hasOnlyIsolated(text) ? '\u2067' : '\u2068'}${text}\u2069`;
};

// For what is always read from left to right, such as a number with its unit
export const leftToRight = (text: string) =>
    rightToLeft ? `\u2066${text}\u2069` : text;

export const withUnit = (value: string, unit: string) =>
    leftToRight(unit ? `${value} ${unit}` : value);

// Never has a separator for thousands, so "1,234" and "1.234" are always
// decimals.
export const showDecimal = (value: number, decimals: number) =>
    value.toFixed(decimals).replace('.', decimalSign);

// Without zeros at the end, such as "5" and "5.2"
export const showRounded = (value: number, decimals: number) =>
    `${+value.toFixed(decimals)}`.replace('.', decimalSign);

// A whole number of things, such as 1,234 frames. Give it to a text as it is:
// languages can have another text for some numbers, see plural.ts.
export class Count {
    constructor(readonly value: number) {}

    toString() {
        return group.format(this.value);
    }
}

type Time = Date | number;

// With the name of the month, because 5/6/2026 is another day in other
// countries
export const showDate = (time: Time) =>
    new Date(time).toLocaleDateString(timeLocale, { dateStyle: 'medium' });

// Such as "6:50 PM"
export const shortTime = (time: Time) =>
    new Date(time).toLocaleTimeString(timeLocale, {
        hour: 'numeric',
        minute: '2-digit',
    });

// Such as "6:50:12 PM"
export const longTime = (time: Time) =>
    new Date(time).toLocaleTimeString(timeLocale);
