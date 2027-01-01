import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import {
    accept,
    askAbout,
    canAccept,
    Contact,
    ControllerRecord,
    deviations,
    isOpen,
    mostImportant,
    NO_CONTACT,
    readBack,
    Reading,
    recordOf,
    StartedWrite,
    startWrite,
    writeTask,
    writeVerdict,
} from '../src/controller/write-state';
import { beginTest, endTest, EXAMPLE } from './write-tab';
import { canText } from '../src/controller/can-setting';
import { FieldName, fields } from '../src/fields';
import { mayRestart } from '../src/controller/write-plan';
import { readField, writeField } from '../src/controller/field-values';
import { TemperatureUnit } from '../src/controller/temperature';
import { showDate } from '../src/i18n/format';
import { EXAMPLE_PAGES, text } from './helpers';
import type { WriteFailure } from '../src/services/write.service';
import { writeOutcome } from '../src/controller/show-outcome';

// What the app knows about a controller that was written to, and what it says

beforeEach(beginTest);
afterEach(endTest);

const set = (name: FieldName, value: number, from = EXAMPLE) =>
    writeField(from, fields[name], value) as number[];
const SENT = set('polePairs', 17);
const LEARNING = set('portPa11Program', 21);
const record = (changes: Partial<ControllerRecord> = {}): ControllerRecord => ({
    accepted: { bytes: [], fields: [] },
    base: EXAMPLE,
    fault: false,
    faultStays: false,
    id: 1,
    isClosed: false,
    isRestarted: false,
    isUnread: false,
    learned: [],
    now: SENT,
    portsBefore: {},
    readTime: 1e12,
    wanted: SENT,
    write: {
        arrived: true,
        confirmed: true,
        fields: ['polePairs'],
        isBack: false,
        left: { bytes: [], fields: [] },
        pages: 7,
        repeated: [],
        time: 1e12,
    },
    ...changes,
});
const show = (
    changes: Partial<ControllerRecord>,
    failure: WriteFailure | null = null,
    isStored = true,
    contact = NO_CONTACT,
    isConnected = true
) =>
    writeOutcome(
        { contact, failure, isConnected, isStored, record: record(changes) },
        TemperatureUnit.CELSIUS,
        text
    )!;
const reading = (
    settings: readonly number[],
    changes: Partial<Reading> = {}
): Reading => ({
    fault: false,
    isFirst: false,
    isRestart: false,
    settings,
    time: 2e12,
    ...changes,
});
// A write that changes these from what is there
const writing = (
    last: ControllerRecord | null,
    before: readonly number[],
    changes: Partial<Record<FieldName, number>>
) => {
    const names = Object.keys(changes) as FieldName[];
    const desired = names.reduce(
        (x, name) => set(name, changes[name]!, x as number[]),
        before
    );

    return startWrite(last, {
        before,
        id: 1,
        plan: { desired, fields: names, bytes: [], isWhole: false },
        settings: desired,
        time: 1e12,
    });
};

// The user said that it was off and on since the write.
const DONE = { isRestarted: true };
// Only a part was sent.
const CUT = { ...record().write, pages: 3 };

test('how the write went does not matter after a restart', () => {
    for (const isRestarted of [true, false]) {
        const said = (write: Partial<ControllerRecord['write']>, id: string) =>
            writeOutcome(
                {
                    contact: NO_CONTACT,
                    failure: null,
                    isConnected: true,
                    isStored: true,
                    record: record({
                        isRestarted,
                        write: { ...record().write, ...write },
                    }),
                },
                TemperatureUnit.CELSIUS,
                text
            )!.details.includes(text(id, { count: 3, total: 7 }));
        assert.equal(
            said({ confirmed: false, pages: 7 }, 'write.notConfirmed'),
            !isRestarted
        );
        assert.equal(said({ pages: 3 }, 'write.interrupted'), !isRestarted);
    }
});

test('every verdict, and what is left to do', () => {
    const cases: [string, string | null, Partial<ControllerRecord>][] = [
        ['unknown', 'problem', { isUnread: true }],
        ['unknown', 'problem', { base: null, now: null }],
        ['stored', 'compare', {}],
        ['stored', 'compare', { base: null }],
        ['kept', null, { isRestarted: true }],
        ['memory', 'memory', { fault: true }],
        ['failed', 'problem', { fault: true, faultStays: true }],
        ['unchecked', 'compare', { fault: null }],
        ['unchecked', 'compare', { fault: null, isRestarted: true }],
        ['old', 'compareOld', { now: EXAMPLE }],
        ['old', null, { isRestarted: true, now: EXAMPLE }],
        // Every write sets the fault, so it says nothing before a restart.
        ['old', 'compareOld', { fault: true, now: EXAMPLE }],
        ['old', 'compareOld', { fault: null, now: EXAMPLE }],
        // It has the old ones, but that is not all.
        ['partly', 'problem', { ...DONE, fault: true, now: EXAMPLE }],
        ['partly', 'problem', { ...DONE, fault: null, now: EXAMPLE }],
        // Nobody knows what it had.
        ['partly', 'problem', { ...DONE, base: null, now: EXAMPLE }],
        ['partly', 'problem', { ...DONE, now: SENT.with(4, 77) }],
        ['partly', 'problem', { ...DONE, now: EXAMPLE.with(101, 1) }],
        // Before a restart, nobody can judge any of them.
        ['memory', 'memory', { base: null, now: EXAMPLE }],
        ['memory', 'memory', { now: SENT.with(4, 77) }],
        ['memory', 'memory', { fault: true, now: SENT.with(4, 77) }],
        ['memory', 'memory', { fault: null, now: SENT.with(4, 77) }],
        ['memory', 'memory', { now: SENT.with(101, 1) }],
        // Except when some pages weren't sent
        ['partly', 'problem', { now: SENT.with(4, 77), write: CUT }],
        [
            'memory',
            'memory',
            { fault: true, now: SENT.with(4, 77), write: CUT },
        ],
        // Every setting with a known meaning is right.
        ['otherData', 'otherData', { ...DONE, now: SENT.with(101, 1) }],
        [
            'otherData',
            'otherData',
            { ...DONE, now: SENT.with(46, SENT[46] ^ 1) },
        ],
        ['partly', 'problem', { ...DONE, fault: true, now: SENT.with(101, 1) }],
        ['partly', null, { ...DONE, isClosed: true, now: EXAMPLE.with(47, 9) }],
        ['stored', 'learning', { now: LEARNING, wanted: LEARNING }],
        [
            'kept',
            'learning',
            { isRestarted: true, now: LEARNING, wanted: LEARNING },
        ],
        // Before a restart, nothing that was read counts after such a write.
        ['mixed', 'memory', { mayBeMixed: true }],
        ['mixed', 'memory', { isUnread: true, mayBeMixed: true }],
        ['mixed', 'memory', { mayBeMixed: true, now: EXAMPLE }],
        ['mixed', null, { isClosed: true, mayBeMixed: true }],
        // The user goes on without a proof of a restart.
        ['unproven', null, { isUnproven: true }],
        ['unproven', null, { fault: true, isUnproven: true }],
        ['unproven', null, { fault: null, isUnproven: true }],
        ['kept', null, { isRestarted: true, isUnproven: true }],
        [
            'failed',
            'problem',
            { fault: true, faultStays: true, isUnproven: true },
        ],
        ['memory', 'memory', { isUnproven: true, now: SENT.with(4, 77) }],
        // These places have no meaning, or are different each time.
        ['stored', 'compare', { now: SENT.with(67, 99).with(115, 99) }],
    ];

    for (const [verdict, task, changes] of cases) {
        const x = record(changes);
        assert.equal(writeVerdict(x), verdict, JSON.stringify(changes));
        assert.equal(writeTask(x), task, `${verdict} ${changes.isClosed}`);
    }
});

const isGood = (x: ControllerRecord) =>
    ['kept', 'learned'].includes(writeVerdict(x));
const pick = <T>(...x: T[]) => x;
const failures: (WriteFailure | null)[] = [
    null,
    ...(['compare', 'interrupted', 'refused'] as const).map((id) => ({
        id,
        text: 'It failed.',
    })),
];

// The rules are written from what the user needs, not from the code.
test('going on without a proof is only offered where it helps', () => {
    const has = (changes: Partial<ControllerRecord>, isConnected = true) =>
        show(changes, null, true, NO_CONTACT, isConnected).buttons.includes(
            'anyway'
        );
    const locked = SENT.with(1, SENT[1] | 0xf0);
    assert.ok(has({}));
    assert.ok(has({ fault: true }));
    assert.ok(has({ fault: null }));
    assert.equal(show({}).steps.at(-1), text('write.step.anyway'));
    assert.ok(!show(DONE).steps.includes(text('write.step.anyway')));
    assert.ok(!has({}, false));

    for (const changes of [
        DONE,
        { now: EXAMPLE },
        { now: SENT.with(4, 77) },
        { write: CUT },
        { isUnproven: true },
        { now: LEARNING, wanted: LEARNING },
        { now: locked, wanted: locked },
        { isUnread: true },
    ]) {
        assert.ok(!has(changes), JSON.stringify(Object.keys(changes)));
    }
});

test('what is said is never better than what is known, in every combination', () => {
    const seen = new Set<string>();
    const nows = pick(
        null,
        SENT,
        EXAMPLE,
        LEARNING,
        SENT.with(4, 77),
        SENT.with(101, 1),
        SENT.with(46, SENT[46] ^ 1),
        SENT.with(49, 1),
        set('hallShiftAngle', 77, LEARNING),
        set('softStartGrade', 9)
    );
    // Whether it is stored, and the connected one: not known, it, or another one
    const contacts: [boolean, Contact][] = [
        [true, NO_CONTACT],
        [false, NO_CONTACT],
        [true, { ...NO_CONTACT, id: 1 }],
        [true, { ...NO_CONTACT, id: 9 }],
        [true, { ...NO_CONTACT, others: [1] }],
    ];
    let count = 0;

    const check = (x: ControllerRecord) => {
        const { base, fault, isUnread, now, wanted } = x;
        const same = (a: readonly number[], b: readonly number[]) =>
            a.slice(0, 112).every((y, i) => i === 67 || y === b[i]);
        const isRight = !!now && !isUnread && same(now, wanted);
        // Only data without a known meaning is different.
        const isOtherData =
            !!now &&
            !isUnread &&
            fault === false &&
            !isRight &&
            same(
                now.with(101, 0).with(46, now[46] & 0xf8),
                [...wanted].with(101, 0).with(46, wanted[46] & 0xf8)
            );
        // Every write sets the fault, and only a restart shows what was stored.
        // When a part wasn't sent, that is why something is different.
        const isTooEarly =
            !!now &&
            !isUnread &&
            !x.isRestarted &&
            !x.faultStays &&
            (x.write.pages === 7 || fault !== false || isRight || isOtherData);
        const isAsBefore =
            !!now &&
            !!base &&
            !isUnread &&
            (fault === false || isTooEarly) &&
            same(now, base);
        const hasPort = (y: readonly number[] | null) =>
            !!y && readField(y, fields.portPa11Program) === 21;
        // Nobody can say that the motor won't turn by itself.
        const mayLearn =
            hasPort(now) || (hasPort(wanted) && (isRight || !isAsBefore));
        const task = writeTask(x);

        if (x.isClosed) {
            assert.equal(task, null);
        } else if (!isRight && !isAsBefore && !isOtherData && !isTooEarly) {
            assert.equal(task, 'problem');
        } else if (isRight && fault && x.faultStays) {
            assert.equal(task, 'problem');
        } else if (mayLearn) {
            assert.equal(task, 'learning');
        } else if (isRight ? fault : isTooEarly && !isAsBefore) {
            assert.equal(task, 'memory');
        } else if (isOtherData && !isAsBefore) {
            assert.equal(task, 'otherData');
        } else if (!x.isRestarted || fault === null) {
            assert.ok(task?.startsWith('compare'), `${task}`);
        } else {
            assert.equal(task, null);
        }

        // Every third record, with another one of these each time. All of them
        // together take a minute. No number here has a factor in common with the
        // ones of the loops below.
        count += 1;

        if (count % 3) {
            return;
        }

        const failure = failures[count % 7 > 3 ? count % 4 : 0];
        const [isStored, contact] = contacts[count % (failure ? 2 : 5)];
        const isOther = contact.id === 9 || !!contact.others.length;
        const isConnected = count % 11 > 3;
        const { buttons, details, level, others, primary, steps, title } =
            writeOutcome(
                { contact, failure, isConnected, isStored, record: x },
                TemperatureUnit.CELSIUS,
                text
            )!;
        const about = `${title} ${steps} ${buttons}`;
        seen.add(level);
        assert.equal(
            level === 'ok',
            isRight &&
                fault === false &&
                !mayLearn &&
                !failure &&
                isStored &&
                // Nobody saw yet if it stays.
                x.isRestarted &&
                !x.learned.length,
            about
        );
        assert.equal(
            level === 'problem',
            !(isRight && !(fault && x.faultStays)) &&
                !(isAsBefore && !isRight) &&
                !isTooEarly &&
                !isOtherData,
            about
        );
        const says = (id: string) =>
            [title, ...steps, ...others, ...details].includes(text(id));

        // Words that all is well
        if (!isRight || fault !== false) {
            assert.ok(!says('write.verdict.stored'), about);
            assert.ok(!says('write.verdict.kept'), about);
        }

        // Nothing is judged before a restart, and that is the only next step.
        if (isTooEarly && !isOther) {
            for (const id of [
                'write.failed.details',
                'write.old.refused',
                'write.step.accept',
                'write.step.limited',
                'write.step.factory',
                'write.step.oldAgain',
                'write.step.repair',
                'write.step.restore',
                'write.step.stop',
                'write.step.tryAgain',
                'write.step.writeAgain',
            ]) {
                assert.ok(!says(id), `${id}: ${about}`);
            }

            assert.ok(!buttons.includes('wanted'), about);
            assert.equal(primary, isConnected ? null : 'connect', about);
            assert.ok(
                steps.some((y) => y.startsWith('Turn the vehicle off, ')),
                about
            );
        }

        assert.ok(
            !says('write.step.oldAgain') ||
                (isAsBefore && x.isRestarted && !isRight),
            about
        );
        // The old ones may not stay either.
        assert.ok(
            isOther ||
                says('write.step.checkOld') ||
                !(isAsBefore && !isRight && !x.isRestarted),
            about
        );
        assert.equal(says('write.notStored'), !isStored);
        assert.ok(!base || !says('write.step.noBackup'), about);
        const isBad =
            level === 'problem' ||
            (!isRight && isTooEarly) ||
            (isAsBefore && !isRight && !x.isRestarted);
        assert.equal(says('write.step.doNotDrive'), isBad && !isOther, about);
        // The highlighted button is there, and never about the wrong one.
        assert.ok(!primary || (buttons.includes(primary) && !isOther), about);
        assert.ok(
            !isOther ||
                !isOpen(x) ||
                !task ||
                says('write.step.doNotDriveThat'),
            about
        );
        // Nothing leads to writing it to another one.
        assert.ok(
            !isOther ||
                !buttons.some((y) => ['accept', 'base', 'wanted'].includes(y)),
            about
        );
        // A fault that may be normal is neither good nor a failure.
        assert.ok(
            !says('write.failed.details') || (fault && x.faultStays),
            about
        );
        // Nothing to press without a connection, except to get one.
        assert.ok(
            isConnected ||
                !buttons.some((y) => ['compare', 'restarted'].includes(y)),
            about
        );
        assert.ok(
            isConnected || isOther || isGood(x) || buttons[0] === 'connect',
            about
        );
        assert.ok(buttons.includes('close'), about);
        assert.equal(new Set(buttons).size, buttons.length);
        assert.ok(
            !isOther ||
                !(says('write.step.writeAgain') || says('write.step.restore')),
            about
        );
        // There is always a next step, unless all is done.
        assert.ok(steps.length || isRight, about);
        // The warning comes before the step that starts the motor.
        const warning = steps.indexOf(text('write.step.learning'));
        const restart = steps.findIndex((y) =>
            /the vehicle (was not )?off/i.test(y)
        );

        if (mayLearn) {
            assert.ok(warning >= 0, about);
            assert.ok(restart < 0 || warning < restart, about);
        } else if (!x.learned.length || isOther) {
            assert.equal(warning, -1, about);
        }
    };

    for (const now of nows) {
        for (const fault of pick(true, false, null)) {
            for (const base of pick(EXAMPLE, SENT, null)) {
                for (const wanted of [SENT, LEARNING]) {
                    for (const learned of pick<FieldName[]>(
                        [],
                        ['hallShiftAngle']
                    )) {
                        for (let i = 0; i < 32; i += 1) {
                            const [
                                isClosed,
                                isRestarted,
                                faultStays,
                                isUnread,
                            ] = [1, 2, 4, 8].map((y) => !!(i & y));
                            check(
                                record({
                                    base,
                                    fault,
                                    isClosed,
                                    faultStays,
                                    isRestarted,
                                    isUnread,
                                    learned,
                                    now,
                                    wanted,
                                    write: {
                                        ...record().write,
                                        confirmed: false,
                                        fields: i & 16 ? null : ['polePairs'],
                                        pages: i & 16 ? 7 : 3,
                                    },
                                })
                            );
                        }
                    }
                }
            }
        }
    }

    assert.ok(count > 11000, `${count}`);
    assert.deepEqual([...seen].toSorted(), ['ok', 'problem', 'warning']);
});

// Every order of what can happen, up to 6 of them. Each write is for one of two
// settings, and does what was asked, nothing, or something wrong.
test('no problem is lost and none stays, in every order', () => {
    const names = ['polePairs', 'softStartGrade'] as const;
    type World = {
        // Values that the user knows and agreed to
        agreed: number[];
        // What the user asked for last
        asked: number[];
        has: number[];
        record: ControllerRecord | null;
    };
    const settingsOf = (x: number[]) =>
        names.reduce((y, name, i) => set(name, x[i], y), EXAMPLE);
    const first = names.map((x) => readField(EXAMPLE, fields[x]));
    const events: [string, (x: World) => World | null][] = [];
    const isGreen = (x: ControllerRecord) =>
        ['kept', 'stored'].includes(writeVerdict(x));
    const settle = (x: World): World =>
        x.record && isGreen(x.record) ? { ...x, agreed: x.has } : x;

    for (const [i, name] of names.entries()) {
        for (const how of ['right', 'lost', 'wrong', 'cut']) {
            events.push([
                `${name} ${how}`,
                ({ agreed, asked, has, record: old }) => {
                    const value = 6 + i;
                    const before = settingsOf(has);
                    const last = old && readBack(old, reading(before));
                    // That says it already, if it is right now.
                    const known = last && isGreen(last) ? has : agreed;
                    const started = writing(last, before, { [name]: value });
                    const next = has.with(
                        i,
                        how === 'right' || how === 'cut'
                            ? value
                            : how === 'lost'
                              ? has[i]
                              : 3
                    );

                    return settle({
                        agreed: known,
                        asked: asked.with(i, value),
                        has: next,
                        record:
                            how === 'cut'
                                ? started
                                : readBack(
                                      started,
                                      reading(settingsOf(next), {
                                          isFirst: true,
                                      })
                                  ),
                    });
                },
            ]);
        }
    }

    events.push([
        'compare',
        (x) =>
            x.record &&
            settle({
                ...x,
                record: readBack(x.record, reading(settingsOf(x.has))),
            }),
    ]);
    events.push([
        'restart',
        (x) =>
            x.record &&
            settle({
                ...x,
                record: readBack(
                    x.record,
                    reading(settingsOf(x.has), { isRestart: true })
                ),
            }),
    ]);
    events.push([
        'accept',
        (x) =>
            x.record && canAccept(x.record)
                ? {
                      ...x,
                      agreed: x.has,
                      asked: x.has,
                      record: accept(x.record),
                  }
                : null,
    ]);
    let count = 0;
    // The same can be reached in many orders. What follows is the same then.
    const done = new Set<string>();
    const go = (world: World, log: string[]) => {
        const key = JSON.stringify([log.length, world]);

        if (done.has(key)) {
            return;
        }

        done.add(key);

        if (world.record) {
            count += 1;
            const about = `${log}`;
            const { agreed, asked, has, record: now } = world;
            const task = writeTask(now);
            const verdict = writeVerdict(now);

            if (isGreen(now)) {
                has.forEach((x, i) =>
                    assert.ok(x === asked[i] || x === agreed[i], about)
                );
            }

            // It is only as before when nothing was wrong before.
            if (verdict === 'old') {
                assert.deepEqual(has, agreed, about);
            }

            if (!now.isUnread) {
                // A value that nobody wanted is always a problem.
                if (has.some((x, i) => x !== asked[i] && x !== agreed[i])) {
                    assert.equal(task, 'problem', about);
                }

                // Everything is as asked, so nothing is left of any problem.
                if (has.every((x, i) => x === asked[i])) {
                    assert.ok(isGreen(now), about);
                }
            }
        }

        if (log.length < 6) {
            for (const [name, event] of events) {
                const next = event(world);

                if (next) {
                    go(next, [...log, name]);
                }
            }
        }
    };
    go({ agreed: first, asked: first, has: first, record: null }, []);
    assert.ok(count > 1200, `${count}`);
});

test('self-learning explains its own settings, and only later', () => {
    const learned = set('hallShiftAngle', 77, set('polePairs', 9, LEARNING));
    const last = record({ now: LEARNING, wanted: LEARNING });
    const of = (now: readonly number[], changes: Partial<Reading> = {}) =>
        readBack(last, reading(now, { isRestart: true, ...changes }));
    const after = of(learned);
    assert.equal(writeVerdict(after), 'learned');
    // The port is still set to it.
    assert.equal(writeTask(after), 'learning');
    assert.deepEqual(after.learned.toSorted(), ['hallShiftAngle', 'polePairs']);
    assert.match(
        writeOutcome(
            {
                contact: NO_CONTACT,
                failure: null,
                isConnected: true,
                isStored: true,
                record: after,
            },
            TemperatureUnit.CELSIUS,
            text
        )!.details.join(' '),
        /77/
    );
    // The next comparison finds nothing new, and still says what was found.
    assert.deepEqual(
        readBack(after, reading(learned)).learned.toSorted(),
        after.learned.toSorted()
    );
    // It is what the controller should have from here on, so going back to the
    // old function is no deviation, and neither loses it.
    const back = readBack(
        writing(after, learned, { portPa11Program: 0 }),
        reading(set('portPa11Program', 0, learned), { isFirst: true })
    );
    assert.equal(writeVerdict(back), 'stored');
    assert.equal(writeTask(back), 'compare');
    assert.deepEqual(back.learned, []);

    for (const wrong of [
        of(set('hallShiftAngle', 77)),
        of(learned, { isFirst: true }),
        // It only learns at a start.
        of(learned, { isRestart: false }),
        of(learned, { fault: true }),
        of(set('overvoltage', 80, learned)),
        readBack(
            record(),
            reading(set('hallShiftAngle', 77, SENT), { isRestart: true })
        ),
        // Nobody knows what it was between the write and the start.
        readBack(
            { ...last, isUnread: true },
            reading(learned, { isRestart: true })
        ),
        readBack({ ...last, now: null }, reading(learned, { isRestart: true })),
    ]) {
        assert.equal(
            writeVerdict(wrong),
            wrong.isRestarted ? 'partly' : 'memory'
        );
    }

    assert.equal(writeVerdict(of(learned.with(101, 1))), 'otherData');
});

test('only what self-learning finds counts as learned', () => {
    // Written by hand, not from the code
    const found = [
        'exchangeHallYellowBlue',
        'exchangePhaseBlueGreen',
        'hallShiftAngle',
        'motorRotationReversed',
        'polePairs',
    ];
    const before = set('portPa11Program', 21);
    const last = record({ now: before, wanted: before });

    for (const [name, field] of Object.entries(fields)) {
        if (field.readOnly) {
            continue;
        }

        const old = readField(before, field);
        const now = set(name as FieldName, old ? old - 1 : 1, before);
        const { learned } = readBack(last, reading(now, { isRestart: true }));
        assert.deepEqual(learned, found.includes(name) ? [name] : [], name);
    }
});

test('a value that may be learned is kept or written again by choice', () => {
    const now = set('polePairs', 76, LEARNING);
    const wrong = {
        ...DONE,
        now,
        portsBefore: { portPa11Program: 0 },
        wanted: LEARNING,
    };
    const { others, primary, steps } = show(wrong);
    assert.equal(primary, null);
    assert.ok(steps.includes(text('write.step.maybeLearned')));
    assert.ok(!steps.includes(text('write.step.writeAgain')));
    assert.ok(!others.includes(text('write.step.accept')));
    assert.equal(show(wrong).buttons[0], 'accept');
    // Also when something else is wrong, and after the port was set back
    const more = set('softStartGrade', 9, now);
    assert.equal(show({ ...wrong, now: more }).primary, null);
    const noPort = set('portPa11Program', 0, now);
    const back = readBack(
        writing(record(wrong), now, { portPa11Program: 0 }),
        reading(noPort, { isRestart: true })
    );
    assert.equal(writeVerdict(back), 'partly');
    assert.equal(show(back).primary, null);
    const again = readBack(
        writing(back, noPort, { softStartGrade: 9 }),
        reading(set('softStartGrade', 9, noPort), { isRestart: true })
    );
    assert.equal(show(again).primary, null);
    // The user decided.
    const kept = writing(accept(again), again.now!, { softStartGrade: 8 });
    assert.deepEqual(kept.portsBefore, {});
    // Nothing of that when it was never on
    assert.equal(
        show({ ...DONE, now: set('polePairs', 76) }).primary,
        'wanted'
    );
});

test('a refused or lost value is never what self-learning found', () => {
    const restarted = { isRestart: true };
    const started = writing(null, EXAMPLE, {
        polePairs: 17,
        portPa11Program: 21,
    });
    const refused = readBack(started, reading(LEARNING, { isFirst: true }));
    const stored = readBack(
        started,
        reading(set('polePairs', 17, LEARNING), { isFirst: true })
    );
    assert.equal(writeVerdict(stored), 'stored');
    const back = (last: ControllerRecord, now: number[]) =>
        readBack(
            writing(last, now, { portPa11Program: 0 }),
            reading(set('portPa11Program', 0, now), { isFirst: true })
        );

    for (const [last, now, changes] of [
        [refused, LEARNING, {}],
        [refused, LEARNING, restarted],
        // Another wrong one doesn't make it right.
        [refused, set('polePairs', 9, LEARNING), restarted],
        // It wasn't stored permanently.
        [stored, LEARNING, restarted],
        // The first reading after a write that broke off
        [started, LEARNING, restarted],
    ] as const) {
        const next = readBack(last, reading(now, changes));

        for (const x of [
            next,
            readBack(next, reading(now)),
            readBack(next, reading(now, restarted)),
            back(next, now),
        ]) {
            assert.equal(writeVerdict(x), 'partly');
            assert.deepEqual(x.learned, []);
            assert.equal(readField(x.wanted, fields.polePairs), 17);
        }
    }

    // What it found itself is still told apart from that.
    const both = readBack(
        refused,
        reading(set('hallShiftAngle', 77, LEARNING), restarted)
    );
    assert.deepEqual(both.learned, ['hallShiftAngle']);
    assert.deepEqual(deviations(both).fields, ['polePairs']);
    // The user can still agree to it.
    assert.equal(writeVerdict(accept(refused)), 'stored');
});

test('the function from before self-learning is remembered', () => {
    const old = readField(EXAMPLE, fields.portPa11Program);
    const started = writing(null, EXAMPLE, { portPa11Program: 21 });
    assert.deepEqual(started.portsBefore, { portPa11Program: old });
    const learning = readBack(started, reading(LEARNING, { isFirst: true }));
    const again = writing(learning, LEARNING, { overvoltage: 80 });
    assert.deepEqual(again.portsBefore, { portPa11Program: old });
    // Also when setting it back may not arrive
    const back = writing(learning, LEARNING, { portPa11Program: old });
    assert.deepEqual(back.portsBefore, { portPa11Program: old });
    // And no longer than needed
    const done = readBack(back, reading(EXAMPLE, { isFirst: true }));
    assert.deepEqual(
        writing(done, EXAMPLE, { overvoltage: 80 }).portsBefore,
        {}
    );
    // When nobody knows it
    assert.deepEqual(
        writing(null, LEARNING, { overvoltage: 80 }).portsBefore,
        {}
    );
    const { level, steps } = show({
        now: LEARNING,
        portsBefore: { portPa11Program: old },
        wanted: LEARNING,
    });
    assert.equal(level, 'warning');
    assert.equal(steps[0], text('write.step.learning'));
    assert.match(steps.at(-1)!, /PA11: \S/);
    assert.match(steps.at(-1)!, /Do not write the whole backup/);
});

test('a file only makes right what it has in common with the controller', () => {
    // Bit 0 of byte 46 has no field.
    const wrong = EXAMPLE.with(46, EXAMPLE[46] ^ 1).with(4, 77);
    const last = readBack(
        writing(null, EXAMPLE, { polePairs: 17 }),
        reading(set('polePairs', 17, wrong), { isFirst: true })
    );
    const open = deviations(last);
    assert.deepEqual(open.bytes, [46]);
    assert.ok(open.fields.length);
    const { now } = last;
    const write = (desired: readonly number[]) =>
        deviations(
            readBack(
                startWrite(last, {
                    before: now,
                    id: 1,
                    plan: {
                        desired,
                        fields: [],
                        bytes: [],
                        isWhole: true,
                    },
                    settings: now!,
                    time: 1,
                }),
                reading(now!, { isFirst: true })
            )
        );
    // The file has the right ones, but these were not in the plan.
    assert.deepEqual(write(SENT), open);
    assert.deepEqual(write(now!), { bytes: [], fields: [] });
});

test('a write without reading replaces everything', () => {
    const last = record({
        accepted: { bytes: [101], fields: ['softStartGrade'] },
        now: SENT.with(4, 77),
    });
    const started = { before: null, id: 5, plan: null, time: 3e12 };
    const known = startWrite(last, { ...started, settings: EXAMPLE });
    assert.equal(known.id, 1);
    // What was wrong is no way back.
    assert.equal(known.base, EXAMPLE);
    assert.equal(known.wanted, EXAMPLE);
    assert.deepEqual(known.accepted, { bytes: [], fields: [] });
    const nothing = startWrite(null, { ...started, settings: EXAMPLE });
    assert.deepEqual([nothing.id, nothing.base, nothing.now], [5, null, null]);
    assert.equal(writeVerdict(nothing), 'unknown');
    // Changed and unchanged, but never "as before", because nobody knows that
    assert.equal(
        writeVerdict(readBack(nothing, reading(SENT, { isFirst: true }))),
        'partly'
    );
});

test('a fault stays until the controller says that it is gone', () => {
    const last = record({ fault: true });
    assert.equal(readBack(last, reading(SENT, { fault: null })).fault, true);
    assert.equal(readBack(last, reading(SENT)).fault, false);
    assert.equal(
        readBack(record(), reading(SENT, { fault: null })).fault,
        null
    );
    // It is also not forgotten by the next write.
    assert.equal(writing(last, SENT, { overvoltage: 80 }).fault, true);
});

test('kept is only what was right after a restart', () => {
    const restarted = { isRestart: true };
    const kept = readBack(record(), reading(SENT, restarted));
    assert.equal(writeVerdict(kept), 'kept');
    // Also when it is compared once more
    assert.equal(writeVerdict(readBack(kept, reading(SENT))), 'kept');
    assert.equal(writeVerdict(readBack(record(), reading(SENT))), 'stored');

    // What was known before doesn't matter.
    for (const last of [
        record({ now: EXAMPLE }),
        record({ isUnread: true }),
        record({ now: null }),
        record({ fault: null }),
    ]) {
        assert.equal(
            writeVerdict(readBack(last, reading(SENT, restarted))),
            'kept'
        );
    }

    // It doesn't outlive something else.
    const other = readBack(kept, reading(set('polePairs', 5)));
    assert.equal(writeVerdict(readBack(other, reading(SENT))), 'stored');

    // Going back to what was before the write is a mistake by now.
    const lost = readBack(kept, reading(EXAMPLE, restarted));
    assert.equal(writeVerdict(lost), 'partly');
});

test('which controller it is', () => {
    const at = (id: number | null, ...others: number[]): Contact => ({
        ...NO_CONTACT,
        id,
        others,
    });
    const done = record({ id: 2, isRestarted: true });
    const good = record({ id: 3 });
    const bad = record({ id: 4, isUnread: true });
    // Anything that is left to do could be about this one.
    const ask = (
        contact: Contact,
        records: ControllerRecord[],
        now: readonly number[] | null = SENT
    ) => askAbout(contact, records, false, now);
    const askWriting = (
        contact: Contact,
        records: ControllerRecord[],
        now: readonly number[] | null = SENT
    ) => askAbout(contact, records, true, now);
    assert.equal(ask(NO_CONTACT, [done]), null);
    assert.equal(ask(NO_CONTACT, [done, good, bad]), good);
    assert.equal(ask(at(null, 3), [good, bad]), bad);
    assert.equal(ask(at(null, 3, 4), [good, bad]), null);
    assert.equal(ask(at(3), [good, bad]), null);
    assert.equal(ask(NO_CONTACT, [{ ...bad, isClosed: true }]), null);
    // Before writing, one with other settings may be the same one. Without any,
    // everything may be.
    assert.equal(askWriting(NO_CONTACT, [done]), null);
    assert.equal(askWriting(NO_CONTACT, [done], EXAMPLE), done);
    assert.equal(askWriting(NO_CONTACT, [done], null), done);
    assert.equal(askWriting(at(null, 2), [done], EXAMPLE), null);
    assert.equal(
        askWriting(NO_CONTACT, [{ ...done, isClosed: true }], EXAMPLE),
        null
    );
    // Another one fits.
    const same = record({ id: 7, isRestarted: true, now: EXAMPLE });
    const fits = { ...same, wanted: EXAMPLE };
    assert.equal(askWriting(NO_CONTACT, [done, fits], EXAMPLE), null);

    // A closed one is asked about before writing, because it isn't solved.
    const hidden = { ...bad, isClosed: true };
    assert.equal(askWriting(NO_CONTACT, [done, hidden]), hidden);
    assert.equal(askWriting(at(null, 4), [hidden]), null);
    // One that was compared and didn't fit, although nothing is left to do
    assert.equal(ask({ ...NO_CONTACT, doubt: 2 }, [done]), done);

    const all = [good, bad, done];
    assert.equal(recordOf(at(4), all, SENT.with(4, 7)), bad);
    assert.equal(recordOf(at(9), all, SENT), null);
    // Only what is done, and is still the same
    assert.equal(recordOf(NO_CONTACT, all, SENT), done);
    assert.equal(recordOf(NO_CONTACT, all, SENT.with(67, 1)), done);
    assert.equal(recordOf(at(null, 2), all, SENT), null);
    assert.equal(recordOf(NO_CONTACT, all, EXAMPLE), null);
    // Closed before a restart was compared, and the settings are others now
    const early = record({ isClosed: true });
    assert.equal(ask(NO_CONTACT, [early]), null);
    assert.equal(ask(NO_CONTACT, [early], null), null);
    assert.equal(ask(NO_CONTACT, [early], EXAMPLE), early);
    assert.equal(ask(at(null, 1), [early], EXAMPLE), null);
    assert.equal(ask(NO_CONTACT, [early, fits], EXAMPLE), null);
    assert.equal(
        ask(NO_CONTACT, [{ ...early, isRestarted: true }], EXAMPLE),
        null
    );
    const closed = record({ isClosed: true, isUnread: true });
    assert.equal(recordOf(NO_CONTACT, [closed], SENT), null);

    // The most important one, and then the last one
    const old = record({ id: 5, now: EXAMPLE });
    const learning = record({ id: 6, now: LEARNING, wanted: LEARNING });
    assert.equal(mostImportant([good, old, learning, bad]), bad);
    assert.equal(mostImportant([good, old, learning]), learning);
    assert.equal(mostImportant([old, good, { ...good, id: 9 }]), good);
    assert.equal(mostImportant([old]), old);
    assert.equal(mostImportant([done]), null);
});

test('what the controller has can be accepted, whatever it is', () => {
    const sent = set('softStartGrade', 9, SENT);
    const of = (now: readonly number[], changes = {}) =>
        record({ ...DONE, now, wanted: sent, ...changes });

    for (const now of [
        SENT,
        SENT.with(101, 1),
        SENT.with(4, 77),
        SENT.with(46, SENT[46] ^ 1),
        // The original software changes an unknown model, and nothing here can
        // change it back.
        SENT.with(0, 5),
    ]) {
        const next = accept(of(now));
        assert.equal(writeVerdict(next), 'kept');
        assert.deepEqual(next.wanted, now);
        assert.deepEqual(next.accepted, deviations(of(now)));
        // A fault isn't accepted with it.
        assert.equal(writeVerdict(accept(of(now, { fault: true }))), 'memory');
        // The controller has it, and it is the way back from the next write.
        assert.equal(next.base, now);
    }

    for (const not of [of(sent), of(EXAMPLE), of(SENT, { isUnread: true })]) {
        assert.equal(canAccept(not), false);
        assert.equal(accept(not), not);
    }

    const accepted = accept(of(SENT.with(101, 1).with(46, SENT[46] ^ 1)));
    const { details, title } = show(accepted);
    assert.equal(title, text('write.verdict.keptAccepted'));
    // With what it has, and never "Written"
    const all = details.join('\n');
    assert.match(all, /^Sent at/);
    assert.match(
        all,
        /chose to keep.*Soft start[^:]*: \d.*, .*CAN bus.*, data/
    );
    // Written again, it isn't what was kept.
    const next = writing(accepted, accepted.now!, { overvoltage: 80 });
    assert.deepEqual(next.accepted, { bytes: [], fields: [] });
});

test('going back after keeping something is no deviation from nothing', () => {
    // Keeping it makes this the last good state. The one from before that is a
    // mistake when it comes back by itself.
    const partly = record({ ...DONE, now: SENT.with(4, 77) });
    const next = accept(partly);
    const again = readBack(next, reading(EXAMPLE, { isRestart: true }));
    assert.equal(writeVerdict(again), 'partly');
});

test('the way back is the last good one, however many writes went wrong', () => {
    let last = readBack(
        writing(null, EXAMPLE, { polePairs: 17 }),
        reading(SENT.with(4, 77), { isFirst: true })
    );

    for (const value of [8, 9, 10]) {
        const has = last.now!;
        last = readBack(
            writing(last, has, { softStartGrade: value }),
            reading(has, { isFirst: true })
        );
        assert.equal(last.base, EXAMPLE);
    }

    // Something that was good is the next way back.
    const good = accept(last);
    assert.equal(writing(good, good.now!, { overvoltage: 80 }).base, good.now);
    // Never what was only sent: nothing was read when it was silent.
    const blind = { before: null, id: 5, plan: null, time: 1 };
    const silent = startWrite(null, { ...blind, settings: SENT });
    assert.equal(
        startWrite(silent, { ...blind, settings: EXAMPLE }).base,
        null
    );
});

test('fault 9 only means that storing failed after a restart', () => {
    const first = readBack(
        writing(null, EXAMPLE, { polePairs: 17 }),
        reading(SENT, { fault: true, isFirst: true })
    );
    const shown = (x: ControllerRecord) => {
        const { buttons, level, steps, title } = show(x);

        return { buttons, level, steps, title };
    };
    const before = shown(first);
    assert.equal(before.level, 'warning');
    assert.equal(before.title, text('write.verdict.memory'));
    assert.ok(before.steps.includes(text('write.step.restart')));
    // Nothing is wrong so far.
    assert.ok(!before.steps.includes(text('write.step.doNotDrive')));
    assert.ok(before.buttons.includes('restarted'));
    // Compared again without a restart: the same
    const again = readBack(first, reading(SENT, { fault: true }));
    assert.equal(writeVerdict(again), 'memory');
    const failed = readBack(
        first,
        reading(SENT, { fault: true, isRestart: true })
    );
    assert.equal(shown(failed).level, 'problem');
    assert.equal(shown(failed).title, text('write.verdict.failed'));
    // It stays, until the controller says something else.
    const later = readBack(failed, reading(SENT, { fault: null }));
    assert.equal(writeVerdict(later), 'failed');
    // The next write sets it again, so only another restart can judge that one.
    const next = readBack(
        writing(failed, SENT, { softStartGrade: 9 }),
        reading(set('softStartGrade', 9, SENT), { fault: true, isFirst: true })
    );
    assert.equal(writeVerdict(next), 'memory');
    // The old settings and the fault are not solved before the restart either.
    const lost = readBack(first, reading(EXAMPLE, { fault: true }));
    assert.equal(writeVerdict(lost), 'old');
    assert.equal(isOpen(lost), true);
    assert.equal(isOpen({ ...lost, fault: false }), false);
    const gone = readBack(first, reading(SENT, { isRestart: true }));
    assert.equal(writeVerdict(gone), 'kept');
    assert.equal(shown(gone).level, 'ok');
});

test('what was left out of a backup is named, and is not green', () => {
    const left = { bytes: [101], fields: ['voltageCalibration' as const] };

    for (const isRestarted of [true, false]) {
        const { details, level, title } = show({
            isRestarted,
            write: { ...record().write, left },
        });
        assert.equal(level, 'warning');
        assert.equal(title, text('write.verdict.left'));
        assert.match(details.join('\n'), /Not written.*oltage calib.*\d.*CAN/);
    }
});

test('a write that was interrupted is not called normal', () => {
    const write = { ...record().write, confirmed: false, pages: 3 };
    const { details, level } = show({ write });
    assert.equal(level, 'warning');
    assert.match(details.join('\n'), /Interrupted after 3 of 7/);
    assert.ok(!details.includes(text('write.notConfirmed')));
    assert.equal(show({ isRestarted: true, write }).level, 'ok');
});

test('settings that were there and are gone did arrive', () => {
    const lost = readBack(
        readBack(
            writing(null, EXAMPLE, { polePairs: 17 }),
            reading(SENT, { isFirst: true })
        ),
        reading(EXAMPLE, { isRestart: true })
    );
    assert.equal(writeVerdict(lost), 'old');
    const { details, title } = show(lost);
    assert.equal(title, text('write.verdict.lost'));
    assert.ok(details.includes(text('write.old.lost')));
    assert.ok(!details.includes(text('write.old.refused')));
});

test('a different model number has a way out', () => {
    const only = show({ ...DONE, now: SENT.with(0, 5) });
    assert.equal(only.buttons[0], 'accept');
    assert.ok(only.steps.includes(text('write.step.keep')));
    assert.ok(only.steps.includes(text('write.step.model')));
    // The rest can still be written.
    const more = show({ ...DONE, now: SENT.with(0, 5).with(4, 77) });
    assert.equal(more.buttons[0], 'wanted');
    assert.ok(more.buttons.includes('accept'));
    assert.ok(more.steps.includes(text('write.step.model')));
});

test('dates are there when it was not today', () => {
    const today = { ...record().write, time: Date.now() };
    const time = Date.now() - 48 * 3600 * 1000;
    const day = showDate(time);
    assert.ok(show({ write: { ...today, time } }).details[0].includes(day));
    assert.ok(
        !show({ write: today }).details[0].includes(showDate(Date.now()))
    );
});

test('values with their names and numbers', () => {
    const wanted = set('softStartGrade', 9, SENT);
    const { details, others, steps } = show({
        ...DONE,
        now: set('polePairs', 5)
            .with(101, 0x11)
            .with(46, EXAMPLE[46] ^ 1),
        wanted,
        write: {
            ...record().write,
            fields: ['overvoltage', 'polePairs', 'softStartGrade'],
        },
    });
    const all = details.join('\n');
    assert.match(all, /: 1 of 3/);
    assert.match(all, /^Pole pairs: now 5\. It should be 17\.$/m);
    assert.match(all, /^Soft start.*: still .* It should be 9/m);
    assert.match(
        all,
        /^Probably the CAN bus settings: now channel B.* It should be channel A/m
    );
    assert.match(all, /46/);
    assert.equal(steps[0], text('write.step.doNotDrive'));
    assert.ok(others.includes(text('write.step.restore')));
    assert.ok(steps.includes(text('write.step.writeAgain')));
    // Data without a known meaning can go back to what was read before, and to
    // nothing else.
    const now = SENT.with(46, SENT[46] ^ 1);
    assert.ok(show({ ...DONE, now }).buttons.includes('wanted'));
    const unknown = show({ ...DONE, base: now.with(46, SENT[46] ^ 2), now });
    assert.ok(!unknown.buttons.includes('wanted'));
    assert.ok(unknown.buttons.includes('accept'));
    // That is described calmly, but not as if all was well.
    assert.equal(unknown.level, 'warning');
    assert.ok(unknown.details.some((x) => x.includes('46')));
    assert.ok(unknown.details.includes(text('write.otherData.meaning')));
    assert.ok(!unknown.steps.includes(text('write.step.doNotDrive')));
    // The model number is never written.
    const model = show({ ...DONE, now: SENT.with(0, 5) });
    assert.ok(model.steps.includes(text('write.step.keep')));
    assert.equal(model.primary, 'accept');
    // Too many of them are only names.
    const inverted = EXAMPLE.map((x, i) =>
        i === 0 ? x : i === 1 ? x ^ 0x7f : x ^ 0xff
    );
    const many = show({ ...DONE, base: null, now: inverted, wanted: EXAMPLE });
    assert.equal(many.details.filter((x) => /should be/.test(x)).length, 9);
    assert.ok(many.details.some((x) => /^Also different: /.test(x)));
    assert.ok(many.others.includes(text('write.step.noBackup')));
    assert.ok(!many.others.includes(text('write.step.restore')));
});

test('what the page offers fits to what is known', () => {
    // Without closing it, and without the report, which has a test below
    const buttons = (changes: Partial<ControllerRecord>, isConnected = true) =>
        show(changes, null, true, NO_CONTACT, isConnected).buttons.filter(
            (x) => x !== 'close' && x !== 'report'
        );
    assert.deepEqual(buttons({}), ['restarted', 'anyway', 'base']);
    assert.deepEqual(buttons({}, false), ['connect', 'base']);
    assert.deepEqual(buttons({ base: null }), ['restarted', 'anyway']);
    assert.deepEqual(buttons({ base: SENT }), ['restarted', 'anyway']);
    assert.deepEqual(buttons({ isRestarted: true }), ['base']);
    assert.equal(show({ isRestarted: true }).buttons[0], 'close');
    // They are what it should have, and that has its own button.
    assert.deepEqual(buttons({ ...DONE, base: SENT, now: SENT.with(47, 3) }), [
        'wanted',
        'accept',
        'compare',
    ]);
    // It has those from before already.
    assert.deepEqual(buttons({ now: EXAMPLE }), ['restarted', 'compare']);
    assert.deepEqual(buttons({ ...DONE, now: EXAMPLE }), ['wanted', 'compare']);
    assert.deepEqual(buttons({ isUnread: true }), [
        'compare',
        'restarted',
        'wanted',
        'base',
    ]);
    // The recommended one first, and keeping what is wrong after going back
    assert.deepEqual(buttons({ ...DONE, now: SENT.with(47, 3) }), [
        'wanted',
        'base',
        'accept',
        'compare',
    ]);
    // Those would undo what it finds after the restart.
    assert.deepEqual(buttons({ now: LEARNING, wanted: LEARNING }), [
        'restarted',
        'compare',
    ]);
    // Everything else would be about the wrong controller.
    const other = { ...NO_CONTACT, id: 9 };
    assert.deepEqual(
        show({ now: SENT.with(47, 3) }, null, true, other).buttons,
        ['isSame', 'report', 'close']
    );
});

test('the highlighted button is the next step', () => {
    const LOST = { now: EXAMPLE };
    const WRONG = { ...DONE, now: SENT.with(47, 3) };
    const cases: [string | null, Partial<ControllerRecord>][] = [
        // It is at the vehicle: off and on.
        [null, {}],
        [null, LOST],
        [null, { fault: true }],
        [null, { fault: null }],
        [null, { isUnread: true, write: { ...record().write, fields: null } }],
        ['close', { isRestarted: true }],
        ['wanted', { ...LOST, isRestarted: true }],
        ['wanted', WRONG],
        ['compare', { isUnread: true }],
        [null, { now: WRONG.now }],
        [null, { ...LOST, fault: true }],
    ];

    for (const [button, changes] of cases) {
        assert.equal(show(changes).primary, button, JSON.stringify(button));
        const offline = show(changes, null, true, NO_CONTACT, false);
        const isDone = button === 'close';
        assert.equal(offline.primary, isDone ? 'close' : 'connect');
        assert.ok(
            isDone ||
                offline.steps.includes(text('write.step.connect')) ||
                (changes === cases[6][1] &&
                    offline.steps.includes(text('write.step.oldAgain')))
        );
    }

    // Everything here is about another one, or the question comes first.
    const other = { ...NO_CONTACT, others: [1] };
    assert.equal(show(WRONG, null, true, other).primary, null);
    const asked = said(WRONG, { isAsked: true });
    assert.equal(asked.primary, null);
    assert.ok(!asked.buttons.includes('compare'));
    assert.ok(!asked.buttons.includes('restarted'));
    assert.ok(asked.steps.includes(text('write.cannot.which')));
    assert.ok(asked.steps.includes(text('write.step.doNotDrive')));
});

const said = (
    changes: Partial<ControllerRecord>,
    now: { isAsked?: boolean; isOutdated?: boolean }
) =>
    writeOutcome(
        {
            contact: NO_CONTACT,
            failure: null,
            isConnected: true,
            isStored: true,
            record: record(changes),
            ...now,
        },
        TemperatureUnit.CELSIUS,
        text
    )!;

test('nothing is green when the app has read something else', () => {
    for (const changes of [{}, { isRestarted: true }]) {
        assert.equal(
            said(changes, {}).level,
            record(changes).isRestarted ? 'ok' : 'warning'
        );

        for (const now of [{ isAsked: true }, { isOutdated: true }]) {
            const { level, title } = said(changes, now);
            assert.equal(level, 'warning');
            assert.match(title, /^Last compared at/);
        }

        const { primary, steps } = said(changes, { isOutdated: true });
        assert.equal(primary, 'compare');
        assert.ok(steps.includes(text('write.step.compare')));
    }
});

test('going back is not called new', () => {
    const sent = {
        before: SENT,
        had: [SENT, EXAMPLE],
        id: 1,
        settings: EXAMPLE,
        time: 1e12,
    };
    const plan = {
        bytes: [],
        desired: EXAMPLE,
        fields: ['polePairs' as const],
        isWhole: true,
    };
    const last = record({ isRestarted: true });
    const of = (changes: Partial<StartedWrite> = {}, isRestart = false) =>
        show(
            readBack(
                startWrite(last, { ...sent, plan, ...changes }),
                reading(EXAMPLE, { isRestart })
            )
        );
    assert.equal(of().title, text('write.verdict.storedBack'));
    assert.equal(of({}, true).title, text('write.verdict.keptBack'));
    // The user just got rid of the other ones.
    assert.ok(!of().buttons.includes('base'));
    // Something that it never had, a part of it, and a change by hand
    assert.equal(of({ had: [SENT] }).title, text('write.verdict.stored'));
    assert.equal(
        of({ left: { bytes: [], fields: ['model'] } }).title,
        text('write.verdict.left')
    );
    assert.equal(
        of({ plan: { ...plan, isWhole: false } }).title,
        text('write.verdict.stored')
    );
});

test('a silent controller is told apart from a break', () => {
    const blind = { ...record().write, confirmed: false, fields: null };
    const of = (write: ControllerRecord['write']) =>
        show({ isUnread: true, write });
    assert.ok(of(blind).details.includes(text('write.unknown.blind')));
    assert.ok(of(blind).steps.includes(text('write.step.restart')));
    const cut = of({ ...blind, pages: 3 });
    assert.ok(cut.details.includes(text('write.unknown.details')));
    assert.ok(cut.steps.includes(text('write.step.keepOn')));
    assert.ok(
        of({ ...blind, fields: ['polePairs'] }).steps.includes(
            text('write.step.keepOn')
        )
    );
    const failed = show(
        { isUnread: true, write: blind },
        { id: 'interrupted', text: 'The cable is out.' }
    );
    assert.equal(failed.details[0], 'The cable is out.');
});

test('a missing confirmation is only mentioned when it is missing', () => {
    for (const confirmed of [true, false]) {
        const { details } = show({
            write: { ...record().write, confirmed },
        });
        assert.equal(details.includes(text('write.notConfirmed')), !confirmed);
    }
});

test('CAN bus settings in words', () => {
    const of = (value: number) => canText(EXAMPLE.with(101, value), text);
    assert.equal(of(0x20), 'channel A, 250 kbit/s (number 32)');
    assert.equal(of(0x07), 'channel H, 1 Mbit/s (number 7)');
    assert.equal(of(0x31), 'channel B, 125 kbit/s (number 49)');
    assert.equal(of(0xa1), 'channel B, automatic speed (number 161)');
    assert.equal(of(0x18), 'channel ? (8), 500 kbit/s (number 24)');
});

// Writes the same until the user stops, and restarts after each one.
const tries = (
    changes: Partial<Record<FieldName, number>>,
    answers: readonly number[],
    count: number,
    fault = false
) => {
    let last: ControllerRecord | null = null;

    for (let i = 0; i < count; i += 1) {
        last = readBack(
            { ...writing(last, EXAMPLE, changes) },
            reading(answers, { fault, isFirst: true })
        );
        last = {
            ...last,
            write: { ...last.write, pages: 7 },
        };
        last = readBack(last, reading(answers, { fault, isRestart: true }));
    }

    return last!;
};

test('a value that never changes is not tried for ever', () => {
    const { stop, again, old } = {
        again: text('write.step.writeAgain'),
        old: text('write.step.oldAgain'),
        stop: text('write.step.stop'),
    };
    const other = set('softStartGrade', 9);
    const both = { polePairs: 17, softStartGrade: 9 };

    // Refused completely, and a part of it
    for (const [changes, answer, advice] of [
        [{ polePairs: 17 }, EXAMPLE, old],
        [both, other, again],
    ] as const) {
        const once = show(tries(changes, answer, 1));
        assert.equal(once.primary, 'wanted');
        assert.ok(once.steps.includes(advice));
        assert.ok(!once.steps.includes(stop));
        const twice = show(tries(changes, answer, 2));
        assert.equal(twice.primary, 'report');
        assert.equal(twice.buttons[0], 'report');
        assert.ok(twice.steps.includes(stop));
        assert.ok(!twice.steps.includes(advice));
    }

    // Once is enough for this one, but only a restart shows if it is there.
    const flux = tries({ weakFluxCalibration: 11 }, EXAMPLE, 1);
    assert.equal(show(flux).primary, 'report');
    const early = show({ ...flux, isRestarted: false });
    assert.equal(early.primary, null);
    assert.ok(!early.steps.includes(stop));
    assert.ok(early.steps.includes(text('write.step.restart')));
    assert.ok(!early.others.includes(text('write.step.tryAgain')));
    // Not when it was interrupted, or for another value
    const cut = { ...flux, write: { ...flux.write, pages: 3 } };
    assert.equal(show(cut).primary, 'wanted');
    const next = writing(flux, EXAMPLE, { weakFluxCalibration: 12 });
    assert.deepEqual(next.write.repeated, []);
    // It was kept, and something else changed it later.
    const kept = set('weakFluxCalibration', 11);
    const changed = { base: kept, now: EXAMPLE, wanted: kept };
    assert.equal(
        show({
            ...DONE,
            ...changed,
            write: { ...record().write, fields: ['weakFluxCalibration'] },
        }).primary,
        'wanted'
    );
});

test('a lower value of a limited setting is explained', () => {
    const of = (
        name: FieldName,
        value: number,
        now: number,
        changes: Partial<ControllerRecord> = {}
    ) =>
        show({
            ...DONE,
            now: set(name, now),
            wanted: set(name, value),
            write: { ...record().write, fields: [name] },
            ...changes,
        });
    const limited = text('write.step.limited');
    const said = (x: ReturnType<typeof show>) => x.steps.includes(limited);

    for (const name of [
        'busCurrentLimit',
        'overvoltage',
        'phaseCurrentMax',
        'sportCurrentLimit',
    ] as const) {
        const old = readField(EXAMPLE, fields[name]);
        // Cut to something between, or to what it was
        for (const now of [old + 1, old]) {
            const x = of(name, old + 9, now);
            assert.ok(said(x), `${name} ${now}`);
            assert.equal(x.primary, 'report');
            assert.ok(!x.steps.includes(text('write.step.writeAgain')));
        }

        assert.ok(!said(of(name, old + 9, old + 1, { isRestarted: false })));
        // A higher one is no limit, and neither is one that wasn't written.
        assert.ok(!said(of(name, old + 5, old + 9)));
        assert.ok(
            !said(
                of(name, old + 9, old + 1, {
                    write: { ...CUT, fields: [name] },
                })
            )
        );
        assert.ok(!said(of(name, old + 9, old + 1, { write: record().write })));
    }

    // Something else is wrong, too.
    const wanted = set('softStartGrade', 9, set('overvoltage', 99));
    const write = {
        ...record().write,
        fields: ['overvoltage', 'softStartGrade'] as FieldName[],
    };
    assert.ok(!said(show({ ...DONE, now: EXAMPLE, wanted, write })));
    assert.ok(!said(of('speedLimit', 99, 9)));
});

test('the factory mode is explained instead of writing again', () => {
    const step = text('write.step.factory');
    const sent = text('write.factory.sent');
    const brand = SENT.with(1, SENT[1] | 0xf0);
    const voltage = set('underVoltage', 2.1, SENT);

    for (const wanted of [brand, voltage]) {
        const early = show({ now: wanted, wanted });
        assert.equal(early.level, 'warning');
        assert.ok(early.details.includes(sent));
        assert.ok(!early.steps.includes(step));

        for (const now of [EXAMPLE, set('softStartGrade', 9), brand]) {
            if (now === wanted) {
                continue;
            }

            const late = show({ ...DONE, now, wanted });
            assert.ok(late.steps.includes(step));
            assert.equal(late.isFactory, true);
            assert.equal(late.primary, 'report');
            assert.ok(!late.others.includes(text('write.step.restore')));
        }

        // Another firmware may keep it as a normal value.
        const kept = show({ ...DONE, now: wanted, wanted });
        assert.equal(kept.level, 'ok');
        assert.equal(kept.isFactory, false);
    }

    // The controller has the brand, although another one was written.
    const locked = show({ ...DONE, now: brand });
    assert.ok(locked.steps.includes(step));
    assert.equal(show({}).isFactory, false);
});

test('versions that the controller ignores are not sent again and again', () => {
    const now = SENT;
    const wanted = now.with(49, 9);
    const { buttons, primary, steps } = show({
        ...DONE,
        now,
        wanted,
        write: { ...record().write, arrived: false, fields: null },
    });
    assert.equal(primary, 'report');
    assert.ok(buttons.includes('accept'));
    assert.ok(!steps.includes(text('write.step.writeAgain')));
});

test('a memory that fails is never written again by advice', () => {
    const accepts = text('write.step.accept');

    // The value is lost after each restart, and the fault stays.
    for (const count of [1, 2, 3]) {
        const lost = tries({ polePairs: 17 }, EXAMPLE, count, true);
        const { buttons, details, level, others, primary, steps, title } =
            show(lost);
        assert.equal(level, 'problem');
        assert.equal(title, text('write.verdict.old'));
        assert.ok(details.includes(text('write.failed.details')));
        assert.equal(primary, 'report');
        assert.equal(buttons[1], 'accept');
        assert.ok(others.includes(accepts));
        assert.ok(steps.includes(text('write.step.repair')));
        assert.ok(steps.includes(text('write.step.stop')));
        assert.ok(![...steps, ...others].some((x) => /and write th/.test(x)));
        // Keeping it says the same: it may need to be repaired.
        const accepted = show(accept(lost));
        assert.equal(accepted.title, text('write.verdict.failed'));
        assert.ok(accepted.steps.includes(text('write.step.repair')));
    }

    // Something of it is there, and something was there before.
    const part = {
        base: EXAMPLE,
        fault: true,
        faultStays: true,
        now: SENT,
        wanted: set('softStartGrade', 9, SENT),
    };
    const { others, title } = show(part);
    assert.equal(title, text('write.verdict.partly'));
    assert.ok(!others.includes(text('write.step.restore')));
    assert.ok(
        !show({ ...part, base: null }).others.includes(
            text('write.step.noBackup')
        )
    );
    assert.equal(
        show({ ...part, now: EXAMPLE }).title,
        text('write.verdict.lost')
    );
});

test('it says that it may be another controller when others values are there', () => {
    const hint = text('write.step.wrongOne');
    const write = { ...record().write, arrived: false };
    const has = (changes: Partial<ControllerRecord>) => {
        const { primary, steps } = show({ ...DONE, write, ...changes });
        assert.equal(primary, 'wanted');

        return steps.includes(hint);
    };
    // Refused values are nothing strange.
    const wanted = set('softStartGrade', 9, SENT);
    assert.equal(has({ now: SENT, wanted }), false);
    // Something that the write didn't change, such as the calibration
    const now = set('voltageCalibration', 1502, SENT);
    assert.equal(has({ now, wanted }), true);
    assert.equal(has({ base: null, now, wanted }), true);
    // It was right before.
    assert.equal(has({ now: SENT, wanted, write: record().write }), true);
});

test('the problem report is there unless everything is right', () => {
    const count = (...of: Parameters<typeof show>) =>
        show(...of).buttons.filter((x) => x === 'report').length;

    for (const changes of [
        { now: EXAMPLE },
        { now: SENT.with(46, SENT[46] ^ 1) },
        { now: SENT.with(47, 9) },
        { isUnread: true },
        { fault: true },
        { now: LEARNING, wanted: LEARNING },
    ]) {
        assert.equal(count(changes), 1, Object.keys(changes).join());
    }

    for (const changes of [{}, { isRestarted: true }, DONE]) {
        assert.equal(count(changes), 0, Object.keys(changes).join());
    }

    // Right when it was compared, but something went wrong since then
    for (const id of ['compare', 'refused', 'interrupted'] as const) {
        assert.equal(count(DONE, { id, text: '' }), 1, id);
    }

    assert.equal(count(DONE, null, true, { ...NO_CONTACT, id: 9 }), 0);
});

test('the other connection of the same controller changes nothing', () => {
    // A blue adapter makes up the versions and the CAN bus settings.
    const own = SENT.with(49, 99).with(50, 98);
    const blue = [49, 50, 101].reduce(
        (x, i) => x.with(i, EXAMPLE_PAGES.flat()[i]),
        SENT
    );

    for (const [wanted, now] of [
        [own, blue],
        [blue, own],
    ]) {
        const { buttons, level } = show({ ...DONE, now, wanted });
        assert.equal(level, 'ok');
        assert.deepEqual(buttons, ['close', 'base']);
    }

    // But another value is still a problem.
    const wrong = show({ ...DONE, now: blue.with(4, 77), wanted: own });
    assert.equal(wrong.level, 'problem');
});

test('nothing is left to press or do after a write that was kept', () => {
    const { buttons, steps } = show(DONE);
    assert.deepEqual([buttons, steps], [['close', 'base'], []]);
});

test('settings with the memory fault are no way back, also without a proof', () => {
    const open = record({ fault: true, isUnproven: true });
    assert.equal(writeVerdict(open), 'unproven');
    assert.equal(writing(open, SENT, { polePairs: 18 }).base, EXAMPLE);
    const fine = record({ isUnproven: true });
    assert.equal(writing(fine, SENT, { polePairs: 18 }).base, SENT);
    // Every write needs a new answer.
    assert.equal(writing(open, SENT, { polePairs: 18 }).isUnproven, false);
});

test('the app may restart it again after a restart', () => {
    const locked = record({ base: EXAMPLE.with(1, EXAMPLE[1] | 0xf0) });
    const next = writing(locked, SENT, { polePairs: 18 });
    const more = writing(
        { ...next, isUnread: false, now: next.wanted },
        next.wanted,
        { polePairs: 19 }
    );
    assert.deepEqual([next.isByHand, more.isByHand], [true, true]);
    const read = readBack(more, reading(more.wanted));
    assert.equal(read.isByHand, true);
    const restarted = readBack(more, reading(more.wanted, { isRestart: true }));
    assert.equal(restarted.isByHand, false);
    assert.equal(writing(record(), SENT, { polePairs: 18 }).isByHand, false);
});

test('without a proof of a restart, only what is left to do is said', () => {
    const says = (fault: boolean | null, isReset: boolean, id: number | null) =>
        writeOutcome(
            {
                contact: { ...NO_CONTACT, id },
                failure: null,
                isConnected: true,
                isStored: true,
                needsProof: false,
                record: record({
                    fault,
                    isUnproven: true,
                    write: { ...record().write, confirmed: false, isReset },
                }),
            },
            TemperatureUnit.CELSIUS,
            text
        )!;
    const restart = text('write.step.restartNow');
    const { id } = record();

    for (const [fault, isReset, contact, isDue] of [
        [false, true, id, false],
        [null, true, id, false],
        // It is still there, so it didn't restart.
        [true, true, id, true],
        // Nobody told it to.
        [false, false, id, true],
        // It was silent since then.
        [true, true, null, false],
        [false, false, null, false],
    ] as const) {
        const { buttons, details, level, steps, title } = says(
            fault,
            isReset,
            contact
        );
        assert.equal(title, text('write.verdict.unproven'));
        // Nothing is green after a fault that nobody saw go away.
        assert.equal(level, isDue || fault ? 'warning' : 'ok');
        assert.deepEqual(steps, isDue ? [restart] : []);
        assert.equal(details.length, 2);
        // Comparing again only helps when something is left to do.
        assert.equal(buttons.includes('compare'), isDue || !!fault);
        assert.equal(buttons.includes('report'), false);
    }
});

test('keeping what it has does not say what is stored', () => {
    const locked = EXAMPLE.with(1, EXAMPLE[1] | 0xf0);
    // From the brand 15 to another one, and it broke off.
    const cut = record({ base: locked, now: SENT.with(4, 77), write: CUT });
    assert.equal(canAccept(cut), true);
    assert.equal(mayRestart(null, accept(cut)), false);
    // After a restart, it is what is stored.
    assert.equal(mayRestart(null, accept({ ...cut, ...DONE })), true);
    assert.equal(mayRestart(null, accept({ ...cut, base: EXAMPLE })), true);
});

test('a write that was not confirmed stays open until a restart', () => {
    const mixed = record({ isClosed: true, mayBeMixed: true });
    assert.equal(isOpen(mixed), true);
    assert.equal(askAbout(NO_CONTACT, [mixed], true, SENT), mixed);
    assert.equal(canAccept(mixed), false);
});
