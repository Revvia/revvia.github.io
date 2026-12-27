import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import {
    accept,
    askAbout,
    canAccept,
    Contact,
    ControllerRecord,
    deviations,
    mostImportant,
    NO_CONTACT,
    readBack,
    Reading,
    recordOf,
    startWrite,
    writeTask,
    writeVerdict,
} from '../src/controller/write-state';
import { beginTest, endTest, EXAMPLE } from './write-tab';
import { canText } from '../src/controller/can-setting';
import { FieldName, fields } from '../src/fields';
import { readField, writeField } from '../src/controller/field-values';
import { TemperatureUnit } from '../src/controller/temperature';
import { text } from './helpers';
import type { WriteFailure } from '../src/services/write.service';
import { writeOutcome } from '../src/controller/show-write';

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
    id: 1,
    isClosed: false,
    isRestarted: false,
    isStranger: false,
    isUnread: false,
    learned: [],
    now: SENT,
    portsBefore: {},
    readTime: 1e12,
    wanted: SENT,
    write: { confirmed: true, fields: ['polePairs'], pages: 7, time: 1e12 },
    ...changes,
});
const show = (
    changes: Partial<ControllerRecord>,
    failure: WriteFailure | null = null,
    isStored = true,
    contact = NO_CONTACT
) =>
    writeOutcome(
        { contact, failure, isStored, record: record(changes) },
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
    isSure: true,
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
        plan: { desired, fields: names, isWhole: false, withCan: false },
        settings: desired,
        time: 1e12,
    });
};

test('every verdict, and what is left to do', () => {
    const cases: [string, string | null, Partial<ControllerRecord>][] = [
        ['unknown', 'problem', { isUnread: true }],
        ['unknown', 'problem', { base: null, now: null }],
        ['stored', 'compare', {}],
        ['stored', 'compare', { base: null }],
        ['kept', null, { isRestarted: true }],
        ['memory', 'problem', { fault: true }],
        ['memory', 'problem', { fault: true, isRestarted: true }],
        ['unchecked', 'compare', { fault: null }],
        ['unchecked', 'compare', { fault: null, isRestarted: true }],
        ['old', 'compareOld', { now: EXAMPLE }],
        ['old', null, { isRestarted: true, now: EXAMPLE }],
        // It has the old ones, but that is not all.
        ['partly', 'problem', { fault: true, now: EXAMPLE }],
        ['partly', 'problem', { fault: null, now: EXAMPLE }],
        // Nobody knows what it had.
        ['partly', 'problem', { base: null, now: EXAMPLE }],
        ['partly', 'problem', { now: SENT.with(4, 77) }],
        ['partly', 'problem', { now: SENT.with(101, 1) }],
        ['partly', 'problem', { now: SENT.with(46, SENT[46] ^ 1) }],
        ['other', 'problem', { isStranger: true, now: SENT.with(4, 77) }],
        ['partly', null, { isClosed: true, now: EXAMPLE.with(47, 9) }],
        ['stored', 'learning', { now: LEARNING, wanted: LEARNING }],
        [
            'kept',
            'learning',
            { isRestarted: true, now: LEARNING, wanted: LEARNING },
        ],
        // These places have no meaning, or are different each time.
        ['stored', 'compare', { now: SENT.with(67, 99).with(115, 99) }],
    ];

    for (const [verdict, task, changes] of cases) {
        const x = record(changes);
        assert.equal(writeVerdict(x), verdict, JSON.stringify(changes));
        assert.equal(writeTask(x), task, `${verdict} ${changes.isClosed}`);
    }
});

const pick = <T>(...x: T[]) => x;
const failures: (WriteFailure | null)[] = [
    null,
    ...(['compare', 'interrupted', 'refused'] as const).map((id) => ({
        id,
        text: 'It failed.',
    })),
];

// The rules are written from what the user needs, not from the code.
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
        [true, { id: 1, others: [] }],
        [true, { id: 9, others: [] }],
        [true, { id: null, others: [1] }],
    ];
    let count = 0;

    const check = (x: ControllerRecord) => {
        const { base, fault, isUnread, now, wanted } = x;
        const same = (a: readonly number[], b: readonly number[]) =>
            a.slice(0, 112).every((y, i) => i === 67 || y === b[i]);
        const isRight =
            !!now && !isUnread && !x.isStranger && same(now, wanted);
        const isAsBefore =
            !!now &&
            !!base &&
            !isUnread &&
            !x.isStranger &&
            fault === false &&
            same(now, base);
        const hasPort = (y: readonly number[] | null) =>
            !!y && readField(y, fields.portPa11Program) === 21;
        // Nobody can say that the motor won't turn by itself.
        const mayLearn =
            hasPort(now) || (hasPort(wanted) && (isRight || !isAsBefore));
        const task = writeTask(x);

        if (x.isClosed) {
            assert.equal(task, null);
        } else if (!isRight && !isAsBefore) {
            assert.equal(task, 'problem');
        } else if (isRight && fault) {
            assert.equal(task, 'problem');
        } else if (mayLearn) {
            assert.equal(task, 'learning');
        } else if (!x.isRestarted || fault === null) {
            assert.ok(task?.startsWith('compare'), `${task}`);
        } else {
            assert.equal(task, null);
        }

        for (const failure of failures) {
            for (const [isStored, contact] of failure
                ? contacts.slice(0, 2)
                : contacts) {
                const isOther = contact.id === 9 || !!contact.others.length;
                count += 1;
                const {
                    canAccept: accepts,
                    details,
                    hasBase,
                    hasWanted,
                    level,
                    steps,
                    title,
                } = writeOutcome(
                    { contact, failure, isStored, record: x },
                    TemperatureUnit.CELSIUS,
                    text
                )!;
                const about = `${title} ${steps}`;
                seen.add(level);
                assert.equal(
                    level === 'ok',
                    isRight &&
                        fault === false &&
                        !mayLearn &&
                        !failure &&
                        isStored &&
                        !x.learned.length,
                    about
                );
                assert.equal(
                    level === 'problem',
                    !(isRight && !fault) && !(isAsBefore && !isRight),
                    about
                );
                const says = (id: string) =>
                    [title, ...steps, ...details].includes(text(id));

                // Words that all is well
                if (!isRight || fault !== false) {
                    assert.ok(!says('write.verdict.stored'), about);
                    assert.ok(!says('write.verdict.kept'), about);
                    assert.ok(!says('write.step.testAndUse'), about);
                    assert.ok(!says('write.step.test'), about);
                }

                assert.ok(
                    !says('write.step.oldAgain') ||
                        (isAsBefore && x.isRestarted && !isRight),
                    about
                );
                // The old ones may not stay either.
                assert.ok(
                    says('write.step.checkOld') ||
                        !(isAsBefore && !isRight && !x.isRestarted),
                    about
                );
                assert.equal(says('write.notStored'), !isStored);
                assert.ok(!base || !says('write.step.noBackup'), about);
                assert.equal(
                    says('write.step.doNotDrive'),
                    level === 'problem',
                    about
                );
                // Nothing leads to writing it to another one.
                assert.ok(
                    !isOther || !(accepts || hasBase || hasWanted),
                    about
                );
                assert.ok(
                    !isOther ||
                        !(
                            says('write.step.writeAgain') ||
                            says('write.step.restore')
                        ),
                    about
                );
                // There is always a next step.
                assert.ok(steps.length, title);
                // The warning comes before the step that starts the motor.
                const warning = steps.indexOf(text('write.step.learning'));
                const restart = steps.findIndex((y) =>
                    /the vehicle (was not )?off/i.test(y)
                );

                if (mayLearn) {
                    assert.ok(warning >= 0, about);
                    assert.ok(restart < 0 || warning < restart, about);
                } else if (!x.learned.length) {
                    assert.equal(warning, -1, about);
                }
            }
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
                                isStranger,
                                isUnread,
                            ] = [1, 2, 4, 8].map((y) => !!(i & y));
                            check(
                                record({
                                    base,
                                    fault,
                                    isClosed,
                                    isRestarted,
                                    isStranger,
                                    isUnread,
                                    learned,
                                    now,
                                    wanted,
                                    write: {
                                        confirmed: false,
                                        fields: i & 16 ? null : ['polePairs'],
                                        pages: i & 16 ? 7 : 3,
                                        time: 1e12,
                                    },
                                })
                            );
                        }
                    }
                }
            }
        }
    }

    assert.ok(count > 120000, `${count}`);
    assert.deepEqual([...seen].toSorted(), ['ok', 'problem', 'warning']);
});

// Every order of what can happen, up to 7 of them. Each write is for one of two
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

        if (log.length < 7) {
            for (const [name, event] of events) {
                const next = event(world);

                if (next) {
                    go(next, [...log, name]);
                }
            }
        }
    };
    go({ agreed: first, asked: first, has: first, record: null }, []);
    assert.ok(count > 1500, `${count}`);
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
        of(learned.with(101, 1)),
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
        assert.equal(writeVerdict(wrong), 'partly');
        assert.equal(writeTask(wrong), 'problem');
    }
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
                        isWhole: true,
                        withCan: false,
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
    assert.equal(known.base, SENT);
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

test('kept is only what was the same before and after a restart', () => {
    const restarted = { isRestart: true };
    const kept = readBack(record(), reading(SENT, restarted));
    assert.equal(writeVerdict(kept), 'kept');
    // Also when it is compared once more
    assert.equal(writeVerdict(readBack(kept, reading(SENT))), 'kept');
    assert.equal(writeVerdict(readBack(record(), reading(SENT))), 'stored');

    for (const last of [
        record({ now: EXAMPLE }),
        record({ isUnread: true }),
        record({ now: null }),
        // The restart can hide it.
        record({ fault: null }),
    ]) {
        assert.equal(
            writeVerdict(readBack(last, reading(SENT, restarted))),
            'stored'
        );
    }

    // Going back to what was before the write is a mistake by now.
    const lost = readBack(kept, reading(EXAMPLE));
    assert.equal(writeVerdict(lost), 'partly');
});

test('which controller it is', () => {
    const at = (id: number | null, ...others: number[]): Contact => ({
        id,
        others,
    });
    const done = record({ id: 2, isRestarted: true });
    const good = record({ id: 3 });
    const bad = record({ id: 4, isUnread: true });
    // Anything that is left to do could be about this one.
    assert.equal(askAbout(NO_CONTACT, [done]), null);
    assert.equal(askAbout(NO_CONTACT, [done, good, bad]), good);
    assert.equal(askAbout(at(null, 3), [good, bad]), bad);
    assert.equal(askAbout(at(null, 3, 4), [good, bad]), null);
    assert.equal(askAbout(at(3), [good, bad]), null);
    assert.equal(askAbout(NO_CONTACT, [{ ...bad, isClosed: true }]), null);

    const all = [good, bad, done];
    assert.equal(recordOf(at(4), all, SENT.with(4, 7)), bad);
    assert.equal(recordOf(at(9), all, SENT), null);
    // Only what is done, and is still the same
    assert.equal(recordOf(NO_CONTACT, all, SENT), done);
    assert.equal(recordOf(NO_CONTACT, all, SENT.with(67, 1)), done);
    assert.equal(recordOf(at(null, 2), all, SENT), null);
    assert.equal(recordOf(NO_CONTACT, all, EXAMPLE), null);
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

test('a controller that does not fit is maybe another one', () => {
    const other = SENT.with(4, 77);
    const unsure = { isSure: false };
    assert.equal(writeVerdict(readBack(record(), reading(other))), 'partly');
    const stranger = readBack(record(), reading(other, unsure));
    assert.equal(writeVerdict(stranger), 'other');
    assert.equal(canAccept(stranger), false);
    assert.equal(accept(stranger), stranger);
    assert.deepEqual([stranger.wanted, stranger.now], [SENT, SENT]);
    // The right one
    const back = readBack(stranger, reading(SENT, unsure));
    assert.equal(writeVerdict(back), 'stored');
});

test('what the controller has can be accepted, whatever it is', () => {
    const sent = set('softStartGrade', 9, SENT);
    const of = (now: readonly number[], changes = {}) =>
        record({ now, wanted: sent, ...changes });

    for (const now of [
        SENT,
        SENT.with(101, 1),
        SENT.with(4, 77),
        SENT.with(46, SENT[46] ^ 1),
    ]) {
        const next = accept(of(now));
        assert.equal(writeVerdict(next), 'stored');
        assert.deepEqual(next.wanted, now);
        assert.deepEqual(next.accepted, deviations(of(now)));
        // A fault isn't accepted with it.
        assert.equal(writeVerdict(accept(of(now, { fault: true }))), 'memory');
    }

    for (const not of [
        of(sent),
        of(EXAMPLE),
        of(SENT, { isUnread: true }),
        of(SENT, { isStranger: true }),
        // Nobody can want another model.
        of(SENT.with(0, 99)),
    ]) {
        assert.equal(canAccept(not), false);
        assert.equal(accept(not), not);
    }

    const accepted = accept(of(SENT.with(101, 1).with(46, SENT[46] ^ 1)));
    const { details } = show(accepted);
    assert.match(
        details.join(' '),
        /You kept .*Soft start.*, CAN bus settings, data without/
    );
    // Written again, it isn't what was kept.
    const next = writing(accepted, accepted.now!, { softStartGrade: 9 });
    assert.deepEqual(next.accepted.fields, []);
    assert.deepEqual(next.accepted.bytes, accepted.accepted.bytes);
    const can = startWrite(accepted, {
        before: accepted.now,
        id: 1,
        plan: {
            desired: EXAMPLE,
            fields: [],
            isWhole: false,
            withCan: true,
        },
        settings: EXAMPLE,
        time: 1,
    });
    assert.deepEqual(can.accepted.bytes, [46]);
});

test('values with their names and numbers', () => {
    const wanted = set('softStartGrade', 9, SENT);
    const { details, steps } = show({
        now: set('polePairs', 5)
            .with(101, 0x11)
            .with(46, EXAMPLE[46] ^ 1),
        wanted,
        write: {
            confirmed: true,
            fields: ['overvoltage', 'polePairs', 'softStartGrade'],
            pages: 7,
            time: 1e12,
        },
    });
    const all = details.join('\n');
    assert.match(all, /: 1 of 3/);
    assert.match(all, /^Pole pairs: now 5\. It should be 17\.$/m);
    assert.match(all, /^Soft start.*: still .* It should be 9/m);
    assert.match(
        all,
        /^CAN bus settings: now channel B.* It should be channel A/m
    );
    assert.match(all, /46/);
    assert.equal(steps[0], text('write.step.doNotDrive'));
    assert.ok(steps.includes(text('write.step.restore')));
    assert.ok(steps.includes(text('write.step.writeAgain')));
    // Only something that the page can't write
    const unknown = show({ now: SENT.with(46, SENT[46] ^ 1) });
    assert.ok(!unknown.steps.includes(text('write.step.writeAgain')));
    assert.ok(unknown.steps.includes(text('write.step.accept')));
    assert.ok(unknown.canAccept);
    // Too many of them are only names.
    const inverted = EXAMPLE.map((x, i) => (i === 0 ? x : x ^ 0xff));
    const many = show({ base: null, now: inverted, wanted: EXAMPLE });
    assert.equal(many.details.filter((x) => /should be/.test(x)).length, 9);
    assert.ok(many.details.some((x) => /^Also different: /.test(x)));
    assert.ok(many.steps.includes(text('write.step.noBackup')));
    assert.ok(!many.steps.includes(text('write.step.restore')));
});

test('what the page offers fits to what is known', () => {
    const buttons = (changes: Partial<ControllerRecord>) => {
        const { canConfirmRestart, hasBase, hasWanted } = show(changes);

        return [canConfirmRestart, hasBase, hasWanted];
    };
    assert.deepEqual(buttons({}), [true, true, false]);
    assert.deepEqual(buttons({ base: null }), [true, false, false]);
    assert.deepEqual(buttons({ base: SENT }), [true, false, false]);
    assert.deepEqual(buttons({ isRestarted: true }), [false, true, false]);
    // They are what it should have, and that has its own button.
    assert.deepEqual(buttons({ base: SENT, now: SENT.with(47, 3) }), [
        false,
        false,
        true,
    ]);
    // It has those from before already.
    assert.deepEqual(buttons({ now: EXAMPLE }), [true, false, true]);
    assert.deepEqual(buttons({ isUnread: true }), [false, true, true]);
    assert.deepEqual(buttons({ isStranger: true }), [false, false, false]);
    assert.deepEqual(buttons({ now: SENT.with(47, 3) }), [false, true, true]);
    // Those would undo what it finds after the restart.
    assert.deepEqual(buttons({ now: LEARNING, wanted: LEARNING }), [
        true,
        false,
        false,
    ]);
});

test('a silent controller is told apart from a break', () => {
    const blind = { confirmed: false, fields: null, pages: 7, time: 1e12 };
    const of = (write: ControllerRecord['write']) =>
        show({ isUnread: true, write });
    assert.ok(of(blind).details.includes(text('write.unknown.blind')));
    assert.ok(of(blind).steps.includes(text('write.step.blindRestart')));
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
