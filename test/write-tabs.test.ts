import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { beginTest, endTest, EXAMPLE, openTab, verdictOf } from './write-tab';
import { SimulatedController } from './write-controller';
import { TabLockService } from '../src/services/tab-lock.service';
import { until, wait } from './helpers';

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
