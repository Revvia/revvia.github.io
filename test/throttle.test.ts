import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EXAMPLE_PAGES } from './helpers';
import { fields } from '../src/fields';
import {
    isSpread,
    parseReadings,
    readingProblem,
    Readings,
    throttleAdvice,
    ThrottleField,
} from '../src/controller/throttle-calibration';
import { Settings, writeText } from '../src/controller/field-values';

const EXAMPLE = EXAMPLE_PAGES.flat();
const readings = (
    closed: number[],
    open: number[],
    supply: number | null = null
): Readings => ({ closed, open, supply });
const USUAL = readings([0.84, 0.86, 0.9], [4.1, 4.2, 4.15]);
const settings = (values: Partial<Record<ThrottleField, string>>) =>
    Object.entries(values).reduce<Settings>(
        (all: Settings, [field, text]) =>
            writeText(all, fields[field as ThrottleField], text),
        EXAMPLE
    );

test('what the user types', () => {
    assert.deepEqual(
        parseReadings(['0,85', ' ', '1.2', '', '4']),
        [0.85, 1.2, 4]
    );
    assert.throws(() => parseReadings(['0.8 V']), /REV_4026/);
});

test('suggestions around the readings', () => {
    const advice = throttleAdvice(USUAL, null);
    assert.deepEqual(
        advice.map((x) => x.field),
        [
            'throttleLowProtect',
            'throttleStart',
            'throttleEnd',
            'throttleHighProtect',
        ]
    );
    assert.ok(advice.every((x) => x.now === null && x.verdict === null));

    // A byte is 0.02 V.
    for (const [i, wanted] of [0.54, 1.2, 3.9, 4.5].entries()) {
        const { suggested } = advice[i];
        assert.ok(Math.abs(suggested - wanted) <= 0.025, `${suggested}`);
    }
});

test('suggestions are never outside of what can be noticed', () => {
    const near = readings([0.4], [4.7]);
    const [low, , , high] = throttleAdvice(near, null);
    assert.equal(readingProblem(near), null);
    assert.ok(low.suggested >= 0.23 && low.suggested <= 0.27);
    assert.ok(high.suggested >= 4.83 && high.suggested <= 4.87);
    const [, , , lower] = throttleAdvice(readings([0.8], [4], 4.3), null);
    assert.ok(lower.suggested <= 4.17);
});

test('settings that were made from the suggestions fit', () => {
    for (const closed of [0.4, 0.6, 0.85, 1.2]) {
        for (const open of [3, 3.6, 4.2, 4.7]) {
            const each = readings([closed, closed + 0.05], [open - 0.05, open]);
            assert.equal(readingProblem(each), null, `${closed} ${open}`);
            const made = Object.fromEntries(
                throttleAdvice(each, null).map((x) => [
                    x.field,
                    x.suggested.toFixed(2),
                ])
            );
            const again = throttleAdvice(each, settings(made));

            for (const { field, now, suggested, verdict } of again) {
                assert.equal(verdict, 'fits', `${field} ${closed} ${open}`);
                assert.equal(now, suggested);
            }
        }
    }
});

test('says what is wrong with the settings', () => {
    const verdict = (field: ThrottleField, value: string) =>
        throttleAdvice(USUAL, settings({ [field]: value })).find(
            (x) => x.field === field
        )!.verdict;
    assert.equal(verdict('throttleLowProtect', '0.90'), 'faults');
    assert.equal(verdict('throttleLowProtect', '0.78'), 'tight');
    assert.equal(verdict('throttleLowProtect', '0.60'), 'fits');
    assert.equal(verdict('throttleLowProtect', '0.10'), 'unnoticed');
    assert.equal(verdict('throttleStart', '0.88'), 'creeps');
    assert.equal(verdict('throttleStart', '0.96'), 'tight');
    assert.equal(verdict('throttleStart', '1.20'), 'fits');
    assert.equal(verdict('throttleStart', '1.60'), 'late');
    assert.equal(verdict('throttleEnd', '4.20'), 'never');
    assert.equal(verdict('throttleEnd', '4.05'), 'tight');
    assert.equal(verdict('throttleEnd', '3.90'), 'fits');
    assert.equal(verdict('throttleEnd', '3.00'), 'early');
    assert.equal(verdict('throttleHighProtect', '4.10'), 'faults');
    assert.equal(verdict('throttleHighProtect', '4.28'), 'tight');
    assert.equal(verdict('throttleHighProtect', '4.80'), 'fits');
    assert.equal(verdict('throttleHighProtect', '5.00'), 'unnoticed');
});

test('readings that can not be used', () => {
    const cases: [Readings, string | null][] = [
        [USUAL, null],
        [readings([], [4]), 'missing'],
        [readings([0.8], []), 'missing'],
        [readings([0.8], [7]), 'voltage'],
        [readings([-0.8], [4]), 'voltage'],
        [readings([0.8], [4], 12), 'voltage'],
        [readings([4], [0.8]), 'swapped'],
        [readings([0.8, 4], [4, 0.8]), 'swapped'],
        [readings([0.3], [4]), 'lowClosed'],
        [readings([0.8], [4.8]), 'highOpen'],
        [readings([0.8], [4.2], 4.3), 'highOpen'],
        [readings([0.8], [2]), 'range'],
    ];

    for (const [each, problem] of cases) {
        assert.equal(readingProblem(each), problem, JSON.stringify(each));
    }

    assert.equal(isSpread([0.8, 1.0, 1.2]), true);
    assert.equal(isSpread([0.8, 1.0]), false);
    assert.equal(isSpread([]), false);
});
