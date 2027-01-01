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
import { canText, isFromCan } from '../src/controller/can-setting';
import { changedFields, readField } from '../src/controller/field-values';
import { EXAMPLE_PAGES, SERIAL, text, until, wait } from './helpers';
import { fields } from '../src/fields';
import { di } from 'fudgel';
import { ADAPTER_SERVICE } from '../src/recording/adapter-protocol';
import { PreferenceService } from '../src/services/preference.service';
import { RemoteService } from '../src/services/remote.service';
import { ShowKind, showPayload } from '../src/controller/protocol';
import { showValue } from '../src/controller/show-fields';
import { TemperatureUnit } from '../src/controller/temperature';
import { ControllerService } from '../src/services/controller.service';
import { MessageService } from '../src/services/message.service';
import { notices } from '../src/controller/notices';
import { RECORDED, SimBridge } from './bridge-device';
import { toWriteLayout } from '../src/controller/write-layout';
import {
    approveBlindWrite,
    blindSettings,
    differentBytes,
} from '../src/controller/write-order';

const { timing } = Bridge;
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
        answer: 3000,
        operation: 5000,
        pairing: 10000,
        retry: 2,
        storing: 15,
        unpaired: 10000,
        vehicle: 10000,
    };
});
afterEach(() => {
    endTest();
    Bridge.timing = timing;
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
        isBridge: () => bluetooth.isBridge,
        finishWrite: () => bluetooth.finishWrite(),
        prepareWrite: () => bluetooth.prepareWrite(),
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
    // From docs/controller.md of the firmware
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
    assert.equal(block.length, 121);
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
    assert.ok(bridge.commands.every(([x]) => x < 0x12));
    assert.equal(bridge.mayWrite, false);
});

test('writing is only allowed during a write', async () => {
    const { bridge, hints, plan, settings, write } = await start();

    for (const [i, poles] of ['17', '18'].entries()) {
        const before = bridge.running;
        settings.setText('polePairs', poles);
        await write.write(plan());
        assert.equal(write.snapshot().failure, null);
        assert.equal(verdictOf(write), 'stored');
        assert.equal(bridge.writes, i + 1);
        assert.deepEqual(
            bridge.memory.slice(0, 112).flatMap((x, at) =>
                // It ignores these.
                x === before[at] || [13, 14, 15, 16, 84].includes(at)
                    ? []
                    : [at]
            ),
            [fields.polePairs.byte]
        );
        await until('the end of the permission', () => !bridge.mayWrite);
        assert.ok(bridge.mayRead);
    }

    assert.deepEqual(hints, [null]);
});

test('nothing is written before reading', async () => {
    const { bluetooth, bridge } = setup();
    await bluetooth.connect();
    await assert.rejects(bluetooth.prepareWrite(), /REV_6313/);
    assert.equal(bridge.mayWrite, false);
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

test('a version that only listens is no adapter for the controller', async () => {
    const { bluetooth, bridge } = setup();
    bridge.features = 3;
    await assert.rejects(bluetooth.connect(), /REV_6312/);
    assert.ok(bridge.commands.every(([x]) => x === 1));
});

test('changes the bit rate that a recording left', async () => {
    const all = setup();
    all.bridge.bitRate = 500;
    await all.bluetooth.connect();
    assert.equal(all.bridge.bitRate, 250);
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

test('after too many errors on the CAN bus, it does not go on by itself', async () => {
    const { bluetooth, bridge, controller, hints } = await start();
    await bluetooth.prepareWrite();
    assert.ok(bridge.mayWrite);
    bridge.busOff();
    await until('the hint', () => hints.at(-1) === 'busFailed');
    await assert.rejects(bluetooth.prepareWrite(), /REV_6330/);
    await wait(20);
    assert.equal(bridge.mayRead, false);
    assert.equal(bridge.writes, 0);
    await bluetooth.disconnect();
    assert.equal(hints.at(-1), null);
    await bluetooth.connect();
    assert.ok(bridge.mayRead);
    assert.notEqual(controller.snapshot().state, 'live');
});

test('leaves a recording in another tab alone', async () => {
    const { bluetooth, bridge } = setup();
    bridge.streaming = true;
    await assert.rejects(bluetooth.connect(), /REV_6331/);
    assert.deepEqual(bridge.commands, []);
    bridge.streaming = false;
    await bluetooth.connect();
    assert.ok(bridge.mayRead);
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
    await until('reading', () => bridge.mayRead);
});

test('stops connecting again when another tab records', async () => {
    const { bluetooth, bridge } = setup();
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
    await until('the hint', () => bridge.commands.some(([x]) => x === 6));
    const { length } = bridge.commands;
    await assert.rejects(source.start(250, sink), /REV_6333/);
    await source.stop();
    assert.equal(bridge.gatt.connected, true);
    bridge.traffic = true;
    await connecting;
    assert.ok(bridge.commands.slice(length).every(([x]) => x === 6));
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
    bridge.lost = [0x12];
    settings.setText('polePairs', '17');
    await write.write(plan());
    assert.equal(bridge.writes, 1);
    // It can be a mix, although everything is as wanted.
    assert.equal(verdictOf(write), 'mixed');
    await write.restart();
    assert.ok(['kept', 'stored'].includes(verdictOf(write)!));
    assert.equal(write.snapshot().record!.write.confirmed, false);
});

// The next write gets this result, and nothing is stored.
const failWrite = async (result: number, isMixed: boolean) => {
    const tab = await start();
    const { bridge, plan, settings, write } = tab;
    const { memory } = bridge;
    settings.setText('polePairs', '17');
    const { running } = bridge;
    bridge.onWrite = (written) => {
        bridge.running = isMixed ? written : running;

        return result;
    };
    await write.write(plan());
    assert.equal(bridge.writes, 0);
    assert.deepEqual(bridge.memory, memory);

    return tab;
};

test('after a failed write, nothing is written before a restart', async () => {
    for (const [result, problem] of [
        [9, null],
        [11, 'bridgeRefused'],
        [13, 'bridgeIncomplete'],
        [14, 'bridgeIncomplete'],
        // A newer adapter may have more of them.
        [99, null],
    ] as const) {
        beginTest();
        const tab = await failWrite(result, true);
        const { bridge, form, plan, reconnect, settings, source, write } = tab;
        const failure = write.snapshot().failure?.text;
        assert.ok(
            problem
                ? failure?.startsWith(text(`problem.${problem}`))
                : !failure,
            `${result}: ${failure}`
        );
        assert.equal(verdictOf(write), 'mixed');
        assert.equal(outcomeOf(write)!.primary, 'restart');
        bridge.onWrite = null;
        const { id } = write.snapshot().record!;
        const refused = async () => {
            await write.check();
            assert.equal(verdictOf(write), 'mixed');
            settings.setText('polePairs', '18');
            assert.equal(form().cannot, 'mixed');
            // The page would not offer this.
            await write.write(plan({ source: { ...source(), known: null } }));
            assert.match(write.snapshot().failure!.text, /REV_4741/);
            assert.equal(bridge.writes, 0);
            settings.revert();
        };
        await refused();
        // Also after connecting again, when the user says that it was not off
        await reconnect();
        await write.answer(id, true, false);
        await refused();
        await reconnect();
        bridge.running = [...bridge.memory];
        await write.answer(id, true, true);
        assert.equal(verdictOf(write), 'old');
        settings.setText('polePairs', '18');
        await write.write(plan());
        assert.equal(bridge.writes, 1);
        assert.equal(verdictOf(write), 'stored');
    }
});

// Busy, and used by another program
for (const result of [4, 17]) {
    test(`a write that never began can be repeated, result ${result}`, async () => {
        const { bridge, controller, plan, write } = await failWrite(
            result,
            false
        );
        assert.equal(
            write.snapshot().failure!.text,
            `${text('problem.bridgeNotSent')} (REV_6326)`
        );
        // As before it
        assert.equal(write.snapshot().record, null);
        bridge.onWrite = null;
        await until('live', () => controller.snapshot().state === 'live');
        await write.write(plan());
        assert.equal(bridge.writes, 1);
    });
}

test('damaged answers are no silence, so nothing is written blindly', async () => {
    const { bridge, write } = await start();
    bridge.failures = new Array(100).fill(10);
    await write.writeBlind(EXAMPLE_PAGES.flat());
    assert.match(
        write.snapshot().failure!.text,
        new RegExp(text('problem.bridgeReadFirst'))
    );
    assert.equal(bridge.writes, 0);
});

test('live values that are cut do not say that the motor stands still', async () => {
    const { bridge, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    bridge.liveSize = 2;
    await write.write(plan());
    assert.equal(bridge.writes, 0);
    assert.ok(write.snapshot().failure);
});

test('there is no remote control', async () => {
    const { controller } = await start();
    await assert.rejects(
        controller.whileRemote(async () => {}),
        /REV_4738/
    );
    const remote = new RemoteService(controller);
    await remote.start({ throttle: 10 } as any);
    assert.equal(remote.snapshot().reason?.id, 'adapter');
});

test('a restart waits until the settings are stored', async () => {
    const { bridge, plan, settings, write } = await start();
    bridge.storingTime = 400;
    Bridge.timing.storing = 450;
    settings.setText('polePairs', '17');
    await write.write(plan());
    await write.restart();
    assert.equal(bridge.restarts, 1);
    assert.equal(readField(bridge.memory, fields.polePairs), 17);
    // The adapter never had to refuse it.
    const restarts = bridge.commands.flatMap(([x], i) =>
        x === 0x13 ? [bridge.times[i]] : []
    );
    const written = bridge.commands.findIndex(([x]) => x === 0x12);
    assert.equal(restarts.length, 1);
    assert.ok(restarts[0] - bridge.times[written] >= 400);
    assert.equal(write.snapshot().record?.write?.isReset, true);
});

test('with the default settings, only a restart ends a mix', async () => {
    const tab = await start();
    const { bridge, plan, reconnect, settings, source, write } = tab;
    di(PreferenceService).setNeedsProof(false);
    settings.setText('polePairs', '17');
    bridge.onWrite = () => {
        // Only a part of it arrived, and something else changed.
        bridge.running = [...bridge.running];
        bridge.running[fields.polePairs.byte] = 20;

        return 14;
    };
    await write.write(plan());
    assert.equal(verdictOf(write), 'mixed');
    bridge.onWrite = null;
    await reconnect();
    const { id } = write.snapshot().record!;
    await write.answer(id, true, false);
    assert.equal(verdictOf(write), 'mixed');
    await write.write(plan({ source: { ...source(), known: null } }));
    assert.equal(bridge.writes, 0);
    await write.restart();
    assert.equal(bridge.restarts, 1);
    assert.equal(verdictOf(write), 'old');
});

test('a fault that is gone ends no mix when nothing answered the restart', async () => {
    const { bridge, plan, settings, write } = await start();
    bridge.lost = [0x12];
    settings.setText('polePairs', '17');
    await write.write(plan());
    assert.equal(verdictOf(write), 'mixed');
    bridge.hasMemoryFault = true;
    bridge.onRestart = () => {
        bridge.hasMemoryFault = false;

        return 9;
    };
    await write.restart();
    assert.equal(bridge.hasMemoryFault, false);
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
    // The adapter needs up to 5 s, and refuses for 3.5 s after a write.
    assert.ok(timing.answer > 5000);
    assert.ok(timing.storing > 3500);
    assert.ok(
        app.bridgeTimeout > timing.storing + timing.answer + 2 * timing.retry
    );
});

test('settings with unknown bytes are never written blindly', () => {
    const can = settingsFromCan(RECORDED);
    const silence = { answers: 0, bytes: 0, live: null };
    assert.throws(() => approveBlindWrite(can, [], silence), /REV_4739/);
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

test('asks again when the adapter is still busy, and says if it did not', async () => {
    const { bridge, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    await write.write(plan());
    bridge.failures = [];
    // Longer than expected
    bridge.storingTime = 25;
    Bridge.timing.storing = 1;
    Bridge.timing.retry = 20;
    settings.setText('polePairs', '18');
    await write.write(plan());
    await write.restart();
    assert.equal(bridge.restarts, 1);
    assert.equal(write.snapshot().failure, null);
    bridge.onRestart = () => 14;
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
    bridge.failures = [15];
    await bluetooth.sendBytes(Uint8Array.from(READ_MESSAGE));
    await until('the hint', () => hints.at(-1) === 'smallPackets');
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

    assert.ok(bridge.commands.every(([x]) => x !== 0x12));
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
    assert.equal(bridge.commands.filter(([x]) => x === 0x10).length, 1);
});

test('says how to pair when the adapter disconnects an unknown phone', async () => {
    const { bluetooth, bridge } = setup();
    bridge.unpaired = 1000;
    const connecting = bluetooth.connect();
    connecting.catch(() => {});
    await wait(20);
    bridge.drop();
    await assert.rejects(connecting, /REV_6329/);
});

test('says that another adapter disturbs, until it works again', async () => {
    const all = await start();
    all.controller.timing.liveTimeout = 200;
    all.controller.timing.readTimeout = 200;
    all.bridge.failures = [13, 13];
    await until('the hint', () => all.hints.at(-1) === 'otherAdapter');
    await until('it is gone', () => all.hints.at(-1) === null);
});

test('the app uses all of this by itself', async () => {
    const all = setup();
    const { bridge } = all;
    const bluetooth = di(BluetoothService);
    const messages = di(MessageService);
    const controller = new ControllerService();
    whenDone(() => bluetooth.disconnect());
    await bluetooth.connect();
    assert.ok(all.services.includes(ADAPTER_SERVICE));
    messages.open(bluetooth);
    await until('live', () => controller.snapshot().state === 'live');
    assert.ok(controller.isBridge);
    // Comparing needs no permission.
    await controller.whileWriting(async () => {
        assert.equal(bridge.mayWrite, false);
    }, 'comparing');
    await controller.whileWriting(async () => {
        assert.equal(bridge.mayWrite, true);
    });
    await until('it ends', () => !bridge.mayWrite);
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
    const { bridge, plan, settings, write } = await failWrite(14, true);
    bridge.onWrite = null;
    await write.restart();
    assert.equal(bridge.restarts, 1);
    assert.equal(write.snapshot().record!.mayBeMixed, false);
    settings.revert();
    settings.setText('polePairs', '18');
    await write.write(plan());
    assert.equal(bridge.writes, 1);
});

test('waiting for a slow controller is no sleep of the phone', async () => {
    const { bridge, controller, plan, settings, write } = await start();
    controller.timing.trust = 300;
    bridge.writingTime = 500;
    settings.setText('polePairs', '17');
    await write.write(plan());
    assert.equal(bridge.writes, 1);
    assert.equal(write.snapshot().failure, null);
    assert.equal(verdictOf(write), 'stored');
});

test('asks for the kind of live values that the app wants', async () => {
    const { bridge, controller } = await start();
    const kinds = () =>
        new Set(bridge.commands.filter(([x]) => x === 0x11).map((x) => x[1]));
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
    for (const command of [0x12, 0x13]) {
        beginTest();
        const { bridge, plan, settings, write } = await start();
        settings.setText('polePairs', '17');

        if (command === 0x13) {
            await write.write(plan());
        }

        bridge.failing = command;
        await (command === 0x12 ? write.write(plan()) : write.restart());
        assert.match(write.snapshot().failure!.text, /REV_4044/);
        assert.equal(bridge.restarts, 0);
        assert.equal(verdictOf(write), command === 0x12 ? 'mixed' : 'stored');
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

test('says which results mean that nothing was sent', async () => {
    for (const result of [1, 2, 3, 4, 6, 7, 12, 15, 16]) {
        beginTest();
        const { write } = await failWrite(result, false);
        const { failure, record } = write.snapshot();
        assert.match(failure!.text, /REV_6326/, `${result}`);
        assert.equal(record, null, `${result}`);
    }
});

test('a status of an unknown format is no reason to pair', async () => {
    const { bluetooth, bridge } = setup();
    bridge.statusFormat = 9;
    await assert.rejects(bluetooth.connect(), /REV_6318/);
});
