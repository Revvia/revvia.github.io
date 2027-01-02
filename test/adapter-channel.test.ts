import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { beginTest, endTest, EXAMPLE, openTab, whenDone } from './write-tab';
import { SimulatedController } from './write-controller';
import { BluetoothService } from '../src/services/bluetooth.service';
import { channelOf, usualFunction } from '../src/controller/can-channel';
import { ControllerService } from '../src/services/controller.service';
import { di } from 'fudgel';
import { EditService } from '../src/services/edit.service';
import { MessageService } from '../src/services/message.service';
import { Problem } from '../src/controller/problem';
import { until, wait } from './helpers';

// The blue adapter keeps its CAN channel, also without power. On another one than the
// controller, nobody answers, and then it is sent back to channel A. The controller can
// be on another one, too. "Try Again" finds it, and the next write can move it back.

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

const PD15 = 100;
const withPort = (value: number) => EXAMPLE.with(PD15, value);

// As the settings arrive through the blue adapter: with its own channel
const throughAdapter = (t: ReturnType<typeof setup>) => {
    t.device.before = () => {
        t.device.running[0] = 20;
        t.device.running[49] = 232;
        t.device.running[50] = 113;
        t.device.running[101] =
            0x20 + 'ABCDEFGH'.indexOf(t.device.adapterChannel);
    };
};

test('trying again finds a controller on every channel', async () => {
    for (const channel of 'BCDEFGH') {
        const t = setup();
        t.device.channel = channel;
        await t.connect();
        await t.silence();
        assert.equal(t.device.adapterChannel, 'A');
        const states: string[] = [];
        t.tab.controller.status().subscribe((x) => states.push(x.state));
        await t.tab.controller.search();
        await t.live();
        assert.equal(t.device.adapterChannel, channel);
        assert.equal(t.tab.controller.snapshot().channel, channel);
        assert.ok(states.includes('searching'));
        endTest();
        beginTest();
    }
});

test('without a controller, the search ends on channel A', async () => {
    const t = setup();
    t.device.silent = true;
    await t.connect();
    await t.silence();
    const before = t.device.received.length;
    await t.tab.controller.search();
    await t.silence();
    assert.equal(t.device.adapterChannel, 'A');
    const moves = t
        .sent()
        .slice(before)
        .filter((x) => x !== 'LDGE');
    // A was tried right before.
    assert.deepEqual(
        moves,
        [...'PQRSTUVO'].map((x) => `SH${x}Y`)
    );
    t.device.silent = false;
    await t.live();
});

test('trying again also finds one that moved after it answered', async () => {
    const t = setup();
    await t.connect();
    await t.live();
    t.device.channel = 'D';
    await t.silence();
    await t.tab.controller.search();
    await t.live();
    assert.equal(t.device.adapterChannel, 'D');
});

test('a serial adapter never searches', async () => {
    const t = setup(false);
    t.device.silent = true;
    await t.connect();
    await t.silence();
    await t.tab.controller.search();
    assert.deepEqual(new Set(t.sent()), new Set(['LDGE']));
    assert.equal(t.tab.controller.snapshot().channel, null);
});

test('the settings say on which channel the blue adapter is', async () => {
    const t = setup();
    throughAdapter(t);
    t.device.channel = 'F';
    t.device.adapterChannel = 'F';
    await t.connect();
    await t.live();
    assert.equal(t.tab.controller.snapshot().channel, 'F');
});

const moveBack = async (t: ReturnType<typeof setup>) => {
    const { settings, write } = t.tab;
    const edit = new EditService();
    Object.assign(edit, { _settingsService: settings });
    edit.selectUsualChannel(write.source().had);
    await write.write(t.tab.plan(), undefined, true);
    assert.equal(write.snapshot().failure, null);
    await t.live();
};

test('a write moves the controller away and back, with what the port had', async () => {
    const before = withPort(18);
    const t = setup();
    throughAdapter(t);
    t.device.memory = [...before];
    t.device.running = [...before];
    await t.connect();
    t.tab.settings.setText('portPd15Program', '125');
    await t.tab.write.write(t.tab.plan(), undefined, true);
    await t.live();
    assert.equal(t.device.channel, 'C');
    assert.equal(t.device.adapterChannel, 'C');
    assert.equal(t.tab.write.snapshot().failure, null);

    await moveBack(t);
    assert.equal(t.device.channel, 'A');
    assert.equal(t.device.adapterChannel, 'A');
    assert.equal(t.tab.controller.snapshot().channel, 'A');
    assert.equal(t.device.memory[PD15], 18);
});

test('without older settings, the port selects channel A', async () => {
    const t = setup();
    // With a pull-up, which stays
    t.device.memory = [...withPort(0x80 | 120)];
    t.device.running = [...t.device.memory];
    t.device.channel = 'H';
    await t.connect();
    await t.silence();
    await t.tab.controller.search();
    await t.live();
    await moveBack(t);
    assert.equal(t.device.memory[PD15], 0xff);
    assert.equal(t.device.adapterChannel, 'A');
});

test('the adapter goes back when the controller only stores the channel', async () => {
    const t = setup();
    t.device.usesChannel = false;
    await t.connect();
    // Then it is known where the adapter is.
    t.device.silent = true;
    await t.silence();
    await t.tab.controller.search();
    t.device.silent = false;
    await t.live();
    t.tab.settings.setText('portPd15Program', '126');
    await t.tab.write.write(t.tab.plan(), undefined, true);
    await t.live();
    assert.equal(t.device.adapterChannel, 'A');
    assert.equal(t.device.memory[PD15] & 0x7f, 126);
});

test('a write that changes no channel never moves the adapter', async () => {
    const t = setup();
    throughAdapter(t);
    await t.connect();
    t.tab.settings.setText('busCurrentLimit', '50');
    await t.tab.write.write(t.tab.plan(), undefined, true);
    await t.live();
    assert.deepEqual(
        t.sent().filter((x) => /^SH.Y/.test(x)),
        []
    );
});

test('there is no update of the firmware on another channel', async () => {
    const t = setup();
    t.device.channel = 'B';
    await t.connect();
    await t.silence();
    await t.tab.controller.search();
    await t.live();
    await assert.rejects(
        t.tab.controller.whileUpdating(async () => assert.fail('It began')),
        (error: Problem) => error.id === 'firmwareChannel'
    );
});

test('PD15 gets back what it had last, if that can be chosen', () => {
    assert.deepEqual([127, 126, 120, 119, 0].map(channelOf), [
        'A',
        'B',
        'H',
        null,
        null,
    ]);
    const had = (...functions: number[]) =>
        usualFunction(functions.map(withPort));
    assert.equal(had(125, 18, 9), 18);
    assert.equal(had(125, 9, 18), 9);
    // Nobody can select this one.
    assert.equal(had(125, 100, 18), 18);
    assert.equal(had(125), 127);
    assert.equal(had(), 127);
});

test('what PD15 had is selected as soon as the controller is known', async () => {
    const t = setup();
    throughAdapter(t);
    t.device.memory = [...withPort(18)];
    t.device.running = [...withPort(18)];
    await t.connect();
    t.tab.settings.setText('portPd15Program', '125');
    await t.tab.write.write(t.tab.plan(), undefined, true);
    await t.live();
    // Long enough for another controller to be there
    t.tab.disconnect();
    t.tab.passes(3600000);
    await t.connect();
    await t.live();
    const edit = new EditService();
    Object.assign(edit, { _settingsService: t.tab.settings });
    const selected = () =>
        t.tab.settings.snapshot().viewed!.current[PD15] & 0x7f;
    const { write } = t.tab;
    assert.deepEqual(write.source().had, []);
    edit.selectUsualChannel(write.source().had);
    assert.equal(selected(), 127);
    await t.tab.isSame();
    edit.updateUsualChannel(write.source().had);
    assert.equal(selected(), 18);

    // Not what the user chose after that
    t.tab.settings.setText('portPd15Program', '9');
    edit.updateUsualChannel(write.source().had);
    assert.equal(selected(), 9);
});

test('another blue adapter follows the controller, too', async () => {
    // It says something else in its settings than the known one.
    const t = setup();
    await t.connect();
    await t.live();
    assert.equal(t.tab.controller.snapshot().channel, null);
    t.tab.settings.setText('portPd15Program', '125');
    await t.tab.write.write(t.tab.plan(), undefined, true);
    await t.live();
    assert.equal(t.tab.write.snapshot().failure, null);
    assert.equal(t.device.adapterChannel, 'C');
});

test('only the blue adapter gets a message for another channel', async () => {
    const calls: string[] = [];
    const { useChannel } = BluetoothService.prototype;
    const { sendAdapterChannel } = MessageService.prototype;
    const isBridge = Object.getOwnPropertyDescriptor(
        BluetoothService.prototype,
        'isBridge'
    )!;
    let usesBridge = true;
    Object.defineProperty(BluetoothService.prototype, 'isBridge', {
        configurable: true,
        get: () => usesBridge,
    });
    BluetoothService.prototype.useChannel = async (x) =>
        void calls.push(`bridge ${x}`);
    MessageService.prototype.sendAdapterChannel = async (x) =>
        void calls.push(`blue ${x}`);

    try {
        di(BluetoothService);
        const service: any = new ControllerService();
        await service._connection.sendAdapterChannel('C', () => {});
        usesBridge = false;
        await service._connection.sendAdapterChannel('D', () => {});
    } finally {
        Object.defineProperty(BluetoothService.prototype, 'isBridge', isBridge);
        Object.assign(BluetoothService.prototype, { useChannel });
        Object.assign(MessageService.prototype, { sendAdapterChannel });
    }

    assert.deepEqual(calls, ['bridge C', 'blue D']);
});
