import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { beginTest, endTest, EXAMPLE, openTab, whenDone } from './write-tab';
import { SimulatedController } from './write-controller';
import { until, wait } from './helpers';

// The blue adapter keeps its CAN channel, also without power. On another one than the
// controller, nobody answers, and then it is sent back to channel A.

beforeEach(beginTest);
afterEach(endTest);

const setup = (isBlue = true) => {
    const device = new SimulatedController(EXAMPLE);
    const isBlueAdapter = () => isBlue;
    const tab = openTab(navigator.locks, { isBlueAdapter });
    whenDone(() => assert.deepEqual(device.wrong, []));
    const port = { ...device.port, isBlueAdapter } as typeof device.port;
    const state = () => tab.controller.snapshot().state;
    const sent = () =>
        device.received.map((x) => String.fromCharCode(...x.slice(3, 7)));

    return {
        connect: () => tab.connect(device, port),
        device,
        live: () => until('live', () => state() === 'live'),
        resets: () => sent().filter((x) => x === 'SHOY').length,
        sent,
        silence: () => until('silence', () => state() === 'noAnswer'),
        tab,
    };
};

test('an adapter on another channel finds the controller by itself', async () => {
    const t = setup();
    t.device.adapterChannel = 'H';
    // It doesn't wait for the next attempt.
    t.tab.controller.timing.retryInterval = 60000;
    await t.connect();
    await t.live();
    await until('live data', () => t.sent().includes('SHOW'));
    assert.equal(t.device.adapterChannel, 'A');
    // Only after all attempts, and then it reads before it asks for live data.
    assert.deepEqual(t.sent().slice(0, 5), [
        'LDGE',
        'LDGE',
        'SHOY',
        'LDGE',
        'SHOW',
    ]);
    assert.equal(t.resets(), 1);
});

test('it works without a controller, which is turned on later', async () => {
    const t = setup();
    t.device.adapterChannel = 'B';
    t.device.silent = true;
    await t.connect();
    await t.silence();
    assert.equal(t.device.adapterChannel, 'A');
    await wait(450);
    assert.equal(t.resets(), 1);
    t.device.silent = false;
    await t.live();
    assert.equal(t.resets(), 1);
});

test('trying again also sends the adapter back again', async () => {
    const t = setup();
    t.device.silent = true;
    await t.connect();
    await t.silence();
    await t.tab.controller.read();
    assert.equal(t.resets(), 2);
});

test('a controller that answered is on the right channel', async () => {
    const t = setup();
    t.device.adapterChannel = 'C';
    t.device.channel = 'C';
    await t.connect();
    await t.live();
    t.device.silent = true;
    await t.silence();
    await t.tab.controller.read();
    t.device.silent = false;
    await t.live();
    assert.equal(t.resets(), 0);

    // The next connection can be with another controller.
    t.device.channel = 'A';
    await t.connect();
    await t.live();
    assert.equal(t.resets(), 1);
});

test('other adapters never get this', async () => {
    const t = setup(false);
    t.device.silent = true;
    await t.connect();
    await t.silence();
    await t.tab.controller.read();
    assert.equal(t.resets(), 0);
});

test('an answer to somebody else meanwhile is no silence', async () => {
    const t = setup();
    t.device.adapterChannel = 'C';
    t.device.channel = 'C';
    t.device.silent = true;
    let task: Promise<void> | null = null;
    // During the last attempt, the user restarts something, and then it answers.
    t.device.before = (count) => {
        if (count === 2) {
            task = t.tab.controller.whileRestarting(async (session) => {
                t.device.silent = false;
                assert.ok(await session.read());
            });
        }
    };
    await t.connect();
    await t.live();
    await task;
    await wait(50);
    assert.equal(t.tab.controller.snapshot().state, 'live');
    assert.equal(t.resets(), 0);
    assert.equal(t.device.adapterChannel, 'C');
});
