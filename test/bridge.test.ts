import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { beginTest, endTest, openTab, verdictOf, whenDone } from './write-tab';
import { BluetoothService } from '../src/services/bluetooth.service';
import { Bridge } from '../src/services/bridge';
import { canFromPages, settingsFromCan } from '../src/controller/can-block';
import { canText, isFromCan } from '../src/controller/can-setting';
import { changedFields, readField } from '../src/controller/field-values';
import { EXAMPLE_PAGES, text, until, wait } from './helpers';
import { fields } from '../src/fields';
import { RECORDED, SimBridge } from './bridge-device';
import { toWriteLayout } from '../src/controller/write-layout';

const { timing } = Bridge;
beforeEach(() => {
    beginTest();
    Bridge.timing = {
        answer: 300,
        button: 1000,
        pairing: 1000,
        retry: 2,
        storing: 15,
    };
});
afterEach(() => {
    endTest();
    Bridge.timing = timing;
});

const setup = () => {
    const bridge = new SimBridge();
    Object.defineProperty(globalThis, 'navigator', {
        configurable: true,
        value: {
            bluetooth: { requestDevice: async () => bridge },
            locks: navigator.locks,
        },
    });
    const bluetooth = new BluetoothService();
    bluetooth.timing.retry = 2;
    const hints: (string | null)[] = [];
    bluetooth.hint().subscribe((x) => x !== hints.at(-1) && hints.push(x));
    whenDone(() => bluetooth.disconnect());
    whenDone(() => assert.deepEqual(bridge.wrong.filter(Boolean), []));

    return { bluetooth, bridge, hints };
};

// Presses the button when the app asks for it.
const helpful = ({ bluetooth, bridge }: ReturnType<typeof setup>) =>
    bluetooth.hint().subscribe((hint) => {
        if (hint === 'read' || hint === 'write') {
            bridge.press();
        }
    });

// The whole app, from Bluetooth to the page
const start = async () => {
    const all = setup();
    const { bluetooth } = all;
    helpful(all);
    const tab = openTab(navigator.locks, {
        canControl: () => !bluetooth.isBridge,
        finishWrite: () => bluetooth.finishWrite(),
        prepareWrite: () => bluetooth.prepareWrite(),
    });
    await bluetooth.connect();
    await tab.connect(
        {
            ready: { next: (x: boolean) => x || bluetooth.disconnect() },
        } as any,
        bluetooth
    );
    assert.equal(tab.controller.snapshot().state, 'live');

    return { ...all, ...tab };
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
    const serial = EXAMPLE_PAGES.flat();
    const can = [...serial];
    [0, 49, 50, 101].forEach((i) => (can[i] = 0));
    assert.deepEqual(changedFields(serial, can), []);
    assert.deepEqual(changedFields(can, serial), []);
    assert.notDeepEqual(changedFields(serial, serial.with(49, 1)), []);
    assert.deepEqual(
        changedFields(serial, can.with(fields.polePairs.byte, 17)),
        ['polePairs']
    );
});

test('asks for the button, and then shows the settings and live data', async () => {
    const { bridge, controller, hints, settings } = await start();
    assert.deepEqual(hints, [null, 'read', null]);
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

test('every write needs one press', async () => {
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

    assert.deepEqual(hints, [null, 'read', null, 'write', null, 'write', null]);
});

test('without a press, nothing is written', async () => {
    const { bluetooth, bridge, hints } = setup();
    Bridge.timing.button = 60;
    await assert.rejects(bluetooth.connect(), /REV_6321/);
    assert.equal(hints.at(-1), null);
    assert.equal(bridge.gatt.connected, false);
    const connecting = bluetooth.connect();
    await until('the question', () => hints.at(-1) === 'read');
    bridge.press();
    await connecting;
    await assert.rejects(bluetooth.prepareWrite(), /REV_6313/);
    assert.equal(bridge.writes, 0);
});

test('says when the vehicle is off', async () => {
    const all = setup();
    const { bluetooth, bridge, hints } = all;
    bridge.traffic = false;
    helpful(all);
    const connecting = bluetooth.connect();
    await until('the hint', () => hints.at(-1) === 'vehicle');
    bridge.traffic = true;
    await connecting;
    assert.deepEqual(hints, [null, 'vehicle', 'read', null]);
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
    helpful(all);
    await all.bluetooth.connect();
    assert.equal(all.bridge.bitRate, 250);
});

test('stops waiting for the button when Bluetooth disconnects', async () => {
    const { bluetooth, bridge, hints } = setup();
    const connecting = bluetooth.connect();
    connecting.catch(() => {});
    await until('the question', () => hints.at(-1) === 'read');
    bridge.drop();
    await assert.rejects(connecting);
    assert.equal(hints.at(-1), null);
    const { length } = bridge.commands;
    await wait(20);
    assert.equal(bridge.commands.length, length);
});

test('a press while writing is allowed asks for reading again', async () => {
    const { bluetooth, bridge, controller, hints } = await start();
    await bluetooth.prepareWrite();
    assert.ok(bridge.mayWrite);
    bridge.press();
    assert.equal(bridge.mayRead, false);
    await until('reading is allowed again', () => bridge.mayRead);
    assert.equal(hints.at(-2), 'read');
    await until('live', () => controller.snapshot().state === 'live');
});

test('a write without an answer is read back', async () => {
    const { bridge, plan, settings, write } = await start();
    bridge.lost = [0x12];
    settings.setText('polePairs', '17');
    await write.write(plan());
    assert.equal(bridge.writes, 1);
    assert.equal(verdictOf(write), 'stored');
    assert.equal(write.snapshot().record!.write.confirmed, false);
});

test('one that is refused stores nothing, and says so', async () => {
    const { bridge, plan, settings, write } = await start();
    const { memory } = bridge;
    settings.setText('polePairs', '17');
    const done = write.write(plan());
    await until('writing is allowed', () => bridge.mayWrite);
    await until('it is written', () => {
        if (bridge.commands.at(-1)![0] === 0x12) {
            bridge.failures = [10];

            return true;
        }

        return false;
    });
    await done;
    assert.equal(bridge.writes, 0);
    assert.deepEqual(bridge.memory, memory);
    assert.notEqual(verdictOf(write), 'stored');
});

test('there is no remote control', async () => {
    const { controller } = await start();
    await assert.rejects(
        controller.whileRemote(async () => {}),
        /REV_4738/
    );
});

test('a restart waits until the settings are stored', async () => {
    const { bridge, controller, plan, settings, write } = await start();
    controller.timing.restartTimeout = 500;
    bridge.storingTime = 60;
    Bridge.timing.storing = 80;
    settings.setText('polePairs', '17');
    await write.write(plan());
    await write.restart();
    assert.equal(bridge.restarts, 1);
    assert.equal(readField(bridge.memory, fields.polePairs), 17);
});
