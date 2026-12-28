import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import {
    beginTest,
    endTest,
    EXAMPLE,
    openTab,
    outcomeOf,
    start,
    verdictOf,
} from './write-tab';
import { fields } from '../src/fields';
import { SimulatedController } from './write-controller';
import { TabLockService } from '../src/services/tab-lock.service';
import { until, wait } from './helpers';
import { WriteStore } from '../src/services/write-store';

// Two tabs with a connection to the same controller, such as over Bluetooth

beforeEach(beginTest);
afterEach(endTest);

// Which tab sent something between the first and the last page
const twoTabs = async (locks: LockManager | null) => {
    const device = new SimulatedController(EXAMPLE);
    const one = openTab(locks);
    const two = openTab(locks);
    const log: string[] = [];
    // A message is sent in two parts, and the other tab sends in between.
    const portOf = (name: string) => ({
        ...device.port,
        sendBytes: async (bytes: Uint8Array) => {
            log.push(
                `${name} ${bytes[3] === 0x50 ? `P${bytes[4]}` : 'request'}`
            );
            await wait(2);
            await device.port.sendBytes(bytes);
        },
    });
    await one.connect(device, portOf('one'));
    await two.connect(device, portOf('two'));
    one.settings.setText('polePairs', '17');
    await until('live', () =>
        [one, two].every((x) => x.controller.snapshot().state === 'live')
    );
    await one.write.write(one.plan());
    const first = log.indexOf('one P1');
    const last = log.indexOf('one P7');
    assert.ok(first >= 0 && last > first);
    assert.equal(verdictOf(one.write), 'stored');
    const before = log.length;
    await wait(60);

    return {
        // It goes on after that.
        after: log.slice(before).filter((x) => x.startsWith('two')).length,
        during: log.slice(first, last).filter((x) => x.startsWith('two'))
            .length,
        // From the reads before the first page to the ones after the last
        around: log
            .slice(first - 3, last + 4)
            .filter((x) => x.startsWith('two')).length,
    };
};

test('other tabs send nothing during a write', async () => {
    const { after, around } = await twoTabs(navigator.locks);
    assert.equal(around, 0);
    assert.ok(after > 0);
});

test('without locks they would, so the page asks to close them', async () => {
    const { during } = await twoTabs(null);
    assert.ok(during > 0);
});

const forever = () => new AbortController().signal;

test('requests of tabs do not wait for each other', async () => {
    const one = new TabLockService();
    const two = new TabLockService();
    let finish = () => {};
    const first = one.send(
        false,
        forever(),
        () => new Promise<void>((resolve) => (finish = resolve))
    );
    assert.equal(await two.send(false, forever(), async () => 5), 5);
    finish();
    await first;
});

test('a write does not wait forever for another tab', async () => {
    const one = new TabLockService();
    const two = new TabLockService();
    assert.equal(two.timeout, 10000);
    two.timeout = 20;
    let finish = () => {};
    let isStarted = false;
    const first = one.send(
        false,
        forever(),
        () => new Promise<void>((resolve) => (finish = resolve))
    );
    await assert.rejects(
        two.send(true, forever(), async () => (isStarted = true)),
        /REV_4724/
    );
    finish();
    await first;
    await wait(5);
    assert.equal(isStarted, false);
    // Time that the write itself takes doesn't count.
    await two.send(true, forever(), () => wait(50));
});

test('a request waits for a long write, but not after disconnecting', async () => {
    const one = new TabLockService();
    const two = new TabLockService();
    two.timeout = 5;
    let finish = () => {};
    const first = one.send(
        true,
        forever(),
        () => new Promise<void>((resolve) => (finish = resolve))
    );
    const seen: string[] = [];
    const abort = new AbortController();
    const canceled = two.send(false, abort.signal, async () =>
        seen.push('canceled')
    );
    const waiting = two.send(false, forever(), async () => seen.push('sent'));
    await wait(20);
    assert.deepEqual(seen, []);
    abort.abort(new Error('gone'));
    await assert.rejects(canceled, /gone/);
    finish();
    await Promise.all([first, waiting]);
    assert.deepEqual(seen, ['sent']);
});

test('after waiting for a write, the calibration may be another one', async () => {
    const one = new TabLockService();
    const two = new TabLockService();
    const log: string[] = [];
    const send = (name: string) =>
        two.send(
            false,
            forever(),
            async () => log.push(name),
            () => log.push(`${name} waited`)
        );
    await send('first');
    let finish = () => {};
    const writing = one.send(
        true,
        forever(),
        () => new Promise<void>((resolve) => (finish = resolve))
    );
    await wait(5);
    const waiting = send('second');
    await wait(5);
    finish();
    await Promise.all([writing, waiting]);
    assert.deepEqual(log, ['first', 'second waited', 'second']);
});

test('the other tab never asks with the old calibration', async () => {
    const device = new SimulatedController(EXAMPLE);
    const one = openTab();
    const two = openTab();
    await one.connect(device);
    await two.connect(device);
    await until('live', () =>
        [one, two].every((x) => x.controller.snapshot().state === 'live')
    );
    one.settings.setText('weakFluxCalibration', '12');
    await one.write.write(one.plan());
    assert.equal(verdictOf(one.write), 'stored');
    await until(
        'the new one',
        () =>
            two.settings.snapshot().controller?.original[84] === 12 &&
            two.controller.snapshot().state === 'live'
    );
    await wait(30);
    // The simulated controller complains about another one.
    assert.deepEqual(device.wrong, []);
});

test('a connection that ended already sends nothing', async () => {
    const tabs = new TabLockService();
    const abort = new AbortController();
    abort.abort(new Error('gone'));
    let isStarted = false;
    await assert.rejects(
        tabs.send(true, abort.signal, async () => (isStarted = true)),
        /gone/
    );
    assert.equal(isStarted, false);
});

test('a tab that is writing is known to the others', async () => {
    const one = new TabLockService();
    const two = new TabLockService();
    assert.equal(await two.isOtherWriting(), false);
    await one.write(async () => {
        assert.equal(await two.isOtherWriting(), true);
        await assert.rejects(
            two.write(async () => assert.fail('two at the same time')),
            /REV_4723/
        );
    });
    assert.equal(await two.isOtherWriting(), false);
});

// One tab wrote, and the other one shows that. Then the first one writes again,
// and "during" is called before a page of that arrives.
const writeAgain = async (
    during: (
        page: number,
        tabs: Record<'device' | 'next' | 'tab', any>
    ) => void,
    locks: LockManager | null = navigator.locks
) => {
    const tab = await start(EXAMPLE, locks);
    const { device, plan, settings, write } = tab;
    settings.setText('polePairs', '17');
    await write.write(plan());
    const next = openTab(locks);
    await until('the record', () => !!next.write.snapshot().record);
    assert.equal(verdictOf(next.write), 'stored');
    settings.setText('softStartGrade', '9');
    device.before = (_count, command) => {
        if (command.startsWith('P')) {
            during(command.charCodeAt(1), { device, next, tab });
        }
    };
    await write.write(plan());

    return { ...tab, next };
};
const isShown = async (tab: ReturnType<typeof openTab>) => {
    await until('news', () => tab.write.snapshot().task === 'problem');
    assert.equal(verdictOf(tab.write), 'unknown');
    assert.equal(outcomeOf(tab.write)!.level, 'problem');
    assert.equal(tab.write.snapshot().record!.isClosed, false);
};

for (const [name, locks] of [
    ['', navigator.locks],
    [' without locks', null],
] as const) {
    test(`closing an old message hides no write that breaks off${name}`, async () => {
        let closing = Promise.resolve();
        const { next, write } = await writeAgain((page, tabs) => {
            if (page === 3) {
                closing = tabs.next.write.close();
            } else if (page === 5) {
                tabs.device.ready.next(false);
            }
        }, locks);
        await closing;
        assert.equal(write.snapshot().failure!.id, 'interrupted');
        assert.equal(new WriteStore().records()[0].isClosed, false);
        next.write.show(write.snapshot().record!.id);

        for (const tab of [next, { ...next, write }, openTab(locks)]) {
            await isShown(tab);
        }
    });

    test(`closing it hides no write that can not be read back${name}`, async () => {
        const closing: Promise<void>[] = [];
        const { next, write } = await writeAgain((page, tabs) => {
            // Also what it shows after the first time
            closing.push(tabs.next.write.close());

            if (page === 7) {
                tabs.device.silent = true;

                // The second one is about what the first one showed.
                for (const time of [40, 80]) {
                    setTimeout(
                        () => closing.push(tabs.next.write.close()),
                        time
                    );
                }
            }
        }, locks);
        await Promise.all(closing);
        assert.equal(write.snapshot().failure!.id, 'interrupted');
        await isShown({ ...next, write });
        await isShown(openTab(locks));
    });
}

test('only what is shown is closed or accepted', async () => {
    const { device, isSame, next, write } = await writeAgain(() => {});
    const { byte } = fields.softStartGrade;
    const { id } = write.snapshot().record!;
    const old = next.write.snapshot().record!;
    // It doesn't know the second write yet.
    assert.deepEqual(old.write.fields, ['polePairs']);
    await next.write.close();
    assert.equal(new WriteStore().records()[0].isClosed, false);
    assert.deepEqual(next.write.snapshot().record!.write.fields, [
        'softStartGrade',
    ]);
    await until('news', () => next.write.snapshot().task === 'compare');
    // The same for a problem
    device.running = device.running.with(byte, 5);
    await write.check();
    await isSame();
    next.write.show(id);
    await until('news', () => verdictOf(next.write) === 'partly');
    device.running = device.running.with(byte, 6);
    await write.check();
    await isSame();
    next.write.accept();
    assert.equal(verdictOf(next.write), 'partly');
    assert.equal(next.write.snapshot().record!.now![byte], 6);
    await until('news', () => next.write.snapshot().task === 'problem');
    // Now it was seen.
    await next.write.close();
    await until('nothing', () => !next.write.snapshot().task);
    assert.equal(new WriteStore().records()[0].isClosed, true);
});
