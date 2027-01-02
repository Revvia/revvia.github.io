import assert from 'node:assert/strict';
import { test } from 'node:test';
import { changedFields } from '../src/controller/field-values';
import { Edited, enterText, Entries } from '../src/controller/edits';
import { EXAMPLE_PAGES, SERIAL, text } from './helpers';
import { FieldName, fieldNames, fields } from '../src/fields';
import {
    barText,
    countText,
    fileChangesText,
    missingText,
    optionText,
    portOrder,
    savedText,
    showChanges,
    ShownField,
    showGroups,
    showPorts,
} from '../src/controller/show-fields';
import { isolate } from '../src/i18n/format';
import { settingsTabs } from '../src/controller/layout';
import { TemperatureUnit } from '../src/controller/temperature';

const EXAMPLE: readonly number[] = SERIAL;
const { CELSIUS, FAHRENHEIT } = TemperatureUnit;

// The example with these texts in fields
const change = (texts: Entries, entries: Entries = {}): Edited =>
    Object.entries(texts).reduce<Edited>(
        (edited, [name, value]) => ({
            ...edited,
            current: enterText(edited, name as FieldName, value!),
        }),
        { current: EXAMPLE, entries, original: EXAMPLE }
    );
const shown = (edited: Edited, unit = CELSIUS) =>
    new Map<FieldName, ShownField>([
        ...settingsTabs
            .flatMap((tab) => showGroups(edited, tab, unit, text))
            .flatMap((x) => x.rows)
            .map((x) => [x.id, x] as const),
        ...showPorts(edited, portOrder(edited.original), text)
            .flatMap((x) => [x.function, ...x.details])
            .map((x) => [x.id, x] as const),
    ]);

test('every field has a control that shows its value', () => {
    const all = shown(change({}));
    assert.deepEqual([...all.keys()].sort(), [...fieldNames].sort());

    for (const [name, field] of all) {
        assert.equal(field.changed, false, name);
        assert.equal(field.error, '', name);
        assert.ok(field.label && field.help, name);

        if (field.kind === 'choice') {
            assert.ok(
                [...field.choices, ...field.unknownChoices].some(
                    (x) => x.value === field.text
                ),
                name
            );
        }

        // What the control shows is never a change by itself.
        const again = enterText(change({}), name, field.text);
        assert.deepEqual(changedFields(EXAMPLE, again), [], name);
    }
});

test('what to be careful about is in the explanation, with a title', () => {
    const all = shown(change({}));
    const only = (name: FieldName) => all.get(name)!.careful;
    assert.deepEqual(only('polePairs'), []);
    assert.deepEqual(only('overvoltage'), [
        { text: text('risk.overvoltage'), title: text('careful.higher') },
    ]);
    assert.equal(only('secureBoot')[0].title, text('careful.off'));
    assert.deepEqual(only('hillDescentControlHDC'), [
        { text: text('risk.speedLimitsOff'), title: text('careful.off') },
        { text: text('risk.hillDescent'), title: text('careful.on') },
    ]);

    for (const [name, { careful, help }] of all) {
        for (const warning of careful) {
            assert.ok(warning.text && warning.title, name);
            assert.ok(!help.includes(warning.text), `${name} says it once`);
        }
    }

    const brake = shown(change({ portPd0Program: '15' }));
    assert.deepEqual(
        brake.get('portPd0Program')!.careful.map((x) => x.text),
        [text('risk.safetyPort')]
    );
});

test('the versions are only there when the controller sent them', () => {
    const has = (settings: readonly number[]) => {
        const all = shown({
            current: settings,
            entries: {},
            original: settings,
        });

        return [all.has('softwareVersion'), all.has('hardwareVersion')];
    };
    const blue = EXAMPLE_PAGES.flat();
    const bridge = [...blue];
    [0, 49, 50, 101].forEach((i) => (bridge[i] = 0));
    assert.deepEqual(has(blue), [false, false]);
    assert.deepEqual(has(bridge), [false, false]);
    assert.deepEqual(has(SERIAL), [true, true]);

    // The original software saves something else there.
    assert.deepEqual(has(blue.with(67, 10)), [false, false]);

    // All four numbers belong to the adapter. A controller can have some of them.
    for (const i of [0, 49, 50, 101]) {
        assert.deepEqual(has(blue.with(i, 1)), [true, true], `${i}`);
    }
});

test('the model and the brand have their number', () => {
    const all = shown({
        current: EXAMPLE.with(0, 7).with(1, 0x92),
        entries: {},
        original: EXAMPLE,
    });
    assert.equal(optionText('model', 20, text), isolate('EM-100S (20)'));
    assert.equal(optionText('model', 7, text), 'Unknown (7)');
    assert.equal(optionText('brand', 2, text), isolate('Lima (2)'));
    assert.equal(optionText('voltage', 2, text), isolate('72 V'));

    assert.equal(all.get('model')!.value, 'Unknown (7)');
    const { choices, text: now, unknownChoices } = all.get('brand')!;
    const brand = [...choices, ...unknownChoices].find((x) => x.value === now);
    assert.equal(brand!.label, 'Unknown (9)');
});

test('the kind of control and the keyboard', () => {
    const all = shown(change({}));

    for (const [name, kind, keyboard] of [
        ['model', 'readOnly', 'numeric'],
        ['softwareVersion', 'readOnly', 'decimal'],
        ['hardwareVersion', 'readOnly', 'decimal'],
        ['voltage', 'choice', 'numeric'],
        ['motorRotationReversed', 'choice', 'numeric'],
        ['softStart', 'switch', 'numeric'],
        ['overvoltage', 'number', 'decimal'],
        ['throttleStart', 'number', 'decimal'],
        ['movingVehicleBoosterSpeed', 'number', 'numeric'],
        ['polePairs', 'number', 'numeric'],
        // A phone has no minus on its keyboard for numbers.
        ['hallShiftAngle', 'number', 'text'],
        ['voltageCalibration', 'number', 'text'],
        ['portPd0Program', 'choice', 'numeric'],
        ['portPd0Io', 'choice', 'numeric'],
        ['portPd0Sw', 'switch', 'numeric'],
    ] as const) {
        const field = all.get(name)!;
        assert.deepEqual([field.kind, field.keyboard], [kind, keyboard], name);
    }

    // Only what the controller reports can't be changed.
    assert.deepEqual(
        [...all.values()]
            .filter((x) => x.kind === 'readOnly')
            .map((x) => x.id)
            .sort(),
        ['hardwareVersion', 'model', 'softwareVersion']
    );
});

test('limits are only shown when they are known', () => {
    const all = shown(change({}));
    assert.equal(all.get('maxRpmGear1')!.range, '0 to 100 %');
    assert.equal(all.get('softStartGrade')!.range, '1 to 16');
    assert.equal(all.get('hallShiftAngle')!.range, '-180 to 180 °');
    assert.equal(all.get('movingVehicleBoosterSpeed')!.range, '0 to 100 %');
    assert.equal(all.get('fluxWeakeningKI')!.range, '100 to 1200');

    for (const [name, { range }] of all) {
        const field = fields[name];
        const isKnown =
            field.type === 'number' &&
            (field.min !== undefined || field.max !== undefined);
        assert.equal(!!range, isKnown, name);
    }
});

test('a problem says what is allowed, and if that is only what fits', () => {
    const problem = (name: FieldName, entry: string) =>
        shown(change({}, { [name]: entry })).get(name)!.error;
    assert.equal(problem('maxRpmGear1', '101'), 'The highest value is 100 %.');
    assert.equal(problem('softStartGrade', '0'), 'The lowest value is 1.');
    assert.match(
        problem('overvoltage', '7000'),
        /highest value is 6553.5 V\. .*only what can be stored/
    );
    assert.match(
        problem('overvoltage', '-1'),
        /lowest value is 0.0 V\. .*only/
    );
    assert.equal(
        problem('overvoltage', '1.55'),
        text('problem.tooManyDecimals', { decimals: 1 })
    );
    assert.equal(problem('polePairs', '1.5'), 'Enter a whole number.');
    assert.match(problem('polePairs', ''), /^Enter a number/);
    // It isn't a problem when it only isn't used yet.
    assert.equal(problem('polePairs', '17'), '');
});

test('a changed field has the old value and what was typed', () => {
    const edited = change({ overvoltage: '90' }, { polePairs: '1x' });
    const all = shown(edited);
    const overvoltage = all.get('overvoltage')!;
    assert.deepEqual(
        [overvoltage.changed, overvoltage.text, overvoltage.was],
        [true, '90.0', 'Changed, was 86.0 V']
    );
    const polePairs = all.get('polePairs')!;
    assert.deepEqual(
        [polePairs.changed, polePairs.text, polePairs.still],
        [true, '1x', 'Not used, still 16']
    );
    assert.equal(
        [...all.values()].filter((x) => x.changed).length,
        2,
        'and no other one'
    );
});

test('a choice that nobody knows stays, and can be chosen again', () => {
    const bytes = [...EXAMPLE];
    // Brand 0, voltage 9
    bytes[1] = 9;
    const original = { current: bytes, entries: {}, original: bytes };
    const field = shown(original).get('voltage')!;
    assert.equal(field.text, '9');
    assert.deepEqual(field.choices.at(-1), {
        label: 'Unknown (9)',
        value: '9',
    });
    const current = enterText(original, 'voltage', '2');
    const changed = { ...original, current };
    assert.equal(shown(changed).get('voltage')!.choices.at(-1)!.value, '9');
    assert.deepEqual([...enterText(changed, 'voltage', '9')], bytes);
    // The controller doesn't have it, so it isn't in the list.
    assert.equal(shown(change({})).get('voltage')!.choices.length, 6);
});

test('functions that nobody knows are after the others', () => {
    const { choices, unknownChoices } = shown(change({})).get(
        'portPd0Program'
    )!;
    assert.equal(choices.length + unknownChoices.length, 83);
    assert.ok(unknownChoices.length > 5);
    assert.deepEqual(
        choices.filter((x) => /unknown/i.test(x.label)),
        []
    );
    assert.deepEqual(
        unknownChoices.filter((x) => !/^\d+: Unknown function$/.test(x.label)),
        []
    );
    // One that isn't in any list
    const bytes = [...EXAMPLE];
    bytes[69] = 80;
    const edited = { current: bytes, entries: {}, original: bytes };
    assert.deepEqual(
        shown(edited).get('portPd0Program')!.unknownChoices.at(-1),
        { label: '81: Unknown function', value: '80' }
    );
    assert.deepEqual(shown(change({})).get('voltage')!.unknownChoices, []);
});

test('ports stay where they are while they are edited', () => {
    const names = (edited: Edited, order = portOrder(EXAMPLE)) =>
        showPorts(edited, order, text).map((x) => x.name);
    const before = names(change({}));
    assert.equal(before[0], 'PA11');
    const edited = change({ portPa11Program: '0', portPd0Program: '2' });
    assert.deepEqual(names(edited), before);
    const port = showPorts(edited, portOrder(EXAMPLE), text)[0];
    assert.equal(port.function.label, 'PA11');
    assert.equal(port.changed, false, 'the function is always in view');
    const [other] = showPorts(
        change({ portPa11Sw: '1' }),
        portOrder(EXAMPLE),
        text
    );
    assert.equal(other.changed, true);
});

test('the review has every change once, by tab', () => {
    const tabs = showChanges(
        change(
            {
                hallShiftAngle: '-60',
                motorMaxTemp: '185',
                overvoltage: '80',
                portPd0Program: '126',
                portPd0Sw: '1',
                softStart: '1',
            },
            { polePairs: '300' }
        ),
        FAHRENHEIT,
        text
    );
    assert.deepEqual(
        tabs.map((tab) => [
            tab.label,
            ...tab.rows.map((x) => `${x.label}: ${x.from} → ${x.to}`),
        ]),
        [
            [
                'Basic',
                'Overvoltage limit: 86.0 V → 80.0 V',
                'Soft start: Off → On',
            ],
            [
                'Motor',
                'Pole pairs: 16 → 300',
                'Hall sensor angle: 120 ° → -60 °',
                'Motor: end of reducing power: 180 °C (356 °F) → 185 °C (365 °F)',
            ],
            [
                'Ports',
                'PD0: Momentary: Off → On',
                'PD0: Function: 1: Not used → 127: CAN ID B',
            ],
        ]
    );
    const rows = new Map(
        tabs.flatMap((x) => x.rows).map((x) => [x.id, x] as const)
    );
    assert.match(rows.get('polePairs')!.problem, /^Not used yet\. The highest/);
    assert.match(rows.get('portPd0Program')!.risk, /CAN ID/);
    assert.match(rows.get('hallShiftAngle')!.risk, /run away/);
    assert.equal(rows.get('overvoltage')!.risk, '');
    assert.equal(rows.get('portPd0Sw')!.risk, '');
    assert.deepEqual(showChanges(change({}), CELSIUS, text), []);
});

test('saving says which changes are in the file', () => {
    assert.equal(
        savedText('a.ini', change({}), text),
        'Saved a.ini to your downloads'
    );
    assert.equal(fileChangesText(change({}), text), '');
    const one = change({ polePairs: '17' });
    assert.match(
        savedText('a.ini', one, text),
        /with 1 change\. The controller is not changed\.$/
    );
    assert.match(fileChangesText(one, text), /has 1 change\.$/);
    const both = change(
        { overvoltage: '80', rateOfRise: '30' },
        { polePairs: 'x' }
    );
    assert.match(
        savedText('a.ini', both, text),
        /^Saved a\.ini, with 2 of 3 changes\. The controller is not changed\.$/
    );
    assert.match(
        missingText(both, text),
        /^Not in the file, .* can not be used: Pole pairs\.$/
    );
    assert.equal(missingText(one, text), '');
    assert.match(
        fileChangesText(both, text),
        /has 2 of 3 changes\..*: Pole pairs\.$/
    );
    assert.match(
        savedText('a.ini', change({}, { polePairs: 'x' }), text),
        /^Saved a.ini, with 0 of 1 changes\./
    );
    // A good number that the user didn't finish isn't in the file either.
    const typing = change({ overvoltage: '80' }, { polePairs: '20' });
    assert.match(savedText('a.ini', typing, text), /with 1 of 2 changes\./);
    assert.match(missingText(typing, text), /not finished: Pole pairs\.$/);
    assert.doesNotMatch(fileChangesText(typing, text), /can not be used/);
    assert.equal(
        fileChangesText(change({}, { polePairs: '20' }), text),
        text('file.unfinished', { fields: 'Pole pairs' })
    );
    assert.equal(
        barText(2, false, false, text),
        '2 changes, not in the controller'
    );
    assert.equal(
        barText(2, false, true, text),
        '2 changes, may be in the controller'
    );
    assert.equal(barText(1, true, true, text), '1 change');
    assert.equal(countText(1, text), '1 change');
});
