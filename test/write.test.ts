import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { SERIAL, stopClocks, text, until, wait } from './helpers';
import { FieldName, fieldNames, fields } from '../src/fields';
import { readField, writeField } from '../src/controller/field-values';
import { ReportService } from '../src/services/report.service';
import { REAL_ANSWERS, SimulatedController, without } from './write-controller';
import {
    beginTest,
    endTest,
    EXAMPLE,
    openTab,
    outcomeOf,
    start,
    storage,
    stored,
    verdictOf,
    whenDone,
} from './write-tab';
import {
    BACKUPS_KEY,
    STATE_KEY,
    WriteStore,
} from '../src/services/write-store';
import { di } from 'fudgel';
import { WakeLockService } from '../src/services/wake-lock.service';
import {
    askAbout,
    deviations,
    startWrite,
    writeVerdict,
} from '../src/controller/write-state';

beforeEach(beginTest);
afterEach(endTest);

const sentPages = ({ pages }: SimulatedController) =>
    pages.map((x) => x.page).join();
const ONCE = '1,2,3,4,5,6,7';
const read = (bytes: readonly number[], name: FieldName) =>
    readField(bytes, fields[name]);

test('writes one setting, and nothing else', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    const { memory } = device;
    device.received = [];
    const phases: string[] = [];
    write
        .state()
        .subscribe(
            ({ phase }) => phase === phases.at(-1) || phases.push(phase)
        );
    await write.write(plan());
    const { backups, failure, record } = write.snapshot();
    assert.equal(failure, null);
    assert.deepEqual(phases, [
        'idle',
        'reading',
        'sending',
        'verifying',
        'idle',
    ]);
    assert.equal(verdictOf(write), 'stored');
    assert.equal(record!.write.confirmed, true);
    assert.equal(record!.write.pages, 7);
    // The backup is what it had.
    assert.deepEqual(without(backups[0].before!), without(memory));
    assert.equal(sentPages(device), ONCE);
    const different = device.memory.flatMap((_x, i) =>
        without(memory)[i] === without(device.memory)[i] ? [] : [i]
    );
    assert.deepEqual(different, [fields.polePairs.byte]);
    assert.equal(read(device.memory, 'polePairs'), 17);
    // Read twice and the live data, the pages, and read back twice
    const commands = device.received.map((x) =>
        x[3] === 0x50 ? `P${x[4]}` : String.fromCharCode(...x.slice(3, 7))
    );
    const first = commands.indexOf('P1');
    assert.deepEqual(commands.slice(first - 3, first + 10), [
        ...['LDGE', 'LDGE', 'SHOW'],
        ...['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7'],
        ...['LDGE', 'LDGE', 'SHOW'],
    ]);
    assert.deepEqual(device.wrong, []);
    // What was read back is the new original.
    assert.deepEqual(settings.changes(), []);
    assert.equal(
        read(settings.snapshot().controller!.original, 'polePairs'),
        17
    );
    assert.equal(settings.snapshot().editsNews, null);
    // It is in the problem report.
    const report = di(ReportService).text();
    assert.match(report, /TX 02 50 01 /);
    assert.match(report, /TX 02 50 07 /);
    assert.match(report, /WRITE starts, with backup: polePairs/);
    assert.match(report, /WRITE read back: stored, memory fault false/);
    assert.match(report, /byte 67: 3 before, 10 sent/);
    assert.match(report, /byte 67 is 3/);
    assert.equal(outcomeOf(write)!.title, text('write.verdict.stored'));
    // Only a restart shows if it stays.
    assert.equal(outcomeOf(write)!.level, 'warning');
    assert.ok(
        outcomeOf(write)!.details.includes(text('write.stored.unproven'))
    );
});

test('says what it is doing, and keeps the screen on', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    const calls: string[] = [];
    const lock = di(WakeLockService);
    lock.request = (x) => void calls.push(`on ${x}`);
    lock.release = (x) => void calls.push(`off ${x}`);
    whenDone(() => {
        delete (lock as any).request;
        delete (lock as any).release;
    });
    // It answers right away, so there is nothing to wait for.
    write.timing.answer = 3000;
    const started = performance.now();
    const states: string[] = [];
    write.state().subscribe(({ page, phase, record }) => {
        states.push(`${phase} ${page} ${!!record}`);
    });
    const done = write.write(plan());
    assert.deepEqual(calls, ['on writing']);
    await done;
    assert.ok(performance.now() - started < 2500);
    assert.deepEqual(calls, ['on writing', 'off writing']);
    assert.deepEqual(
        [...new Set(states)],
        [
            'idle 0 false',
            'reading 0 false',
            ...[0, 1, 2, 3, 4, 5, 6, 7].map((x) => `sending ${x} true`),
            'verifying 7 true',
            'idle 7 true',
        ]
    );
    // One that is refused says nothing about the one before.
    const { record } = write.snapshot();
    device.rpm = 1;
    settings.setText('polePairs', '18');
    await write.write(plan());
    assert.equal(write.snapshot().record!.id, record!.id);
    assert.equal(write.snapshot().failure!.id, 'refused');
    assert.equal(write.snapshot().page, 0);
    // Nothing is green next to a failure.
    assert.equal(outcomeOf(write)!.level, 'warning');
    assert.match(outcomeOf(write)!.title, /^Last compared at /);
});

test('what was read before is not current any more while sending', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    const current: boolean[] = [];
    device.before = (_count, command) => {
        if (command.startsWith('P')) {
            current.push(settings.snapshot().current);
        }
    };
    await write.write(plan());
    assert.deepEqual(current, new Array(7).fill(false));
    assert.equal(settings.snapshot().current, true);
});

test('the live data goes on after a write, as another connection', async () => {
    const { controller, plan, settings, write } = await start();
    const { connection } = controller.snapshot();
    settings.setText('polePairs', '17');
    let live = 0;
    const done = write.write(plan());
    assert.equal(controller.snapshot().state, 'writing');
    // What a ride stores with the first values of another connection
    const seen: string[] = [];
    controller.live().subscribe(() => {
        live += 1;

        if (controller.snapshot().state === 'live') {
            const { original } = settings.snapshot().controller!;
            seen.push(
                `${controller.snapshot().connection} ${read(original, 'polePairs')}`
            );
        }
    });
    await done;
    // At most the answer that was on its way
    assert.ok(live <= 1);
    assert.equal(controller.snapshot().state, 'live');
    await until('live data', () => live > 2);
    // So a ride stores the new settings too.
    assert.equal(controller.snapshot().connection, connection + 1);
    assert.deepEqual([...new Set(seen)], [`${connection + 1} 17`]);
});

test('nothing is written when the checks before fail', async (t) => {
    const cases: [string, RegExp, (x: SimulatedController) => void][] = [
        ['the motor turns', /REV_4706/, (x) => (x.rpm = 1)],
        ['the motor turns backwards', /REV_4706/, (x) => (x.rpm = -1)],
        ...[5, 8, 9, 23].map(
            (bit): [string, RegExp, (x: SimulatedController) => void] => [
                `fault ${bit}`,
                /REV_4707/,
                (x) => (x.faults = (1 << bit) >>> 0),
            ]
        ),
        ['no answer', /REV_4702/, (x) => (x.silent = true)],
        [
            'no live data',
            /REV_4705/,
            (x) => (x.loss = (_way, y) => (y[3] === 0x59 ? 'lost' : 'ok')),
        ],
        [
            'other settings',
            /REV_4704/,
            (x) => (x.running = x.running.with(30, 1)),
        ],
        [
            'a bit without a field',
            /REV_4704/,
            (x) => (x.running = x.running.with(68, x.running[68] ^ 0x80)),
        ],
        [
            'different answers',
            /REV_4703/,
            (x) => {
                let count = 0;
                x.before = (_count, command) => {
                    count += +(command === 'LDGET');
                    x.running = x.running.with(30, count);
                };
            },
        ],
    ];

    for (const [name, error, change] of cases) {
        await t.test(name, async () => {
            const { controller, device, plan, settings, write } = await start();
            settings.setText('polePairs', '17');
            const wanted = plan();
            controller.pause();
            await wait(3);
            change(device);
            await write.write(wanted);
            assert.match(write.snapshot().failure!.text, error);
            assert.equal(write.snapshot().failure!.id, 'refused');
            assert.equal(write.snapshot().record, null);
            assert.deepEqual(write.snapshot().records, []);
            assert.deepEqual(write.snapshot().backups, []);
            assert.deepEqual(device.pages, []);
            assert.equal(write.snapshot().phase, 'idle');
        });
    }
});

test('other faults do not keep anybody from writing', async () => {
    const { device, plan, settings, write } = await start();
    device.faults = ~((1 << 5) | (1 << 8) | (1 << 9) | (1 << 23)) >>> 0;
    settings.setText('polePairs', '17');
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
});

test('nothing is written without a backup', async () => {
    for (const setItem of [
        () => {
            throw new Error('full');
        },
        // Says nothing, and doesn't store it
        () => {},
        // Stores something else
        (key: string, value: string) =>
            stored.set(key, value.replace('"before":[20,', '"before":[21,')),
        (key: string, value: string) =>
            stored.set(key, value.replace('"sent":[20,', '"sent":[21,')),
    ]) {
        const { device, plan, settings, write } = await start();
        settings.setText('polePairs', '17');
        globalThis.localStorage = { ...storage, setItem } as any;
        await write.write(plan());
        assert.deepEqual(write.snapshot().record, null);
        globalThis.localStorage = storage as any;
        assert.deepEqual(new WriteStore().records(), []);
        assert.deepEqual(new WriteStore().backups(), []);
        stored.clear();
        assert.match(write.snapshot().failure!.text, /REV_471[12]/);
        assert.deepEqual(device.pages, []);
    }
});

test('a backup is stored before the first byte', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    let seen: any = null;
    device.before = (_count, command) => {
        if (command.startsWith('P\u0001')) {
            seen = {
                backup: JSON.parse(stored.get(BACKUPS_KEY)!)[1][0],
                record: JSON.parse(stored.get(STATE_KEY)!)[1][0],
            };
        }
    };
    await write.write(plan());
    assert.equal(seen.record.isUnread, true);
    assert.equal(seen.record.isClosed, false);
    assert.equal(seen.record.write.pages, 0);
    assert.deepEqual(without(seen.backup.before), without(EXAMPLE));
    assert.equal(read(seen.backup.sent, 'polePairs'), 17);
});

test('a controller that keeps only some of the settings', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    settings.setText('softStartGrade', '9');
    const { byte } = fields.softStartGrade;
    device.stores = (next, now) => next.with(byte, now[byte]);
    await write.write(plan());
    assert.equal(verdictOf(write), 'memory');
    await write.check(true);
    assert.equal(verdictOf(write), 'partly');
    assert.deepEqual(deviations(write.snapshot().record!), {
        bytes: [],
        fields: ['softStartGrade'],
    });
    const { buttons, details, others, steps } = outcomeOf(write)!;
    assert.ok(details.includes('As it was sent: 1 of 2.'), `${details}`);
    assert.ok(
        details.some((x) => /^Soft start.*: still .* It should be /.test(x))
    );
    // First what it should have, then going back, and keeping it last
    assert.ok(steps.includes(text('write.step.writeAgain')));
    assert.deepEqual(others, [
        text('write.step.restore'),
        text('write.step.accept'),
    ]);
    assert.deepEqual(buttons.slice(0, 3), ['wanted', 'base', 'accept']);
    // The other change is still there, and only that.
    assert.deepEqual(
        settings.changes().map((x) => [x.field, x.to]),
        [['softStartGrade', 9]]
    );
    assert.equal(settings.snapshot().editsNews, null);
    // It works later.
    device.stores = (next) => next;
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    assert.deepEqual(settings.changes(), []);
});

test('a controller that changes something else', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.stores = (next) => next.with(68, next[68] ^ 0x80).with(4, 99);
    await write.write(plan());
    await write.check(true);
    const { bytes, fields: names } = deviations(write.snapshot().record!);
    assert.equal(verdictOf(write), 'partly');
    assert.deepEqual(bytes, [68]);
    assert.equal(names.length, 1);
});

test('the answer is not proof, and it can be missing', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.answer = null;
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    assert.equal(write.snapshot().record!.write.confirmed, false);
    assert.equal(sentPages(device), ONCE, 'never a second time');
    // It confirms, but keeps nothing.
    stored.clear();
    const second = await start();
    second.settings.setText('polePairs', '17');
    second.device.stores = (_next, now) => now;
    await second.write.write(second.plan());
    assert.equal(second.write.snapshot().record!.write.confirmed, true);
    assert.equal(verdictOf(second.write), 'old');
    const { details, title } = outcomeOf(second.write)!;
    assert.equal(title, 'The controller still has the old settings');
    assert.ok(details.includes(text('write.old.waits')));
    await second.write.check(true);
    assert.ok(
        outcomeOf(second.write)!.details.includes(text('write.old.refused'))
    );
});

test('a fault of the memory is never a success', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.stores = (next) => {
        device.faults = 1 << 9;

        return next;
    };
    await write.write(plan());
    assert.equal(verdictOf(write), 'memory');
    assert.ok(outcomeOf(write)!.details.includes(text('write.memory.details')));
});

test('settings that are gone after a restart are noticed', async () => {
    const { connect, device, isSame, plan, settings, unplug, write } =
        await start();
    settings.setText('polePairs', '17');
    device.forgets = true;
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    unplug();
    device.restart();
    await connect(device);
    await isSame();
    assert.equal(verdictOf(write), 'old');
    assert.deepEqual(deviations(write.snapshot().record!).fields, [
        'polePairs',
    ]);
    // Only a restart brings the old ones back, so there is nothing to compare.
    assert.equal(write.snapshot().task, null);
    assert.equal(outcomeOf(write)!.buttons[0], 'wanted');
});

test('lost and damaged pages are noticed', async () => {
    for (const storesAtEnd of [true, false]) {
        for (let page = 1; page <= 7; page += 1) {
            const { device, plan, settings, write } = await start();
            device.storesAtEnd = storesAtEnd;
            settings.setText('polePairs', '17');
            device.loss = (way, bytes) =>
                way === 'in' && bytes[3] === 0x50 && bytes[4] === page
                    ? 'lost'
                    : 'ok';
            await write.write(plan());
            const { record } = write.snapshot();
            const isStored =
                without(device.running).join() ===
                without(record!.wanted).join();
            const isOld =
                without(device.running).join() === without(EXAMPLE).join();
            assert.equal(
                verdictOf(write),
                isStored ? 'stored' : isOld ? 'old' : 'partly'
            );
            assert.equal(sentPages(device).includes(String(page)), false);
        }
    }
});

// Which message of the app the cable is pulled at
for (const storesAtEnd of [true, false]) {
    test(`a break at every message, storing ${storesAtEnd ? 'at the end' : 'each page'}`, async () => {
        for (let at = 1; at <= 13; at += 1) {
            const locks = navigator.locks;
            const device = new SimulatedController(EXAMPLE);
            device.storesAtEnd = storesAtEnd;
            const tab = openTab(locks);
            await tab.connect(device);
            tab.settings.setText('polePairs', '17');
            tab.settings.setText('softStartGrade', '9');
            tab.controller.pause();
            await wait(3);
            let count = 0;
            device.before = () => {
                count += 1;

                if (count === at) {
                    device.ready.next(false);
                }
            };
            await tab.write.write(tab.plan());
            device.before = () => {};
            const { failure, phase, record } = tab.write.snapshot();
            const about = `at ${at}`;
            assert.equal(phase, 'idle', about);
            assert.equal(
                failure!.id,
                at > 3 ? 'interrupted' : 'refused',
                about
            );
            assert.equal(
                tab.controller.snapshot().state,
                'notConnected',
                about
            );
            assert.match(
                failure!.text,
                /connection to the controller ended|adapter failed/
            );

            // The last message is only for the faults.
            if (at <= 3) {
                assert.equal(record, null, about);
                assert.deepEqual(device.pages, [], about);
                assert.deepEqual(new WriteStore().records(), [], about);
                assert.deepEqual(new WriteStore().backups(), [], about);
            } else {
                assert.equal(verdictOf(tab.write), 'unknown', about);
                assert.equal(record!.write.pages, Math.min(7, at - 4), about);
                const outcome = outcomeOf(tab.write)!;
                assert.equal(outcome.title, text('write.verdict.unknown'));

                // The page is closed and opened again. It still knows.
                const next = openTab(locks);
                await until('it knows', () => !!next.write.snapshot().record);
                assert.equal(next.write.snapshot().record!.id, record!.id);
                assert.deepEqual(
                    without(next.write.snapshot().record!.base!),
                    without(EXAMPLE)
                );
                await next.connect(device);
                // It can be another one.
                await next.write.check();
                assert.equal(next.asked(false)!.id, record!.id);
                assert.equal(verdictOf(next.write), 'unknown', about);
                await next.isSame();
                await until(
                    'live',
                    () => next.controller.snapshot().state === 'live'
                );
                assert.notEqual(verdictOf(next.write), 'unknown');
                // The way back
                next.settings.load(next.write.snapshot().backups[0].before!, {
                    file: 'backup',
                    time: new Date(),
                });

                if (!next.form().cannot) {
                    await next.write.write(next.plan());
                    assert.equal(verdictOf(next.write), 'stored', about);
                }

                assert.deepEqual(without(device.memory), without(EXAMPLE));
                next.unplug();
            }

            assert.deepEqual(device.wrong, []);
            stored.clear();
        }
    });
}

test('changes stay after a break, and can be written again', async () => {
    const { connect, device, isSame, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    settings.setText('softStartGrade', '9');
    device.storesAtEnd = false;
    // The first of them is stored by then.
    const pageOf = (x: FieldName) => Math.floor(fields[x].byte / 17) + 1;
    const [first, last] = (['polePairs', 'softStartGrade'] as const).toSorted(
        (a, b) => pageOf(a) - pageOf(b)
    );
    assert.notEqual(pageOf(first), pageOf(last));
    device.before = (_count, command) => {
        if (
            command.charCodeAt(0) === 0x50 &&
            command.charCodeAt(1) === pageOf(last)
        ) {
            device.ready.next(false);
        }
    };
    await write.write(plan());
    device.before = () => {};
    await connect(device);
    assert.deepEqual(
        settings.changes().map((x) => x.field),
        [last]
    );
    assert.equal(settings.snapshot().editsNews, null);
    const pages = device.pages.length;
    await write.write(plan());
    assert.match(write.snapshot().failure!.text, /REV_4725/);
    assert.equal(device.pages.length, pages);
    assert.equal(verdictOf(write), 'unknown');
    await isSame();
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    // The one with the unknown end is solved by that.
    assert.deepEqual(write.snapshot().records.map(writeVerdict), ['stored']);
    assert.equal(write.snapshot().backups.length, 2);
});

test('another controller says nothing about the one that was written', async () => {
    const tab = await start();
    const { connect, device, isSame, plan, settings, write } = tab;
    settings.setText('polePairs', '17');
    device.before = (_count, command) => {
        if (command.startsWith('P\u0004')) {
            device.ready.next(false);
        }
    };
    await write.write(plan());
    await connect(new SimulatedController(EXAMPLE.with(4, 77)));
    await write.check();
    // It is a problem already, so this isn't even compared.
    assert.ok(tab.asked(false));
    assert.equal(verdictOf(write), 'unknown');
    // With the right one, it is known.
    await connect(device);
    await isSame();
    assert.equal(verdictOf(write), 'old');
});

test('one that has other settings is maybe another one', async () => {
    const tab = await start();
    const { connect, device, plan, settings, write } = tab;
    settings.setText('polePairs', '17');
    await write.write(plan());
    await write.check(true);
    assert.equal(verdictOf(write), 'kept');
    const { id } = write.snapshot().record!;
    const other = new SimulatedController(EXAMPLE.with(4, 77));

    for (const isSame of [false, true]) {
        // Nothing is left to do, so there is no question.
        await connect(device);
        await write.check();
        assert.equal(verdictOf(write), 'kept');
        await connect(other);
        await write.check();
        // The page asks about it, although nothing is left to do for it. Until
        // then, nothing is known that is new.
        assert.equal(write.snapshot().failure, null);
        assert.equal(verdictOf(write), 'kept');
        const ask = () => {
            const { contact, records } = write.snapshot();

            return askAbout(contact, records, false, null);
        };
        assert.equal(ask()!.id, id);
        await write.answer(id, isSame);
        assert.equal(ask(), null);
        assert.equal(verdictOf(write), isSame ? 'memory' : 'kept');
    }

    // It is the same one, but it can't be compared now.
    write.accept();
    await write.check(true);
    await connect(device);
    await write.check();
    device.loss = () => 'lost';
    await write.answer(id, true);
    assert.equal(write.snapshot().failure!.id, 'compare');
    assert.notEqual(outcomeOf(write)!.level, 'ok');
});

for (const isSending of [true, false]) {
    test(`a phone that slept ${isSending ? 'while' : 'after'} sending stops`, async () => {
        const { device, plan, settings, write } = await start();
        settings.setText('polePairs', '17');
        const clock = stopClocks();
        const { sendBytes } = device.port;
        device.port.sendBytes = async (bytes) => {
            await sendBytes(bytes);

            if (bytes[3] === 0x50 && bytes[4] === 2) {
                if (isSending) {
                    clock.pass(60000);
                } else {
                    setTimeout(() => clock.pass(60000));
                }
            }
        };

        try {
            await write.write(plan());
        } finally {
            clock.restore();
        }

        assert.match(write.snapshot().failure!.text, /REV_4721/);
        assert.equal(verdictOf(write), 'unknown');
        assert.equal(sentPages(device), '1,2');
    });
}

test('a phone that slept while it was read back knows nothing', async () => {
    const tab = await start();
    const { device, plan, settings, write } = tab;
    settings.setText('polePairs', '17');
    const clock = stopClocks();
    let isSent = false;
    device.before = (_count, command) => {
        if (isSent && command === 'LDGET') {
            isSent = false;
            clock.pass(60000);
        }

        isSent ||= command.startsWith('P\u0007');
    };

    try {
        await write.write(plan());
    } finally {
        clock.restore();
    }

    // The same settings, but maybe another controller
    assert.ok(tab.asked(false));
    assert.equal(verdictOf(write), 'unknown');
    await tab.isSame();
    assert.equal(verdictOf(write), 'stored');
});

test('a phone that slept between two readings knows nothing', async () => {
    const { asked, device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    const clock = stopClocks();
    let isSent = false;
    let isLost = false;
    device.before = (_count, command) => {
        isSent ||= command.startsWith('P\u0007');
    };
    device.loss = (_way, x) => {
        if (isSent && !isLost && x[3] === 0x4c) {
            isLost = true;
            // While it waits for this answer
            setTimeout(() => clock.pass(60000), 50);

            return 'lost';
        }

        return 'ok';
    };

    try {
        await write.write(plan());
    } finally {
        clock.restore();
    }

    assert.equal(isLost, true);
    assert.ok(asked(false));
    assert.equal(verdictOf(write), 'unknown');
});

for (const [name, error, send] of [
    [
        'fails',
        /adapter failed.*REV_4044/,
        async () => {
            throw new Error('NetworkError');
        },
    ],
    ['never ends', /REV_4043/, () => new Promise<void>(() => {})],
] as const) {
    test(`sending that ${name} ends the connection`, async () => {
        const { controller, device, plan, settings, write } = await start();
        settings.setText('polePairs', '17');
        const { sendBytes } = device.port;
        device.port.sendBytes = (bytes) =>
            bytes[3] === 0x50 && bytes[4] === 3 ? send() : sendBytes(bytes);
        await write.write(plan());
        assert.match(write.snapshot().failure!.text, error);
        assert.equal(write.snapshot().failure!.id, 'interrupted');
        assert.equal(write.snapshot().record!.write.pages, 2);
        assert.equal(verdictOf(write), 'unknown');
        assert.equal(sentPages(device), '1,2');
        assert.equal(controller.snapshot().state, 'notConnected');
    });
}

test('two tabs never write at the same time', async () => {
    const locks = navigator.locks;
    const device = new SimulatedController(EXAMPLE);
    const one = openTab(locks);
    const two = openTab(locks);
    const other = new SimulatedController(EXAMPLE);
    await one.connect(device);
    await two.connect(other);
    one.settings.setText('polePairs', '17');
    two.settings.setText('polePairs', '18');
    await Promise.all([
        one.write.write(one.plan()),
        two.write.write(two.plan()),
    ]);
    assert.equal(verdictOf(one.write), 'stored');
    assert.match(two.write.snapshot().failure!.text, /REV_4723/);
    assert.deepEqual(other.pages, []);
    // It is another controller than the one of the other tab.
    await until('news', () => two.write.snapshot().records.length === 1);
    await two.write.answer(two.write.snapshot().records[0].id, false);
    // Pressing twice does nothing either. It is read again after the other tab.
    await until('settings', () => two.controller.snapshot().state === 'live');
    two.settings.setText('polePairs', '19');
    const plan = two.plan();
    await Promise.all([two.write.write(plan), two.write.write(plan)]);
    assert.equal(sentPages(other), ONCE);
    assert.equal(two.write.snapshot().failure, null);
    assert.equal(verdictOf(two.write), 'stored');
});

test('also without locks between tabs', async () => {
    const tab = openTab(null);
    assert.equal(tab.tabLock.isSupported, false);
    assert.equal(await tab.tabLock.isOtherWriting(), false);
    const device = new SimulatedController(EXAMPLE);
    await tab.connect(device);
    tab.settings.setText('polePairs', '17');
    await tab.write.write(tab.plan());
    assert.equal(verdictOf(tab.write), 'stored');
});

test('a break between the backup and the first page changes nothing', async () => {
    const { connect, device, plan, settings, unplug, write } = await start();
    settings.setText('polePairs', '17');
    let seen = 0;
    write.timing.pause = 20;
    write.state().subscribe(({ phase, records }) => {
        if (phase === 'sending' && !seen) {
            seen = new WriteStore().backups().length;
            setTimeout(unplug, 5);
        }

        assert.ok(records);
    });
    await write.write(plan());
    assert.equal(seen, 1);
    assert.deepEqual(device.pages, []);
    assert.match(write.snapshot().failure!.text, /REV_4042/);
    assert.equal(write.snapshot().failure!.id, 'refused');
    assert.equal(write.snapshot().record, null);
    assert.deepEqual(write.snapshot().records, []);
    assert.deepEqual(new WriteStore().records(), []);
    assert.deepEqual(new WriteStore().backups(), []);
    // So another value isn't from this write.
    device.running = writeField(device.running, fields.polePairs, 20) as any;
    await connect(device);
    assert.equal(settings.snapshot().editsNews?.id, 'discarded');
});

test('other answers are no confirmation', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    const answer = REAL_ANSWERS[0].with(4, 0x46);
    answer[22] = answer.slice(0, 22).reduce((a, b) => a ^ b);
    device.answer = answer;
    await write.write(plan());
    assert.equal(write.snapshot().record!.write.confirmed, false);
    assert.equal(verdictOf(write), 'stored');
});

test('reads back until two answers are the same, but not forever', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    let last = 0;
    let quiet = 0;
    let reads = 0;
    write.timing.answer = 1;
    device.delay = 4;
    device.before = (_count, command) => {
        if (command.charCodeAt(0) === 0x50) {
            last = performance.now();
            device.running = [...device.running];
        } else if (command === 'LDGET' && last) {
            quiet ||= performance.now() - last;
            reads += 1;
            device.running = device.running.with(30, reads);
        }
    };
    await write.write(plan());
    assert.equal(reads, 6);
    // Late answers have to be gone.
    assert.ok(quiet >= 3, `${quiet}`);
    assert.match(write.snapshot().failure!.text, /REV_4722/);
    assert.equal(verdictOf(write), 'unknown');
    assert.match(di(ReportService).text(), /WRITE FAILED REV_4722/);
});

test('changes stay when the controller also changed something else', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    settings.setText('softStartGrade', '9');
    const { byte } = fields.softStartGrade;
    device.stores = (next, now) => next.with(byte, now[byte]).with(4, 99);
    await write.write(plan());
    await write.check(true);
    assert.deepEqual(
        settings.changes().map((x) => x.field),
        ['softStartGrade']
    );
    assert.equal(outcomeOf(write)!.title, text('write.verdict.partly'));
    assert.ok(outcomeOf(write)!.buttons.includes('accept'));
});

test('only a write explains other settings', async () => {
    const tab = await start();
    const { controller, device, plan, settings, write } = tab;
    settings.setText('polePairs', '17');
    await write.write(plan());
    settings.setText('softStartGrade', '9');
    // Another program changes the same setting.
    device.running = writeField(device.running, fields.polePairs, 20) as any;
    await write.check();
    await until('live', () => controller.snapshot().state === 'live');
    assert.equal(
        read(settings.snapshot().controller!.original, 'polePairs'),
        20
    );
    assert.equal(settings.snapshot().editsNews?.id, 'discarded');
    assert.deepEqual(settings.changes(), []);
    // The user says if it was off, before it is compared.
    assert.equal(verdictOf(write), 'stored');
    await tab.isSame();
    assert.equal(verdictOf(write), 'memory');
});

test('a fault of the memory is also noticed after a blind write', async () => {
    const { blindly, controller, device, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.silent = true;
    await until('silence', () => controller.snapshot().state === 'noAnswer');
    device.stores = (next) => {
        device.silent = false;
        device.faults = 1 << 9;

        return next;
    };
    await blindly();
    assert.equal(write.snapshot().failure, null);
    assert.equal(verdictOf(write), 'memory');
    assert.equal(controller.snapshot().state, 'live');
    device.faults = 0;
    await write.check();
    assert.equal(verdictOf(write), 'stored');
});

const known = (id: number, changes: object = {}) => ({
    ...startWrite(null, {
        before: EXAMPLE,
        id,
        plan: { desired: EXAMPLE, bytes: [], fields: [], isWhole: false },
        settings: EXAMPLE,
        time: id,
    }),
    ...changes,
});
const goodOne = { fault: false, isUnread: false };

test('messages about writes can be closed, the backups stay', async () => {
    const store = new WriteStore();
    const locks = navigator.locks;
    const { write } = openTab(locks);
    const listeners: any[] = [];
    const { addEventListener } = window;
    window.addEventListener = (...x: any[]) => void listeners.push(x);
    const other = openTab(locks);
    window.addEventListener = addEventListener;
    const [name, listener] = listeners.find((x) => x[0] === 'storage');
    assert.equal(name, 'storage');
    await wait(5);
    assert.equal(other.write.snapshot().record, null);
    await write.check();
    assert.equal(write.snapshot().failure, null, 'there is nothing to check');
    store.put(known(1));
    store.put(known(2));
    listener({ key: 'other' });
    await wait(5);
    assert.equal(other.write.snapshot().record, null);
    // The other tab is still writing it.
    await locks.request('revvia-write', { ifAvailable: true }, async () => {
        listener({ key: STATE_KEY });
        await wait(5);
        assert.equal(other.write.snapshot().record, null);
        assert.equal(other.write.snapshot().records.length, 0);
    });
    // Another lock says nothing.
    await locks.request('revvia-busy', { ifAvailable: true }, async () => {
        listener({ key: null });
        await until('news', () => other.write.snapshot().record?.id === 2);
    });
    // When that tab is done, this is seen without another event.
    let finish = () => {};
    const writing = locks.request(
        'revvia-write',
        () => new Promise<void>((resolve) => (finish = resolve))
    );
    await wait(5);
    store.put(known(3));
    listener({ key: STATE_KEY });
    await wait(5);
    assert.equal(other.write.snapshot().records.length, 2);
    finish();
    await writing;
    await until('news', () => other.write.snapshot().records.length === 3);
    assert.equal(other.write.snapshot().record!.id, 3);
    other.write.close();
    await until('the next', () => other.write.snapshot().record?.id === 2);
    // This one still has to be compared after a restart.
    store.put(known(3, goodOne));
    other.write.close();
    await until('the next', () => other.write.snapshot().record?.id === 1);
    other.write.close();
    await until('the next', () => other.write.snapshot().record?.id === 3);
    assert.equal(other.write.snapshot().task, 'compare');
    other.write.close();
    await until('no more', () => !other.write.snapshot().task);
    assert.equal(other.write.snapshot().record, null);
    assert.deepEqual(
        store.records().map((x) => x.isClosed),
        [true, true, true]
    );
});

test('a message can not be closed while writing', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.before = (_count, command) => {
        if (command.startsWith('P')) {
            write.close();
        }
    };
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    await write.close();
    assert.equal(write.snapshot().record, null);
    assert.equal(writeVerdict(new WriteStore().records()[0]), 'stored');
    assert.equal(new WriteStore().records()[0].isClosed, true);
    assert.equal(new WriteStore().backups().length, 1);
});

test('closing it too early does not hide a write without an end', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.before = (_count, command) => {
        if (command.startsWith('P\u0003')) {
            write.close();
        } else if (command.startsWith('P\u0004')) {
            write.close();
            device.ready.next(false);
        }
    };
    await write.write(plan());
    assert.equal(verdictOf(write), 'unknown');
});

test('what was known stays when it can not be compared again', async () => {
    const { controller, device, isSame, passes, plan, settings, write } =
        await start();
    settings.setText('polePairs', '17');
    device.stores = (next) => {
        device.faults = 1 << 9;

        return next;
    };
    await write.write(plan());
    assert.equal(verdictOf(write), 'memory');
    device.silent = true;
    await write.check();
    const { failure } = write.snapshot();
    assert.match(failure!.text, /REV_4722/);
    assert.equal(failure!.id, 'compare');
    assert.equal(verdictOf(write), 'memory');
    settings.setText('polePairs', '18');
    device.silent = false;
    await until('live', () => controller.snapshot().state === 'live');
    const wanted = plan();
    device.silent = true;
    await write.write(wanted);
    // It was refused, so this is still about the one before.
    assert.equal(write.snapshot().failure!.id, 'refused');
    assert.equal(verdictOf(write), 'memory');
    assert.equal(write.snapshot().task, 'memory');
    passes(5000);
    device.silent = false;
    device.faults = 0;
    device.stores = (next) => next;
    await until('live', () => controller.snapshot().state === 'live');
    await isSame();
    await until('live', () => controller.snapshot().state === 'live');
    await write.write(wanted);
    assert.equal(verdictOf(write), 'stored');
    assert.equal(write.snapshot().task, 'compare');
});

test('the store keeps the last ones, and all that are open', () => {
    const store = new WriteStore();
    const backup = {
        before: EXAMPLE,
        controller: 1,
        fields: null,
        sent: EXAMPLE,
        time: 1,
    };

    for (let i = 1; i <= 30; i += 1) {
        store.begin(known(i), { ...backup, time: i });

        if (i > 2) {
            store.put(known(i, goodOne));
        }
    }

    const again = new WriteStore();
    const ids = again.records().map((x) => x.id);
    assert.deepEqual(ids, [30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 2, 1]);
    assert.deepEqual(
        again.backups().map((x) => x.time),
        Array.from({ length: 20 }, (_ignore, i) => 30 - i)
    );
    assert.equal(again.get(99), null);
    // Two tabs that can't see each other's never use the same one.
    assert.equal(new Set([1, 2, 3].map(() => store.nextId())).size, 3);
});

test('two tabs do not lose what the other one stored', () => {
    const one = new WriteStore();
    const two = new WriteStore();
    one.put(known(1));
    two.put(known(2));
    one.put(known(1, goodOne));
    assert.equal(two.get(1)!.isUnread, false);
    two.put(known(1, { isClosed: true }));
    assert.equal(one.get(1)!.isClosed, true);
    assert.equal(one.records().length, 2);
});

test('the old state does not stay when the new one does not fit', () => {
    const store = new WriteStore();
    store.put(known(1, goodOne));
    const { setItem } = localStorage;
    let space = 0;
    localStorage.setItem = (key, value) => {
        const used = [...stored].reduce(
            (sum, [x, y]) => sum + (x === key ? 0 : y.length),
            value.length
        );

        if (used > space) {
            throw new Error('full');
        }

        stored.set(key, value);
    };

    try {
        store.put(known(1));
        assert.equal(store.isStored, false);
        assert.equal(store.get(1)!.isUnread, true);
        assert.deepEqual(new WriteStore().records(), []);
        assert.throws(
            () =>
                store.begin(known(2), {
                    before: EXAMPLE,
                    controller: 2,
                    fields: null,
                    sent: EXAMPLE,
                    time: 1,
                }),
            /REV_4712/
        );
        // Everything comes back as soon as there is space.
        space = 1e6;
        store.put(known(3));
        assert.equal(store.isStored, true);
        assert.deepEqual(
            new WriteStore()
                .records()
                .map((x) => x.id)
                .toSorted(),
            // Nothing was sent to the second one.
            [1, 3]
        );
    } finally {
        localStorage.setItem = setItem;
    }

    // Also a browser that only pretends to store it
    localStorage.setItem = () => {};

    try {
        store.put(known(4));
        assert.equal(store.isStored, false);
    } finally {
        localStorage.setItem = setItem;
    }
});

test('what the store can not read is kept, and never overwritten', () => {
    const store = () => new WriteStore();
    const backup = {
        before: EXAMPLE,
        controller: 1,
        fields: ['polePairs' as const],
        sent: EXAMPLE,
        time: 1,
    };
    store().begin(known(1), backup);

    for (const [key, list, changes] of [
        [
            BACKUPS_KEY,
            () => store().backups(),
            [
                { before: undefined },
                { before: EXAMPLE.slice(1) },
                { controller: null },
                { sent: EXAMPLE.with(5, 256) },
                { sent: EXAMPLE.with(5, -1) },
                { sent: EXAMPLE.with(5, 1.5) },
                { sent: 'x'.repeat(119) },
                { fields: ['polePairs', 'constructor'] },
                { fields: 'polePairs' },
                { id: 'x' },
                { time: null },
            ],
        ],
        [
            STATE_KEY,
            () => store().records(),
            [
                { accepted: undefined },
                { accepted: { bytes: [], fields: ['x'] } },
                { accepted: { bytes: ['x'], fields: [] } },
                { accepted: { bytes: [], fields: ['model'] }, now: null },
                { base: undefined },
                { base: EXAMPLE.slice(1) },
                { fault: undefined },
                { fault: 0 },
                { id: 'x' },
                { isClosed: undefined },
                { isRestarted: 1 },
                { faultStays: null },
                { isUnread: 'false' },
                { learned: ['x'] },
                { learned: undefined },
                { now: undefined },
                { now: EXAMPLE.with(5, 256) },
                { portsBefore: null },
                { portsBefore: { x: 1 } },
                { portsBefore: { polePairs: 'x' } },
                { readTime: null },
                { revision: undefined },
                { wanted: null },
                { write: null },
                ...[
                    { arrived: 0 },
                    { confirmed: 1 },
                    { fields: 1 },
                    { isBack: 1 },
                    { left: undefined },
                    { left: { bytes: [], fields: ['x'] } },
                    { pages: undefined },
                    { time: undefined },
                ].map((x) => ({ write: { ...known(1).write, ...x } })),
            ],
        ],
    ] as [string, () => unknown[], object[]][]) {
        const [version, [good]] = JSON.parse(stored.get(key)!);
        const put = (x: unknown) => stored.set(key, JSON.stringify(x));
        const initial = new Map(stored);
        const isLocked = () => {
            const text = stored.get(key);
            assert.deepEqual(list(), []);
            assert.equal(store().unreadable, 'all');
            assert.throws(
                () => store().begin(known(key.length), backup),
                /REV_4727/
            );
            store().put(known(key.length));
            assert.equal(stored.get(key), text);
        };

        for (const bad of [
            null,
            5,
            ...changes.map((x) => ({ ...good, ...x })),
        ]) {
            put([version, [bad, good]]);
            assert.deepEqual(list(), [good], JSON.stringify(bad));
            assert.equal(store().unreadable, 'some');
            // The next write stores more, and keeps it.
            store().begin(known(key.length), backup);
            assert.equal(list().length, 2, JSON.stringify(bad));
            const kept = JSON.parse(stored.get(key)!)[1];
            assert.deepEqual(
                kept.at(-1),
                JSON.parse(JSON.stringify(bad)),
                JSON.stringify(bad)
            );
            stored.clear();
            initial.forEach((value, x) => stored.set(x, value));
        }

        for (const bad of [
            [version + 1, [good]],
            [version, 5],
            {},
            'x',
            null,
        ]) {
            put(bad);
            isLocked();
        }

        stored.set(key, '{');
        isLocked();
        // The user puts it aside. Then it is still there, under another name.
        assert.ok(store().putAside());
        assert.equal(store().unreadable, null);
        assert.ok([...stored].some(([x, y]) => x !== key && y === '{'));
        store().begin(known(key.length), backup);
        // Only the damaged one of a list
        put([version, [5, good]]);
        assert.ok(store().putAside());
        assert.deepEqual(list(), [good]);
        assert.ok([...stored.values()].includes('[5]'));
    }
});

test('the user can only write while connected', async () => {
    const { controller, device, plan, settings, unplug, write } = await start();
    settings.setText('polePairs', '17');
    const wanted = plan();
    unplug();
    await write.write(wanted);
    assert.match(write.snapshot().failure!.text, /REV_4720/);
    assert.equal(controller.snapshot().state, 'notConnected');
    assert.deepEqual(device.pages, []);
});

test('without reading first, everything is replaced', async () => {
    const tab = await start();
    const { blindly, controller, device, form, isSame, settings, write } = tab;
    settings.setText('polePairs', '17');
    device.silent = true;
    await until('silence', () => controller.snapshot().state === 'noAnswer');
    assert.equal(form().cannot, 'noController');
    const { checks } = form({ blind: true });
    assert.deepEqual(
        checks.map((x) => x.id),
        // It can be another one by now.
        ['unknownBackup', 'sameController', 'backup', 'canSetting']
    );
    device.received = [];
    await blindly();
    // No answer is normal for this one.
    assert.equal(write.snapshot().failure, null);
    assert.equal(verdictOf(write), 'unknown');
    assert.equal(write.snapshot().record!.write.fields, null);
    assert.equal(write.snapshot().backups[0].before, null);
    assert.equal(sentPages(device), ONCE);
    assert.equal(read(device.memory, 'polePairs'), 17);
    // It was tried to read it, and to find out if the motor turns.
    const commands = device.received.map((x) => x[3]);
    const first = commands.indexOf(0x50);
    assert.deepEqual(
        commands.slice(first - 4, first),
        [0x4c, 0x4c, 0x4c, 0x53]
    );
    // Now it answers.
    tab.passes(5000);
    device.silent = false;
    await until('live', () => controller.snapshot().state === 'live');
    await isSame();
    assert.equal(verdictOf(write), 'stored');
    assert.deepEqual(settings.changes(), []);
});

test('a file: calibration only when wanted, and the right model', async () => {
    const { device, form, plan, settings, write } = await start(SERIAL);
    const open = (bytes: number[]) =>
        settings.load(bytes, { file: 'x.ini', time: new Date() });
    const file = [...SERIAL];
    file[14] += 1;
    file[46] ^= 0x01;
    file[68] ^= 0x90;
    file[67] ^= 1;
    file[112] ^= 1;
    file[49] += 1;
    file[50] += 1;
    open(file);
    assert.deepEqual(
        [form().cannot, !!form().calibration],
        ['noChanges', true]
    );
    const changed = writeField(file, fields.polePairs, 17) as number[];
    open(changed);
    assert.deepEqual(plan().fields, ['polePairs']);
    assert.ok(form().checks.some((x) => x.id === 'otherVersionStays'));
    assert.deepEqual(plan({ withCalibration: true }).fields.toSorted(), [
        'polePairs',
        'voltageCalibration',
    ]);
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    assert.deepEqual(
        without(device.memory),
        without(writeField(SERIAL, fields.polePairs, 17) as number[])
    );
    open(changed.with(fields.model.byte, 99));
    assert.equal(form().cannot, 'otherModel');
    open(changed);
    settings.setEntry('polePairs', 'x');
    assert.equal(form().cannot, 'unused');
});

test('a file that was changed and written is closed, not discarded', async () => {
    const { plan, settings, write } = await start();
    settings.load([...EXAMPLE], { file: 'x.ini', time: new Date() });
    settings.setText('polePairs', '17');
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    assert.equal(settings.snapshot().file, null);
    assert.equal(settings.snapshot().editsNews, null);
});

// A simple model of what may happen: whatever goes wrong, only wanted bits are
// sent, "stored" is only said when it is true, and there is a way on.
// More of them: WRITE_FIRST=100 WRITE_SEEDS=500 node ... test/write.test.ts
const first = Number(process.env.WRITE_FIRST ?? 1);
const seeds = Number(process.env.WRITE_SEEDS ?? 60);

for (let seed = first; seed < first + seeds; seed += 1) {
    test(`random ${seed}`, async () => {
        let state = seed * 2654435761;
        const random = (max: number) => {
            state =
                (Math.imul(state ^ (state >>> 15), 0x2c1b3c6d) + 0x9e3779b9) |
                0;

            return ((state ^ (state >>> 13)) >>> 0) % max;
        };
        const locks = navigator.locks;
        const names = fieldNames.filter(
            (x) => !fields[x].readOnly && fields[x].type !== 'number'
        );
        const devices = [EXAMPLE, EXAMPLE.with(4, 77)].map((x) => {
            const device = new SimulatedController(x);
            device.storesAtEnd = !random(2);
            device.chunk = 1 + random(24);

            return device;
        });
        let device = devices[0];
        let tab = openTab(locks);
        // What the controller had when the pages came, and what was wanted
        let allowed: { before: number[]; to: readonly number[] } | null = null;

        for (const x of devices) {
            x.before = (_count, command) =>
                assert.ok(
                    allowed || !command.startsWith('P'),
                    'nobody asked for this'
                );
        }

        const reset = () =>
            devices.forEach((x) => {
                x.loss = () => 'ok';
                x.rpm = 0;
                x.faults = 0;
                x.stores = (next) => next;
            });
        const checkSent = () => {
            for (const x of devices) {
                assert.deepEqual(x.wrong, []);
                assert.ok(
                    x.pages.every((y, i) => !i || y.page > x.pages[i - 1].page),
                    'in order, and once'
                );

                for (const { bytes, page } of x.pages) {
                    bytes.forEach((byte, i) => {
                        const at = (page - 1) * 17 + i;

                        // The calibration is sent twice, see docs/writing.md.
                        if ([67, 84].includes(at) || at > 111) {
                            return;
                        }

                        assert.equal(byte, allowed!.to[at], `byte ${at}`);
                    });
                }

                x.pages = [];
            }
        };
        // Which of the two a record is about
        const owners = new Map<number, SimulatedController>();
        const answerTruly = async () => {
            for (;;) {
                const asked = tab.asked();

                if (!asked) {
                    return;
                }

                await tab.write.answer(
                    asked.id,
                    owners.get(asked.id) === device
                );
            }
        };
        const write = async () => {
            if (tab.form().cannot) {
                return;
            }

            const plan = tab.plan();
            const before = [...device.running];
            const { controller } = tab.settings.snapshot();
            // Only what the user changed, from what the controller had
            allowed = {
                before,
                to: plan.fields.reduce<readonly number[]>(
                    (result, name) =>
                        writeField(
                            result,
                            fields[name],
                            readField(plan.desired, fields[name])
                        ),
                    controller!.original
                ),
            };
            const last = tab.write.snapshot().record?.write.time;
            await answerTruly();
            await tab.write.write(plan);
            checkSent();
            allowed = null;
            const { phase, record, records } = tab.write.snapshot();
            assert.equal(phase, 'idle');
            records.forEach(
                (x) => owners.has(x.id) || owners.set(x.id, device)
            );

            // One that was refused still has the record of the one before, maybe of
            // the other controller.
            if (
                record &&
                record.write.time !== last &&
                ['kept', 'stored'].includes(writeVerdict(record))
            ) {
                assert.deepEqual(
                    without(device.running),
                    without(record.wanted)
                );
            }
        };

        await tab.connect(device);

        for (let step = 0; step < 12; step += 1) {
            const what = random(10);

            if (what < 4 && tab.settings.snapshot().viewed) {
                const name = names[random(names.length)];
                const { options } = fields[name] as any;
                const value = options
                    ? Object.keys(options)[random(Object.keys(options).length)]
                    : String(random(2));

                try {
                    tab.settings.setText(name, value);
                } catch (_ignore) {
                    // Not an option of this one
                }
            } else if (what === 4) {
                const lost = random(4);
                device.loss = () =>
                    random(20) < lost ? (random(2) ? 'lost' : 'damaged') : 'ok';
            } else if (what === 5) {
                const at = random(119);
                device.stores = (next, now) => next.with(at, now[at]);
            } else if (what === 6) {
                // Pulled at some message, and back on this or another one
                let left = random(14);
                const { port } = device;
                const { sendBytes } = port;
                const pulled = device;
                port.sendBytes = async (bytes) => {
                    left -= 1;

                    if (left < 0) {
                        pulled.ready.next(false);
                    }

                    return sendBytes(bytes);
                };
                await write();
                port.sendBytes = sendBytes;
                device = devices[random(2)];
                await tab.connect(device);
            } else if (what === 7) {
                tab.unplug();
                tab = openTab(locks);
                await tab.connect(device);
            } else if (what === 8) {
                device.rpm = random(2) * 5;
            } else {
                await write();
            }
        }

        // Once nothing is broken, everything can be finished.
        reset();
        await tab.connect(device);
        await until('live', () => tab.controller.snapshot().state === 'live');
        const name = names.find((x) => x === 'secureBoot')!;
        tab.settings.setText(
            name,
            String(1 - readField(device.running, fields[name]))
        );
        await write();
        assert.equal(verdictOf(tab.write), 'stored');
        assert.deepEqual(tab.settings.changes(), []);
    });
}
