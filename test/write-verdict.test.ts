import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { FieldName, fields } from '../src/fields';
import { text, until, wait } from './helpers';
import {
    beginTest,
    endTest,
    EXAMPLE,
    openTab,
    outcomeOf,
    start,
    verdictOf,
} from './write-tab';
import {
    Comparison,
    refusedFields,
    writeTask,
    writeVerdict,
} from '../src/controller/write-verdict';
import { canText } from '../src/controller/can-setting';
import { SimulatedController } from './write-controller';
import { TemperatureUnit } from '../src/controller/temperature';
import { readField, writeField } from '../src/controller/field-values';
import type { WriteFailure } from '../src/services/write.service';
import { writeOutcome } from '../src/controller/show-write';
import { WriteJournal, WriteRecord } from '../src/services/write-journal';

// What is said after a write, from everything that is known about it

beforeEach(beginTest);
afterEach(endTest);

const set = (name: FieldName, value: number, from = EXAMPLE) =>
    writeField(from, fields[name], value) as number[];
const SENT = set('polePairs', 17);
const LEARNING = set('portPa11Program', 21);
const check = (changes: Partial<Comparison> = {}): Comparison => ({
    isKept: false,
    isLater: false,
    memoryFault: false,
    now: SENT,
    time: 1e12,
    ...changes,
});
const record = (changes: Partial<WriteRecord> = {}): WriteRecord => ({
    accepted: [],
    before: EXAMPLE,
    check: check(),
    confirmed: true,
    fields: ['polePairs'],
    id: 1,
    isClosed: false,
    pages: 7,
    sent: SENT,
    time: 1e12,
    ...changes,
});
const later = { isLater: true };

test('every verdict, and what is left to do', () => {
    const cases: [string, string | null, Partial<WriteRecord>][] = [
        ['unknown', 'problem', { check: null }],
        ['unknown', 'problem', { before: null, check: null }],
        ['stored', 'compare', {}],
        ['stored', 'compare', { before: null, fields: null }],
        ['stored', 'compare', { confirmed: false }],
        ['kept', null, { check: check({ isKept: true, ...later }) }],
        ['memory', 'problem', { check: check({ memoryFault: true }) }],
        [
            'memory',
            'problem',
            { check: check({ isKept: true, memoryFault: true }) },
        ],
        ['unchecked', 'compare', { check: check({ memoryFault: null }) }],
        [
            'unchecked',
            'compare',
            { check: check({ isKept: true, memoryFault: null }) },
        ],
        ['old', 'compare', { check: check({ now: EXAMPLE }) }],
        ['old', null, { check: check({ isKept: true, now: EXAMPLE }) }],
        // It has the old ones, but that is not all.
        [
            'partly',
            'problem',
            { check: check({ memoryFault: true, now: EXAMPLE }) },
        ],
        [
            'partly',
            'problem',
            { check: check({ memoryFault: null, now: EXAMPLE }) },
        ],
        // Nobody knows what it had.
        ['partly', 'problem', { before: null, check: check({ now: EXAMPLE }) }],
        // Right after the write, it is certainly the same controller.
        ['partly', 'problem', { check: check({ now: SENT.with(4, 77) }) }],
        [
            'other',
            'problem',
            { check: check({ now: SENT.with(4, 77), ...later }) },
        ],
        // CAN bus settings, and bits without a meaning
        [
            'other',
            'problem',
            { check: check({ now: SENT.with(101, 1), ...later }) },
        ],
        [
            'partly',
            'problem',
            { check: check({ now: SENT.with(46, SENT[46] ^ 1) }) },
        ],
        // After writing everything, only the versions can tell.
        [
            'other',
            'problem',
            {
                before: null,
                check: check({ now: SENT.with(49, 1), ...later }),
                fields: null,
            },
        ],
        [
            'partly',
            'problem',
            {
                before: null,
                check: check({ now: EXAMPLE, ...later }),
                fields: null,
            },
        ],
        [
            'partly',
            null,
            { check: check({ now: [...EXAMPLE].with(47, 9) }), isClosed: true },
        ],
    ];

    for (const [verdict, task, changes] of cases) {
        const x = record(changes);
        assert.equal(writeVerdict(x), verdict, JSON.stringify(changes));
        assert.equal(writeTask(x), task, `${verdict} ${changes.isClosed}`);
    }
});

test('self-learning explains its own settings, and only later', () => {
    const learned = set('hallShiftAngle', 77, set('polePairs', 9, LEARNING));
    const of = (now: readonly number[], changes: Partial<Comparison> = {}) =>
        record({
            check: check({ now, ...later, ...changes }),
            fields: ['portPa11Program'],
            sent: LEARNING,
        });
    assert.equal(writeVerdict(of(learned)), 'learned');
    // The port is still set to it.
    assert.equal(writeTask(of(learned)), 'learning');
    const cleared = set('hallShiftAngle', 77);
    assert.equal(writeVerdict(of(cleared)), 'other');
    assert.equal(writeVerdict(of(learned, { isLater: false })), 'partly');
    assert.equal(writeVerdict(of(learned, { memoryFault: true })), 'other');
    assert.equal(writeVerdict(of(set('overvoltage', 80, learned))), 'other');
    assert.equal(writeVerdict(of(learned.with(101, 1))), 'other');
    // Without self-learning, nothing explains it.
    assert.equal(
        writeVerdict(
            record({
                check: check({
                    now: set('hallShiftAngle', 77, SENT),
                    ...later,
                }),
            })
        ),
        'other'
    );
    const kept = of(LEARNING, { isKept: true });
    assert.equal(writeVerdict(kept), 'kept');
    assert.equal(writeTask(kept), 'learning');
});

test('only refused values can be accepted', () => {
    const sent = set('softStartGrade', 9, SENT);
    const of = (
        changes: Partial<Comparison>,
        more: Partial<WriteRecord> = {}
    ) =>
        refusedFields(
            record({
                check: check(changes),
                fields: ['polePairs', 'softStartGrade'],
                sent,
                ...more,
            })
        );
    assert.deepEqual(of({ now: SENT }), ['softStartGrade']);
    assert.deepEqual(of({ now: sent }), []);
    // Everything is as before, so nothing was accepted.
    assert.deepEqual(of({ now: EXAMPLE }), []);
    assert.deepEqual(of({ now: set('softStartGrade', 5, SENT) }), []);
    assert.deepEqual(of({ now: SENT.with(4, 77) }), []);
    assert.deepEqual(of({ memoryFault: true, now: SENT }), []);
    assert.deepEqual(of({ memoryFault: null, now: SENT }), []);
    assert.deepEqual(of({ now: SENT }, { before: null }), []);
    assert.deepEqual(of({}, { check: null }), []);
});

// Everything that a record can be, with every failure
const everyRecord = () => {
    const all: WriteRecord[] = [];
    const nows = [
        SENT,
        EXAMPLE,
        LEARNING,
        SENT.with(4, 77),
        SENT.with(101, 1),
        SENT.with(46, SENT[46] ^ 1),
        SENT.with(49, 1),
        set('hallShiftAngle', 77, LEARNING),
        set('softStartGrade', 9, EXAMPLE),
    ];

    for (const now of nows) {
        for (const memoryFault of [true, false, null]) {
            for (const isKept of [true, false]) {
                for (const isLater of [true, false]) {
                    for (const sent of [SENT, LEARNING]) {
                        for (const before of [EXAMPLE, null]) {
                            all.push(
                                record({
                                    before,
                                    check: check({
                                        isKept,
                                        isLater,
                                        memoryFault,
                                        now,
                                    }),
                                    fields: before && [
                                        'polePairs',
                                        'portPa11Program',
                                    ],
                                    sent,
                                })
                            );
                        }
                    }
                }
            }
        }
    }

    return [
        ...all,
        record({ check: null }),
        record({ before: null, check: null, fields: null }),
    ];
};
const failures: (WriteFailure | null)[] = [
    null,
    ...(['compare', 'interrupted', 'refused'] as const).map((id) => ({
        id,
        text: 'It failed.',
    })),
];

test('green is only for what was proved, in every combination', () => {
    const seen = new Set<string>();

    for (const x of everyRecord()) {
        for (const failure of failures) {
            const outcome = writeOutcome(
                { failure, record: x },
                TemperatureUnit.CELSIUS,
                text
            )!;
            seen.add(outcome.level);
            const { check: last, sent } = x;
            const isSame =
                !!last &&
                last.now
                    .slice(0, 112)
                    .every((y, i) => i === 67 || y === sent[i]);
            const isProved = isSame && last.memoryFault === false && !failure;
            // Self-learning is on, or it isn't known that it is not.
            const isLearning =
                last?.now === LEARNING ||
                (sent === LEARNING && writeVerdict(x) !== 'old') ||
                (!!last && readField(last.now, fields.portPa11Program) === 21);
            assert.equal(
                outcome.level === 'ok',
                isProved && !isLearning,
                JSON.stringify([writeVerdict(x), outcome])
            );

            if (!isSame || last.memoryFault !== false) {
                assert.notEqual(outcome.title, text('write.verdict.stored'));
                assert.notEqual(outcome.title, text('write.verdict.kept'));
            }

            // There is always a next step.
            assert.ok(outcome.steps.length, outcome.title);

            // The warning comes before the step that starts the motor.
            const warning = outcome.steps.indexOf(text('write.step.learning'));
            const restart = outcome.steps.findIndex((y) =>
                /turn (it|the vehicle) off|the vehicle off/i.test(y)
            );

            if (isLearning) {
                assert.ok(warning >= 0, outcome.title);
                assert.ok(restart < 0 || warning < restart, outcome.title);
            } else {
                assert.equal(warning, -1);
            }
        }
    }

    assert.deepEqual([...seen].toSorted(), ['ok', 'problem', 'warning']);
});

test('a problem stays after a reload and a refused attempt', async () => {
    for (const [verdict, prepare] of [
        [
            'partly',
            (x: SimulatedController) =>
                (x.stores = (next, now) => next.with(47, now[47])),
        ],
        [
            'memory',
            (x: SimulatedController) =>
                (x.stores = (next) => {
                    x.faults = 1 << 9;

                    return next;
                }),
        ],
        [
            'unknown',
            (x: SimulatedController) =>
                (x.stores = (next) => {
                    x.silent = true;

                    return next;
                }),
        ],
    ] as [string, (x: SimulatedController) => void][]) {
        const { controller, device, plan, settings, write } = await start();
        settings.setText('polePairs', '17');
        settings.setText('softStartGrade', '9');
        const wanted = plan();
        prepare(device);
        await write.write(wanted);
        assert.equal(verdictOf(write), verdict);
        const { id } = write.snapshot().record!;
        device.silent = false;
        await until('live', () => controller.snapshot().state === 'live');
        // Something that is refused
        device.rpm = 5;
        await write.write(wanted);
        assert.equal(write.snapshot().failure!.id, 'refused');
        assert.equal(write.snapshot().record!.id, id);
        assert.equal(write.snapshot().task, 'problem');
        assert.equal(outcomeOf(write)!.level, 'problem');
        const next = openTab();
        await until('the record', () => !!next.write.snapshot().record);
        assert.equal(verdictOf(next.write), verdict);
        assert.equal(next.write.snapshot().task, 'problem');
        assert.deepEqual(
            outcomeOf(next.write)!.details,
            outcomeOf(write)!.details
        );
        next.write.close();
        await wait(2);
        assert.equal(next.write.snapshot().task, null);
        new WriteJournal()
            .records()
            .forEach((x) => new WriteJournal().remove(x.id));
    }
});

test('a memory fault that could not be checked is no success', async () => {
    const { device, plan, settings, unplug, write } = await start();
    settings.setText('polePairs', '17');
    device.answer = null;
    let isSent = false;
    device.before = (_count, command) => {
        isSent ||= command.startsWith('P');
    };
    device.loss = (_way, x) => (isSent && x[3] === 0x59 ? 'lost' : 'ok');
    await write.write(plan());
    assert.equal(verdictOf(write), 'unchecked');
    assert.equal(outcomeOf(write)!.level, 'warning');
    assert.ok(outcomeOf(write)!.details.includes(text('write.noMemoryState')));
    // A silence that may have hidden a fault isn't taken as a restart. So this
    // is only what the next restart is compared with.
    device.loss = () => 'ok';
    unplug();
    const next = openTab();
    await until('the record', () => !!next.write.snapshot().record);
    await next.connect(device);
    await next.write.check();
    assert.equal(verdictOf(next.write), 'stored');
    assert.equal(next.write.snapshot().task, 'compare');
});

test('one lost answer after the write does not matter', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    let isSent = false;
    let lost = 0;
    device.before = (_count, command) => {
        isSent ||= command.startsWith('P');
    };
    device.loss = (_way, x) =>
        isSent && x[3] === 0x59 && x[4] === 0x42 && (lost += 1) < 3
            ? 'lost'
            : 'ok';
    await write.write(plan());
    assert.equal(lost >= 3, true);
    assert.equal(verdictOf(write), 'stored');
});

test('the answer to the last page can only add a fault', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    const answer = [...device.answer!];
    // Bit 9 of the faults. They are in bytes 10 to 13 of the frame.
    answer[12] |= 0x02;
    answer[22] = answer.slice(0, 22).reduce((a, b) => a ^ b);
    device.answer = answer;
    await write.write(plan());
    assert.equal(verdictOf(write), 'memory');
});

test('done after a restart, and not without one', async () => {
    const { connect, controller, device, plan, settings, unplug, write } =
        await start();
    settings.setText('polePairs', '17');
    await write.write(plan());
    await write.check();
    assert.equal(verdictOf(write), 'stored', 'it was never off');
    assert.equal(write.snapshot().task, 'compare');
    // A short silence is no restart.
    device.silent = true;
    await until('silence', () => controller.snapshot().state === 'noAnswer');
    write.timing.gone = 5000;
    device.silent = false;
    await until('live', () => controller.snapshot().state === 'live');
    await write.check();
    assert.equal(verdictOf(write), 'stored');
    write.timing.gone = 10;
    unplug();
    device.restart();
    await wait(20);
    await connect(device);
    await until('live', () => controller.snapshot().state === 'live');
    await write.check();
    assert.equal(verdictOf(write), 'kept');
    assert.equal(write.snapshot().task, null);
    assert.equal(
        outcomeOf(write)!.title,
        'The controller kept the new settings'
    );
    // Also when it is compared once more
    await write.check();
    assert.equal(verdictOf(write), 'kept');
    // Nothing is left to say after a reload.
    const next = openTab();
    await until('backups', () => !!next.write.snapshot().records.length);
    assert.equal(next.write.snapshot().record, null);
});

test('the page was closed before the restart', async () => {
    const { device, plan, settings, unplug, write } = await start();
    settings.setText('polePairs', '17');
    await write.write(plan());
    unplug();
    const next = openTab();
    await until('the record', () => !!next.write.snapshot().record);
    assert.equal(next.write.snapshot().task, 'compare');
    await next.connect(device);
    await next.write.check();
    assert.equal(verdictOf(next.write), 'kept');
});

test('live data goes on after a write, to notice the restart', async () => {
    const { controller, device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    const wanted = plan();
    controller.pause();
    await until('a pause', () => controller.snapshot().state === 'paused');
    await write.write(wanted);
    assert.equal(controller.snapshot().state, 'live');
    device.silent = true;
    await until('silence', () => controller.snapshot().state === 'noAnswer');
});

test('a refused value is accepted, and nothing is sent for that', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    settings.setText('softStartGrade', '9');
    const { byte } = fields.softStartGrade;
    device.stores = (next, now) => next.with(byte, now[byte]);
    await write.write(plan());
    assert.equal(outcomeOf(write)!.canAccept, true);
    device.rpm = 5;
    await write.write(plan());
    assert.equal(write.snapshot().failure!.id, 'refused');
    const pages = device.pages.length;
    write.accept();
    assert.equal(write.snapshot().failure, null);
    await wait(2);
    assert.equal(verdictOf(write), 'stored');
    assert.equal(write.snapshot().task, 'compare');
    assert.deepEqual(settings.changes(), []);
    assert.equal(device.pages.length, pages);
    assert.equal(outcomeOf(write)!.canAccept, false);
    // It doesn't say that everything is as it was sent.
    assert.ok(
        outcomeOf(write)!.details.some((x) =>
            /except what you kept from before: Soft start/.test(x)
        ),
        `${outcomeOf(write)!.details}`
    );
    // There is nothing more to accept.
    const before = write.snapshot().record;
    write.accept();
    assert.equal(write.snapshot().record, before);
});

test('values with their names and numbers', () => {
    const sent = set('softStartGrade', 9, SENT);
    const { details, steps } = writeOutcome(
        {
            failure: null,
            record: record({
                check: check({ now: sent.with(47, 5).with(101, 0x11) }),
                fields: ['polePairs', 'softStartGrade'],
                sent,
            }),
        },
        TemperatureUnit.CELSIUS,
        text
    )!;
    assert.ok(details.includes('As it was sent: 1 of 2.'));
    assert.ok(details.some((x) => /: now 5\. Sent was 17\.$/.test(x)));
    assert.ok(
        details.some((x) =>
            /^CAN bus settings: now channel B.*Sent was channel A/.test(x)
        )
    );
    assert.equal(steps[0], text('write.step.doNotDrive'));
    assert.ok(steps.includes(text('write.step.restore')));
    // Too many of them are only names.
    const inverted = EXAMPLE.map((x, i) => (i === 0 ? x : x ^ 0xff));
    const many = writeOutcome(
        {
            failure: null,
            record: record({
                before: null,
                check: check({ now: inverted }),
                fields: null,
                sent: EXAMPLE,
            }),
        },
        TemperatureUnit.CELSIUS,
        text
    )!;
    assert.equal(many.details.filter((x) => /Sent was/.test(x)).length, 9);
    assert.ok(many.details.some((x) => /^Also different: /.test(x)));
    assert.ok(many.steps.includes(text('write.step.noBackup')));
});

test('the port goes back to what it was', () => {
    const { level, steps } = writeOutcome(
        {
            failure: null,
            record: record({ check: check({ now: LEARNING }), sent: LEARNING }),
        },
        TemperatureUnit.CELSIUS,
        text
    )!;
    assert.equal(level, 'warning');
    assert.equal(steps[0], text('write.step.learning'));
    assert.match(steps.at(-1)!, /PA11: \S/);
    assert.match(steps.at(-1)!, /Do not write the whole backup/);
});

test('a missing confirmation is only mentioned when it is missing', () => {
    for (const confirmed of [true, false]) {
        const { details } = writeOutcome(
            { failure: null, record: record({ confirmed }) },
            TemperatureUnit.CELSIUS,
            text
        )!;
        assert.equal(details.includes(text('write.notConfirmed')), !confirmed);
    }
});

test('a write that did not arrive does not solve an earlier problem', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    settings.setText('softStartGrade', '9');
    device.stores = (next, now) => next.with(47, now[47]);
    await write.write(plan());
    const { id } = write.snapshot().record!;
    assert.equal(verdictOf(write), 'partly');
    device.stores = (_next, now) => now;
    await write.write(plan());
    assert.equal(verdictOf(write), 'old');
    assert.equal(write.snapshot().task, 'problem', 'the earlier one');
    write.close();
    await wait(2);
    assert.equal(write.snapshot().record!.id, id);
    assert.equal(verdictOf(write), 'partly');
    // One that arrives does.
    device.stores = (next) => next;
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    assert.equal(write.snapshot().task, 'compare');
});

test('settings that take a moment are read until they stay', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    let isSent = false;
    let late: number[] = [];
    device.stores = (next, now) => {
        isSent = true;
        late = next;

        return now;
    };
    let reads = 0;
    device.before = (_count, command) => {
        if (isSent && command === 'LDGET') {
            reads += 1;
            device.running = reads > 1 ? late : device.running;
        }
    };
    await write.write(plan());
    assert.equal(reads, 3);
    assert.equal(verdictOf(write), 'stored');
});

test('a pause is no restart', async () => {
    const { controller, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    await write.write(plan());
    controller.pause();
    await until('a pause', () => controller.snapshot().state === 'paused');
    settings.expire();
    await wait(30);
    await write.check();
    assert.equal(verdictOf(write), 'stored');
});

test('CAN bus settings in words', () => {
    const of = (value: number) => canText(EXAMPLE.with(101, value), text);
    assert.equal(of(0x20), 'channel A, 250 kbit/s (number 32)');
    assert.equal(of(0x07), 'channel H, 1 Mbit/s (number 7)');
    assert.equal(of(0x31), 'channel B, 125 kbit/s (number 49)');
    assert.equal(of(0xa1), 'channel B, automatic speed (number 161)');
    assert.equal(of(0x18), 'channel ? (8), 500 kbit/s (number 24)');
});

test('what the user accepted is named after a restart, too', () => {
    const details = (accepted: FieldName[]) =>
        writeOutcome(
            {
                failure: null,
                record: record({ accepted, check: check({ isKept: true }) }),
            },
            TemperatureUnit.CELSIUS,
            text
        )!.details.join(' ');
    assert.match(details(['softStartGrade']), /did not take these.*Soft start/);
    assert.doesNotMatch(details([]), /did not take/);
});
