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
import { settingsProblem } from '../src/controller/remote-control';
import { Settings, writeText } from '../src/controller/field-values';

const EXAMPLE = EXAMPLE_PAGES.flat();
const readings = (
    closed: number[],
    open: number[],
    supply: number | null = 5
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
    const near = readings([0.4, 0.4], [4.7]);
    const [low, start, , high] = throttleAdvice(near, null);
    assert.equal(readingProblem(near), null);
    assert.ok(Math.abs(low.suggested - 0.25) <= 0.01, `${low.suggested}`);
    assert.ok(Math.abs(high.suggested - 4.85) <= 0.02, `${high.suggested}`);
    // Not only 0.7, because remote control needs room
    assert.ok(start.suggested >= 0.7);
    const [, , , lower] = throttleAdvice(readings([0.8, 0.8], [4], 4.3), null);
    assert.ok(lower.suggested <= 4.17);
});

const made = (each: Readings, from: Settings | null = null) =>
    throttleAdvice(each, from)
        .filter((x) => x.verdict !== 'fits')
        .map((x) => [x.field, x.suggested.toFixed(2)] as const);

test('settings that were made from the suggestions fit', () => {
    for (let closed = 0.36; closed < 1.3; closed += 0.03) {
        for (const open of [3, 3.6, 4.2, 4.7]) {
            const each = readings([closed, closed + 0.05], [open - 0.05, open]);
            assert.equal(readingProblem(each), null, `${closed} ${open}`);
            const next = settings(Object.fromEntries(made(each)));

            for (const { field, now, suggested, verdict } of throttleAdvice(
                each,
                next
            )) {
                assert.equal(verdict, 'fits', `${field} ${closed} ${open}`);
                assert.equal(now, suggested);
            }

            // Remote control accepts them too.
            assert.equal(settingsProblem(next), null, `${closed} ${open}`);
        }
    }
});

test('the settings fit together, also when only some are changed', () => {
    const close = settings({
        throttleLowProtect: '0.71',
        throttleStart: '1.08',
        throttleEnd: '3.90',
        throttleHighProtect: '4.50',
    });
    const each = readings([0.85, 0.85], [4.2]);
    assert.deepEqual(
        throttleAdvice(each, close).map((x) => x.verdict),
        ['close', 'close', 'fits', 'fits']
    );
    let count = 0;

    // Every mixture that a user could have
    for (const low of ['0.10', '0.30', '0.50', '0.75']) {
        for (const start of ['0.90', '1.12', '1.45', '1.80']) {
            for (const end of ['1.60', '2.00', '2.38', '2.80']) {
                const range = readings([0.85, 0.86], [2.5]);
                const from = settings({
                    throttleLowProtect: low,
                    throttleStart: start,
                    throttleEnd: end,
                    throttleHighProtect: '2.80',
                });
                const next = made(range, from).reduce<Settings>(
                    (all, [field, text]) => writeText(all, fields[field], text),
                    from
                );
                assert.equal(
                    settingsProblem(next),
                    null,
                    `${low} ${start} ${end}`
                );
                assert.deepEqual(made(range, next), []);
                count += 1;
            }
        }
    }

    assert.equal(count, 64);
});

test('says what is wrong with the settings', () => {
    const verdict = (field: ThrottleField, value: string) =>
        throttleAdvice(USUAL, settings({ [field]: value })).find(
            (x) => x.field === field
        )!.verdict;
    assert.equal(verdict('throttleLowProtect', '0.90'), 'faults');
    assert.equal(verdict('throttleLowProtect', '0.78'), 'tight');
    assert.equal(verdict('throttleLowProtect', '0.60'), 'fits');
    assert.equal(verdict('throttleLowProtect', '0.71'), 'fits');
    assert.equal(verdict('throttleLowProtect', '0.23'), 'fits');
    assert.equal(verdict('throttleLowProtect', '0.17'), 'unnoticed');
    assert.equal(verdict('throttleStart', '0.88'), 'creeps');
    assert.equal(verdict('throttleStart', '1.08'), 'tight');
    assert.equal(verdict('throttleStart', '1.14'), 'fits');
    assert.equal(verdict('throttleStart', '1.45'), 'fits');
    assert.equal(verdict('throttleStart', '1.20'), 'fits');
    assert.equal(verdict('throttleStart', '1.55'), 'late');
    assert.equal(verdict('throttleEnd', '4.20'), 'never');
    assert.equal(verdict('throttleEnd', '4.05'), 'tight');
    assert.equal(verdict('throttleEnd', '3.90'), 'fits');
    assert.equal(verdict('throttleEnd', '3.55'), 'fits');
    assert.equal(verdict('throttleEnd', '3.45'), 'early');
    assert.equal(verdict('throttleHighProtect', '4.10'), 'faults');
    assert.equal(verdict('throttleHighProtect', '4.28'), 'tight');
    assert.equal(verdict('throttleHighProtect', '4.80'), 'fits');
    assert.equal(verdict('throttleHighProtect', '4.32'), 'fits');
    assert.equal(verdict('throttleHighProtect', '4.88'), 'fits');
    assert.equal(verdict('throttleHighProtect', '4.94'), 'unnoticed');
});

test('readings that can not be used', () => {
    const cases: [Readings, string | null][] = [
        [USUAL, null],
        [readings([0.8], [4]), 'missing'],
        [readings([0.8, 0.8], []), 'missing'],
        [readings([0.8, 0.8], [4], null), 'missing'],
        [readings([0.8, 0.8], [6]), 'voltage'],
        [readings([-0.8, 0.8], [4]), 'voltage'],
        [readings([0.8, 0.8], [4], 6), 'voltage'],
        [readings([0.8, 0.8], [2.4], 2.5), 'voltage'],
        [readings([4, 4], [0.8]), 'swapped'],
        [readings([0.8, 4], [3.9, 4.2]), 'swapped'],
        [readings([4, 4], [4]), 'swapped'],
        [readings([0.3, 0.6], [4]), 'lowClosed'],
        [readings([0.8, 0.8], [4, 4.8]), 'highOpen'],
        [readings([0.8, 0.8], [4.2], 4.3), 'highOpen'],
        [readings([0.8, 0.8], [2.2]), 'range'],
        [readings([0.8, 0.8], [2.4]), null],
    ];

    for (const [each, problem] of cases) {
        assert.equal(readingProblem(each), problem, JSON.stringify(each));
    }

    assert.equal(isSpread([0.8, 1.0, 1.12]), true);
    assert.equal(isSpread([0.8, 1.08]), false);
    assert.equal(isSpread([]), false);
});

test('changing one setting can bring the next one too close', () => {
    const each = readings([0.62, 0.62], [2.43, 2.56], 4.51);
    const from = [...settings({})];
    [from[104], from[102], from[103], from[105]] = [23, 54, 92, 162];
    const advice = throttleAdvice(each, from);
    assert.equal(advice[0].verdict, 'close');
    const next = made(each, from).reduce<Settings>(
        (all, [field, text]) => writeText(all, fields[field], text),
        from
    );
    assert.equal(settingsProblem(next), null);
});
