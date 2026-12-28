import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import {
    NO_CONTACT,
    originOf,
    readBack,
    readFrom,
    startWrite,
    writeVerdict,
} from '../src/controller/write-state';
import { STATE_KEY, WriteStore } from '../src/services/write-store';
import {
    beginTest,
    endTest,
    EXAMPLE,
    start,
    stored,
    verdictOf,
} from './write-tab';
import { fields } from '../src/fields';
import { SimulatedController } from './write-controller';
import { text, until } from './helpers';
import { writeField } from '../src/controller/field-values';
import { writeOutcome } from '../src/controller/show-outcome';
import { TemperatureUnit } from '../src/controller/temperature';

// Readings that differ, and what the user says about them. The app can't see most
// restarts, and never knows if another controller is connected now.

beforeEach(beginTest);
afterEach(endTest);

const withPoles = (value: number) =>
    writeField(EXAMPLE, fields.polePairs, value) as number[];

const SENT = withPoles(17);
const OTHER = EXAMPLE.with(4, 77);
const recordOf = (id: number, now: number[], isRestart = false) =>
    readBack(
        startWrite(null, {
            before: EXAMPLE,
            id,
            plan: null,
            settings: SENT,
            time: 1,
        }),
        { fault: false, isFirst: false, isRestart, settings: now, time: 2 }
    );

type Tab = Awaited<ReturnType<typeof start>>;

// Something changes while the controller doesn't answer for a moment, which is too
// short to doubt that it is the same one. Then the app reads by itself.
const readsAgain = async ({ turnsOff }: Tab, change: () => void) => {
    change();
    await turnsOff(1000);
};

const written = async (name = 'polePairs' as const, value = '17') => {
    const tab = await start();
    tab.settings.setText(name, value);
    await tab.write.write(tab.plan());
    assert.equal(verdictOf(tab.write), 'stored');

    return tab;
};

test('another reading of the app is no secret', async () => {
    for (const wasOff of [false, true]) {
        const tab = await written();
        const { asked, device, plan, settings, write } = tab;
        await write.check(true);
        assert.equal(verdictOf(write), 'kept');
        assert.equal(asked(false), null);
        // The same settings are no news.
        await readsAgain(tab, () => {});
        assert.equal(asked(false), null);
        // A bad connection for a moment, while it lost them
        await readsAgain(tab, () => (device.running = withPoles(5)));
        const { id } = write.snapshot().record!;
        assert.equal(asked(false)!.id, id);
        // It isn't compared before the user said something, and nothing is sent.
        assert.equal(verdictOf(write), 'kept');
        const { length } = device.pages;
        settings.setText('softStartGrade', '9');
        await write.write(plan());
        assert.match(write.snapshot().failure!.text, /REV_4725/);
        assert.equal(device.pages.length, length);
        await write.answer(id, true, wasOff);
        assert.equal(asked(false), null);
        assert.equal(verdictOf(write), wasOff ? 'partly' : 'memory');
        assert.equal(write.snapshot().record!.now![76], EXAMPLE[76]);
        // "Kept" is over, although the settings are the right ones again.
        await readsAgain(tab, () => (device.running = withPoles(17)));
        await write.answer(id, true, false);
        assert.equal(verdictOf(write), 'stored');
        tab.disconnect();
        stored.clear();
    }
});

test('a write takes no difference as agreed that nobody saw', async () => {
    const tab = await start();
    const { controller, device, plan, settings, write } = tab;
    settings.setText('polePairs', '17');
    settings.setText('softStartGrade', '9');
    const { byte } = fields.softStartGrade;
    device.stores = (next, now) => next.with(byte, now[byte]);
    let isSent = false;
    device.before = (_count, command) => {
        isSent ||= command.startsWith('P');
    };
    // It can't be read back.
    device.loss = (_way, x) => (isSent && x[3] === 0x4c ? 'lost' : 'ok');
    await write.write(plan());
    assert.equal(verdictOf(write), 'unknown');
    // The app reads it later.
    device.loss = () => 'ok';
    await readsAgain(tab, () => {});
    const about = tab.asked();

    if (about) {
        await write.answer(about.id, true);
    }

    assert.equal(controller.snapshot().state, 'live');
    settings.revert('softStartGrade');
    settings.setText('busCurrentLimit', '40');
    const { length } = device.pages;
    await write.write(plan());

    // Either it was shown before, or the write shows it instead of sending.
    if (!about) {
        assert.match(write.snapshot().failure!.text, /REV_4731/);
        assert.equal(device.pages.length, length);
    }

    assert.equal(verdictOf(write), 'memory');
    const { now, wanted } = write.snapshot().record!;
    assert.notEqual(now![byte], wanted[byte]);
});

test('self-learning is explained by what the user says', async () => {
    for (const wasOff of [false, true]) {
        const tab = await start();
        const { asked, device, settings, write } = tab;
        settings.setText('portPa11Program', '21');
        await write.write(tab.plan());
        const { id } = write.snapshot().record!;
        await readsAgain(tab, () => {
            device.running = writeField(
                device.running,
                fields.hallShiftAngle,
                77
            ) as number[];
        });
        assert.equal(asked(false)!.id, id);
        await write.answer(id, true, wasOff);
        assert.equal(verdictOf(write), wasOff ? 'learned' : 'memory');
        assert.equal(asked(false), null);

        if (!wasOff) {
            const { contact, record } = write.snapshot();
            const { buttons, primary, steps } = writeOutcome(
                {
                    contact,
                    failure: null,
                    isConnected: true,
                    isStored: true,
                    record,
                },
                TemperatureUnit.CELSIUS,
                text
            )!;
            // Nobody can judge that before a restart.
            assert.equal(primary, null);
            assert.equal(buttons[0], 'restarted');
            assert.ok(steps.includes(text('write.step.learningRestart')));
            assert.ok(!buttons.includes('wanted'));
        }

        tab.disconnect();
        stored.clear();
    }
});

test('the memory fault after a restart is what the user says it is', async () => {
    const tab = await start();
    const { asked, device, isSame, plan, settings, turnsOff, write } = tab;
    settings.setText('polePairs', '17');
    device.stores = (next) => {
        device.faults = 1 << 9;

        return next;
    };
    await write.write(plan());
    assert.equal(verdictOf(write), 'memory');
    const { id } = write.snapshot().record!;
    await turnsOff();
    await write.answer(asked(false)!.id, true, false);
    assert.equal(verdictOf(write), 'memory');
    device.faults = 1 << 9;
    await turnsOff();
    await isSame(id);
    assert.equal(verdictOf(write), 'failed');
    device.faults = 0;
    await turnsOff();
    device.faults = 0;
    await isSame(id);
    assert.equal(verdictOf(write), 'kept');
    // It can come later.
    device.faults = 1 << 9;
    await write.check();
    assert.notEqual(verdictOf(write), 'kept');
    assert.ok(write.snapshot().task);
});

test('a wrong answer is asked once more, and changes nothing', async () => {
    const tab = await written();
    const { asked, connect, device, write } = tab;
    const { id } = write.snapshot().record!;
    await connect(new SimulatedController(EXAMPLE));
    await write.answer(asked(false)!.id, false);
    assert.equal(asked(false), null);
    write.askAgain(id);
    assert.equal(asked(false)!.id, id);
    // It isn't even compared yet.
    assert.equal(verdictOf(write), 'stored');
    assert.equal(write.snapshot().contact.id, null);
    await write.answer(id, false);
    assert.equal(asked(false), null);
    await connect(device);
    assert.deepEqual(write.snapshot().contact, NO_CONTACT);
});

test('what was read before the silence is not known of the next one', async () => {
    const tab = await start();
    const { blindly, connect, controller, isSame, settings, write } = tab;
    settings.setText('polePairs', '17');
    // Another one on the same cable, which says nothing
    const other = new SimulatedController(withPoles(30));
    other.silent = true;
    await connect(other);
    await until('silence', () => controller.snapshot().state === 'noAnswer');
    assert.match(tab.form({ blind: true }).count, /not known.*: 1 change/);
    await blindly();
    const { backups, record } = write.snapshot();
    assert.equal(record!.base, null);
    assert.equal(record!.now, null);
    assert.equal(backups[0].before, null);
    // So there is no way back to the settings of the first one.
    tab.passes(5000);
    other.silent = false;
    await until('live', () => controller.snapshot().state === 'live');
    await isSame();
    assert.equal(verdictOf(write), 'stored');
    assert.equal(write.snapshot().record!.base, null);
});

test('"Another One", and then that it is the same after all', async () => {
    const tab = await start();
    const { asked, device, plan, settings, turnsOff, write } = tab;
    device.stores = (_next, now) => now.with(fields.polePairs.byte, 5);
    settings.setText('polePairs', '17');
    await write.write(plan());
    const { id } = write.snapshot().record!;
    await turnsOff();
    await write.answer(id, false);
    write.askAgain(id);
    assert.equal(asked(false)!.id, id);
    await write.answer(id, true);
    const { contact, failure } = write.snapshot();
    assert.equal(failure, null);
    assert.equal(contact.id, id);
    // Otherwise it can't be compared or written any more.
    assert.deepEqual(contact.others, []);
});

test('an old one that kept its settings is asked about before writing', async () => {
    for (const isSame of [false, true]) {
        new WriteStore().put(recordOf(1, SENT, true));
        assert.equal(writeVerdict(new WriteStore().get(1)!), 'kept');
        // It may be the same one, with other settings by now.
        const tab = await start(OTHER);
        const { asked, device, plan, settings, write } = tab;
        settings.setText('softStartGrade', '9');
        await write.write(plan());
        assert.match(write.snapshot().failure!.text, /REV_4725/);
        assert.deepEqual(device.pages, []);
        assert.equal(asked()!.id, 1);
        await write.answer(1, isSame);
        // "Kept" is only still true for another one.
        assert.equal(
            writeVerdict(new WriteStore().get(1)!),
            isSame ? 'partly' : 'kept'
        );
        tab.disconnect();
        stored.clear();
    }
});

test('a problem that this tab changed stays on a full device', () => {
    const store = new WriteStore();
    const problem = recordOf(1, OTHER);
    store.put(problem);
    const { setItem } = localStorage;
    const size = stored.get(STATE_KEY)!.length;
    localStorage.setItem = (key: string, value: string) => {
        if (value.length > size) {
            throw new Error('full');
        }

        stored.set(key, value);
    };

    try {
        store.put({ ...problem, portsBefore: { portPa11Program: 3 } });
    } finally {
        localStorage.setItem = setItem;
    }

    assert.equal(store.isStored, false);
    assert.deepEqual(new WriteStore().records().map(writeVerdict), ['partly']);
});

test('only what was read from a controller is its own backup', () => {
    const one = { controller: 1, fields: null, id: 1, time: 1 };
    const backups = [
        { ...one, before: EXAMPLE, sent: SENT },
        { ...one, before: OTHER, controller: 2, id: 2, sent: OTHER },
    ];
    assert.deepEqual(readFrom(1, [], backups), [EXAMPLE]);
    assert.equal(originOf(EXAMPLE, 1, [], backups), 'backup');
    assert.equal(originOf(SENT, 1, [], backups), 'file');
    assert.equal(originOf(OTHER, 1, [], backups), 'otherBackup');
});

test('closing the message before the restart does not hide a lost value', async () => {
    const tab = await start();
    const { asked, device, isSame, plan, settings, turnsOff, write } = tab;
    device.forgets = true;
    settings.setText('polePairs', '17');
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    const { id } = write.snapshot().record!;
    await write.close();
    device.restart();
    await turnsOff();
    assert.equal(write.snapshot().record, null);
    assert.equal(asked(false)?.id, id);
    // Also when the page would not ask
    const { length } = device.pages;
    settings.setText('softStartGrade', '9');
    await write.write(plan());
    assert.ok(
        write.snapshot().failure!.text.includes(text('problem.writeWhich'))
    );
    assert.equal(device.pages.length, length);
    await isSame(id);
    assert.equal(verdictOf(write), 'old');
    assert.equal(write.snapshot().record!.id, id);
});
