import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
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
} from './write-tab';
import { deviations } from '../src/controller/write-state';
import { fields } from '../src/fields';
import { SimulatedController } from './write-controller';
import { text, tick, until, wait } from './helpers';
import { STATE_KEY, WriteStore } from '../src/services/write-store';
import { readField, writeField } from '../src/controller/field-values';

// What is known about a controller, from writes and comparisons with a
// simulated one. The rules themselves are tested in write-state.test.ts.

beforeEach(beginTest);
afterEach(endTest);

const withPoles = (value: number) =>
    writeField(EXAMPLE, fields.polePairs, value) as number[];
const SENT = withPoles(17);

test('a memory fault that could not be checked is no success', async () => {
    for (const refuses of [false, true]) {
        const { device, plan, settings, write } = await start();
        settings.setText('polePairs', '17');
        settings.setText('softStartGrade', '9');
        const { byte } = fields.softStartGrade;
        device.stores = (next, now) =>
            refuses ? next.with(byte, now[byte]) : next;
        device.answer = null;
        let isSent = false;
        device.before = (_count, command) => {
            isSent ||= command.startsWith('P');
        };
        device.loss = (_way, x) => (isSent && x[3] === 0x59 ? 'lost' : 'ok');
        await write.write(plan());
        assert.equal(verdictOf(write), refuses ? 'memory' : 'unchecked');
        assert.equal(outcomeOf(write)!.level, 'warning');
        assert.ok(
            outcomeOf(write)!.details.includes(text('write.noMemoryState'))
        );
        // What it has after a restart is what it has stored.
        device.loss = () => 'ok';
        await write.check(true);
        assert.equal(verdictOf(write), refuses ? 'partly' : 'kept');
        stored.clear();
    }
});

// The reviewer's case: nothing is wrong with this one.
test('new values only after a restart, with fault 9 until then', async () => {
    for (const [name, value] of [
        ['softStartGrade', '9'],
        ['weakFluxCalibration', '11'],
    ] as const) {
        const { device, plan, settings, write } = await start();
        device.setsFault = true;
        device.usesLater = true;
        settings.setText(name, value);
        await write.write(plan());
        const { buttons, level, others, primary, steps } = outcomeOf(write)!;
        assert.equal(level, 'warning');
        assert.equal(primary, null);
        assert.ok(steps.includes(text('write.step.restart')));
        assert.ok(buttons.includes('restarted'));
        assert.ok(!buttons.includes('wanted'));

        for (const id of ['stop', 'tryAgain', 'writeAgain', 'repair']) {
            assert.ok(
                ![...others, ...steps].includes(text(`write.step.${id}`)),
                id
            );
        }

        device.restart();
        await write.check(true);
        assert.equal(verdictOf(write), 'kept');
        assert.equal(outcomeOf(write)!.level, 'ok');
        assert.equal(device.pages.length, 7);
        stored.clear();
    }
});

test('a write in factory mode looks right until the restart', async () => {
    const { device, plan, settings, write } = await start();
    const before = [...device.memory];
    settings.setText('polePairs', '17');
    settings.setText('underVoltage', '2.1');
    await write.write(plan());
    assert.match(write.snapshot().failure!.text, /REV_4732/);
    assert.deepEqual(device.pages, []);
    const confirmed = plan();
    await write.write({ ...confirmed, factory: confirmed.desired });
    assert.equal(device.factoryWrites, 1);
    assert.equal(verdictOf(write), 'stored');
    assert.equal(outcomeOf(write)!.level, 'warning');
    assert.ok(outcomeOf(write)!.details.includes(text('write.factory.sent')));
    device.restart();
    assert.deepEqual(device.running, before);
    await write.check(true);
    assert.equal(verdictOf(write), 'old');
    const { primary, steps } = outcomeOf(write)!;
    assert.equal(primary, 'report');
    assert.ok(steps.includes(text('write.step.factory')));
    assert.ok(!steps.includes(text('write.step.oldAgain')));
});

test('a controller with hidden limits lowers a value', async () => {
    const { device, plan, settings, write } = await start();
    device.limits[2] = 870;
    settings.setText('overvoltage', '90');
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    device.restart();
    await write.check(true);
    assert.equal(verdictOf(write), 'partly');
    const { primary, steps } = outcomeOf(write)!;
    assert.equal(primary, 'report');
    assert.ok(steps.includes(text('write.step.limited')));
});

// The controller takes the weak flux of a request for axis values at once.
test('live data after a write never has the old calibration', async () => {
    const { controller, device, plan, settings, write } = await start();
    controller.showAxes = true;
    const flux = () =>
        device.received.flatMap((x) => (x[3] === 0x53 ? [x[16]] : []));
    const kinds = () =>
        device.received.flatMap((x) => (x[3] === 0x53 ? [x[15]] : []));
    await until('axis values', () => kinds().some((x) => x > 0));
    assert.deepEqual([...new Set(flux())], [10]);
    settings.setText('weakFluxCalibration', '11');
    await write.write(plan());
    const first = device.received.findIndex((x) => x[3] === 0x50);
    const after = () =>
        device.received.slice(first).filter((x) => x[3] !== 0x50);
    await until(
        'all kinds',
        () => new Set(after().map((x) => (x[3] === 0x53 ? x[15] : -1))).size > 3
    );
    // First the settings are read, and everything has the new one then.
    assert.equal(String.fromCharCode(...after()[0].slice(3, 8)), 'LDGET');
    assert.ok(after().every((x) => x[3] !== 0x53 || x[16] === 11));
    await write.check();
    assert.equal(verdictOf(write), 'stored');
    assert.deepEqual(device.wrong, []);
});

test('no live data after a write that could not be read back', async () => {
    const { controller, device, plan, settings, write } = await start();
    controller.showAxes = true;
    settings.setText('weakFluxCalibration', '11');
    let isSent = false;
    device.before = (_count, command) => {
        isSent ||= command.startsWith('P');
    };
    // The pages of settings get lost.
    device.loss = (way, x) =>
        way === 'out' && isSent && x[3] === 0x52 ? 'lost' : 'ok';
    await write.write(plan());
    assert.equal(verdictOf(write), 'unknown');
    await wait(30);
    const first = device.received.findIndex((x) => x[3] === 0x50);
    assert.ok(!device.received.slice(first).some((x) => x[3] === 0x53));
});

test('a memory fault from before the first write is not forgotten', async () => {
    const { device, plan, settings, write } = await start();
    device.faults = 1 << 9;
    settings.setText('polePairs', '17');
    device.answer = null;
    let isSent = false;
    device.before = (_count, command) => {
        isSent ||= command.startsWith('P');
    };
    // After the write, nothing says if it is still there.
    device.loss = (_way, x) => (isSent && x[3] === 0x59 ? 'lost' : 'ok');
    await write.write(plan({ faults: [9] }));
    assert.equal(verdictOf(write), 'memory');
});

test('done after a restart, and not without one', async () => {
    const { asked, isSame, passes, plan, settings, turnsOff, write } =
        await start();
    settings.setText('polePairs', '17');
    await write.write(plan());
    await write.check();
    assert.equal(verdictOf(write), 'stored', 'it was never off');
    assert.equal(write.snapshot().task, 'compare');
    // Nobody has to be asked after a short silence.
    await turnsOff(1000);
    assert.equal(asked(), null);
    await write.check();
    assert.equal(verdictOf(write), 'stored');
    // A long one can be a restart or not, and hide another controller.
    await turnsOff();
    assert.ok(asked());
    await write.check();
    assert.ok(asked(), 'the question is not lost');
    assert.equal(write.snapshot().failure, null);
    assert.equal(verdictOf(write), 'stored');
    await isSame();
    assert.equal(asked(), null);
    assert.equal(verdictOf(write), 'kept');
    assert.equal(write.snapshot().task, null);
    assert.equal(
        outcomeOf(write)!.title,
        'The controller kept the new settings'
    );
    passes(1);
    await write.check();
    assert.equal(verdictOf(write), 'kept');
    // Nothing is left to say after a reload.
    const next = openTab();
    await until('backups', () => !!next.write.snapshot().backups.length);
    assert.equal(next.write.snapshot().record, null);
});

test('after every interruption, only the user knows if it was off', async () => {
    const ends: Record<
        string,
        (tab: Awaited<ReturnType<typeof start>>) => Promise<void>
    > = {
        cable: async ({ connect, device, passes, unplug }) => {
            unplug();
            passes(5000);
            await connect(device);
        },
        silence: async ({ turnsOff }) => turnsOff(),
        sleep: async ({ controller, device, passes }) => {
            device.silent = true;
            await until(
                'silence',
                () => controller.snapshot().state === 'noAnswer'
            );
            passes(600000);
            device.silent = false;
        },
    };

    for (const [name, end] of Object.entries(ends)) {
        for (const wasOff of [false, true]) {
            const tab = await start();
            const { asked, controller, plan, settings, write } = tab;
            settings.setText('polePairs', '17');
            await write.write(plan());
            assert.equal(verdictOf(write), 'stored', name);
            await end(tab);
            await until('live', () => controller.snapshot().state === 'live');
            await write.answer(asked()!.id, true, wasOff);
            assert.equal(verdictOf(write), wasOff ? 'kept' : 'stored', name);
            assert.equal(
                write.snapshot().task,
                wasOff ? null : 'compare',
                name
            );
            tab.disconnect();
            stored.clear();
        }
    }
});

test('a page that did not see the restart asks the user', async () => {
    const { device, plan, settings, unplug, write } = await start();
    settings.setText('polePairs', '17');
    await write.write(plan());
    unplug();
    const next = openTab();
    await until('the record', () => !!next.write.snapshot().record);
    assert.equal(next.write.snapshot().task, 'compare');
    next.passes(5000);
    await next.connect(device);
    await next.isSame();
    assert.equal(verdictOf(next.write), 'stored');
    assert.equal(next.write.snapshot().task, 'compare');
    assert.ok(outcomeOf(next.write)!.buttons.includes('restarted'));
    await next.write.check(true);
    assert.equal(verdictOf(next.write), 'kept');
    assert.equal(next.write.snapshot().task, null);
});

test('a refused value is accepted, and nothing is sent for that', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    settings.setText('softStartGrade', '9');
    const { byte } = fields.softStartGrade;
    device.stores = (next, now) => next.with(byte, now[byte]).with(101, 0x11);
    await write.write(plan());
    // Not before a restart
    assert.ok(!outcomeOf(write)!.buttons.includes('accept'));
    await write.check(true);
    assert.ok(outcomeOf(write)!.buttons.includes('accept'));
    device.rpm = 5;
    await write.write(plan());
    assert.equal(write.snapshot().failure!.id, 'refused');
    const pages = device.pages.length;
    write.accept();
    assert.equal(write.snapshot().failure, null);
    await until('news', () => verdictOf(write) === 'kept');
    assert.equal(write.snapshot().task, null);
    assert.deepEqual(settings.changes(), []);
    assert.equal(device.pages.length, pages);
    const { buttons, details, level, title } = outcomeOf(write)!;
    assert.ok(!buttons.includes('accept'));
    assert.match(details.join(' '), /chose to keep.*Soft start/);
    assert.equal(level, 'ok');
    // Not "the new settings", because it doesn't have all of them.
    assert.equal(title, text('write.verdict.keptAccepted'));
    // It stays accepted, also in another tab.
    device.rpm = 0;
    await write.check(true);
    assert.equal(verdictOf(write), 'kept');
    assert.equal(outcomeOf(write)!.title, text('write.verdict.keptAccepted'));
    assert.deepEqual(openTab().write.snapshot().task, null);
});

test('a problem stays until it is solved, whatever is written', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.stores = (next) => next.with(47, 5);
    await write.write(plan());
    await write.check(true);
    assert.equal(verdictOf(write), 'partly');
    // One that doesn't arrive
    device.stores = (_next, now) => now;
    settings.setText('overvoltage', '87');
    await write.write(plan());
    await write.check(true);
    assert.equal(verdictOf(write), 'partly');
    // One that has nothing to do with it
    device.stores = (next) => next;
    settings.revert();
    settings.setText('softStartGrade', '7');
    await write.write(plan());
    await write.check(true);
    assert.equal(verdictOf(write), 'partly');
    assert.equal(write.snapshot().task, 'problem');
    assert.deepEqual(deviations(write.snapshot().record!).fields.toSorted(), [
        'overvoltage',
        'polePairs',
    ]);
    // Right again
    settings.setText('polePairs', '17');
    settings.setText('overvoltage', '87');
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    assert.equal(write.snapshot().records.length, 1);
});

test('two of the same model are not mixed up', async () => {
    const tab = await start();
    const { connect, device, plan, settings, write } = tab;
    const twin = new SimulatedController(EXAMPLE);
    settings.setText('polePairs', '17');
    device.stores = (next) => next.with(47, 5);
    await write.write(plan());
    await write.check(true);
    assert.equal(verdictOf(write), 'partly');
    const { id } = write.snapshot().record!;
    await connect(twin);
    // The page doesn't know it, so it neither writes nor compares.
    await write.check();
    assert.equal(tab.asked(false)!.id, id);
    settings.setText('softStartGrade', '9');
    await write.write(plan());
    assert.match(write.snapshot().failure!.text, /REV_4725/);
    assert.equal(write.snapshot().failure!.id, 'refused');
    assert.deepEqual(twin.pages, []);
    await write.answer(id, false);
    await write.check();
    assert.match(write.snapshot().failure!.text, /REV_4726/);
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    assert.notEqual(write.snapshot().record!.id, id);
    // The other one still has it.
    assert.equal(write.snapshot().task, 'problem');
    write.show(id);
    await until('the other', () => write.snapshot().record!.id === id);
    assert.equal(verdictOf(write), 'partly');
    // The answer is only for this connection.
    await connect(device);
    device.running = [...SENT];
    await write.check();
    assert.ok(tab.asked(false));
    await tab.isSame(id);
    assert.equal(verdictOf(write), 'stored');
    assert.equal(write.snapshot().task, 'compare');
});

test('without storage, nothing old and green is left', async () => {
    const { device, isSame, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    await write.write(plan());
    await write.check(true);
    assert.equal(outcomeOf(write)!.level, 'ok');
    const { setItem } = localStorage;

    try {
        localStorage.setItem = () => {
            throw new Error('full');
        };
        device.running = withPoles(5);
        await write.check();
        await isSame();
        assert.equal(verdictOf(write), 'memory');
        await until('news', () => !write.snapshot().isStored);
        assert.ok(outcomeOf(write)!.details.includes(text('write.notStored')));
        assert.equal(openTab().write.snapshot().record, null);
        device.running = [...SENT];
        await write.check();
        await isSame();
        assert.equal(verdictOf(write), 'stored');
        assert.notEqual(outcomeOf(write)!.level, 'ok');
    } finally {
        localStorage.setItem = setItem;
    }

    await write.check(true);
    await until('stored', () => write.snapshot().isStored);
    assert.equal(outcomeOf(write)!.level, 'ok');
});

test('a full device takes nothing away from what this tab knows', () => {
    const one = new WriteStore();
    const two = new WriteStore();
    const record = {
        accepted: { bytes: [], fields: [] },
        base: EXAMPLE,
        fault: false,
        id: 1,
        faultStays: false,
        isClosed: false,
        isRestarted: false,
        isUnread: true,
        learned: [],
        now: EXAMPLE,
        portsBefore: {},
        readTime: 1,
        wanted: SENT,
        write: {
            arrived: false,
            confirmed: false,
            fields: null,
            isBack: false,
            left: { bytes: [], fields: [] },
            pages: 7,
            repeated: [],
            time: 1,
        },
    };
    one.put(record);
    one.put({ ...record, id: 3, isUnread: false, now: SENT });
    const { setItem } = localStorage;

    try {
        // Only what is smaller fits.
        const size = stored.get('writeState')!.length;
        localStorage.setItem = (key: string, value: string) => {
            if (value.length > size) {
                throw new Error('full');
            }

            stored.set(key, value);
        };
        two.put({ ...record, id: 2 });
        // This was good on the device, and isn't any more. It has to go there.
        two.put({ ...record, id: 3 });
    } finally {
        localStorage.setItem = setItem;
    }

    assert.equal(two.isStored, false);
    const left = new WriteStore().records().map((x) => x.id);
    assert.deepEqual(left, [1], 'only the problem');
    assert.deepEqual(
        two.records().map((x) => x.id),
        [3, 2, 1]
    );
});

test('an accepted value of a file is not offered again', async () => {
    const { device, plan, settings, write } = await start();
    settings.load(withPoles(17), { file: 'x', time: new Date() });
    device.stores = (_next, now) => now.with(fields.polePairs.byte, 5);
    await write.write(plan());
    await write.check(true);
    assert.equal(verdictOf(write), 'partly');
    assert.equal(settings.snapshot().view, 'file');
    write.accept();
    assert.equal(settings.snapshot().file, null);
    await until('news', () => !write.snapshot().task);
});

test('a message that another tab closed is gone here, too', async () => {
    const { plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    await write.write(plan());
    const next = openTab();
    await until('the record', () => !!next.write.snapshot().record);
    next.write.close();
    // A look at it again
    write.show(write.snapshot().record!.id);
    await until('news', () => !write.snapshot().record);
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

        if (verdict === 'partly') {
            await write.check(true);
        }

        assert.equal(verdictOf(write), verdict);
        const { id } = write.snapshot().record!;
        device.silent = false;
        await until('live', () => controller.snapshot().state === 'live');
        // Something that is refused
        device.rpm = 5;
        await write.write(wanted);
        assert.equal(write.snapshot().failure!.id, 'refused');
        assert.equal(write.snapshot().record!.id, id);
        // The fault may be normal until the restart.
        const task = verdict === 'memory' ? verdict : 'problem';
        assert.equal(write.snapshot().task, task);
        assert.equal(
            outcomeOf(write)!.level,
            verdict === 'memory' ? 'warning' : 'problem'
        );
        const next = openTab();
        await until('the record', () => !!next.write.snapshot().record);
        assert.equal(verdictOf(next.write), verdict);
        assert.equal(next.write.snapshot().task, task);
        assert.deepEqual(
            outcomeOf(next.write)!.details,
            outcomeOf(write)!.details
        );
        next.write.close();
        await wait(2);
        assert.equal(next.write.snapshot().task, null);
        stored.clear();
    }
});

test('one lost answer after the write does not matter', async () => {
    const { device, plan, settings, passes, write } = await start();
    settings.setText('polePairs', '17');
    let isSent = false;
    let lost = 0;
    device.before = (_count, command) => {
        isSent ||= command.startsWith('P');
        // After sending, a silence is normal, and it is still the same one.
        passes(isSent ? 5000 : 0);
    };
    device.loss = (_way, x) =>
        isSent && x[3] === 0x59 && x[4] === 0x42 && (lost += 1) < 3
            ? 'lost'
            : 'ok';
    await write.write(plan());
    assert.equal(lost >= 3, true);
    assert.equal(write.snapshot().failure, null);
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
    const tab = await start();
    const { controller, passes, plan, settings, write } = tab;
    settings.setText('polePairs', '17');
    await write.write(plan());
    controller.pause();
    await until('a pause', () => controller.snapshot().state === 'paused');
    settings.expire();
    passes(5000);
    // It may be another one by now, so it isn't even compared.
    await write.check();
    const { id } = write.snapshot().record!;
    assert.equal(tab.asked(false)!.id, id);
    assert.equal(verdictOf(write), 'stored');
    // It can be answered while the live data is stopped, and stays stopped.
    await write.answer(id, true);
    assert.equal(controller.snapshot().state, 'paused');
    assert.equal(tab.asked(false), null);
    assert.equal(write.snapshot().failure, null);
    assert.equal(verdictOf(write), 'stored');
    assert.equal(write.snapshot().task, 'compare');
    await write.check(true);
    assert.equal(verdictOf(write), 'kept');
});

test('self-learning explains nothing that the controller refused', async () => {
    const { device, plan, settings, write } = await start();
    const { byte } = fields.polePairs;
    const old = settings.snapshot().viewed!.current;
    settings.setText('polePairs', '17');
    settings.setText('portPa11Program', '21');
    device.stores = (next, now) => next.with(byte, now[byte]);
    await write.write(plan());
    assert.equal(verdictOf(write), 'memory');

    for (const wasOff of [false, true]) {
        await write.check(wasOff);
        assert.equal(verdictOf(write), wasOff ? 'partly' : 'memory');
        assert.equal(outcomeOf(write)!.level, wasOff ? 'problem' : 'warning');
        assert.match(
            outcomeOf(write)!.details.join(' '),
            /still 16.*should be 17/
        );
    }

    // Setting the port back doesn't solve it.
    settings.revert('polePairs');
    settings.setText(
        'portPa11Program',
        String(readField(old, fields.portPa11Program))
    );
    await write.write(plan());
    // Everything is as before the first write, and the new value isn't there.
    assert.equal(verdictOf(write), 'old');
    assert.equal(outcomeOf(write)!.level, 'warning');
    assert.ok(outcomeOf(write)!.details.includes(text('write.old.waits')));
    assert.ok(!outcomeOf(write)!.buttons.includes('wanted'));
    await write.check(true);
    assert.ok(outcomeOf(write)!.details.includes(text('write.old.refused')));
    assert.ok(outcomeOf(write)!.buttons.includes('wanted'));
});

test('what self-learning found counts after a confirmed restart', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('portPa11Program', '21');
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    assert.ok(outcomeOf(write)!.buttons.includes('restarted'));
    device.running = writeField(
        device.running,
        fields.hallShiftAngle,
        77
    ) as number[];
    await write.check(true);
    assert.equal(verdictOf(write), 'learned');
    assert.match(outcomeOf(write)!.details.join(' '), /77/);
});

// Ends the connection between the backup and the first page.
const endsBeforeFirstPage = ({
    unplug,
    write,
}: Pick<Awaited<ReturnType<typeof start>>, 'unplug' | 'write'>) => {
    write.timing.pause = 20;
    const subscription = write.state().subscribe(({ phase }) => {
        if (phase === 'sending') {
            setTimeout(() => {
                subscription.unsubscribe();
                unplug();
            });
        }
    });
};

test('nothing is sent when only the backup can be stored', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    globalThis.localStorage = {
        ...storage,
        setItem: (key: string, value: string) => {
            if (key === STATE_KEY) {
                throw new Error('It is full');
            }

            stored.set(key, value);
        },
    };
    await write.write(plan());
    assert.deepEqual(device.pages, []);
    assert.match(write.snapshot().failure!.text, /REV_4712/);
});

test('a write that ends before the first page is no restart', async () => {
    const tab = await start();
    const { device, plan, settings, write } = tab;
    settings.setText('polePairs', '17');
    await write.write(plan());
    settings.setText('polePairs', '18');
    const { length } = device.pages;
    endsBeforeFirstPage(tab);
    await write.write(plan());
    assert.equal(device.pages.length, length);
    assert.equal(verdictOf(write), 'stored');
    assert.equal(write.snapshot().task, 'compare');
});

test('a write that ends before the first page forgets no problem', async () => {
    const tab = await start();
    const { device, plan, settings, write } = tab;
    settings.setText('polePairs', '17');
    device.stores = (next) => next.with(47, 5);
    await write.write(plan());
    await write.check(true);
    assert.equal(verdictOf(write), 'partly');
    settings.setText('softStartGrade', '9');
    endsBeforeFirstPage(tab);
    await write.write(plan());
    assert.equal(write.snapshot().failure!.id, 'refused');
    assert.equal(verdictOf(write), 'partly');
    assert.equal(write.snapshot().task, 'problem');
});

test('two equal readings, and then another one', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    let isSent = false;
    let reads = 0;
    device.before = (_count, command) => {
        isSent ||= command.startsWith('P');

        if (isSent && command === 'LDGET') {
            reads += 1;
            device.running =
                reads === 3 ? device.running.with(47, 5) : device.running;
        }
    };
    // No live data until the third reading
    device.loss = (_way, x) =>
        isSent && reads < 3 && x[3] === 0x59 ? 'lost' : 'ok';
    await write.write(plan());
    assert.equal(verdictOf(write), 'memory');
});

// Otherwise another tab could write while this one still does something.
test('a write that breaks off keeps the lock until it is done', async () => {
    const { controller, device, plan, settings, tabLock, unplug, write } =
        await start();
    settings.setText('polePairs', '17');
    let end = () => {};
    const whileWriting = controller.whileWriting.bind(controller);
    controller.whileWriting = (task, state) =>
        whileWriting(
            (session) =>
                task({
                    ...session,
                    sendPage: async (order) => {
                        try {
                            await session.sendPage(order);
                        } catch (error) {
                            await new Promise<void>((x) => (end = x));
                            throw error;
                        }
                    },
                }),
            state
        );
    device.before = (_count, command) => {
        if (command.startsWith('P\u0003')) {
            unplug();
        }
    };
    const done = write.write(plan());
    await until(
        'the end of the connection',
        () => controller.snapshot().state === 'notConnected'
    );

    for (let i = 0; i < 9; i += 1) {
        await tick();
    }

    assert.equal(await tabLock.isOtherWriting(), true);
    end();
    await done;
    assert.equal(await tabLock.isOtherWriting(), false);
});
