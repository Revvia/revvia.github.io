import { PAGE_BYTES, PAGES } from './protocol';
import { Problem } from './problem';
import { Settings } from './field-values';

// Settings files of the original software have one number for each byte, in the
// layout for writing. Revvia reads them like the original software does, so only
// one value can be different, see /docs/en/revvia/writing/. Some versions write bytes above
// 127 with a sign, so -1 is 255.

const COUNT = PAGES * PAGE_BYTES;

export const parseIni = (contents: string): Settings => {
    const numbers: number[] = [];

    contents.split('\n').forEach((line, i) => {
        const text = line.trim();

        // The line itself isn't reported. It may be from a private file that
        // was opened by accident, and problems are in the report.
        if (
            text &&
            (!/^-?\d{1,3}$/.test(text) || +text > 255 || +text < -128)
        ) {
            throw new Problem(
                'fileLine',
                `REV_7315 Line ${i + 1} is not a number from -128 to 255`,
                { line: i + 1 }
            );
        }

        if (text) {
            numbers.push(+text & 0xff);
        }
    });

    if (numbers.length !== COUNT) {
        throw new Problem(
            'fileCount',
            `REV_3229 Expected ${COUNT} numbers, but got ${numbers.length}`,
            { count: numbers.length, expected: COUNT }
        );
    }

    return Object.freeze(numbers);
};

// The same as the original software writes, with Windows line endings
export const toIni = (settings: Settings) =>
    settings.map((number) => `${number}\r\n`).join('');
