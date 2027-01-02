import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EXAMPLE_PAGES, fromHex, SERIAL, text } from './helpers';
import { FieldName, fieldNames, fields } from '../src/fields';
import {
    blindSettings,
    copyDifferences,
    applyPlan,
    approveBlindWrite,
    approveWrite,
    assertOnly,
    checkWrite,
    differences,
    isSameSettings,
    WriteOrder,
    WritePlan,
} from '../src/controller/write-order';
import {
    changedFields,
    fieldBits,
    readField,
    writeField,
} from '../src/controller/field-values';
import { isProgramReply, LiveData } from '../src/controller/protocol';
import { ControllerRecord } from '../src/controller/write-state';
import { TemperatureUnit } from '../src/controller/temperature';
import {
    prepareBlindWrite,
    prepareWrite,
    selectsCanId,
    startsLearning,
    unusualFields,
    WriteSource,
} from '../src/controller/write-plan';
import { REAL_ANSWERS } from './write-controller';
import { SettingsState } from '../src/services/settings.service';
import { WriteChoices, writeForm } from '../src/controller/show-write';

const EXAMPLE = SERIAL;
const program = fieldNames.find((x) => x.endsWith('Program'))!;
const live = { faults: 0, rpm: 0 } as LiveData;
const change = (bytes: readonly number[], name: FieldName, stored: number) =>
    writeField(bytes, fields[name], stored);
const planFor = (
    desired: readonly number[],
    names: FieldName[]
): WritePlan => ({
    before: EXAMPLE,
    bytes: [],
    desired,
    faults: [],
    fields: names,
    isWhole: false,
});
const nothing: (readonly number[])[] = [];
const silence = { answers: 0, bytes: 0, live: null };
const evidence = { live, reads: [EXAMPLE, EXAMPLE] };

// Written by hand from the protocol page: a request with the first page
test('the messages are the documented ones', () => {
    const order = approveBlindWrite(EXAMPLE, nothing, silence);
    assert.equal(order.isStarted, false);
    assert.deepEqual(
        [...WriteOrder.take(order)],
        fromHex('02 50 01 14 02 03 5c 02 3a 0a 00 78 22 60 02 26 05 d2 00 51')
    );
    assert.equal(order.isStarted, true);
    const rest = [2, 3, 4, 5, 6, 7].map(() => [...WriteOrder.take(order)]);
    // Page 4 ends with the calibration, which page 5 ends with when it is read.
    const pages = EXAMPLE_PAGES.with(3, EXAMPLE_PAGES[3].with(16, 0x0a)).with(
        5,
        EXAMPLE_PAGES[5].with(16, 0x60)
    );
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
        assert.throws(
            () => approveBlindWrite(bad, nothing, silence),
            /REV_4709/
        );
    }

    // Changing the list afterwards changes nothing.
    const bytes = [...EXAMPLE];
    const order = approveBlindWrite(bytes, nothing, silence);
    bytes[0] = 99;
    assert.equal(WriteOrder.take(order)[3], 20);
});

test('only the bits of the chosen fields come from the other settings', () => {
    const inverted = EXAMPLE.map((x) => x ^ 0xff);

    for (const name of fieldNames.filter((x) => !fields[x].readOnly)) {
        const bytes = checkWrite(
            // The brand becomes the one of the factory mode.
            {
                ...planFor(inverted, [name]),
                factory: applyPlan(EXAMPLE, planFor(inverted, [name])),
            },
            evidence
        );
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

test('the factory mode needs a confirmation of exactly these settings', () => {
    const brand = EXAMPLE.with(1, EXAMPLE[1] | 0xf0);
    const voltage = EXAMPLE.with(11, 0).with(12, 21);
    const nothing: number[][] = [];
    const silence = { answers: 0, bytes: 0, live: null };

    for (const [settings, name] of [
        [brand, 'brand'],
        [voltage, 'underVoltage'],
    ] as const) {
        const plan = planFor(settings, [name]);

        for (const factory of [undefined, EXAMPLE, settings.with(4, 77)]) {
            assert.throws(
                () => checkWrite({ ...plan, factory }, evidence),
                /REV_4732/
            );
            assert.throws(
                () => approveBlindWrite(settings, nothing, silence, factory),
                /REV_4732/
            );
        }

        // The leftovers are different each time.
        const factory = settings.with(115, 99);
        assert.deepEqual(checkWrite({ ...plan, factory }, evidence), settings);
        assert.ok(approveBlindWrite(settings, nothing, silence, settings));
    }

    // Close to it is something else.
    const near = EXAMPLE.with(1, 0xe2).with(11, 0).with(12, 22);
    assert.ok(checkWrite(planFor(near, ['brand', 'underVoltage']), evidence));
    assert.ok(approveBlindWrite(near, nothing, silence));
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
    const onlyPoles = { bytes: [], fields: ['polePairs' as const] };
    assertOnly(EXAMPLE, to, onlyPoles);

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
            () => assertOnly(EXAMPLE, to.with(byte, to[byte] ^ bit), onlyPoles),
            /REV_4701/,
            `byte ${byte}`
        );
    }

    assert.throws(
        () => assertOnly(EXAMPLE, to, { bytes: [], fields: [] }),
        /REV_4701/
    );
    // Data without a field, only in the bytes that are named
    const back = to.with(46, to[46] ^ 1);
    assertOnly(EXAMPLE, back, { ...onlyPoles, bytes: [46] });
    assert.throws(
        () => assertOnly(EXAMPLE, back, { ...onlyPoles, bytes: [51] }),
        /REV_4701/
    );
    assert.throws(
        () => assertOnly(EXAMPLE, to, { ...onlyPoles, bytes: [46] }),
        /REV_4701/
    );
    assert.throws(() => assertOnly(EXAMPLE, EXAMPLE, onlyPoles), /REV_4701/);
    assert.throws(
        () => assertOnly(EXAMPLE.slice(1), to.slice(1), onlyPoles),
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
    const ignored = (settings: readonly number[]) =>
        settings.flatMap((x, i) =>
            isSameSettings(settings, settings.with(i, x ^ 1)) ? [i] : []
        );
    const leftovers = [112, 113, 114, 115, 116, 117, 118];
    assert.deepEqual(ignored(EXAMPLE), [67, ...leftovers]);
    // The blue adapter makes the versions and the CAN bus settings.
    assert.deepEqual(ignored(EXAMPLE_PAGES.flat()), [
        ...[49, 50, 67, 101],
        ...leftovers,
    ]);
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
    const { bytes, fields: names } = differences(sent, damaged);
    assert.deepEqual(bytes, [46]);
    assert.deepEqual(names.toSorted(), ['polePairs', 'secureBoot']);
    assert.deepEqual(differences(sent, sent.with(67, 1).with(118, 1)), {
        bytes: [],
        fields: [],
    });
    assert.deepEqual(differences(sent, sent.with(101, 1)).bytes, [101]);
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
const recordFor = (now: readonly number[]): ControllerRecord => ({
    accepted: { bytes: [], fields: [] },
    base: null,
    fault: false,
    faultStays: false,
    id: 1,
    isClosed: false,
    isRestarted: false,
    isUnread: false,
    learned: [],
    now,
    portsBefore: {},
    readTime: 1,
    wanted: now,
    write: {
        arrived: true,
        confirmed: true,
        fields: null,
        isBack: false,
        left: { bytes: [], fields: [] },
        pages: 7,
        repeated: [],
        time: 1,
    },
});
const unknown: WriteSource = { had: [], known: null, origin: 'file' };
// The user said that it is the controller that was read last.
const saidToBe = (now: readonly number[]): WriteSource => ({
    ...unknown,
    had: [now],
    known: {
        ...recordFor(now),
        write: { ...recordFor(now).write, fields: ['polePairs'] },
    },
});
const usual: WriteChoices = {
    blind: false,
    faults: [],
    isWhich: false,
    source: unknown,
    withCalibration: null,
    withCan: null,
};
const formWith = (state: SettingsState, choices: Partial<WriteChoices>) =>
    writeForm(state, { ...usual, ...choices }, TemperatureUnit.CELSIUS, text);
const form = (state: SettingsState, blind = false) =>
    formWith(state, { blind, withCalibration: true });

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
    assert.deepEqual(ticks, ['field:busCurrentLimit']);
    // Bits of U and D at the same time. The app has no choice for it.
    const name = program.replace('Program', 'Fud') as FieldName;
    const { byte } = fields[name];
    const strange = EXAMPLE.with(byte, EXAMPLE[byte] | 0x06);
    assert.ok(unusualFields(strange).includes(name));
    assert.ok(form(stateOf(EXAMPLE, strange)).ticks.includes(`field:${name}`));
});

test('self-learning and CAN IDs are noticed', () => {
    const learning = change(EXAMPLE, program, 21);
    const canId = change(EXAMPLE, 'portPd15Program', 120);
    // The usual one, and a port that selects nothing
    assert.equal(selectsCanId(change(EXAMPLE, 'portPd15Program', 127)), false);
    assert.equal(selectsCanId(change(EXAMPLE, 'portPd0Program', 120)), false);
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
        ['learning']
    );
    // It is there already, and stays.
    assert.deepEqual(
        form(stateOf(learning, change(learning, 'polePairs', 17))).checks.map(
            (x) => x.id
        ),
        ['learning']
    );
    assert.deepEqual(
        form(stateOf(null, canId), true).checks.map((x) => x.id),
        ['unknown', 'sameController', 'backup', 'canSetting', 'canId']
    );
});

test('writing without reading still looks at what is known', () => {
    const changed = change(EXAMPLE, 'polePairs', 17);
    const said = saidToBe(EXAMPLE);
    assert.deepEqual(
        prepareBlindWrite(stateOf(EXAMPLE, changed), said).settings,
        changed
    );
    assert.equal(
        prepareBlindWrite(stateOf(EXAMPLE, changed.with(0, 99)), said).cannot,
        'otherModel'
    );
    assert.equal(
        prepareBlindWrite(stateOf(EXAMPLE, changed.with(49, 99)), said)
            .otherVersion,
        true
    );
    assert.equal(
        prepareBlindWrite(stateOf(EXAMPLE, changed.with(50, 99)), said)
            .otherVersion,
        true
    );
    assert.equal(
        prepareBlindWrite(
            {
                ...stateOf(EXAMPLE),
                viewed: {
                    ...stateOf(EXAMPLE).viewed!,
                    entries: { polePairs: 'x' },
                },
            },
            said
        ).cannot,
        'unused'
    );
    assert.equal(
        prepareBlindWrite({ ...stateOf(EXAMPLE), viewed: null }, said).cannot,
        'noSettings'
    );
    assert.equal(
        form({ ...stateOf(EXAMPLE), viewed: null }, true).cannot,
        'noSettings'
    );
    const { key, tabs } = formWith(stateOf(EXAMPLE, changed), {
        blind: true,
        source: said,
    });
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
        [{ answers: 1, bytes: 24, live: null }, /REV_4714/],
        [{ answers: 0, bytes: 0, live }, /REV_4714/],
        [{ answers: 5, bytes: 0, live: { ...live, rpm: 1 } }, /REV_4713/],
        [{ answers: 0, bytes: 0, live: { ...live, rpm: -1 } }, /REV_4713/],
        // Not one complete message, but something is there.
        [{ answers: 0, bytes: 1, live: null }, /REV_4715/],
    ] as const) {
        assert.throws(
            () => approveBlindWrite(EXAMPLE, nothing, evidence),
            error
        );
    }
});

test('CAN bus settings are only in the plan when they are confirmed', () => {
    const desired = change(EXAMPLE, 'polePairs', 17).map((x, i) =>
        i === 101 ? 0x11 : x
    );
    const plan = planFor(desired, ['polePairs']);
    assert.equal(checkWrite(plan, evidence)[101], 0x60);
    assert.equal(checkWrite({ ...plan, bytes: [101] }, evidence)[101], 0x11);
    // Without a difference, somebody confirmed something else.
    assert.throws(
        () =>
            checkWrite(
                { ...plan, bytes: [101], desired: desired.with(101, 0x60) },
                evidence
            ),
        /REV_4701/
    );
    const only = { ...planFor(desired, []), bytes: [101] };
    assert.deepEqual(checkWrite(only, evidence), EXAMPLE.with(101, 0x11));
    // Other changes than the CAN bus settings are not covered by it.
    assert.throws(
        () => assertOnly(EXAMPLE, desired, { bytes: [101], fields: [] }),
        /REV_4701/
    );
});

test('each calibration and each version is noticed on its own', () => {
    const names = [
        'voltageCalibration',
        'currentCalibration',
        'weakFluxCalibration',
    ] as const;
    const formOf = (bytes: readonly number[], withCalibration: boolean) =>
        formWith(stateOf(EXAMPLE, bytes), { withCalibration });

    for (const name of names) {
        const bytes = change(
            EXAMPLE,
            name,
            readField(EXAMPLE, fields[name]) + 1
        );
        assert.equal(formOf(bytes, false).cannot, 'noChanges');
        assert.equal(
            formOf(bytes, false).calibration,
            text('write.calibration', { fields: text(`field.${name}`) })
        );
        const { ticks, work } = formOf(bytes, true);
        assert.ok(ticks.includes(`field:${name}`));
        assert.deepEqual((work as any).plan.fields, [name]);
    }

    for (const byte of [49, 50]) {
        const bytes = change(EXAMPLE, 'polePairs', 17).map((x, i) =>
            i === byte ? x + 1 : x
        );
        const checks = (blind: boolean) =>
            formWith(stateOf(EXAMPLE, bytes), {
                blind,
                source: saidToBe(EXAMPLE),
            }).checks.filter((x) => x.id.startsWith('otherVersion'));
        // After reading, the numbers of a file stay out, and the box names them.
        const [box, ...others] = checks(false);
        assert.deepEqual([box.id, others], ['otherVersionStays', []]);
        assert.match(box.text, /version \(.*2\.\d+.*\(.*2\.\d+.*not written/);
        assert.deepEqual(
            checks(true).map((x) => x.id),
            ['otherVersion'],
            `${byte}`
        );
    }

    assert.ok(
        form(stateOf(EXAMPLE, change(EXAMPLE, program, 21)), true).checks.some(
            (x) => x.id === 'learning'
        )
    );
});

test('a CAN box that is ticked for another file writes nothing', () => {
    const { work } = formWith(
        stateOf(EXAMPLE, change(EXAMPLE, 'polePairs', 17)),
        { withCan: true }
    );
    assert.deepEqual((work as any).plan.bytes, []);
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
    assert.equal(prepareBlindWrite(state, unknown).before, null);
    // That was another connection, so it says nothing about this controller.
    assert.equal(prepareBlindWrite({ ...state, last }, unknown).before, null);
    // Unless the user said that it is the same one.
    const known = recordFor(EXAMPLE);
    const said = prepareBlindWrite(state, { ...unknown, known });
    assert.deepEqual([said.before, said.now], [EXAMPLE, EXAMPLE]);
    // Something was sent since then.
    const sent = { ...known, isUnread: true };
    assert.equal(
        prepareBlindWrite(state, { ...unknown, known: sent }).now,
        null
    );
});

test('copying what is different keeps all other bits', () => {
    // Bit 0 has no field, and bit 7 has one.
    const to = EXAMPLE.with(46, 0x70);
    const from = EXAMPLE.with(46, 0xf3).with(101, 9);
    const copy = (bytes: number[], names: FieldName[]) =>
        copyDifferences(from, to, { bytes, fields: names });
    assert.deepEqual(copy([46], []), to.with(46, 0x73));
    assert.deepEqual(copy([], ['motorRotationReversed']), to.with(46, 0xf0));
    assert.deepEqual(copy([46, 101], ['motorRotationReversed']), from);
    // The same the other way around
    assert.deepEqual(
        copyDifferences(to, from, { bytes: [46], fields: [] }),
        from.with(46, 0xf0)
    );
});

test('a file with a value that was reported as wrong needs a tick', () => {
    const wrong = change(EXAMPLE, 'softStartGrade', 9);
    const record = {
        ...recordFor(wrong),
        base: EXAMPLE,
        wanted: change(EXAMPLE, 'polePairs', 17),
    };
    const checks = (
        before: readonly number[],
        file: readonly number[],
        known: ControllerRecord | null = record
    ) =>
        formWith(stateOf(before, file), { source: { ...unknown, known } })
            .checks;
    const find = (...x: Parameters<typeof checks>) =>
        checks(...x).find((y) => y.id === 'sameInFile');
    const file = change(wrong, 'overvoltage', 80);
    const found = find(wrong, file);
    assert.match(found!.text, /Soft start/);
    // The poles are only the way back.
    assert.doesNotMatch(found!.text, /Pole/);
    // Without a name, too
    assert.ok(find(EXAMPLE.with(101, 1), file.with(101, 1).with(30, 8)));
    assert.equal(find(wrong, file, null), undefined);
    // The file has the right one.
    assert.equal(find(wrong, change(EXAMPLE, 'overvoltage', 80)), undefined);
    assert.equal(find(EXAMPLE, change(EXAMPLE, 'overvoltage', 80)), undefined);
});

test('CAN bus settings are not mentioned as unknown data', () => {
    const stays = (bytes: readonly number[]) =>
        form(stateOf(EXAMPLE, bytes)).unknownStays;
    assert.equal(stays(EXAMPLE.with(101, 1)), false);
    assert.equal(stays(EXAMPLE.with(46, EXAMPLE[46] ^ 1)), true);
});

// Bits 0 to 2 of byte 46, bit 7 of byte 51 and the high ones of the ports have no
// field, and bit 3 of byte 46 has one.
const OTHER = change(EXAMPLE, 'polePairs', 17)
    .with(46, EXAMPLE[46] ^ 0x0f)
    .with(51, EXAMPLE[51] ^ 0x80)
    .with(68, EXAMPLE[68] ^ 0x90)
    .with(101, 0x11)
    .with(112, EXAMPLE[112] ^ 1);
const KEPT = change(EXAMPLE, 'polePairs', 17)
    .with(46, EXAMPLE[46] ^ 0x08)
    .with(101, 0x11);

test('without reading, unknown data of a file stays out when the own is known', () => {
    const state = stateOf(EXAMPLE, OTHER);
    const said = saidToBe(EXAMPLE);
    const shown = formWith(state, { blind: true, source: said });
    assert.equal(shown.unknownStays, true);
    assert.deepEqual((shown.work as any).settings, KEPT);
    // The same as the normal way, with the CAN bus settings
    assert.deepEqual(
        checkWrite(
            {
                ...planFor(OTHER, ['polePairs', 'hillHoldControlHHC']),
                bytes: [101],
                fields: changedFields(EXAMPLE, OTHER),
            },
            evidence
        ),
        KEPT
    );
    const kept = stateOf(EXAMPLE, KEPT);
    assert.equal(
        formWith(kept, { blind: true, source: said }).unknownStays,
        false
    );
    // Going back to an own backup
    const source: WriteSource = {
        ...said,
        had: [EXAMPLE, OTHER],
        origin: 'backup',
    };
    const own = formWith(state, { blind: true, source });
    assert.equal(own.unknownStays, false);
    // It isn't in the list, so it has a box.
    assert.ok(own.checks.some((x) => x.id === 'unknownData'));
    assert.ok(!shown.checks.some((x) => x.id === 'unknownData'));
    // Only what is left over from another page is different each time.
    assert.deepEqual((own.work as any).settings, OTHER.with(112, EXAMPLE[112]));
    // Nothing is known, so everything is sent, and the user has to agree to it.
    const alone = form(stateOf(null, OTHER), true);
    assert.equal(alone.unknownStays, false);
    assert.deepEqual((alone.work as any).settings, OTHER);
    const { text: about } = alone.checks.find((x) => x.id === 'unknown')!;
    assert.match(about, /without a known meaning.* is sent too/);
});

test('there is no order for unknown data of somebody else', () => {
    const approve = (x: readonly number[], isOwn = false) =>
        approveBlindWrite(x, isOwn ? [EXAMPLE, x] : [EXAMPLE], silence);

    for (const [i, bits] of [
        [46, 1],
        [51, 0x80],
        [68, 0x90],
        [112, 1],
    ]) {
        const bytes = EXAMPLE.with(i, EXAMPLE[i] ^ bits);
        assert.throws(() => approve(bytes), /REV_4716/, `${i}`);

        // The last ones are never from the file.
        if (i < 112) {
            assert.ok(approve(bytes, true));
        }

        assert.ok(approveBlindWrite(bytes, nothing, silence));
    }

    assert.throws(() => approve(OTHER), /REV_4716/);
    assert.ok(approve(KEPT));
});

test('nothing that a blue adapter made up is written', () => {
    const blue = EXAMPLE_PAGES.flat();
    const own = change(SERIAL, 'polePairs', 17).with(49, 99).with(50, 98);
    // The original software saves the calibration there.
    const saved = blue.with(67, 10);

    for (const [now, opened] of [
        [own, blue],
        [own, saved],
        [blue, own],
    ]) {
        const { checks, work } = formWith(stateOf(now, opened), {
            source: { ...unknown, had: [opened], origin: 'backup' },
        });
        assert.ok(work?.kind === 'plan');
        assert.deepEqual(work.plan.fields, ['polePairs']);
        assert.deepEqual(work.plan.bytes, []);
        assert.deepEqual(work.left, { bytes: [], fields: [] });
        const ids = checks.map((x) => x.id);
        assert.ok(!ids.some((x) => /Version|canSetting/.test(x)), ids.join());
        const sent = checkWrite(work.plan, { live, reads: [now, now] });
        assert.deepEqual(
            [49, 50, 101].map((i) => sent[i]),
            [49, 50, 101].map((i) => now[i])
        );
    }

    // Settings from a Revvia CAN Bridge don't have another model either.
    const bridge = [0, 49, 50, 101].reduce((x, i) => x.with(i, 0), own);
    const { otherModel, plan, unknownModel } = prepareWrite(
        stateOf(blue, bridge),
        { ...unknown, origin: 'file' },
        { faults: [], withCalibration: null, withCan: null }
    );
    assert.deepEqual([otherModel, unknownModel], [false, true]);
    assert.deepEqual(plan!.fields, ['polePairs']);

    const blindly = (opened: number[], ...had: number[][]) => {
        const sent = blindSettings(opened, had);
        // It is what was confirmed, also when it is worked out again.
        assert.deepEqual(blindSettings(sent, had), sent);

        return [49, 50, 101].map((i) => sent[i]);
    };
    assert.deepEqual(blindly(blue, own), [99, 98, 0x60]);
    assert.deepEqual(blindly(saved, own), [99, 98, 0x60]);
    // The ones of the file are better than those.
    assert.deepEqual(blindly(own, blue), [99, 98, 0x60]);
    // And so are the last ones that are from the controller.
    assert.deepEqual(blindly(blue, blue, own), [99, 98, 0x60]);
});

test('a result that only looks like a blue adapter can be written', () => {
    const now = EXAMPLE.with(49, 99).with(50, 98).with(101, 0x20);
    const plan = {
        ...planFor(EXAMPLE, ['softwareVersion', 'hardwareVersion']),
        before: now,
    };
    const sent = checkWrite(plan, { live, reads: [now, now] });
    assert.deepEqual(sent, EXAMPLE_PAGES.flat());
});

test('going back restores everything, and a file from elsewhere does not', () => {
    // The controller now, and what it had
    const now = change(OTHER, 'voltageCalibration', 1600);
    const state = stateOf(now, EXAMPLE);
    const back: WriteSource = { ...unknown, had: [EXAMPLE], origin: 'backup' };
    const whole = formWith(state, { source: back });
    assert.ok(whole.work?.kind === 'plan');
    const { left, plan } = whole.work;
    assert.deepEqual(plan.bytes.toSorted(), [101, 46, 51, 68]);
    assert.ok(plan.fields.includes('voltageCalibration'));
    assert.deepEqual(left, { bytes: [], fields: [] });
    const sent = checkWrite(plan, { live, reads: [now, now] });
    assert.deepEqual(differences(sent, EXAMPLE), { bytes: [], fields: [] });
    const ids = whole.checks.map((x) => x.id);
    assert.ok(ids.includes('canSetting') && ids.includes('unknownData'));
    // It is dangerous, so it needs a tick of its own.
    assert.ok(whole.ticks.includes('field:voltageCalibration'));

    // Left out by the user
    const part = formWith(state, {
        source: back,
        withCalibration: false,
        withCan: false,
    });
    assert.deepEqual((part.work as any).left, {
        bytes: [101],
        fields: ['voltageCalibration'],
    });

    // What was only sent goes back, but not data that it never had.
    const wanted = formWith(state, {
        source: { ...unknown, had: [now], origin: 'wanted' },
    });
    assert.deepEqual((wanted.work as any).plan.bytes, [101]);
    assert.equal(wanted.unknownStays, true);

    for (const origin of ['file', 'otherBackup'] as const) {
        const { can, calibration, work } = formWith(state, {
            source: { ...back, origin },
        });
        assert.ok(can && calibration, origin);
        assert.deepEqual((work as any).plan.bytes, []);
        assert.ok(!(work as any).plan.fields.includes('voltageCalibration'));
    }
});

test('the user has to check the model when nothing else can', () => {
    // These are not on the CAN bus.
    const can = [0, 49, 50, 101].reduce((x, i) => x.with(i, 0), EXAMPLE);
    const state = stateOf(can, change(can, 'polePairs', 17));

    for (const origin of ['file', 'otherBackup', 'backup', 'wanted'] as const) {
        const { checks } = formWith(state, { source: { ...unknown, origin } });
        assert.equal(
            checks.some((x) => x.id === 'unknownModel'),
            origin === 'file' || origin === 'otherBackup',
            origin
        );
    }
});

test('another model is only written back, never from somewhere else', () => {
    const now = change(EXAMPLE, 'polePairs', 17).with(0, 5);
    const state = stateOf(now, EXAMPLE);
    const of = (source: Partial<WriteSource>, blind = false) =>
        formWith(state, { blind, source: { ...unknown, ...source } });
    assert.equal(of({}).cannot, 'otherModel');
    assert.equal(of({ origin: 'otherBackup' }).cannot, 'otherModel');
    const known = recordFor(now);
    const read = { ...known.write, fields: ['polePairs' as const] };
    assert.equal(of({ known: { ...known, write: read } }).cannot, 'otherModel');

    // The wrong file was written without reading, and this is the right one.
    for (const source of [
        { had: [EXAMPLE], origin: 'backup' as const },
        { origin: 'wanted' as const },
        { known },
    ]) {
        const { checks, work } = of(source);
        assert.match(
            checks.find((x) => x.id === 'otherModelStays')!.text,
            /not written/
        );
        assert.deepEqual((work as any).left.fields, ['model']);
        // Its number stays.
        assert.deepEqual((work as any).plan.fields, ['polePairs']);
        assert.equal(of(source, true).cannot, null);
    }
});

test('without knowing what changes, everything that can be dangerous is marked', () => {
    let file: readonly number[] = EXAMPLE;

    for (const [name, value] of [
        ['overvoltage', 6000],
        ['underVoltage', 0],
        ['busCurrentLimit', 60000],
        ['portPd0Program', 63],
    ] as const) {
        file = change(file, name, value);
    }

    const { count, tabs, ticks } = form(stateOf(null, file), true);
    const rows = tabs.flatMap((x) => x.rows);
    const row = (id: FieldName) => rows.find((x) => x.id === id)!;

    for (const id of [
        'overvoltage',
        'underVoltage',
        'busCurrentLimit',
        'voltageCalibration',
        'hallShiftAngle',
        'portPd0Program',
    ] as const) {
        assert.ok(row(id).risk, id);
    }

    assert.equal(row('softStartGrade').risk, '');
    assert.equal(row('softStartGrade').edited, '');
    // The remote throttle needs a tick, and what is usual doesn't.
    assert.ok(ticks.includes('field:portPd0Program'));
    assert.ok(!ticks.includes('field:hallShiftAngle'));
    assert.equal(count, text('write.allUnknown'));
});

test('without reading, nothing from before says what a controller has', () => {
    // It was read on this connection, and became silent. By now, it can be another.
    const changed = change(EXAMPLE, 'polePairs', 17);
    const state = stateOf(EXAMPLE);
    const viewed = { ...state.controller!, current: changed };
    const { checks, count, isLong, origin, tabs, work } = form(
        { ...state, current: false, file: null, view: 'controller', viewed },
        true
    );
    assert.deepEqual(
        checks.map((x) => x.id),
        ['unknownBackup', 'sameController', 'backup', 'canSetting']
    );
    assert.deepEqual((work as any).settings, changed);
    assert.equal(origin, text('write.blindOrigin.backup'));
    // The changes of the user are never folded away.
    assert.ok(isLong);
    assert.match(count, /not known.*own changes: 1 change/);
    const edited = tabs.flatMap((x) => x.rows).filter((x) => x.edited);
    assert.deepEqual(
        edited.map((x) => x.id),
        ['polePairs']
    );
    assert.match(edited[0].edited, /: 16$/);
});

test('without reading, the page does not say that something stays', () => {
    const originWith = (source: Partial<WriteSource>) =>
        formWith(stateOf(null, EXAMPLE), {
            blind: true,
            source: { ...unknown, ...source },
        }).origin;
    assert.equal(originWith({}), text('write.blindOrigin.file'));
    assert.equal(
        originWith({ origin: 'otherBackup' }),
        text('write.blindOrigin.backup')
    );
    assert.equal(originWith({ origin: 'backup' }), '');

    for (const id of ['write.blindOrigin.file', 'write.blindOrigin.backup']) {
        assert.match(text(id), /Everything is sent.*calibration.*CAN/);
    }

    // The sentence next to it is about the only exception.
    assert.match(text('write.unknownBlind'), /exception.*sent as this contr/);
    assert.doesNotMatch(text('write.unknownBlind'), /not written/);
});

test('going back also writes the versions, and names the model number', () => {
    const now = change(EXAMPLE, 'polePairs', 17)
        .with(0, 5)
        .with(49, 9)
        .with(50, 9);
    const of = (origin: WriteSource['origin']) =>
        prepareWrite(
            stateOf(now, EXAMPLE),
            {
                ...unknown,
                had: [EXAMPLE],
                known: recordFor(now),
                origin,
            },
            { faults: [], withCalibration: null, withCan: null }
        );
    const own = of('backup');
    const names = ['polePairs', 'softwareVersion', 'hardwareVersion'];
    assert.deepEqual(own.plan!.fields.toSorted(), names.toSorted());
    assert.deepEqual(own.left, { bytes: [], fields: ['model'] });
    const next = checkWrite(own.plan!, {
        ...evidence,
        reads: [now, now],
    });
    assert.deepEqual(
        [next[0], next[49], next[50]],
        [5, ...EXAMPLE.slice(49, 51)]
    );
    // Never the ones of another controller
    assert.deepEqual(of('file').plan!.fields, ['polePairs']);
    assert.deepEqual(of('file').left.fields.toSorted(), [
        'hardwareVersion',
        'model',
        'softwareVersion',
    ]);
    assert.deepEqual(of('otherBackup').left.fields.toSorted(), [
        'hardwareVersion',
        'model',
        'softwareVersion',
    ]);
});

test('without reading, the page says with what it compares', () => {
    const changed = change(EXAMPLE, 'polePairs', 17);
    const known = { ...recordFor(EXAMPLE), readTime: Date.now() };
    const of = (record: ControllerRecord) =>
        formWith(stateOf(null, changed), {
            blind: true,
            source: { ...unknown, known: record },
        });
    const certain = of(known);
    assert.match(certain.count, /All settings are sent\. Compared.*1 change/);
    assert.ok(!certain.checks.some((x) => x.id === 'unknown'));
    // Something was sent since then, so nobody knows what changes.
    const unread = of({ ...known, isUnread: true });
    assert.equal(unread.count, text('write.allUnknown'));
    assert.ok(unread.checks.some((x) => x.id === 'unknown'));
    assert.ok(unread.tabs.flatMap((x) => x.rows).length > 100);
});

test('without knowing what changes, the marked ones are first, and each text once', () => {
    const file = change(EXAMPLE, 'reverseSpeedMax', 90);
    const { tabs, ticks } = form(stateOf(null, file), true);
    const rows = tabs.flatMap((x) => x.rows);
    const marks = rows.map((x) => !!x.risk);
    const count = marks.lastIndexOf(true) + 1;
    assert.ok(count > 20 && marks.slice(0, count).every(Boolean));
    // Nothing is missing or there twice, also no part of the page.
    const all = Object.keys(fields).filter(
        (x) => !fields[x as FieldName].readOnly
    );
    assert.deepEqual(rows.map((x) => x.id).toSorted(), all.toSorted());
    assert.equal(new Set(tabs.map((x) => x.id)).size, tabs.length);
    const said = rows
        .flatMap((x) => (x.risk ? x.risk.split('\n\n') : []))
        .filter((x) => x !== text('write.riskAbove'));
    assert.equal(new Set(said).size, said.length);
    assert.ok(said.includes(text('risk.safetyPort')));
    // One that has to be ticked says it itself.
    assert.ok(ticks.includes('field:reverseSpeedMax'));
    assert.equal(
        rows.find((x) => x.id === 'reverseSpeedMax')!.risk,
        text('risk.reverseSpeed')
    );
});
