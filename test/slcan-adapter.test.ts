import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { BehaviorSubject, Subject } from 'rxjs';
import type {
    BridgeHint,
    CanAdapter,
    CanPacket,
} from '../src/services/can-adapter';
import type { CanFrame, FrameToSend } from '../src/recording/frames';
import { READ_ANSWER } from './recorded-can';
import { VotolConnection } from '../src/services/votol-connection';
import { beginTest, endTest, openTab, verdictOf, whenDone } from './write-tab';
import { BluetoothService } from '../src/services/bluetooth.service';
import { BridgeUsbDevice } from './usb-bridge-port';
import { ConnectService } from '../src/services/connect.service';
import {
    FirstFirmware,
    NewFirmware,
    SimFirmware,
    SimPort,
} from './slcan-devices';
import { frame } from './recording-devices';
import { I18nService } from '../src/i18n/i18n.service';
import { LogService } from '../src/services/log.service';
import { MessageService } from '../src/services/message.service';
import { REMOTE_LEVELS } from '../src/controller/remote-control';
import { RemoteController } from './remote-controller';
import { RemoteService } from '../src/services/remote.service';
import { Problem } from '../src/controller/problem';
import { RECORDED, SimController } from './votol-controller';
import { SerialMethod, SerialService } from '../src/services/serial.service';
import { SerialSource } from '../src/recording/serial-source';
import { settingsFromCan } from '../src/controller/can-block';
import { SlcanAdapter } from '../src/services/slcan-adapter';
import { until, wait } from './helpers';
import { UsbSlcan } from '../src/services/usb-slcan';
import { VotolTalk } from '../src/controller/votol-talk';
import { addBootProgram } from './boot-program';
import { checkFirmware } from '../src/firmware/image';
import { FirmwareService } from '../src/services/firmware.service';
import { inventFirmware } from './firmware-adapter';

Object.assign(globalThis, { __BUILD_DATE__: '', __REVVIA_VERSION__: 'test' });
globalThis.addEventListener ??= () => {};

const adapterTiming = { ...SlcanAdapter.timing };
const talkTiming = VotolTalk.timing;
const usbTiming = { ...UsbSlcan.timing };
// LDGET
const ldgetMessage = () =>
    Uint8Array.from([
        ...[0xc9, 0x14, 0x02, 0x4c, 0x44, 0x47, 0x45, 0x54],
        ...new Array(14).fill(0),
        ...[0x85, 0x0d],
    ]);
beforeEach(() => {
    beginTest();
    Object.assign(SlcanAdapter.timing, { drain: 5, silence: 20, traffic: 2 });
    VotolTalk.timing = { ...talkTiming, quiet: 25, storing: 15 };
});
afterEach(() => {
    endTest();
    Object.assign(SlcanAdapter.timing, adapterTiming);
    VotolTalk.timing = talkTiming;
    Object.assign(UsbSlcan.timing, usbTiming);
});

// The first CANable. can_disable() and can_process() in src/can.c of canable-fw: closing
// drops the 3 frames that it was sending, and it keeps the others.
class OldFirmware extends FirstFirmware {
    override version = 'v1.3-2-ga1b2c3d github.com/normaldotcom/canable-fw.git';
}

// The CAN bus between an adapter and a controller. An adapter keeps its frames until
// somebody confirms them, unless it tries them only once.
class SimBus {
    // What was on the bus, as in slcan
    frames: string[] = [];
    isOn = true;
    wrong: string[] = [];
    controller = new SimController(
        (frames) =>
            setTimeout(() =>
                this._say(...frames.map((x) => frame(0x3fe, ...x)))
            ),
        this.wrong
    );
    private _seen = 0;
    private _wasOpen = false;
    waiting: string[] = [];

    constructor(readonly firmware: SimFirmware) {
        const take = firmware.take.bind(firmware);
        firmware.take = (byte) => {
            take(byte);

            if (byte === 13) {
                this.look();
            }
        };
        const timer = setInterval(() => this._say(frame(0x123, 1, 2)), 1);
        whenDone(() => clearInterval(timer));
    }

    look() {
        const { bus, sent } = this.firmware;
        this.waiting.push(...sent.slice(this._seen));
        this._seen = sent.length;

        if (bus === null) {
            if (!(this.firmware instanceof OldFirmware)) {
                this.waiting = [];
            } else if (this._wasOpen) {
                this.waiting.splice(0, 3);
            }
        } else if (this.isOn) {
            for (const text of this.waiting.splice(0)) {
                this.frames.push(text);
                assert.match(text, /^t3FF8/);
                this.controller.receive([...Buffer.from(text.slice(5), 'hex')]);
            }
        } else if (
            this.firmware instanceof FirstFirmware &&
            !this.firmware.autoRetry
        ) {
            this.waiting = [];
        }

        this._wasOpen = bus !== null;
    }

    private _say(...frames: ReturnType<typeof frame>[]) {
        if (this.isOn) {
            this.look();
            this.firmware.receive(...frames);
        }
    }
}

const setup = (firmware: SimFirmware = new FirstFirmware()) => {
    const bus = new SimBus(firmware);
    const port = new SimPort(firmware);
    const plugged = { chosen: 0, ports: [port] };
    Object.defineProperty(globalThis, 'navigator', {
        configurable: true,
        value: {
            locks: navigator.locks,
            serial: {
                addEventListener: () => {},
                getPorts: async () => plugged.ports,
                requestPort: async () => {
                    plugged.chosen += 1;

                    return plugged.ports[0];
                },
            },
            userAgent: 'test',
        },
    });
    const bluetooth = new BluetoothService();
    bluetooth.timing.retry = 2;
    const hints: (string | null)[] = [];
    bluetooth.hint().subscribe((x) => x !== hints.at(-1) && hints.push(x));
    const service = new ConnectService(
        bluetooth,
        new SerialService(),
        { open: () => {} } as unknown as MessageService,
        { event: () => {} } as unknown as LogService,
        { get: (id: string) => id } as unknown as I18nService
    );
    whenDone(() => bluetooth.disconnect());
    whenDone(() => assert.deepEqual(bus.wrong, []));

    return { bluetooth, bus, firmware, hints, plugged, port, service };
};

// The whole app, until the settings were read
const start = async (firmware?: SimFirmware) => {
    const all = setup(firmware);
    const { bluetooth, service } = all;
    const tab = openTab(navigator.locks, {
        batteryLevel: () => bluetooth.batteryLevel,
        isBridge: () => bluetooth.isBridge,
        prepareWrite: () => bluetooth.prepareWrite(),
        updateFirmware: (image, options) =>
            bluetooth.updateFirmware(image, options),
    });
    Object.assign(tab.controller.timing, {
        bridgeTimeout: 10000,
        liveTimeout: 2000,
        readTimeout: 2000,
        trust: 5000,
    });
    assert.equal(await service.connect(SerialMethod.WEB_SERIAL), true);
    await tab.connect({ ready: { next: () => {} } } as any, bluetooth);
    assert.deepEqual(
        tab.settings.snapshot().controller!.original,
        settingsFromCan(RECORDED)
    );

    return { ...all, tab };
};

const problem = (id: string) => (error: unknown) =>
    error instanceof Problem && error.id === id
        ? true
        : assert.fail(`${id}: ${error}`);

const connectAdapter = async (firmware?: SimFirmware) => {
    const all = setup(firmware);
    const device = new UsbSlcan(all.port as any);
    const logged: string[] = [];
    await device.gatt.connect();
    const adapter = new SlcanAdapter(device, (x) => logged.push(x));
    whenDone(() => adapter.close());
    whenDone(() => device.gatt.disconnect());

    return { ...all, adapter, device, logged };
};

const toSend = (first: number, pause = 0) => ({
    data: [first, 0x55, 0xaa, 0xaa, 0, 0, 0, 0],
    id: 0x3ff,
    pause,
});
const READ = toSend(0x0a);

for (const [name, create] of [
    ['the first firmware of the CANable 2', () => new FirstFirmware()],
    ['CANable 2.5', () => new NewFirmware()],
    ['a CANable 1', () => new OldFirmware()],
] as const) {
    test(`reads, writes and restarts with ${name}`, async () => {
        const { bluetooth, bus, firmware, tab } = await start(create());
        assert.equal(bluetooth.isBridge, true);
        assert.deepEqual(firmware.modes.slice(0, 1), ['normal']);
        tab.settings.setText('polePairs', '17');
        await tab.write.write(tab.plan());
        assert.equal(verdictOf(tab.write), 'stored');
        assert.equal(bus.controller.writes, 1);
        await tab.write.restart();
        assert.equal(bus.controller.restarts, 1);
        await bluetooth.disconnect();
        await until('it is off the bus', () => firmware.bus === null);
    });
}

test('updates the firmware of the controller', async () => {
    SlcanAdapter.timing.frame = 0;
    const { bus, tab } = await start();
    const boot = addBootProgram(bus.controller);
    const firmware = new FirmwareService(tab.controller);
    (firmware as any)._fileService = { saveBackup: () => {} };
    Object.assign(firmware.timing, { checkInterval: 10, restart: 5 });
    const file = inventFirmware();
    await firmware.start(await checkFirmware(new Blob([file])), false);
    const { error, isConfirmed, result } = firmware.snapshot();
    assert.deepEqual([error, isConfirmed, result], [null, true, 'same']);
    assert.ok(Buffer.from(boot.installed!.slice(0, file.length)).equals(file));
});

test('sends no faster than the bus when the adapter can not keep all frames', async () => {
    const { adapter, device } = await connectAdapter();
    await adapter.start(250);
    const times: number[] = [];
    device.command = async () => void times.push(performance.now());
    const send = async (count: number) => {
        times.length = 0;
        await adapter.send(Array(count).fill(READ)).written;

        return times.slice(1).map((x, i) => x - times[i]);
    };
    let asked = 0;
    await adapter.send(Array(129).fill(READ), () => (asked += 1) < 5).written;
    assert.equal(asked, 5, 'it ends when the rest is not wanted');
    const pauses = await send(129);
    assert.equal(pauses.length, 128);
    assert.ok(Math.min(...pauses) > 0.9);
    // A write is short enough, and the controller wants it at once.
    assert.ok(Math.min(...(await send(17))) < 0.9);
});

test('takes the USB ID of the CANable 1', async () => {
    const { port, service } = setup(new OldFirmware());
    port.usbVendorId = 0xad50;
    port.usbProductId = 0x60c4;
    assert.equal(await service.connect(SerialMethod.WEB_SERIAL), true);
    assert.ok(port.written.endsWith('S5\rM0\rA1\rO\r'));
});

test('works with software whose version is unknown', async () => {
    UsbSlcan.timing.answer = 20;
    const firmware = new FirstFirmware();
    firmware.version = 'V1013';
    const { adapter, logged } = await connectAdapter(firmware);
    await adapter.start(250);
    assert.deepEqual(logged, ['CAN adapter: unknown "V1013"']);
});

test('says so when it does not answer', async () => {
    UsbSlcan.timing.answer = 10;
    const { firmware, port, service } = setup();
    port.isDead = true;
    assert.equal(await service.connect(SerialMethod.WEB_SERIAL), false);
    assert.equal(service.snapshot().error, 'problem.cableOpen (REV_6711)');
    assert.equal(firmware.bus, null);
    await until('it is closed', () => !port.isOpen);
});

test('sends nothing before the vehicle is on', async () => {
    const { bus, firmware, hints, service } = setup();
    bus.isOn = false;
    const connecting = service.connect(SerialMethod.WEB_SERIAL);
    await until('the question', () => hints.at(-1) === 'vehicle');
    assert.deepEqual(firmware.sent, []);
    bus.isOn = true;
    assert.equal(await connecting, true);
    assert.equal(hints.at(-1), null);
});

test('gives up when the vehicle stays off', async () => {
    SlcanAdapter.timing.vehicle = 30;
    const { bus, firmware, service } = setup();
    bus.isOn = false;
    assert.equal(await service.connect(SerialMethod.WEB_SERIAL), false);
    assert.equal(service.snapshot().error, 'problem.bridgeSilent (REV_6722)');
    await until('it is off the bus', () => firmware.bus === null);
});

test('sends in order, and reports its own frames before the answer', async () => {
    const { adapter, bus } = await connectAdapter();
    await adapter.start(250);
    const seen: string[] = [];
    adapter.packets.subscribe(({ frames: [x] }) => {
        if (x.id !== 0x123) {
            seen.push(`${x.isOwn ? 'own' : 'other'} ${x.data[0]}`);
        }
    });
    const first = adapter.send([READ]);
    const second = adapter.send([READ]);
    assert.equal(await first.reached, 1);
    await second.written;
    await until('the answers', () => seen.length === 2 + 2 * 17);
    assert.equal(seen[0], 'own 10');
    assert.equal(bus.frames.length, 2);
});

test('reports a frame before the adapter has it', async () => {
    const { adapter, device } = await connectAdapter();
    await adapter.start(250);
    const events: string[] = [];
    adapter.packets.subscribe(
        ({ frames: [x] }) => x.isOwn && events.push('own')
    );
    device.command = async (x) => void events.push(x);
    const long = { data: [1, 0xab], id: 0x80000000 + 0x10261051, pause: 0 };
    await adapter.send([READ, long]).written;
    assert.deepEqual(events, [
        ...['own', 't3FF80A55AAAA00000000'],
        ...['own', 'T10261051201AB'],
    ]);
});

test('short pauses do not wait for a timer, which is slow on a hidden page', async () => {
    const { adapter, device } = await connectAdapter();
    await adapter.start(250);
    device.command = async () => {};
    const { setTimeout: original } = globalThis;
    globalThis.setTimeout = ((run: () => void, ms: number) =>
        original(run, ms + 1000)) as typeof setTimeout;
    const begin = performance.now();

    try {
        await adapter.send([READ, toSend(1, 3), toSend(2, 1)]).written;
    } finally {
        globalThis.setTimeout = original;
    }

    assert.ok(performance.now() - begin < 900);
});

test('waits for enough frames, and not only for one', async () => {
    SlcanAdapter.timing.silence = 1000;
    const { adapter, bus, firmware } = await connectAdapter();
    bus.isOn = false;
    let isDone = false;
    const starting = adapter.start(250).then(() => (isDone = true));
    await until('it is open', () => !!firmware.bus);
    firmware.receive(...Array(49).fill(frame(5)));
    await wait(30);
    assert.equal(isDone, false);
    firmware.receive(frame(5));
    await starting;
});

test('a controller that waits for firmware is enough, when it is alone', async () => {
    SlcanAdapter.timing.silence = 20;
    const { adapter, bus, firmware } = await connectAdapter();
    bus.isOn = false;
    let isDone = false;
    const starting = adapter.start(250).then(() => (isDone = true));
    await until('it is open', () => !!firmware.bus);
    firmware.receive(frame(5), frame(5));
    await wait(40);
    assert.equal(isDone, false);
    firmware.receive(frame(5));
    await starting;
});

test('half a command from another program does no harm', async () => {
    const firmware = new FirstFirmware();
    [...Buffer.from('t3FF80A55')].forEach((x) => firmware.take(x));
    const { adapter } = await connectAdapter(firmware);
    await adapter.start(250);
    assert.deepEqual(firmware.sent, []);
    assert.equal(firmware.speed, 250);
});

test('keeps the pauses', async () => {
    const { adapter, device } = await connectAdapter();
    await adapter.start(250);
    const times: number[] = [];
    device.command = async () => void times.push(performance.now());
    await adapter.send([toSend(1), toSend(2, 3), toSend(3, 8)]).written;
    assert.ok(times[1] - times[0] >= 3);
    assert.ok(times[2] - times[1] >= 8);
});

test('a write that was begun goes out when it disconnects', async () => {
    const { adapter, bus, device } = await connectAdapter();
    await adapter.start(250);
    // As for a write
    const { reached, written } = adapter.send(
        Array.from({ length: 17 }, (_, i) => ({
            ...READ,
            pause: i === 1 ? 3 : 1,
        }))
    );
    await null;
    await adapter.leave();
    device.gatt.disconnect();
    await written;
    assert.equal(await reached, 17);
    assert.equal(bus.frames.length, 17);
    // Nothing new
    const late = adapter.send([READ]);
    await assert.rejects(late.written);
    assert.equal(await late.reached, 0);
});

for (const create of [() => new FirstFirmware(), () => new OldFirmware()]) {
    test(`forgets what nobody confirmed, and then works again: ${create().version}`, async () => {
        Object.assign(SlcanAdapter.timing, { forget: 10, unsent: 30 });
        const { adapter, bus, firmware } = await connectAdapter(create());
        await adapter.start(250);
        bus.isOn = false;
        await wait(5);
        // More questions don't delay it.
        let count = 0;
        const ask = () => {
            count += 1;

            return adapter.send([READ]).written;
        };
        const timer = setInterval(ask, 5);
        await until('it was opened again', () => firmware.modes.length === 2);
        clearInterval(timer);
        await ask();
        await until(
            'it forgot everything',
            () => firmware.sent.length === count && !bus.waiting.length
        );
        bus.isOn = true;
        await wait(10);
        assert.deepEqual(bus.frames, []);
        await adapter.send([READ]).written;
        await until('it was sent', () => bus.frames.length === 1);
    });
}

test('stays open while others are on the bus, also when it always sends', async () => {
    Object.assign(SlcanAdapter.timing, { drain: 40, unsent: 200 });
    const { adapter, firmware } = await connectAdapter();
    await adapter.start(250);
    const timer = setInterval(() => adapter.send([READ]), 10);
    await wait(700);
    clearInterval(timer);
    await wait(250);
    assert.equal(firmware.modes.length, 1);
});

test('connects again when it hangs', async () => {
    Object.assign(SlcanAdapter.timing, { unsent: 20 });
    UsbSlcan.timing.answer = 20;
    const { bluetooth, port } = await start();
    port.isDead = true;
    await until('it notices', () => !bluetooth.isBridge);
    port.isDead = false;
    await until('it is back', () => bluetooth.isBridge);
});

test('connects again by itself after it was plugged in again', async () => {
    const { bluetooth, firmware, plugged, port, service } = setup();
    await service.connect(SerialMethod.WEB_SERIAL);
    plugged.ports = [];
    port.unplug();
    firmware.bus = null;
    await until('it notices', () => !bluetooth.isBridge);
    plugged.ports = [new SimPort(firmware)];
    await until('reading', () => bluetooth.isBridge && !!firmware.bus);
    assert.equal(plugged.chosen, 1);
});

test('says that the cable was lost', async () => {
    const { bluetooth, plugged, port, service } = setup();
    bluetooth.timing.reconnect = 50;
    const lost: unknown[] = [];
    bluetooth.lost().subscribe((x) => lost.push(x));
    await service.connect(SerialMethod.WEB_SERIAL);
    plugged.ports = [];
    port.isBusy = true;
    port.unplug();
    await until('it gives up', () => lost.length > 0);
    problem('cableLost')(lost[0]);
});

test('is not used for a recording and the settings at the same time', async () => {
    const { bluetooth, firmware, plugged, service } = setup(new NewFirmware());
    const source = new SerialSource();
    whenDone(() => source.stop());
    const sink = {
        busErrors() {},
        clock() {},
        damaged() {},
        failed() {},
        frames() {},
        interrupted() {},
        lost() {},
        restarted() {},
        resumed() {},
    };
    await source.start(250, sink);
    assert.equal(await service.connect(SerialMethod.WEB_SERIAL), false);
    assert.equal(service.snapshot().error, 'problem.bridgeRecords (REV_6332)');
    assert.equal(firmware.bus, 'silent');

    // Another one can be used meanwhile.
    const other = new FirstFirmware();
    new SimBus(other);
    plugged.ports.unshift(new SimPort(other));
    assert.equal(await service.connect(SerialMethod.WEB_SERIAL), true);
    await bluetooth.disconnect();
    plugged.ports.shift();

    // Starting while it still closes
    source.stop();

    while ((source as any)._opened) {
        await null;
    }

    await source.start(250, sink);
    await wait(10);
    assert.equal(await service.connect(SerialMethod.WEB_SERIAL), false);

    await source.stop();
    assert.equal(await service.connect(SerialMethod.WEB_SERIAL), true);
    await assert.rejects(source.start(250, sink), problem('bridgeForSettings'));
    assert.equal(firmware.bus, 'normal');
    await bluetooth.disconnect();
    await until('it is closed', () => firmware.bus === null);
});

test('works over WebUSB', async () => {
    const { bluetooth, bus, firmware, port, service } = setup();
    const device = new BridgeUsbDevice(port as any);
    Object.assign(device, { productId: 0x117e, vendorId: 0x16d0 });
    Object.assign(navigator, {
        usb: {
            getDevices: async () => [device],
            requestDevice: async () => device,
        },
    });
    assert.equal(await service.connect(SerialMethod.WEB_USB), true);
    await bluetooth.sendBytes(ldgetMessage());
    await until('the question', () => bus.controller.asked.length > 0);
    await bluetooth.disconnect();
    await until('it is off the bus', () => firmware.bus === null);
});

// What an adapter needs for VotolConnection, without a bus
class FakeAdapter implements CanAdapter {
    readonly packets = new Subject<CanPacket>();
    readonly hint = new BehaviorSubject<BridgeHint | null>(null);
    private _abort = new AbortController();

    get signal() {
        return this._abort.signal;
    }

    async checkSend() {}

    close() {
        this._abort.abort(new Error('closed'));
        this.hint.next(null);
    }

    hearAll() {}

    async leave() {}

    hear(...frames: CanFrame[]) {
        this.packets.next({ frames, lost: 0, received: 0 });
    }

    send(frames: readonly FrameToSend[]) {
        frames.forEach(({ data, id }) =>
            this.hear({ ...frame(id, ...data), isOwn: true })
        );

        return {
            reached: Promise.resolve(frames.length),
            written: Promise.resolve(),
        };
    }

    async start() {}
}

test('a late answer does not hide that the bus failed', async () => {
    const adapter = new FakeAdapter();
    const received: unknown[] = [];
    const connection = new VotolConnection(
        adapter,
        (x) => received.push(x),
        () => {}
    );
    whenDone(() => connection.close());
    const answer = async () => {
        received.length = 0;
        await connection.send(ldgetMessage());
        const sum = READ_ANSWER;

        for (let i = 0; i < sum.length; i += 8) {
            adapter.hear(frame(0x3fe, ...sum.slice(i, i + 8)));
        }

        await until('the answer', () => received.length > 0);
    };
    adapter.hint.next('otherAdapter');
    await answer();
    assert.equal(adapter.hint.value, null);
    await wait(30);
    adapter.hint.next('busFailed');
    await answer();
    assert.equal(adapter.hint.value, 'busFailed');
});

test('keeps nothing for the next connection', async () => {
    SlcanAdapter.timing.forget = 10;
    const firmware = new OldFirmware();
    const { adapter, bus, device } = await connectAdapter(firmware);
    await adapter.start(250);
    bus.isOn = false;
    await wait(5);
    await adapter.send(Array(17).fill(READ)).written;
    await adapter.leave();
    await until('it is as before', () => firmware.autoRetry);
    device.gatt.disconnect();
    await device.gatt.connect();
    bus.isOn = true;
    const next = new SlcanAdapter(device, () => {});
    whenDone(() => next.close());
    await next.start(250);
    assert.deepEqual(bus.frames, []);
});

test('leaves the next connection alone', async () => {
    Object.assign(SlcanAdapter.timing, { forget: 400, unsent: 10 });
    const { adapter, bus, device, firmware } = await connectAdapter();
    await adapter.start(250);
    bus.isOn = false;
    await wait(5);
    await adapter.send([READ]).written;
    await until('it forgets', () => firmware.modes.length === 2);
    adapter.close();
    device.gatt.disconnect();
    await device.gatt.connect();
    bus.isOn = true;
    const next = new SlcanAdapter(device, () => {});
    whenDone(() => next.close());
    await next.start(250);
    const { length } = firmware.modes;
    await wait(600);
    assert.equal(firmware.modes.length, length);
    assert.equal(firmware.bus, 'normal');
});

test('notices that the bus died right after a message', async () => {
    Object.assign(SlcanAdapter.timing, { drain: 20, forget: 10, unsent: 40 });
    const { adapter, bus, firmware } = await connectAdapter();
    await adapter.start(250);
    const { written } = adapter.send([READ]);
    await written;
    firmware.receive(frame(5));
    bus.isOn = false;
    await until('it was opened again', () => firmware.modes.length >= 3);
});

test('ends the connection when the adapter takes nothing more', async () => {
    UsbSlcan.timing.write = 20;
    UsbSlcan.timing.close = 20;
    const { bluetooth, port, service } = setup();
    bluetooth.timing.reconnect = 50;
    assert.equal(await service.connect(SerialMethod.WEB_SERIAL), true);
    port.isStuck = true;
    bluetooth.sendBytes(ldgetMessage()).catch(() => {});
    await until('it notices', () => !bluetooth.isBridge);
    await bluetooth.disconnect();
    port.isStuck = false;
    await until('it is closed', () => !port.isOpen);
    assert.equal(await service.connect(SerialMethod.WEB_SERIAL), true);
});

test('gives everything on the bus the time of this computer, for a ride', async () => {
    const { adapter, bus } = await connectAdapter();
    const packets: CanPacket[] = [];
    await adapter.start(250);
    const begin = Date.now() * 1000;
    adapter.packets.subscribe((x) => packets.push(x));
    await adapter.send([READ]).written;
    await until('others are heard', () =>
        packets.some(({ frames: [x] }) => !x.isOwn)
    );
    assert.ok(packets.some(({ frames: [x] }) => x.isOwn));

    for (const { frames, lost, received } of packets) {
        assert.equal(frames[0].time, received);
        assert.ok(Math.abs(received - begin) < 5e6);
        assert.equal(lost, 0);
    }

    assert.ok(bus.isOn);
});

test('remote control: after the vehicle was turned off, no old message is left', async () => {
    Object.assign(SlcanAdapter.timing, { drain: 50, forget: 20, unsent: 600 });
    VotolTalk.timing = { ...talkTiming, storing: 15 };
    const { bus, tab } = await start();
    tab.controller.timing.writeTimeout = 2000;
    const motor = new RemoteController();
    motor.settings.splice(0, 119, ...settingsFromCan(RECORDED));
    bus.controller.motor = motor;
    bus.controller.unfinishedTime = 500;
    const remote = new RemoteService(tab.controller);
    const done = remote.start(REMOTE_LEVELS[1]);
    await until('ready', () => remote.snapshot().phase === 'ready');
    remote.press('forward');
    await until('it turns', () => motor.rpm > 5);
    bus.isOn = false;
    await until('it stops', () => remote.snapshot().phase === 'stopping');
    const { length } = motor.received;
    // At most the one that nobody answered
    assert.ok(
        bus.waiting.filter((x) => x.startsWith('t3FF80955AAAA0055')).length < 2
    );
    await wait(1200);
    bus.isOn = true;
    await done;
    assert.equal(remote.snapshot().reason?.id, 'answer');
    assert.ok(motor.received.slice(length).every((x) => !x.isRemote));
    assert.deepEqual(motor.wrong, []);
});
