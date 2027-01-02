import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import {
    beginTest,
    endTest,
    openTab,
    outcomeOf,
    verdictOf,
    whenDone,
} from './write-tab';
import { BluetoothService } from '../src/services/bluetooth.service';
import { BluetoothSource } from '../src/recording/bluetooth-source';
import { Bridge } from '../src/services/bridge';
import { canFromPages, settingsFromCan } from '../src/controller/can-block';
import { canText, hasVersions, isFromCan } from '../src/controller/can-setting';
import { changedFields, readField } from '../src/controller/field-values';
import { EXAMPLE_PAGES, SERIAL, text, until, wait } from './helpers';
import { fields } from '../src/fields';
import { di } from 'fudgel';
import { ADAPTER_SERVICE } from '../src/recording/adapter-protocol';
import { PreferenceService } from '../src/services/preference.service';
import {
    programPayload,
    ShowKind,
    showPayload,
} from '../src/controller/protocol';
import { showValue } from '../src/controller/show-fields';
import { TemperatureUnit } from '../src/controller/temperature';
import { ControllerService } from '../src/services/controller.service';
import { MessageService } from '../src/services/message.service';
import { notices } from '../src/controller/notices';
import { SimBridge } from './bridge-device';
import { RECORDED } from './votol-controller';
import { toWriteLayout } from '../src/controller/write-layout';
import { VotolTalk } from '../src/controller/votol-talk';
import {
    approveBlindWrite,
    blindSettings,
    differences,
    differentBytes,
} from '../src/controller/write-order';

const { timing } = Bridge;
const talkTiming = VotolTalk.timing;
// LDGET
const READ_MESSAGE = [
    ...[0xc9, 0x14, 0x02, 0x4c, 0x44, 0x47, 0x45, 0x54],
    ...new Array(14).fill(0),
    ...[0x85, 0x0d],
];
beforeEach(() => {
    beginTest();
    Bridge.timing = {
        // Long enough for a busy computer
        late: 500,
        afterLate: 100,
        leave: 3000,
        answer: 3000,
        operation: 5000,
        packets: 10000,
        pairing: 10000,
        retry: 2,
        silence: 20,
        traffic: 2,
        unpaired: 10000,
        vehicle: 10000,
    };
    VotolTalk.timing = {
        answer: 150,
        other: 30,
        late: 100,
        quiet: 110,
        remote: 300,
        storing: 15,
        write: 1500,
    };
});
afterEach(() => {
    endTest();
    Bridge.timing = timing;
    VotolTalk.timing = talkTiming;
});

const setup = () => {
    const bridge = new SimBridge();
    const services: string[] = [];
    Object.defineProperty(globalThis, 'navigator', {
        configurable: true,
        value: {
            bluetooth: {
                requestDevice: async (options: RequestDeviceOptions) => {
                    services.push(...(options.optionalServices as string[]));

                    return bridge;
                },
            },
            locks: navigator.locks,
        },
    });
    const bluetooth = new BluetoothService();
    bluetooth.timing.retry = 2;
    const hints: (string | null)[] = [];
    bluetooth.hint().subscribe((x) => x !== hints.at(-1) && hints.push(x));
    whenDone(() => bluetooth.disconnect());
    whenDone(() => assert.deepEqual(bridge.wrong.filter(Boolean), []));

    return { bluetooth, bridge, hints, services };
};

// The whole app, from Bluetooth to the page
const start = async () => {
    const all = setup();
    const { bluetooth } = all;
    const tab = openTab(navigator.locks, {
        batteryLevel: () => bluetooth.batteryLevel,
        isBridge: () => bluetooth.isBridge,
        prepareWrite: () => bluetooth.prepareWrite(),
        sendAdapterChannel: (channel) => bluetooth.useChannel(channel),
    });
    let isUsed = false;
    const ready = {
        next: (x: boolean) => {
            if (isUsed && !x) {
                bluetooth.disconnect();
            }

            isUsed = x;
        },
    };
    const { timing: limits } = tab.controller;
    limits.liveTimeout = 2000;
    limits.readTimeout = 2000;
    limits.trust = 5000;
    limits.bridgeTimeout = 10000;
    limits.settle = 3;
    const connect = async () => {
        await bluetooth.connect();
        await tab.connect({ ready } as any, bluetooth);
        assert.equal(tab.controller.snapshot().state, 'live');
    };
    await connect();

    // By hand, not by itself
    const reconnect = async () => {
        tab.disconnect();
        await connect();
    };

    return { ...all, ...tab, reconnect };
};

test('the settings are the same as over the serial connector', () => {
    // From /docs/en/revvia/can/
    const swapped = [
        ...[2, 4, 7, 9, 11, 17, 22, 24, 26, 34, 39, 41, 43, 52, 54, 56],
        ...[61, 63, 65, 68, 70, 72, 74, 76, 78, 80, 82],
        ...[85, 87, 89, 91, 93, 95, 97, 99, 108, 110],
    ];
    const expected = [...RECORDED];

    for (const i of swapped) {
        [expected[i], expected[i + 1]] = [expected[i + 1], expected[i]];
    }

    expected.fill(0, 112);
    expected[67] = 0;
    expected[84] = RECORDED[67];
    expected.splice(13, 4, 0x05, 0xd2, 0x00, 0x51);
    const settings = settingsFromCan(RECORDED);
    assert.deepEqual(settings, expected);
    assert.equal(readField(settings, fields.polePairs), 16);
    assert.ok(isFromCan(settings));
    assert.equal(canText(settings, text), text('can.unknown'));

    // And back. The calibration at the end is not written.
    const block = canFromPages(toWriteLayout(settings, settings));
    assert.equal(block.length, 119);
    assert.deepEqual(
        block.slice(0, 112),
        // The controller ignores these.
        RECORDED.slice(0, 112).map((x, i) =>
            [13, 14, 15, 16, 84].includes(i) ? block[i] : x
        )
    );
    assert.throws(() => settingsFromCan(RECORDED.slice(1)), /REV_6301/);
    assert.throws(() => canFromPages(RECORDED.slice(1)), /REV_6302/);
});

test('numbers that the CAN bus does not really have are ignored', () => {
    // A blue adapter leaves 46 as the model, byte 0. Without this, the settings would seem
    // to have versions, and channel A with 1 Mbit/s. The other bytes are a precaution.
    for (const i of [0, 49, 50, 101]) {
        const settings = settingsFromCan(RECORDED.with(i, 46));
        assert.deepEqual(settings, settingsFromCan(RECORDED), `byte ${i}`);
        assert.ok(isFromCan(settings));
        assert.equal(hasVersions(settings), false);
        assert.equal(canText(settings, text), text('can.unknown'));
    }
});

test('settings that were saved with the model of an adapter are from the CAN bus', () => {
    const old = settingsFromCan(RECORDED).with(0, 46);
    assert.ok(isFromCan(old));
    assert.equal(hasVersions(old), false);
    assert.equal(canText(old, text), text('can.unknown'));
    // Zeros never replace real versions and CAN bus settings.
    assert.ok(!changedFields(SERIAL, old).includes('softwareVersion'));
    assert.ok(!changedFields(SERIAL, old).includes('model'));
    assert.ok(!differences(SERIAL, old).bytes.includes(101));
    // One number is enough to be from somewhere else.
    for (const i of [49, 50, 101]) {
        assert.equal(isFromCan(old.with(i, 1)), false, `byte ${i}`);
    }
});

test('what the CAN bus does not have is no difference', () => {
    const serial = SERIAL;
    const can = [...serial];
    [0, 49, 50, 101].forEach((i) => (can[i] = 0));
    assert.deepEqual(changedFields(serial, can), []);
    assert.deepEqual(changedFields(can, serial), []);
    assert.deepEqual(changedFields(serial, serial.with(49, 1)), [
        'softwareVersion',
    ]);
    // The versions of a blue adapter aren't those of the controller either.
    const blue = EXAMPLE_PAGES.flat();
    const other = serial.with(49, 1).with(50, 1);
    assert.deepEqual(changedFields(blue, other), []);
    assert.deepEqual(changedFields(other, blue), []);
    assert.deepEqual(differentBytes(blue, other), []);
    // But the model is compared.
    assert.deepEqual(changedFields(blue, serial.with(0, 5)), ['model']);
    assert.deepEqual(
        changedFields(serial, can.with(fields.polePairs.byte, 17)),
        ['polePairs']
    );
});

test('shows the settings and live data', async () => {
    const { bridge, controller, hints, settings } = await start();
    assert.deepEqual(hints, [null]);
    assert.deepEqual(
        settings.snapshot().controller!.original,
        settingsFromCan(RECORDED)
    );
    let voltage = 0;
    controller.live().subscribe((x) => (voltage = x?.first ?? 0));
    await until('live data', () => voltage > 0);
    assert.equal(voltage, 75.7);
    assert.ok(bridge.controller.asked.every((x) => x === 0x09 || x === 0x0a));
});

test('live data have the battery level once the battery sends it', async () => {
    const { bluetooth, bridge, controller } = await start();
    const levels: (number | null | undefined)[] = [];
    controller.live().subscribe((x) => levels.push(x.batteryLevel));
    await until('live data', () => levels.length > 0);
    assert.equal(levels[0], null);
    bridge.receive(0x90261051, [0xff, 2, 0x54, 0, 0x42, 3, 5, 0]);
    await until('the level', () => levels.at(-1) === 66);
    bluetooth.disconnect();
    assert.equal(bluetooth.batteryLevel, null);
});

test('writes what the user changed, and nothing else', async () => {
    const { bridge, hints, plan, settings, write } = await start();

    for (const [i, poles] of ['17', '18'].entries()) {
        const before = bridge.controller.memory;
        settings.setText('polePairs', poles);
        await write.write(plan());
        assert.equal(write.snapshot().failure, null);
        assert.equal(verdictOf(write), 'stored');
        assert.equal(bridge.controller.writes, i + 1);
        assert.deepEqual(
            bridge.controller.memory.slice(0, 112).flatMap((x, at) =>
                // It ignores these.
                x === before[at] || [13, 14, 15, 16, 84].includes(at)
                    ? []
                    : [at]
            ),
            [fields.polePairs.byte]
        );
    }

    assert.deepEqual(hints, [null]);
});

test('nothing is written before reading', async () => {
    const { bluetooth, bridge } = setup();
    await bluetooth.connect();
    await assert.rejects(bluetooth.prepareWrite(), /REV_6313/);
    assert.deepEqual(bridge.controller.asked, []);
});

test('says when the vehicle is off', async () => {
    const all = setup();
    const { bluetooth, bridge, hints } = all;
    bridge.traffic = false;
    const connecting = bluetooth.connect();
    await until('the hint', () => hints.at(-1) === 'vehicle');
    bridge.traffic = true;
    await connecting;
    assert.deepEqual(hints, [null, 'vehicle', null]);
});

test('a version that can not send frames is no adapter for the controller', async () => {
    const { bluetooth, bridge } = setup();
    // Version 2.2
    bridge.features = 0x0f;
    await assert.rejects(bluetooth.connect(), /REV_6312/);
    assert.ok(bridge.commands.every(([x]) => x === 1));
});

test('changes the bit rate that a recording left', async () => {
    const all = setup();
    all.bridge.bitRate = 500;
    await all.bluetooth.connect();
    assert.equal(all.bridge.bitRate, 250);
});

test('ends the search for a bit rate that another program left', async () => {
    const { bluetooth, bridge } = setup();
    bridge.detecting = true;
    await bluetooth.connect();
    assert.equal(bridge.detecting, false);
});

test('sends nothing when the bit rate changes meanwhile', async () => {
    const { bluetooth, bridge } = setup();
    bridge.traffic = false;
    const connecting = bluetooth.connect();
    await until('it looks', () => bridge.isStarted);
    bridge.bitRate = 500;
    bridge.traffic = true;
    await wait(60);
    assert.equal(bridge.maySend, false);
    bridge.bitRate = 250;
    await connecting;
    assert.equal(bridge.maySend, true);
});

test('says before a write that the packets are too small for it', async () => {
    const { bridge, plan, settings, write } = await start();
    bridge.largestWrite = 204;
    settings.setText('polePairs', '17');
    await write.write(plan());
    assert.ok(
        write
            .snapshot()
            .failure!.text.startsWith(text('problem.bridgeSmallPackets'))
    );
    assert.ok(!write.snapshot().record?.mayBeMixed);
    assert.equal(bridge.controller.asked.includes(7), false);
    bridge.largestWrite = 205;
    await write.write(plan());
    assert.equal(bridge.controller.writes, 1);
});

test('stops waiting for the vehicle when Bluetooth disconnects', async () => {
    const { bluetooth, bridge, hints } = setup();
    bridge.traffic = false;
    const connecting = bluetooth.connect();
    connecting.catch(() => {});
    await until('the question', () => hints.at(-1) === 'vehicle');
    bridge.drop();
    await assert.rejects(connecting);
    assert.equal(hints.at(-1), null);
    const { length } = bridge.commands;
    await wait(20);
    assert.equal(bridge.commands.length, length);
});

test('says that the bus failed, also when nothing was read before', async () => {
    const { bluetooth, bridge, hints } = setup();
    bridge.refuses = { first: 0x0a, result: 16 };
    await bluetooth.connect();
    await bluetooth.sendBytes(Uint8Array.from(READ_MESSAGE)).catch(() => {});
    await until('the hint', () => hints.at(-1) === 'busFailed');
    await assert.rejects(bluetooth.prepareWrite(), /REV_6330/);
    assert.equal(bridge.controller.writes, 0);
});

test('after too many errors on the CAN bus, it does not go on by itself', async () => {
    const { bluetooth, bridge, controller, hints } = await start();
    await bluetooth.prepareWrite();
    bridge.refuses = { first: 0x09, result: 16 };
    await until('the hint', () => hints.at(-1) === 'busFailed');
    await until('it only listens', () => !bridge.maySend);
    await assert.rejects(bluetooth.prepareWrite(), /REV_6330/);
    const { length } = bridge.controller.asked;
    await wait(20);
    assert.equal(hints.at(-1), 'busFailed');
    assert.equal(bridge.controller.asked.length, length);
    await bluetooth.disconnect();
    assert.equal(hints.at(-1), null);
    await bluetooth.connect();
    assert.ok(bridge.maySend);
    assert.notEqual(controller.snapshot().state, 'live');
});

test('sends nothing at a wrong bit rate', async () => {
    const { bluetooth, bridge, hints } = setup();
    const connecting = bluetooth.connect();
    connecting.catch(() => {});
    const timer = setInterval(() => (bridge.busErrors += 20), 1);
    await until('the hint', () => hints.at(-1) === 'vehicle');
    clearInterval(timer);
    assert.equal(bridge.maySend, false);
    // A few errors are normal.
    await connecting;
    assert.ok(bridge.maySend);
});

test('looks long enough to know that the bit rate is right', async () => {
    const few = setup();
    // Until then, a few frames are not enough.
    Bridge.timing.silence = 5000;
    few.bridge.framesReceived = 10;
    await few.bluetooth.connect();
    assert.ok(few.bridge.looks >= 6, `${few.bridge.looks}`);
    await few.bluetooth.disconnect();
    Bridge.timing.silence = 20;

    const { bluetooth, bridge } = setup();
    bridge.errorsReceived = 7;
    const connecting = bluetooth.connect();
    await wait(100);
    assert.equal(bridge.maySend, false, 'more than 10 % errors');
    bridge.errorsReceived = 20;
    await wait(30);
    bridge.errorsReceived = 5;
    const { looks } = bridge;
    await connecting;
    // What was before doesn't count anymore.
    assert.ok(bridge.looks - looks <= 4, `${bridge.looks - looks}`);
});

test('a controller that waits for firmware is enough, when it is alone', async () => {
    const { bluetooth, bridge } = setup();
    bridge.framesReceived = 1;
    await bluetooth.connect();
    assert.ok(bridge.looks >= 4 && bridge.looks < 40, `${bridge.looks}`);
});

test('sends many frames in parts, and ends when the rest is not wanted', async () => {
    const { bluetooth, bridge } = setup();
    await bluetooth.connect();
    const adapter = (bluetooth as any)._bridge._adapter as Bridge;
    const heard: number[] = [];
    bridge.controller.receive = ([x]) => void heard.push(x);
    const frames = Array.from({ length: 50 }, (_, i) => ({
        data: [i, 0, 0, 0, 0, 0, 0, 0],
        id: 0x3ff,
        pause: 0,
    }));
    assert.equal(await adapter.send(frames).reached, 50);
    assert.deepEqual(
        heard,
        frames.map(({ data }) => data[0])
    );

    let asked = 0;
    const some = adapter.send(frames, () => (asked += 1) < 2);
    assert.equal(await some.reached, 40);

    // What is held back arrives together.
    Bridge.timing.late = 20;
    Bridge.timing.afterLate = 30;
    bridge.delay = 40;
    let isLate = false;
    const late = adapter.send(frames, () => !isLate);
    setTimeout(() => (isLate = true), 55);
    assert.equal(await late.reached, 20);

    // Nobody confirms any more.
    bridge.delay = 0;
    Bridge.timing.late = 500;
    const stopped = adapter.send(frames, () => {
        bridge.traffic = false;

        return true;
    });
    assert.equal(await stopped.reached, 21);
});

test('takes part in a silent bus, so that a controller alone finds its bit rate', async () => {
    const { bluetooth, bridge } = setup();
    // It waits for firmware, at a bit rate that it took because nobody confirmed any.
    bridge.framesReceived = 0;
    bridge.errorsReceived = 5;
    const connecting = bluetooth.connect();
    await wait(100);
    assert.equal(bridge.maySend, false, 'it would disturb the others');
    // The vehicle is switched off,
    bridge.errorsReceived = 0;
    await until('it takes part', () => bridge.maySend);
    // and on again. It tries others first.
    bridge.errorsReceived = 2;
    await wait(5);
    bridge.errorsReceived = 0;
    bridge.framesReceived = 1;
    await connecting;
    assert.equal(bridge.maySend, true);
    assert.equal(
        bridge.commands.filter((x) => `${x}` === '6,1').length,
        1,
        'it stayed'
    );
});

test('only listens again when a silent bus gets another bit rate', async () => {
    const { bluetooth, bridge } = setup();
    bridge.traffic = false;
    const connecting = bluetooth.connect();
    connecting.catch(() => {});
    await until('it takes part', () => bridge.maySend);
    bridge.errorsReceived = 5;
    await until('it only listens', () => !bridge.maySend);
    await wait(60);
    assert.equal(bridge.maySend, false);
});

test('a write that nobody heard of may have arrived', async () => {
    Bridge.timing.answer = 50;
    const { write } = await failWrite((x) => (x.keepsQuietAbout = 7));
    assert.equal(write.snapshot().failure, null);
    assert.equal(verdictOf(write), 'mixed');
});

// What this browser remembers
const store = () => {
    const values = new Map<string, string>();
    const before = globalThis.localStorage;
    (globalThis as any).localStorage = {
        getItem: (key: string) => values.get(key) ?? null,
        removeItem: (key: string) => values.delete(key),
        setItem: (key: string, value: string) => values.set(key, value),
    };
    whenDone(() => {
        globalThis.localStorage = before;
    });

    return values;
};

// For a recording whose content doesn't matter
const newSink = () => new Proxy({} as any, { get: () => () => {} });

// Another tab of this browser that uses a CAN Bridge
const openOtherTab = () => {
    let close = () => {};
    const closed = new Promise<void>((done) => (close = done));
    navigator.locks.request(
        'revvia-can-bridge another tab',
        { mode: 'shared' },
        () => closed
    );
    whenDone(close);
};

test('turns sending off before it leaves, because the link can stay', async () => {
    const { bluetooth, bridge } = setup();
    const values = store();
    bridge.leaksLink = true;
    await bluetooth.connect();
    assert.ok(bridge.maySend);
    assert.equal(values.size, 1);
    await bluetooth.disconnect();
    assert.equal(values.size, 0);
    assert.equal(bridge.maySend, false);
    assert.deepEqual(bridge.commands.slice(-2), [[6, 0], [4]]);

    // Then it can record, and be used for the settings again.
    const source = new BluetoothSource();
    await source.start(250, newSink());
    await source.stop();
    await bluetooth.connect();
    assert.ok(bridge.maySend);
});

test('takes over what a closed tab left', async () => {
    const { bluetooth, bridge } = setup();
    const values = store();
    bridge.leaksLink = true;
    await bluetooth.connect();
    const changed = [...values];
    await bluetooth.disconnect();
    // As if the tab was closed instead
    const close = () => {
        changed.forEach(([key, value]) => values.set(key, value));
        bridge.leaveOn();
    };
    close();
    const source = new BluetoothSource();
    await source.start(250, newSink());
    assert.equal(bridge.maySend, false);
    assert.equal(values.size, 1);
    await source.stop();
    assert.equal(values.size, 0);

    close();
    // Unless the browser doesn't say who uses it
    const { locks } = navigator;
    const silent = {
        query: () => Promise.reject(new Error('No')),
        request: async () => {},
    };
    Object.assign(navigator, { locks: silent });
    await assert.rejects(bluetooth.connect(), /REV_6334/);
    Object.assign(navigator, { locks });
    bridge.bitRate = 500;
    await bluetooth.connect();
    assert.equal(bridge.bitRate, 250);
    assert.ok(bridge.maySend);
});

test('changes nothing for another browser, program or website', async () => {
    const { bluetooth, bridge } = setup();
    store();
    bridge.unpaired = 0;
    bridge.leaveOn();
    await assert.rejects(
        new BluetoothSource().start(250, newSink()),
        /REV_6202/
    );
    bridge.leaveOn();
    await assert.rejects(bluetooth.connect(), /REV_6334/);
    assert.deepEqual(bridge.commands, []);
});

test('a recording waits until the settings have left', async () => {
    const { bluetooth, bridge } = setup();
    bridge.leaksLink = true;
    await bluetooth.connect();
    const left = bluetooth.disconnect();
    const source = new BluetoothSource();
    await source.start(250, newSink());
    await source.stop();
    await left;
});

test('reads the settings again when the link stayed', async () => {
    const { bridge, reconnect } = await start();
    bridge.leaksLink = true;
    await reconnect();
});

test('other tabs see who uses the adapter', async () => {
    const { bluetooth } = setup();
    const uses = async () =>
        (await navigator.locks.query())
            .held!.map(({ name }) => name!.split(' '))
            .filter(([name]) => name === 'revvia-can-bridge')
            .map(([, use]) => use);
    await bluetooth.connect();
    assert.deepEqual(await uses(), ['settings']);
    await bluetooth.disconnect();
    assert.deepEqual(await uses(), []);
    const source = new BluetoothSource();
    await source.start(250, newSink());
    assert.deepEqual(await uses(), ['recording']);
    await source.stop();
    assert.deepEqual(await uses(), []);
});

test('leaves after the operation that is running', async () => {
    const { bluetooth, bridge } = setup();
    bridge.leaksLink = true;
    bridge.operation = 30;
    const connecting = bluetooth.connect();
    await until('the filter', () => bridge.commands.some(([x]) => x === 9));
    // The next one has begun.
    await wait(15);
    await bluetooth.disconnect();
    assert.equal(await connecting, false);
    assert.deepEqual(bridge.commands.slice(-2), [[6, 0], [4]]);
});

test('disconnects from an adapter that does not respond', async () => {
    const { bluetooth, bridge } = setup();
    const values = store();
    Bridge.timing.leave = 30;
    await bluetooth.connect();
    bridge.fails = () => new Promise(() => {});
    await bluetooth.disconnect();
    assert.equal(bridge.gatt.connected, false);
    // So the next one may turn it off.
    assert.equal(values.size, 1);
});

test('does not try again after it was disconnected', async () => {
    const { bluetooth, bridge } = setup();
    bluetooth.timing.retry = 50;
    let attempts = 0;
    bridge.gatt.connect = async () => {
        attempts += 1;
        throw new DOMException('Connection failed.', 'NetworkError');
    };
    const connecting = bluetooth.connect();
    await until('the first attempt', () => attempts === 1);
    await wait(5);
    await bluetooth.disconnect();
    assert.equal(await connecting, false);
    assert.equal(attempts, 1);
});

test('the first attempt to connect can fail', async () => {
    const { bluetooth, bridge } = setup();
    const { connect } = bridge.gatt;
    bridge.gatt.connect = async () => {
        bridge.gatt.connect = connect;
        throw new DOMException('Connection failed.', 'NetworkError');
    };
    await bluetooth.connect();
    assert.ok(bluetooth.isBridge);
});

test('changes nothing for another tab, also when it gives up', async () => {
    const { bluetooth, bridge } = setup();
    openOtherTab();
    const values = store();
    const source = new BluetoothSource();
    bridge.leaksLink = true;
    await bluetooth.connect();
    bridge.leak();
    const { length } = bridge.commands;
    await until('it gives up', () => !bluetooth.isBridge);
    await bluetooth.disconnect();
    // Although this tab didn't turn off everything
    assert.equal(values.size, 1);
    await assert.rejects(source.start(250, newSink()), /REV_6202/);
    assert.equal(bridge.commands.length, length);
    assert.ok(bridge.maySend);
});

test('leaves a recording in another tab alone', async () => {
    const { bluetooth, bridge } = setup();
    openOtherTab();
    bridge.streaming = true;
    await assert.rejects(bluetooth.connect(), /REV_6331/);
    assert.deepEqual(bridge.commands, []);
    bridge.streaming = false;
    await bluetooth.connect();
    assert.ok(bridge.maySend);
});

test('a recording can not begin while the settings connect again', async () => {
    const { bluetooth, bridge } = setup();
    await bluetooth.connect();
    bridge.traffic = false;
    bridge.drop();
    await until('connecting again', () => bridge.gatt.connected);
    const source = new BluetoothSource();
    await assert.rejects(source.start(250, {} as any), /REV_6333/);
    await source.stop();
    assert.equal(bridge.gatt.connected, true);
    bridge.traffic = true;
    await until('reading', () => bridge.maySend);
});

test('stops connecting again when another tab records', async () => {
    const { bluetooth, bridge } = setup();
    openOtherTab();
    await bluetooth.connect();
    const lost: string[] = [];
    bluetooth.lost().subscribe((x) => lost.push(x.message));
    bridge.streaming = true;
    bridge.drop();
    await until('it gives up', () => lost.length > 0);
    assert.match(lost[0], /REV_6331/);
});

test('recording and settings do not disturb each other', async () => {
    const { bluetooth, bridge } = setup();
    const source = new BluetoothSource();
    const sink = {} as any;
    // Also while the settings only wait for the vehicle
    bridge.traffic = false;
    const connecting = bluetooth.connect();
    await until('the hint', () => bridge.commands.some(([x]) => x === 3));
    const { length } = bridge.commands;
    await assert.rejects(source.start(250, sink), /REV_6333/);
    await source.stop();
    assert.equal(bridge.gatt.connected, true);
    bridge.traffic = true;
    await connecting;
    assert.deepEqual(bridge.commands.slice(length), [[6, 1]]);
    await bluetooth.disconnect();

    // This adapter can't record, so the recording waits for its status here.
    bridge.unpaired = 1e9;
    const recording = source.start(250, sink);
    await until('the recording', () => bridge.gatt.connected);
    await assert.rejects(bluetooth.connect(), /REV_6332/);
    assert.equal(bridge.gatt.connected, true);
    await source.stop();
    assert.equal(await recording, null);
    bridge.unpaired = 0;
    await bluetooth.connect();
    // What it used before isn't its own anymore.
    await source.stop();
    assert.equal(bridge.gatt.connected, true);
});

test('a write without an answer is read back', async () => {
    const { bridge, plan, settings, write } = await start();
    bridge.controller.silent = [0x07];
    VotolTalk.timing.write = 20;
    settings.setText('polePairs', '17');
    await write.write(plan());
    assert.equal(bridge.controller.writes, 1);
    // It can be a mix, although everything is as wanted.
    assert.equal(verdictOf(write), 'mixed');
    await write.restart();
    assert.ok(['kept', 'stored'].includes(verdictOf(write)!));
    assert.equal(write.snapshot().record!.write.confirmed, false);
});

const failWrite = async (fail: (bridge: SimBridge) => void) => {
    const tab = await start();
    const { bridge, plan, settings, write } = tab;
    const { memory } = bridge.controller;
    VotolTalk.timing.write = 20;
    settings.setText('polePairs', '17');
    fail(bridge);
    await write.write(plan());
    assert.equal(bridge.controller.writes, 0);
    assert.deepEqual(bridge.controller.memory, memory);

    return tab;
};

for (const [name, fail, problem] of [
    ['missed', (x) => (x.controller.misses = 16), null],
    ['refused', (x) => (x.controller.refusals = 1), 'bridgeRefused'],
    ['a part', (x) => (x.stopsAfter = 9), 'bridgeIncomplete'],
    ['at once', (x) => (x.stopsAfter = 0), 'bridgeIncomplete'],
    ['almost all', (x) => (x.stopsAfter = 16), null],
    // A newer adapter may have more of them.
    ['unknown', (x) => (x.refuses = { first: 7, result: 99 }), null],
] as [string, (bridge: SimBridge) => void, string | null][]) {
    test(`after a failed write, nothing is written before a restart: ${name}`, async () => {
        const tab = await failWrite(fail);
        const { bridge, form, plan, reconnect, settings, source, write } = tab;
        const failure = write.snapshot().failure?.text;
        assert.ok(
            problem
                ? failure?.startsWith(text(`problem.${problem}`))
                : !failure,
            `${name}: ${failure}`
        );
        assert.equal(verdictOf(write), 'mixed', name);
        assert.equal(outcomeOf(write)!.primary, 'restart');
        const { id } = write.snapshot().record!;
        const refused = async () => {
            await write.check();
            assert.equal(verdictOf(write), 'mixed');
            settings.setText('polePairs', '18');
            assert.equal(form().cannot, 'mixed');
            // The page would not offer this.
            await write.write(plan({ source: { ...source(), known: null } }));
            assert.match(write.snapshot().failure!.text, /REV_4741/);
            assert.equal(bridge.controller.writes, 0);
            settings.revert();
        };
        await refused();
        // Also after connecting again, when the user says that it was not off
        await reconnect();
        await write.answer(id, true, false);
        await refused();
        await reconnect();
        bridge.controller.running = [...bridge.controller.memory];
        await write.answer(id, true, true);
        assert.equal(verdictOf(write), 'old');
        settings.setText('polePairs', '18');
        await write.write(plan());
        assert.equal(bridge.controller.writes, 1);
        assert.equal(verdictOf(write), 'stored');
    });
}

test('a write that never began can be repeated', async () => {
    // What the adapter refused, before a count
    for (const result of [1, 2, 3, 4, 6, 17]) {
        beginTest();
        const { bridge, controller, plan, write } = await failWrite(
            (x) => (x.refuses = { first: 7, result })
        );
        assert.equal(
            write.snapshot().failure!.text,
            `${text('problem.bridgeNotSent')} (REV_6326)`
        );
        // As before it
        assert.equal(write.snapshot().record, null);
        await until('live', () => controller.snapshot().state === 'live');
        await write.write(plan());
        assert.equal(bridge.controller.writes, 1, `${result}`);
    }
});

test('a write that the bus stopped needs a restart only when it began', async () => {
    const { write } = await failWrite(
        (x) => (x.refuses = { first: 7, result: 16 })
    );
    assert.match(write.snapshot().failure!.text, /REV_6326/);
    assert.equal(write.snapshot().record, null);
});

test('damaged answers are no silence, so nothing is written blindly', async () => {
    const { bridge, write } = await start();
    bridge.controller.damaged = 1000;
    await write.writeBlind(EXAMPLE_PAGES.flat());
    assert.match(
        write.snapshot().failure!.text,
        new RegExp(text('problem.bridgeReadFirst'))
    );
    assert.equal(bridge.controller.writes, 0);
});

test('live values that are cut do not say that the motor stands still', async () => {
    const { bridge, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    bridge.controller.liveFrames = 1;
    await write.write(plan());
    assert.equal(bridge.controller.writes, 0);
    assert.ok(write.snapshot().failure);
});

test('a restart waits until the settings are stored', async () => {
    const { bridge, plan, settings, write } = await start();
    bridge.controller.storingTime = 400;
    VotolTalk.timing.storing = 450;
    settings.setText('polePairs', '17');
    await write.write(plan());
    await write.restart();
    assert.equal(bridge.controller.restarts, 1);
    assert.equal(readField(bridge.controller.memory, fields.polePairs), 17);
    assert.equal(write.snapshot().record?.write?.isReset, true);
});

test('with the default settings, only a restart ends a mix', async () => {
    const tab = await start();
    const { bridge, plan, reconnect, settings, source, write } = tab;
    di(PreferenceService).setNeedsProof(false);
    settings.setText('polePairs', '17');
    bridge.stopsAfter = 9;
    const writing = write.write(plan());
    await until('the write', () => bridge.controller.asked.at(-1) === 7);
    // Before it is read back, something else changes, too.
    await wait(40);
    bridge.controller.running[fields.polePairs.byte] = 20;
    await writing;
    assert.equal(verdictOf(write), 'mixed');
    await reconnect();
    const { id } = write.snapshot().record!;
    await write.answer(id, true, false);
    assert.equal(verdictOf(write), 'mixed');
    await write.write(plan({ source: { ...source(), known: null } }));
    assert.equal(bridge.controller.writes, 0);
    await write.restart();
    assert.equal(bridge.controller.restarts, 1);
    assert.equal(verdictOf(write), 'old');
});

test('a fault that is gone ends no mix when nothing answered the restart', async () => {
    const { bridge, plan, settings, write } = await start();
    bridge.controller.silent = [0x02, 0x07];
    VotolTalk.timing.write = 20;
    settings.setText('polePairs', '17');
    await write.write(plan());
    assert.equal(verdictOf(write), 'mixed');
    bridge.controller.hasMemoryFault = true;
    await write.restart();
    assert.equal(bridge.controller.restarts, 1);
    assert.equal(verdictOf(write), 'mixed');
});

test('it never gets firmware for the controller', async () => {
    const { bluetooth, bridge } = setup();
    const messages = di(MessageService);
    await bluetooth.connect();
    messages.open(bluetooth);
    const count = bridge.commands.length;
    await assert.rejects(messages.sendFirmware({} as any), /REV_4808/);
    await assert.rejects(messages.cancelFirmware({} as any), /REV_4808/);
    assert.equal(bridge.commands.length, count);
});

test('the real limits leave enough time', () => {
    const app = new ControllerService(undefined, undefined, undefined).timing;
    // The adapter gives up after 0.2 s without progress, for each of 17 frames.
    assert.ok(timing.answer > 17 * 200);
    // The controller stores for up to 3.5 s, and takes what comes within 0.5 s as the rest
    // of an unfinished message.
    assert.ok(talkTiming.storing >= 3500);
    assert.ok(talkTiming.quiet > 500);
    assert.ok(
        app.bridgeTimeout >
            talkTiming.storing + timing.answer + talkTiming.write
    );
});

test('settings with unknown bytes are never written blindly', () => {
    const can = settingsFromCan(RECORDED);
    const silence = { answers: 0, bytes: 0, live: null };
    assert.throws(() => approveBlindWrite(can, [], silence), /REV_4739/);
    // Also when an older Revvia saved it with the model of an adapter
    assert.throws(
        () => approveBlindWrite(can.with(0, 46), [], silence),
        /REV_4739/
    );
    // Also when they would come from what this controller had
    for (const file of [EXAMPLE_PAGES.flat(), SERIAL]) {
        assert.throws(
            () => approveBlindWrite(blindSettings(file, [can]), [can], silence),
            /REV_4739/
        );
        approveBlindWrite(file, [file], silence);
    }
});

test('nobody can check the model of a file, so the user has to', async () => {
    const { form, settings } = await start();
    const other = [...settings.snapshot().controller!.original];
    other[fields.polePairs.byte] = 17;
    other[49] = 1;
    const checks = () => form().checks.map((x) => x.id);
    settings.load(other, { file: 'a.ini', time: new Date() });
    assert.ok(checks().includes('unknownModel'));
    settings.closeFile();
    settings.setText('polePairs', '17');
    assert.ok(!checks().includes('unknownModel'));
});

test('says when the adapter did not send a restart', async () => {
    const { bridge, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    await write.write(plan());
    bridge.refuses = { first: 2, result: 4 };
    await write.restart();
    assert.ok(
        write
            .snapshot()
            .failure!.text.startsWith(text('problem.bridgeNotRestarted'))
    );
});

test('says how to pair, and about small packets', async () => {
    const all = setup();
    const { bluetooth, bridge, hints } = all;
    bridge.unpaired = 1000;
    Bridge.timing.unpaired = 5;
    const connecting = bluetooth.connect();
    await until('the hint', () => hints.at(-1) === 'pair');
    bridge.unpaired = 0;
    await connecting;
    assert.deepEqual(hints, [null, 'pair', null]);
    await bluetooth.disconnect();
    // It can take a moment until they are large.
    bridge.mtuTooSmall = true;
    Bridge.timing.packets = 30;
    setTimeout(() => (bridge.mtuTooSmall = false), 10);
    await bluetooth.connect();
    await bluetooth.disconnect();
    bridge.mtuTooSmall = true;
    await assert.rejects(bluetooth.connect(), /REV_6323/);
});

const message = (...payload: number[]) => {
    const start = [0xc9, 0x14, 0x02, ...payload];
    const all = [...start, ...new Array(22 - start.length).fill(0)];

    return Uint8Array.of(
        ...all,
        all.reduce((a, b) => a ^ b, 0),
        0x0d
    );
};

test('only complete settings in the right order become a write', async () => {
    const all = setup();
    const { bluetooth, bridge } = all;
    await bluetooth.connect();
    await bluetooth.sendBytes(Uint8Array.from(READ_MESSAGE));
    await wait(20);
    await bluetooth.prepareWrite();
    const page = (number: number) => bluetooth.sendBytes(message(0x50, number));
    const refused = /REV_6314/;
    await assert.rejects(page(2), refused);
    await assert.rejects(page(0), refused);
    await assert.rejects(page(8), refused);
    await page(1);
    await page(2);
    await assert.rejects(page(4), refused);
    await page(1);

    for (const other of [
        // Remote control, storing the calibration, and something unknown
        [...[0x53, 0x48, 0x4f, 0x57, 0, 0, 0, 0, 0, 0x55]],
        [...[0x53, 0x48, 0x4f, 0x57, 0, 0, 0, 0, 0, 0xaa, 0, 0, 0, 0, 0x55]],
        [0x51, 2],
        [0x43, 0x4c, 0x45, 0x52, 0x52],
    ]) {
        await assert.rejects(bluetooth.sendBytes(message(...other)), refused);
    }

    assert.deepEqual(bridge.controller.asked, [0x0a]);
});

test('a Bluetooth operation that never ends does not block everything', async () => {
    const { bluetooth, bridge } = setup();
    Bridge.timing.operation = 30;
    Bridge.timing.pairing = 60;
    bridge.fails = () => new Promise(() => {});
    await assert.rejects(bluetooth.connect(), /REV_6319/);
    bridge.fails = null;
    await bluetooth.connect();
});

test('says that sending failed, like with the blue adapter', async () => {
    const all = setup();
    const { bluetooth, bridge } = all;
    await bluetooth.connect();
    bridge.fails = () => Promise.reject(new Error('GATT failed'));
    await assert.rejects(
        bluetooth.sendBytes(Uint8Array.from(READ_MESSAGE)),
        /GATT failed/
    );
});

test('two equal questions get one answer', async () => {
    const all = setup();
    const { bluetooth, bridge } = all;
    await bluetooth.connect();
    let pages = 0;
    bluetooth.receive().subscribe(() => (pages += 1));
    const read = () => bluetooth.sendBytes(Uint8Array.from(READ_MESSAGE));
    await Promise.all([read(), read(), read()]);
    await until('all pages', () => pages === 7);
    await wait(10);
    assert.equal(pages, 7);
    assert.deepEqual(bridge.controller.asked, [0x0a]);
});

test('says how to pair when the adapter disconnects an unknown phone', async () => {
    const { bluetooth, bridge } = setup();
    bridge.unpaired = 1000;
    const connecting = bluetooth.connect();
    connecting.catch(() => {});
    await until('connected', () => bridge.gatt.connected);
    await wait(20);
    bridge.drop();
    await assert.rejects(connecting, /REV_6329/);
});

test('says that another adapter disturbs, until it works again', async () => {
    const all = await start();
    all.controller.timing.liveTimeout = 200;
    all.controller.timing.readTimeout = 200;
    all.bridge.disturb();
    await until('the hint', () => all.hints.at(-1) === 'otherAdapter');
    await until('it is gone', () => all.hints.at(-1) === null);
});

test('the app uses all of this by itself', async () => {
    const all = setup();
    const bluetooth = di(BluetoothService);
    const messages = di(MessageService);
    const controller = new ControllerService();
    whenDone(() => bluetooth.disconnect());
    await bluetooth.connect();
    assert.ok(all.services.includes(ADAPTER_SERVICE));
    messages.open(bluetooth);
    await until('live', () => controller.snapshot().state === 'live');
    assert.ok(controller.isBridge);
    let level: number | null | undefined = null;
    controller.live().subscribe((x) => (level = x.batteryLevel));
    all.bridge.receive(0x90261051, [0xff, 2, 0x54, 0, 0x42, 3, 5, 0]);
    await until('the battery level', () => level === 66);
    await controller.whileWriting(async () => {});
});

test('the hint replaces what is said while waiting', () => {
    const input = {
        bluetooth: false,
        bridge: 'vehicle' as const,
        canReconnect: false,
        cancelled: false,
        closing: false,
        connectError: null,
        faults: [],
        settings: {
            controller: null,
            current: false,
            editsNews: null,
            file: null,
            fileError: null,
            last: null,
            view: null,
            viewed: null,
        },
        status: {
            connection: 0,
            error: null,
            errorTime: null,
            state: 'connecting' as const,
        },
        showsSettings: false,
        tab: 'basic',
        waiting: 'bluetooth' as const,
        write: null,
    };
    const [first, ...others] = notices(input as any, text);
    assert.equal(first.text, text('notice.bridge.vehicle'));
    assert.equal(first.action, 'cancel');
    assert.ok(!others.some((x) => x.id === 'waiting'));
});

test('a restart is possible after a failed write, and allows the next one', async () => {
    const { bridge, plan, settings, write } = await failWrite(
        (x) => (x.stopsAfter = 9)
    );
    await write.restart();
    assert.equal(bridge.controller.restarts, 1);
    assert.equal(write.snapshot().record!.mayBeMixed, false);
    settings.revert();
    settings.setText('polePairs', '18');
    await write.write(plan());
    assert.equal(bridge.controller.writes, 1);
});

test('waiting for a slow controller is no sleep of the phone', async () => {
    const { bridge, controller, plan, settings, write } = await start();
    controller.timing.trust = 300;
    bridge.controller.writingTime = 500;
    settings.setText('polePairs', '17');
    await write.write(plan());
    assert.equal(bridge.controller.writes, 1);
    assert.equal(write.snapshot().failure, null);
    assert.equal(verdictOf(write), 'stored');
});

test('asks for the kind of live values that the app wants', async () => {
    const { bridge, controller } = await start();
    const kinds = () => new Set(bridge.controller.kinds);
    await until('live values', () => kinds().size > 0);
    assert.deepEqual([...kinds()], [ShowKind.BATTERY]);
    controller.showAxes = true;
    await until('all kinds', () => kinds().size === 3);
});

test('what is not on the CAN bus is shown as unknown', async () => {
    const { settings } = await start();
    const now = settings.snapshot().controller!.original;
    const show = (name: 'model' | 'polePairs') =>
        showValue(now, name, TemperatureUnit.CELSIUS, text);
    assert.equal(show('model'), text('controller.unknownValue'));
    assert.match(show('polePairs'), /16/);
});

test('says when a write or a restart could not even be sent', async () => {
    for (const isWrite of [true, false]) {
        beginTest();
        const { bridge, plan, settings, write } = await start();
        settings.setText('polePairs', '17');

        if (!isWrite) {
            await write.write(plan());
        }

        bridge.failing = isWrite ? 0x07 : 0x02;
        await (isWrite ? write.write(plan()) : write.restart());
        assert.match(write.snapshot().failure!.text, /REV_4044/);
        assert.equal(bridge.controller.restarts, 0);
        assert.equal(verdictOf(write), isWrite ? 'mixed' : 'stored');
    }
});

test('says that the vehicle is off after reconnecting', async () => {
    const all = setup();
    const { bluetooth, bridge } = all;
    await bluetooth.connect();
    const lost: string[] = [];
    bluetooth.lost().subscribe((x) => lost.push(x.message));
    Bridge.timing.vehicle = 40;
    bridge.traffic = false;
    bridge.drop();
    await until('it gives up', () => lost.length > 0);
    assert.match(lost[0], /REV_6320/);
});

test('a busy adapter makes the earlier question wait', async () => {
    const all = setup();
    const { bluetooth, bridge } = all;
    await bluetooth.connect();
    // Two different questions with the same command
    let answers = 0;
    bluetooth.receive().subscribe(() => (answers += 1));
    const show = (kind: number) =>
        bluetooth.sendBytes(
            message(...showPayload(EXAMPLE_PAGES.flat(), kind).slice(1))
        );
    await bluetooth.sendBytes(Uint8Array.from(READ_MESSAGE));
    await Promise.all([show(0), show(8)]);
    // The settings are 7 of them.
    await until('both answers', () => answers === 7 + 2);
    assert.deepEqual(bridge.wrong.filter(Boolean), []);
});

test('a status of an unknown format is no reason to pair', async () => {
    const { bluetooth, bridge } = setup();
    bridge.statusFormat = 9;
    await assert.rejects(bluetooth.connect(), /REV_6318/);
});

test('works with slow Bluetooth', async () => {
    VotolTalk.timing = { ...talkTiming, storing: 15 };
    const tab = setup();
    tab.bridge.delay = 120;
    tab.bridge.controller.unfinishedTime = 500;
    const { bridge } = tab;
    const answers: number[] = [];
    await tab.bluetooth.connect();
    const { bluetooth } = tab;
    bluetooth.receive().subscribe((x) => answers.push(x[2]));
    await bluetooth.sendBytes(Uint8Array.from(READ_MESSAGE));
    await until('the settings', () => answers.length === 7);
    const settings = settingsFromCan(bridge.controller.running);
    const pages = toWriteLayout(settings, settings);

    for (let page = 1; page <= 7; page += 1) {
        await bluetooth.sendBytes(
            message(...programPayload(pages, page).slice(1))
        );
    }

    assert.equal(bridge.controller.writes, 1);
    assert.equal(answers.length, 8);
});

test('the rest of a write goes out without a connection', async () => {
    const { bridge, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    const writing = write.write(plan());
    await until('the first frame', () => bridge.controller.asked.at(-1) === 7);
    bridge.drop();
    await writing;
    await until('the write', () => bridge.controller.writes === 1);
    assert.equal(
        readField(settingsFromCan(bridge.controller.memory), fields.polePairs),
        17
    );
    // Nobody heard the answer.
    assert.equal(write.snapshot().record!.mayBeMixed, true);
});

test('passes on what was asked for, and everything for a ride', async () => {
    const bridge = new SimBridge();
    bridge.unpaired = 0;
    const server: any = await bridge.gatt.connect();
    const adapter = await Bridge.open(server, () => {});
    await adapter.start(250, [
        { first: 0x3f0, last: 0x3ff },
        { first: 0x90261051, last: 0x90261051 },
    ]);
    let ids: number[] = [];
    let lost = 0;
    adapter.packets.subscribe((x) => {
        ids.push(...x.frames.map((frame) => frame.id));
        lost += x.lost;
    });
    const hear = async (...expected: number[]) => {
        ids = [];
        bridge.receive(0x90261051, [1, 2]);
        bridge.receive(0x3fe, [1, 2]);
        bridge.receive(0x9026105a, [3]);
        await until('the frames', () => ids.length >= expected.length);
        await wait(5);
        assert.deepEqual(ids, expected);
    };
    const filters = () =>
        bridge.commands.map(([x]) => x).filter((x) => x === 7 || x === 10);
    await hear(0x90261051, 0x3fe);
    adapter.hearAll(true);
    await until('everything', () => filters().length === 2);
    await wait(5);
    await hear(0x90261051, 0x3fe, 0x9026105a);
    assert.equal(lost, 0);
    bridge.lose(3);
    await hear(0x90261051, 0x3fe, 0x9026105a);
    assert.equal(lost, 3);
    // Quick changes end with the last one.
    adapter.hearAll(false);
    adapter.hearAll(true);
    adapter.hearAll(false);
    await until('the filter', () => filters().at(-1) === 10);
    await wait(20);
    assert.deepEqual(filters(), [10, 7, 10]);
    await hear(0x90261051, 0x3fe);

    // It tries again after a failure.
    bridge.settingsThatFail = [7, 7];
    adapter.hearAll(true);
    await until('the last attempt', () => filters().length === 6);
    await wait(20);
    assert.equal(filters().length, 6);
    await hear(0x90261051, 0x3fe, 0x9026105a);
    // The adapter did half of it, so what it had before has to be sent again.
    bridge.settingsThatFail = [9];
    adapter.hearAll(false);
    await until('the failure', () => !bridge.settingsThatFail.length);
    adapter.hearAll(true);
    await wait(50);
    assert.equal(filters().at(-1), 7);
    await hear(0x90261051, 0x3fe, 0x9026105a);
    // But not forever
    bridge.settingsThatFail = Array(20).fill(8);
    adapter.hearAll(false);
    await until('five attempts', () => bridge.settingsThatFail.length === 15);
    await wait(30);
    assert.equal(bridge.settingsThatFail.length, 15);
    assert.equal(adapter.signal.aborted, false);
    adapter.close();
    assert.equal(adapter.signal.aborted, true);
    assert.deepEqual(bridge.wrong.filter(Boolean), []);
});

test('finds a controller on another CAN channel, and moves it back', async () => {
    const t = await start();
    const { bluetooth, bridge, controller, settings, write } = t;
    settings.setText('portPd15Program', '122');
    await write.write(t.plan(), undefined, true);
    assert.equal(write.snapshot().failure, null);
    await until('live', () => controller.snapshot().state === 'live');
    assert.equal(bridge.controller.requestId, 0x3f5);
    assert.equal(controller.snapshot().channel, 'F');

    // The next connection begins on channel A again.
    controller.timing.readTimeout = 300;
    t.disconnect();
    await bluetooth.connect();
    await t.connect({ ready: { next: () => {} } } as any, bluetooth as any);
    assert.equal(controller.snapshot().state, 'noAnswer');
    controller.timing.searchTimeout = 1000;
    await controller.search();
    await until('live', () => controller.snapshot().state === 'live');
    assert.equal(controller.snapshot().channel, 'F');

    await t.isSame();
    settings.setText('portPd15Program', '127');
    await write.write(t.plan(), undefined, true);
    assert.equal(write.snapshot().failure, null);
    await until('live', () => controller.snapshot().state === 'live');
    assert.equal(bridge.controller.requestId, 0x3ff);
    assert.equal(controller.snapshot().channel, 'A');
});
