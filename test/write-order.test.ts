import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EXAMPLE_PAGES, fromHex, text } from './helpers';
import { FieldName, fieldNames, fields } from '../src/fields';
import {
    approveBlindWrite,
    approveWrite,
    assertOnly,
    checkWrite,
    compareWrite,
    isSameSettings,
    WriteOrder,
    WritePlan,
} from '../src/controller/write-order';
import {
    fieldBits,
    readField,
    writeField,
} from '../src/controller/field-values';
import { isProgramReply, LiveData } from '../src/controller/protocol';
import { TemperatureUnit } from '../src/controller/temperature';
import {
    prepareBlindWrite,
    selectsCanId,
    startsLearning,
    unusualFields,
} from '../src/controller/write-plan';
import { REAL_ANSWERS } from './write-controller';
import { SettingsState } from '../src/services/settings.service';
import { writeForm } from '../src/controller/show-write';

const EXAMPLE = EXAMPLE_PAGES.flat();
const program = fieldNames.find((x) => x.endsWith('Program'))!;
const live = { faults: 0, rpm: 0 } as LiveData;
const change = (bytes: readonly number[], name: FieldName, stored: number) =>
    writeField(bytes, fields[name], stored);
const planFor = (
    desired: readonly number[],
    names: FieldName[]
): WritePlan => ({
    before: EXAMPLE,
    desired,
    faults: [],
    fields: names,
    withCan: false,
});
const silence = { answers: 0, live: null };
const evidence = { live, reads: [EXAMPLE, EXAMPLE] };

// Written by hand from the protocol page: a request with the first page
test('the messages are the documented ones', () => {
    const order = approveBlindWrite(EXAMPLE, silence);
    assert.equal(order.isStarted, false);
    assert.deepEqual(
        [...WriteOrder.take(order)],
        fromHex('02 50 01 14 02 03 5c 02 3a 0a 00 78 22 60 02 26 05 d2 00 51')
    );
    assert.equal(order.isStarted, true);
    const rest = [2, 3, 4, 5, 6, 7].map(() => [...WriteOrder.take(order)]);
    // Page 4 ends with the calibration, which page 5 ends with when it is read.
    const pages = EXAMPLE_PAGES.with(3, EXAMPLE_PAGES[3].with(16, 0x0a));
    assert.deepEqual(
        rest,
        pages.slice(1).map((x, i) => [0x02, 0x50, i + 2, ...x])
    );
    assert.throws(() => WriteOrder.take(order), /REV_4710/);
});

test('nobody else can make an order', () => {
    const Order = WriteOrder as any;
    assert.throws(() => new Order(Symbol('approved'), EXAMPLE), /REV_4709/);
    assert.throws(() => new Order(undefined, EXAMPLE), /REV_4709/);
    assert.throws(() => WriteOrder.take({} as any), TypeError);
    assert.throws(
        () => WriteOrder.take(Object.create(WriteOrder.prototype)),
        TypeError
    );

    for (const bad of [
        EXAMPLE.slice(1),
        [...EXAMPLE, 0],
        EXAMPLE.with(5, 256),
        EXAMPLE.with(5, -1),
        EXAMPLE.with(5, 1.5),
        EXAMPLE.with(5, NaN),
    ]) {
        assert.throws(() => approveBlindWrite(bad, silence), /REV_4709/);
    }

    // Changing the list afterwards changes nothing.
    const bytes = [...EXAMPLE];
    const order = approveBlindWrite(bytes, silence);
    bytes[0] = 99;
    assert.equal(WriteOrder.take(order)[3], 20);
});

test('only the bits of the chosen fields come from the other settings', () => {
    const inverted = EXAMPLE.map((x) => x ^ 0xff);

    for (const name of fieldNames.filter((x) => !fields[x].readOnly)) {
        const bytes = checkWrite(planFor(inverted, [name]), evidence);
        const bits = fieldBits([name], 119);
        bytes.forEach((x, i) =>
            assert.equal(x ^ EXAMPLE[i], bits[i], `${name}, byte ${i}`)
        );
        assert.equal(
            readField(bytes, fields[name]),
            readField(inverted, fields[name])
        );
    }
});

test('the bits of fields are right for a few that were written by hand', () => {
    const bits = (name: FieldName) =>
        fieldBits([name], 119).flatMap((x, i) => (x ? [[i, x]] : []));
    assert.deepEqual(bits('hillHoldControlHHC'), [[46, 0x08]]);
    assert.deepEqual(bits('secureBoot'), [[51, 0x40]]);
    assert.deepEqual(bits('voltageCalibration'), [
        [13, 0xff],
        [14, 0xff],
    ]);
    const all = fieldBits(fieldNames, 119);
    assert.equal(all[46], 0xf8);
    assert.equal(all[51], 0x7f);
    assert.equal(all[68], 0x0f);
    assert.deepEqual(
        [all[67], all[84], all[101], all[112], all[118]],
        [0, 0xff, 0, 0, 0]
    );
});

test('a plan that says something else than it does is refused', () => {
    const desired = change(EXAMPLE, 'polePairs', 17);
    assert.throws(() => checkWrite(planFor(desired, []), evidence), /REV_4708/);
    assert.throws(
        () => checkWrite(planFor(desired, ['model']), evidence),
        /REV_4708/
    );
    assert.throws(
        () => checkWrite(planFor(desired, ['polePairs', 'model']), evidence),
        /REV_4708/
    );
    // It would not change.
    assert.throws(
        () =>
            checkWrite(planFor(desired, ['polePairs', 'secureBoot']), evidence),
        /REV_4701/
    );
    assert.throws(
        () =>
            checkWrite(
                planFor(desired.with(1, NaN), ['busCurrentLimit']),
                evidence
            ),
        /REV_4701/
    );
});

test('the last check sees every bit that nobody asked for', () => {
    const to = change(EXAMPLE, 'polePairs', 17);
    assertOnly(EXAMPLE, to, ['polePairs']);

    // Bits without a field, a leftover, and another field
    for (const [byte, bit] of [
        [46, 0x01],
        [51, 0x80],
        [68, 0x10],
        [67, 0x01],
        [84, 0x01],
        [101, 0x01],
        [118, 0x80],
        [3, 0x01],
    ]) {
        assert.throws(
            () =>
                assertOnly(EXAMPLE, to.with(byte, to[byte] ^ bit), [
                    'polePairs',
                ]),
            /REV_4701/,
            `byte ${byte}`
        );
    }

    assert.throws(() => assertOnly(EXAMPLE, to, []), /REV_4701/);
    assert.throws(
        () => assertOnly(EXAMPLE, EXAMPLE, ['polePairs']),
        /REV_4701/
    );
    assert.throws(
        () => assertOnly(EXAMPLE.slice(1), to.slice(1), ['polePairs']),
        /REV_4701/
    );
});

test('both answers before writing are needed', () => {
    const plan = planFor(change(EXAMPLE, 'polePairs', 17), ['polePairs']);

    for (const reads of [[null, EXAMPLE], [EXAMPLE, null], [EXAMPLE], []]) {
        assert.throws(() => checkWrite(plan, { live, reads }), /REV_4702/);
    }
});

test('what is sent is what was stored on the device', () => {
    const desired = change(EXAMPLE, 'polePairs', 17);
    const plan = planFor(desired, ['polePairs']);
    const sent = checkWrite(plan, evidence);
    assert.ok(approveWrite(plan, evidence, { before: EXAMPLE, sent }));

    for (const bad of [
        { before: null, sent },
        { before: EXAMPLE.with(3, 1), sent },
        // Also the bytes that are ignored otherwise
        { before: EXAMPLE.with(118, 1), sent },
        { before: EXAMPLE, sent: sent.with(3, 1) },
        { before: EXAMPLE, sent: EXAMPLE },
    ]) {
        assert.throws(() => approveWrite(plan, evidence, bad), /REV_4711/);
    }
});

test('bytes that are always different are ignored, and only these', () => {
    const ignored = EXAMPLE.flatMap((x, i) =>
        isSameSettings(EXAMPLE, EXAMPLE.with(i, x ^ 1)) ? [i] : []
    );
    assert.deepEqual(ignored, [67, 112, 113, 114, 115, 116, 117, 118]);
    assert.equal(isSameSettings(EXAMPLE, EXAMPLE.slice(0, 118)), false);
});

test('they are sent as the last read had them', () => {
    const second = EXAMPLE.with(67, 200).with(118, 201);
    const bytes = checkWrite(
        planFor(change(EXAMPLE, 'polePairs', 17), ['polePairs']),
        { live, reads: [EXAMPLE, second] }
    );
    assert.deepEqual([bytes[67], bytes[118]], [200, 201]);
});

test('comparing says which fields and bytes are different', () => {
    const sent = change(EXAMPLE, 'polePairs', 17);
    const now = change(
        EXAMPLE,
        'secureBoot',
        1 - readField(EXAMPLE, fields.secureBoot)
    );
    const damaged = now.with(46, now[46] ^ 0x01).with(112, 77) as number[];
    assert.deepEqual(compareWrite(sent, damaged, ['polePairs']), {
        missing: ['polePairs'],
        otherBytes: [46],
        unexpected: ['secureBoot'],
    });
    assert.deepEqual(compareWrite(sent, damaged, null), {
        missing: compareWrite(sent, damaged, null).missing,
        otherBytes: [46],
        unexpected: [],
    });
    assert.deepEqual(compareWrite(sent, damaged, null).missing.toSorted(), [
        'polePairs',
        'secureBoot',
    ]);
});

test('only the documented answer is a confirmation', () => {
    for (const answer of REAL_ANSWERS) {
        assert.equal(isProgramReply(answer.slice(2, 22)), true);
    }

    assert.equal(isProgramReply(fromHex('0d 50 46 00')), false);
    assert.equal(isProgramReply(fromHex('0d 59 4e 00')), false);
    assert.equal(isProgramReply(fromHex('05 50 4e 00')), false);
});

const stateOf = (
    controller: readonly number[] | null,
    viewed: readonly number[] = controller!,
    view: SettingsState['view'] = 'file'
): SettingsState => {
    const make = (original: readonly number[], file: string | null) => ({
        current: original,
        entries: {},
        original,
        source: { file, time: new Date(0) },
    });

    return {
        controller: controller && make(controller, null),
        current: !!controller,
        editsNews: null,
        file: make(viewed, 'x'),
        fileError: null,
        last: null,
        view,
        viewed: make(viewed, 'x'),
    };
};
const form = (state: SettingsState, blind = false) =>
    writeForm(
        state,
        { blind, faults: [], withCalibration: true, withCan: false },
        TemperatureUnit.CELSIUS,
        text
    );

test('the list has every field that can be written', () => {
    const { tabs, work } = form(
        stateOf(EXAMPLE, EXAMPLE.map((x) => x ^ 0xff).with(0, EXAMPLE[0]))
    );
    const shown = tabs.flatMap((x) => x.rows.map((y) => y.id)).toSorted();
    const writable = fieldNames.filter((x) => !fields[x].readOnly).toSorted();
    assert.deepEqual(shown, writable);
    assert.ok(work?.kind === 'plan');
    assert.deepEqual([...work.plan.fields].toSorted(), writable);
});

test('dangerous and strange values have to be ticked', () => {
    const higher = change(
        change(
            EXAMPLE,
            'busCurrentLimit',
            readField(EXAMPLE, fields.busCurrentLimit) + 1
        ),
        'polePairs',
        17
    );
    const { ticks } = form(stateOf(EXAMPLE, higher));
    assert.deepEqual(ticks, ['field:busCurrentLimit', 'check:standing']);
    // Bits of U and D at the same time. The app has no choice for it.
    const name = program.replace('Program', 'Fud') as FieldName;
    const { byte } = fields[name];
    const strange = EXAMPLE.with(byte, EXAMPLE[byte] | 0x06);
    assert.ok(unusualFields(strange).includes(name));
    assert.ok(form(stateOf(EXAMPLE, strange)).ticks.includes(`field:${name}`));
});

test('self-learning and CAN IDs are noticed', () => {
    const learning = change(EXAMPLE, program, 21);
    const canId = change(EXAMPLE, program, 120);
    assert.deepEqual([EXAMPLE, learning, canId].map(startsLearning), [
        false,
        true,
        false,
    ]);
    assert.deepEqual([EXAMPLE, learning, canId].map(selectsCanId), [
        false,
        false,
        true,
    ]);
    assert.deepEqual(
        form(stateOf(EXAMPLE, learning)).checks.map((x) => x.id),
        ['learning', 'standing']
    );
    // It is there already, and stays.
    assert.deepEqual(
        form(stateOf(learning, change(learning, 'polePairs', 17))).checks.map(
            (x) => x.id
        ),
        ['learning', 'standing']
    );
    assert.deepEqual(
        form(stateOf(null, canId), true).checks.map((x) => x.id),
        [
            'unknown',
            'sameController',
            'backup',
            'canSetting',
            'canId',
            'standing',
        ]
    );
});

test('writing without reading still looks at what is known', () => {
    const changed = change(EXAMPLE, 'polePairs', 17);
    assert.equal(
        prepareBlindWrite(stateOf(EXAMPLE, changed)).settings,
        changed
    );
    assert.equal(
        prepareBlindWrite(stateOf(EXAMPLE, changed.with(0, 99))).cannot,
        'otherModel'
    );
    assert.equal(
        prepareBlindWrite(stateOf(EXAMPLE, changed.with(49, 99))).otherVersion,
        true
    );
    assert.equal(
        prepareBlindWrite(stateOf(EXAMPLE, changed.with(50, 99))).otherVersion,
        true
    );
    assert.equal(
        prepareBlindWrite({
            ...stateOf(EXAMPLE),
            viewed: {
                ...stateOf(EXAMPLE).viewed!,
                entries: { polePairs: 'x' },
            },
        }).cannot,
        'unused'
    );
    assert.equal(
        prepareBlindWrite({ ...stateOf(EXAMPLE), viewed: null }).cannot,
        'noSettings'
    );
    assert.equal(
        form({ ...stateOf(EXAMPLE), viewed: null }, true).cannot,
        'noSettings'
    );
    const { key, tabs } = form(stateOf(EXAMPLE, changed), true);
    assert.deepEqual(
        tabs.flatMap((x) => x.rows.map((y) => y.id)),
        ['polePairs']
    );
    assert.notEqual(key, form(stateOf(EXAMPLE, changed)).key);
});

test('settings that may be old are not written', () => {
    const changed = change(EXAMPLE, 'polePairs', 17);
    assert.equal(form(stateOf(EXAMPLE, changed)).cannot, null);
    assert.equal(
        form({ ...stateOf(EXAMPLE, changed), current: false }).cannot,
        'noController'
    );
    assert.equal(form(stateOf(null, changed)).cannot, 'noController');
    assert.equal(
        form({ ...stateOf(EXAMPLE), viewed: null }).cannot,
        'noSettings'
    );
});

test('without a backup only when nothing at all was heard', () => {
    for (const [evidence, error] of [
        [{ answers: 1, live: null }, /REV_4714/],
        [{ answers: 0, live }, /REV_4714/],
        [{ answers: 5, live: { ...live, rpm: 1 } }, /REV_4713/],
        [{ answers: 0, live: { ...live, rpm: -1 } }, /REV_4713/],
    ] as const) {
        assert.throws(() => approveBlindWrite(EXAMPLE, evidence), error);
    }
});

test('CAN bus settings are only in the plan when they are confirmed', () => {
    const desired = change(EXAMPLE, 'polePairs', 17).map((x, i) =>
        i === 101 ? 0x11 : x
    );
    const plan = planFor(desired, ['polePairs']);
    assert.equal(checkWrite(plan, evidence)[101], 0x20);
    assert.equal(checkWrite({ ...plan, withCan: true }, evidence)[101], 0x11);
    // Without a difference, somebody confirmed something else.
    assert.throws(
        () =>
            checkWrite(
                { ...plan, desired: desired.with(101, 0x20), withCan: true },
                evidence
            ),
        /REV_4701/
    );
    const only = { ...planFor(desired, []), withCan: true };
    assert.deepEqual(checkWrite(only, evidence), EXAMPLE.with(101, 0x11));
    // Other changes than the CAN bus settings are not covered by it.
    assert.throws(() => assertOnly(EXAMPLE, desired, [], true), /REV_4701/);
});

test('each calibration and each version is noticed on its own', () => {
    const names = [
        'voltageCalibration',
        'currentCalibration',
        'weakFluxCalibration',
    ] as const;
    const formOf = (bytes: readonly number[], withCalibration: boolean) =>
        writeForm(
            stateOf(EXAMPLE, bytes),
            { blind: false, faults: [], withCalibration, withCan: false },
            TemperatureUnit.CELSIUS,
            text
        );

    for (const name of names) {
        const bytes = change(
            EXAMPLE,
            name,
            readField(EXAMPLE, fields[name]) + 1
        );
        assert.equal(formOf(bytes, false).cannot, 'noChanges');
        assert.equal(formOf(bytes, false).calibration, text(`field.${name}`));
        const { ticks, work } = formOf(bytes, true);
        assert.ok(ticks.includes(`field:${name}`));
        assert.deepEqual((work as any).plan.fields, [name]);
    }

    for (const byte of [49, 50]) {
        const bytes = change(EXAMPLE, 'polePairs', 17).map((x, i) =>
            i === byte ? x + 1 : x
        );
        const ids = (blind: boolean) =>
            form(stateOf(EXAMPLE, bytes), blind).checks.map((x) => x.id);
        assert.ok(ids(false).includes('otherVersion'), `${byte}`);
        assert.ok(ids(true).includes('otherVersion'), `${byte}`);
    }

    assert.ok(
        form(stateOf(EXAMPLE, change(EXAMPLE, program, 21)), true).checks.some(
            (x) => x.id === 'learning'
        )
    );
});

test('a CAN box that is ticked for another file writes nothing', () => {
    const { work } = writeForm(
        stateOf(EXAMPLE, change(EXAMPLE, 'polePairs', 17)),
        { blind: false, faults: [], withCalibration: false, withCan: true },
        TemperatureUnit.CELSIUS,
        text
    );
    assert.equal((work as any).plan.withCan, false);
});

test('different numbers with the same percentage are shown as numbers', () => {
    const name = 'movingVehicleBoosterSpeed';
    const [from, to] = [16383, 16384];
    const { tabs } = form(
        stateOf(change(EXAMPLE, name, from), change(EXAMPLE, name, to))
    );
    const row = tabs.flatMap((x) => x.rows).find((x) => x.id === name)!;
    assert.match(row.from, /16383/);
    assert.match(row.to, /16384/);
});

test('only what was known last is used without reading', () => {
    const changed = change(EXAMPLE, 'polePairs', 17);
    const state = stateOf(null, changed);
    const last = {
        current: EXAMPLE,
        entries: {},
        original: EXAMPLE,
        source: { file: null, time: new Date(0) },
    };
    assert.equal(prepareBlindWrite(state).before, null);
    assert.equal(prepareBlindWrite({ ...state, last }).before, EXAMPLE);
});
