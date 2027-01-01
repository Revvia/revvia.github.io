import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { beginTest, endTest, openTab, verdictOf, whenDone } from './write-tab';
import { BluetoothService } from '../src/services/bluetooth.service';
import { Bridge } from '../src/services/bridge';
import { BridgeFirmware, BridgePort } from './usb-bridge-port';
import { ConnectService } from '../src/services/connect.service';
import { frame, SimAdapter } from './recording-devices';
import { I18nService } from '../src/i18n/i18n.service';
import { LogService } from '../src/services/log.service';
import { MessageService } from '../src/services/message.service';
import { Problem } from '../src/controller/problem';
import { SerialMethod, SerialService } from '../src/services/serial.service';
import { SerialSource } from '../src/recording/serial-source';
import { settingsFromCan } from '../src/controller/can-block';
import { RECORDED, SimBridge } from './bridge-device';
import { SimPort } from './slcan-devices';
import { SourceSink } from '../src/recording/source';
import { until, wait } from './helpers';
import {
    bridgeLine,
    isUsbBridge,
    readBridgeLine,
    usbBridge,
    usbBridgeTiming,
} from '../src/services/usb-bridge';

Object.assign(globalThis, { __BUILD_DATE__: '', __REVVIA_VERSION__: 'test' });

const bridgeTiming = { ...Bridge.timing };
const usbTiming = { ...usbBridgeTiming };
beforeEach(() => {
    beginTest();
    // Long enough for a busy computer
    Object.assign(Bridge.timing, { answer: 3000, retry: 2, storing: 15 });
    Object.assign(usbBridgeTiming, { hello: 30 });
});
afterEach(() => {
    endTest();
    Object.assign(Bridge.timing, bridgeTiming);
    Object.assign(usbBridgeTiming, usbTiming);
});

const problem = (id: string) => (error: unknown) =>
    error instanceof Problem && error.id === id
        ? true
        : assert.fail(`${id}: ${error}`);

// What is plugged in. The user chooses the first one.
const plug = (...ports: SimPort[]) => {
    const all = { chosen: 0, ports };
    Object.defineProperty(globalThis, 'navigator', {
        configurable: true,
        value: {
            locks: navigator.locks,
            serial: {
                addEventListener: () => {},
                getPorts: async () => all.ports,
                requestPort: async () => {
                    all.chosen += 1;

                    return all.ports[0];
                },
            },
            userAgent: 'test',
        },
    });

    return all;
};

const newSink = () => {
    const events: string[] = [];
    const sink: SourceSink = {
        busErrors: (count) => events.push(`errors ${count}`),
        clock: () => {},
        damaged: () => events.push('damaged'),
        failed: (error) => events.push(`failed ${(error as Problem).id}`),
        frames: (more) => events.push(...more.map((x) => `${x.id}`)),
        interrupted: () => events.push('interrupted'),
        lost: (count) => events.push(`lost ${count}`),
        restarted: () => events.push('restarted'),
        resumed: () => events.push('resumed'),
    };

    return { events, sink };
};

const newRecorder = () => {
    const device = new SimAdapter();
    const firmware = new BridgeFirmware(device);
    const port = new BridgePort(firmware);
    const plugged = plug(port);
    const source = new SerialSource();
    whenDone(() => source.stop());

    return { device, firmware, plugged, port, source, ...newSink() };
};

const newConnection = () => {
    const device = new SimBridge();
    device.unpaired = 0;
    const firmware = new BridgeFirmware(device);
    const port = new BridgePort(firmware);
    const plugged = plug(port);
    const bluetooth = new BluetoothService();
    bluetooth.timing.retry = 2;
    const serial = new SerialService();
    const opened: unknown[] = [];
    const service = new ConnectService(
        bluetooth,
        serial,
        { open: (x: unknown) => opened.push(x) } as unknown as MessageService,
        { event: () => {} } as unknown as LogService,
        { get: (id: string) => id } as unknown as I18nService
    );
    whenDone(() => bluetooth.disconnect());
    whenDone(() => assert.deepEqual(device.wrong.filter(Boolean), []));

    return { bluetooth, device, firmware, opened, plugged, port, service };
};

test('the lines are as in the description of the firmware', () => {
    assert.equal(bridgeLine('H', [1, 2, 3, 4]), '!H01020304461E\r');
    assert.equal(bridgeLine('C', [1]), '!C01BE48\r');
    assert.equal(bridgeLine('K'), '!KAFF9\r');
    assert.deepEqual(readBridgeLine('!A8400C1FD'), {
        content: [0x84, 0],
        kind: 'A',
    });
    assert.deepEqual(readBridgeLine('!XFDDB'), { content: [], kind: 'X' });

    for (const line of [
        '',
        '!',
        '!X',
        '!XFDDC',
        '!A8400C1F',
        '!a8400C1FD',
        '!A8400c1fd',
        'A8400C1FD',
        't1230',
    ]) {
        assert.equal(readBridgeLine(line), null, line);
    }
});

test('the same port is the same device', () => {
    const port = new BridgePort(new BridgeFirmware(new SimBridge()));
    const other = new BridgePort(new BridgeFirmware(new SimBridge()));
    assert.equal(usbBridge(port as any), usbBridge(port as any));
    assert.notEqual(usbBridge(port as any), usbBridge(other as any));
    assert.ok(isUsbBridge(usbBridge(port as any)));
    assert.equal(isUsbBridge(new SimBridge()), false);
});

test('reads and writes the settings', async () => {
    const { bluetooth, device, firmware, opened, service } = newConnection();
    const tab = openTab(navigator.locks, {
        finishWrite: () => bluetooth.finishWrite(),
        isBridge: () => bluetooth.isBridge,
        prepareWrite: () => bluetooth.prepareWrite(),
    });
    Object.assign(tab.controller.timing, {
        bridgeTimeout: 10000,
        liveTimeout: 2000,
        readTimeout: 2000,
        trust: 5000,
    });
    assert.equal(await service.connect(SerialMethod.WEB_SERIAL), true);
    assert.deepEqual(opened, [bluetooth]);
    assert.equal(bluetooth.isBridge, true);
    await tab.connect({ ready: { next: () => {} } } as any, bluetooth);
    assert.deepEqual(
        tab.settings.snapshot().controller!.original,
        settingsFromCan(RECORDED)
    );
    tab.settings.setText('polePairs', '17');
    await tab.write.write(tab.plan());
    assert.equal(verdictOf(tab.write), 'stored');
    assert.equal(device.writes, 1);
    assert.ok(device.mayRead);
    // It answers every status, so that the adapter knows that it is there.
    assert.ok(firmware.lines.includes('K'));
    await bluetooth.disconnect();
    await until('the goodbye', () => firmware.lines.at(-1) === 'B');
    assert.equal(device.mayRead, false);
});

test('connects again by itself after it was plugged in again', async () => {
    const { bluetooth, device, firmware, plugged, port, service } =
        newConnection();
    await service.connect(SerialMethod.WEB_SERIAL);
    plugged.ports = [];
    port.unplug();
    await until('it notices', () => !bluetooth.isBridge);
    await wait(20);
    assert.equal(port.isOpen, false);
    // It is another one for the browser.
    plugged.ports = [new SimPort(), new BridgePort(firmware)];
    await until('reading', () => bluetooth.isBridge && device.mayRead);
    assert.equal(plugged.chosen, 1);
});

test('says that the cable was lost, and can connect with it again', async () => {
    const { bluetooth, device, firmware, plugged, port, service } =
        newConnection();
    bluetooth.timing.reconnect = 50;
    const lost: unknown[] = [];
    bluetooth.lost().subscribe((x) => lost.push(x));
    await service.connect(SerialMethod.WEB_SERIAL);
    port.unplug();
    await until('it gives up', () => lost.length > 0);
    problem('cableLost')(lost[0]);
    plugged.ports = [new BridgePort(firmware)];
    assert.equal(await service.reconnect(), true);
    assert.ok(device.mayRead);
    // Without the list
    assert.equal(plugged.chosen, 1);
});

test('waits while the adapter starts again because the port opened', async () => {
    const { device, firmware, port, service } = newConnection();
    firmware.ignoredHellos = 2;
    // What was still on its way
    firmware.statusEvery = 1;
    const connecting = service.connect(SerialMethod.WEB_SERIAL);
    await until('it is open', () => port.isOpen);
    port.say('84\r!XFDDB\r# Bluetooth connection 0\r\n!A8400C1FD\r!H0102');
    assert.equal(await connecting, true);
    assert.ok(firmware.lines.filter((x) => x[0] === 'H').length >= 3);
    assert.ok(device.mayRead);
});

test('explains what to do when nothing answers', async () => {
    const { bluetooth, firmware, port, service } = newConnection();
    usbBridgeTiming.greeting = 60;
    firmware.isOld = true;
    assert.equal(await service.connect(SerialMethod.WEB_SERIAL), false);
    assert.equal(service.snapshot().error, 'problem.bridgeNoUsb (REV_6702)');
    assert.equal(bluetooth.isBridge, false);
    await until('the port is closed', () => !port.isOpen);

    port.isBusy = true;
    assert.equal(await service.connect(SerialMethod.WEB_SERIAL), false);
    assert.equal(service.snapshot().error, 'problem.cableOpen (REV_6703)');
});

test('can be stopped while it connects', async () => {
    const { bluetooth, firmware, port, service } = newConnection();
    firmware.isOld = true;
    const connecting = service.connect(SerialMethod.WEB_SERIAL);
    await until('hello', () => port.written.includes('!H'));
    service.cancel();
    assert.equal(await connecting, false);
    assert.equal(service.snapshot().error, null);
    await until('the port is closed', () => !port.isOpen);

    // Also while the port opens
    port.isSlow = true;
    const again = service.connect(SerialMethod.WEB_SERIAL);
    const { opens } = port;
    await until('it opens', () => port.opens > opens);
    service.cancel();
    port.finishOpening();
    await again;
    await until('the port is closed', () => !port.isOpen);
    port.isSlow = false;
    firmware.isOld = false;
    assert.equal(await service.connect(SerialMethod.WEB_SERIAL), true);
    assert.equal(bluetooth.isBridge, true);
});

test('leaves an adapter alone that another program uses', async () => {
    const { device, firmware, service } = newConnection();
    firmware.inUse = true;
    assert.equal(await service.connect(SerialMethod.WEB_SERIAL), false);
    assert.equal(service.snapshot().error, 'problem.bridgeInUse (REV_6334)');
    assert.deepEqual(device.commands, []);

    const recorder = newRecorder();
    recorder.firmware.inUse = true;
    await assert.rejects(
        recorder.source.start(250, recorder.sink),
        problem('bridgeInUse')
    );
    assert.deepEqual(recorder.device.commands, []);
});

test('notices when the adapter ended the connection', async () => {
    const { bluetooth, device, firmware, service } = newConnection();
    Object.assign(usbBridgeTiming, { check: 10, quiet: 60, silent: 100000 });
    await service.connect(SerialMethod.WEB_SERIAL);
    const greetings = () => firmware.lines.filter((x) => x[0] === 'H').length;
    const before = greetings();
    // After its button was pressed
    firmware.end();
    await until('connected again', () => greetings() > before);
    await until('reading', () => bluetooth.isBridge && device.mayRead);

    // Without a word, because this computer slept for too long
    const later = greetings();
    device.drop();
    await until('connected again', () => greetings() > later);
    await until('reading', () => bluetooth.isBridge && device.mayRead);

    // It hangs.
    usbBridgeTiming.silent = 100;
    firmware.isQuiet = true;
    await until('it notices', () => !bluetooth.isBridge);
    firmware.isQuiet = false;
    await until('reading', () => bluetooth.isBridge && device.mayRead);
});

test('records, and goes on after an interruption', async () => {
    const { device, events, firmware, plugged, port, sink, source } =
        newRecorder();
    assert.equal(
        await source.start(500, sink),
        'USB adapter, firmware 1.0.0, features 0x3'
    );
    assert.equal(device.bitRate, 500);
    device.receive([frame(1), frame(2, 1, 2, 3)]);
    await until('frames', () => events.includes('2'));
    assert.deepEqual(events, ['1', '2']);

    plugged.ports = [];
    port.unplug();
    await until('the interruption', () => events.includes('interrupted'));
    device.receive([frame(3)]);
    plugged.ports = [new BridgePort(firmware)];
    await until('it goes on', () => events.includes('resumed'));
    await until('what was missed', () => events.includes('3'));
    device.receive([frame(4)]);
    await source.finish();
    assert.deepEqual(events, ['1', '2', 'interrupted', '3', 'resumed', '4']);
    assert.equal(device.streaming, false);
    // Nothing that could send
    assert.ok(device.commands.every(([x]) => x <= 4 || x === 7));

    // The same one, without a list
    await source.start(250, sink);
    device.receive([frame(5)]);
    await until('frames', () => events.includes('5'));
    assert.equal(plugged.chosen, 0);
});

test('a damaged line is a loss, and not wrong data', async () => {
    const { device, events, port, sink, source } = newRecorder();
    await source.start(250, sink);
    device.receive([frame(1)]);
    await until('frames', () => events.includes('1'));
    const { say } = port;
    port.say = (text) => say.call(port, text.replace('!FC', '!FD'));
    device.receive([frame(2)]);
    await wait(20);
    port.say = say;
    device.receive([frame(3)]);
    await until('frames', () => events.includes('3'));
    assert.deepEqual(events, ['1', 'lost 1', '3']);
    // The browser's memory was full.
    port.overrun();
    device.receive([frame(4)]);
    await until('frames', () => events.includes('4'));
    assert.equal(events.includes('interrupted'), false);
});

test('is not used for a recording and the settings at the same time', async () => {
    const { bluetooth, port, service } = newConnection();
    await service.connect(SerialMethod.WEB_SERIAL);
    const source = new SerialSource();
    whenDone(() => source.stop());
    await assert.rejects(
        source.start(250, newSink().sink),
        problem('bridgeForSettings')
    );
    assert.ok(port.isOpen);
    assert.equal(bluetooth.isBridge, true);
});
