import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { BluetoothSource } from '../src/recording/bluetooth-source';
import { CanFrame, EXTENDED } from '../src/recording/frames';
import { frame, SimAdapter, SimUsb } from './recording-devices';
import { Problem } from '../src/controller/problem';
import { RecordingSource, SourceSink } from '../src/recording/source';
import { until, wait } from './helpers';
import { UsbSource } from '../src/recording/usb-source';

const running: RecordingSource[] = [];
afterEach(async () => {
    for (const source of running.splice(0)) {
        await source.stop();
    }
});

const setNavigator = (values: object) =>
    Object.defineProperty(globalThis, 'navigator', {
        configurable: true,
        value: values,
    });

// Writes down what a source says
const record = () => {
    const events: string[] = [];
    const frames: CanFrame[] = [];
    const clocks: { device: number; received: number; sent?: number }[] = [];
    const failures: Error[] = [];
    const sink: SourceSink = {
        busErrors: (count) => events.push(`errors ${count}`),
        clock: (device, received, sent) =>
            clocks.push({ device, received, sent }),
        damaged: () => events.push('damaged'),
        failed: (error) => {
            events.push('failed');
            failures.push(error);
        },
        frames: (more) => {
            events.push(...more.map((x) => `${x.id}`));
            // Before the memory is used for something else
            frames.push(...more.map((x) => ({ ...x, data: x.data.slice() })));
        },
        interrupted: () => events.push('interrupted'),
        lost: (count) => events.push(`lost ${count}`),
        restarted: () => events.push('restarted'),
        resumed: () => events.push('resumed'),
    };

    return { clocks, events, failures, frames, sink };
};

const problem = (id: string) => (error: unknown) =>
    error instanceof Problem && error.id === id
        ? true
        : assert.fail(`${id}: ${error}`);

const bluetooth = (adapter = new SimAdapter()) => {
    const requests: any[] = [];
    setNavigator({
        bluetooth: {
            requestDevice: async (options: any) => {
                requests.push(options);

                return adapter;
            },
        },
    });
    const source = new BluetoothSource();
    Object.assign(source.timing, {
        answer: 100,
        connect: 200,
        measure: 20,
        pairing: 300,
        retry: 5,
        settings: 30,
    });
    running.push(source);

    return { adapter, requests, source, ...record() };
};

test('the adapter records over Bluetooth', async () => {
    const { adapter, clocks, events, frames, requests, sink, source } =
        bluetooth();
    adapter.lostEarly = 5;
    adapter.busErrors = 6;
    adapter.unpaired = 2;
    // These were on the bus before.
    adapter.receive([frame(1)]);
    assert.equal(source.supported(), true);
    assert.equal(
        await source.start(250, sink),
        'Bluetooth adapter, firmware 1.0.0'
    );
    assert.deepEqual(requests[0].filters, [{ name: 'BLE Adapter' }]);
    adapter.receive([frame(2, 1, 2), frame(EXTENDED + 3)]);
    assert.deepEqual(events, ['2', `${EXTENDED + 3}`]);
    assert.deepEqual([...frames[0].data], [1, 2]);
    // The speed and the filter were right already.
    assert.deepEqual(adapter.commands.slice(0, 2), [[1], [3, 0]]);
    await until('it asked for the clock', () => clocks.some((x) => x.sent));

    for (const { device, received, sent } of clocks.filter((x) => x.sent)) {
        const host = Date.now() * 1000 - (adapter.time - device);
        assert.ok(sent! <= host + 50000 && received >= host - 50000);
    }

    adapter.receive([frame(4)], 1);
    adapter.receive([frame(5)], 1);
    adapter.receive([frame(6)]);
    adapter.sendRaw(new DataView(new ArrayBuffer(5)));
    adapter.lostEarly = 8;
    adapter.busErrors = 9;
    adapter.sendStatus();
    adapter.sendStatus();
    assert.deepEqual(events.slice(2), [
        'lost 2',
        '6',
        'damaged',
        'errors 3',
        'lost 3',
    ]);
    await source.stop();
    assert.deepEqual(adapter.commands.at(-1), [4]);
    assert.equal(adapter.gatt.connected, false);
    assert.equal(events.includes('interrupted'), false);

    // It remembers the adapter.
    await source.start(500, sink);
    assert.equal(requests.length, 1);
    assert.equal(adapter.bitRate, 500);
});

test('the adapter gets other settings only when needed', async () => {
    const { adapter, sink, source } = bluetooth();
    adapter.filtered = true;
    await source.start(1000, sink);
    assert.deepEqual(adapter.commands.slice(0, 4), [
        [1],
        [2, 0xe8, 3],
        [7],
        [3, 0],
    ]);
    // Never anything that could send
    assert.ok(adapter.commands.every(([x]) => [1, 2, 3, 4, 7].includes(x)));
});

test('nothing is recorded with an adapter that is not right', async () => {
    const attempt = async (id: string, change: (x: SimAdapter) => void) => {
        const { adapter, events, sink, source } = bluetooth();
        change(adapter);
        await assert.rejects(source.start(250, sink), problem(id));
        assert.equal(adapter.gatt.connected, false, id);
        assert.deepEqual(events, [], id);
        assert.ok(!adapter.commands.some(([x]) => x === 3), id);
    };
    await attempt('notListening', (x) => (x.sending = true));
    await attempt('adapterSettings', (x) => (x.running = false));
    await attempt('adapterSettings', (x) => {
        x.bitRate = 125;
        x.isDeaf = true;
    });
    await attempt('adapterSettings', (x) => (x.mtuTooSmall = true));
    await attempt('adapterSettings', (x) => {
        x.filtered = true;
        x.isDeaf = true;
    });
    await attempt('adapterSettings', (x) => (x.result = 2));
    await attempt('notRecordingAdapter', (x) => (x.isOther = true));
    await attempt('adapterFormat', (x) => {
        x.status = () => new DataView(new ArrayBuffer(43));
    });
    await attempt('notPaired', (x) => (x.unpaired = 1e9));
    await attempt('bluetoothUnreachable', (x) => (x.failures = 1));
});

test('it does not confuse closing the list with a problem', async () => {
    const { requests, sink, source } = bluetooth();
    const answer = (message: string) => {
        (navigator as any).bluetooth.requestDevice = async () => {
            requests.push(1);
            throw new DOMException(message, 'NotFoundError');
        };
    };
    answer('User cancelled the requestDevice() chooser.');
    assert.equal(await source.start(250, sink), null);
    answer('Bluetooth adapter not available.');
    await assert.rejects(
        source.start(250, sink),
        problem('bluetoothUnavailable')
    );
});

test('after a failure, the user can choose another adapter', async () => {
    const { adapter, requests, sink, source } = bluetooth();
    adapter.failures = 1;
    await assert.rejects(source.start(250, sink));
    await source.start(250, sink);
    assert.equal(requests.length, 2);
});

test('a drop while it is starting is not an interruption', async () => {
    for (const command of [1, 3]) {
        const { adapter, events, sink, source } = bluetooth();
        adapter.dropsAt = command;
        await assert.rejects(
            source.start(250, sink),
            problem('bluetoothUnreachable')
        );
        await wait(30);
        assert.deepEqual(events, []);
        assert.equal(adapter.connects, 1);
    }
});

test('a question only counts for the next status', async () => {
    const { adapter, clocks, sink, source } = bluetooth();
    source.timing.measure = 500;
    await source.start(250, sink);
    await wait(20);
    clocks.splice(0);
    adapter.sendStatus();
    adapter.sendStatus();
    assert.deepEqual(
        clocks.map((x) => x.sent),
        [undefined, undefined]
    );
});

test('it gets missed frames after an interruption, once', async () => {
    const { adapter, events, sink, source } = bluetooth();
    await source.start(250, sink);
    adapter.receive([frame(1)]);
    adapter.receive([frame(2)]);
    adapter.failures = 2;
    adapter.drop();
    adapter.receive([frame(3)]);
    adapter.receive([frame(4)]);
    await until('it is back', () => events.includes('resumed'));
    adapter.receive([frame(5)]);
    assert.deepEqual(
        events.filter((x) => x !== 'resumed'),
        ['1', '2', 'interrupted', '3', '4', '5']
    );

    // Again, now that old frames came last
    adapter.drop();
    await until('it is back again', () => events.at(-1) === 'resumed');
    assert.equal(events.includes('restarted'), false);
    assert.equal(events.filter((x) => /^lost/.test(x)).length, 0);
});

test('it notices what the memory of the adapter did not keep', async () => {
    const { adapter, events, sink, source } = bluetooth();
    await source.start(250, sink);
    adapter.receive([frame(1)]);
    adapter.drop();

    for (let i = 0; i < 4100; i += 1) {
        adapter.receive([frame(2)]);
    }

    await until('it is back', () => events.includes('resumed'));
    assert.equal(events[2], 'lost 4');
    assert.equal(events.filter((x) => x === '2').length, 4096);
});

test('it notices when the adapter started again', async () => {
    const { adapter, clocks, events, sink, source } = bluetooth();
    await source.start(500, sink);
    adapter.busErrors = 2;
    adapter.receive([frame(1), frame(2)]);
    adapter.sendStatus();
    adapter.restart();
    adapter.lostEarly = 1;
    adapter.receive([frame(3)]);
    clocks.splice(0);
    await until('it is back', () => events.includes('resumed'));
    assert.deepEqual(
        events.filter((x) => x !== 'resumed'),
        ['1', '2', 'errors 2', 'interrupted', 'restarted', 'lost 1', '3']
    );
    // It always starts with 250.
    assert.equal(adapter.bitRate, 500);
    assert.ok(clocks[0].device < 3e6);
});

test('it never continues with an adapter that may send', async () => {
    const { adapter, events, failures, sink, source } = bluetooth();
    await source.start(250, sink);
    adapter.sending = true;
    adapter.sendStatus();
    assert.deepEqual(events, ['failed']);
    assert.ok(problem('notListening')(failures[0]));

    const second = bluetooth();
    await second.source.start(250, second.sink);
    second.adapter.sending = true;
    second.adapter.drop();
    await until('it gave up', () => second.events.includes('failed'));
    assert.deepEqual(second.events, ['interrupted', 'failed']);
});

test('stopping ends connecting and reconnecting', async () => {
    const { adapter, events, sink, source } = bluetooth();
    adapter.unpaired = 1e9;
    const started = source.start(250, sink);
    await wait(15);
    await source.stop();
    assert.equal(await started, null);
    adapter.unpaired = 0;
    await source.start(250, sink);
    adapter.failures = 1e9;
    adapter.drop();
    await wait(20);
    await source.stop();
    const { connects } = adapter;
    await wait(30);
    assert.equal(adapter.connects, connects);
    assert.deepEqual(events, ['interrupted']);
});

const usb = (device = new SimUsb()) => {
    const requests: any[] = [];
    const bus = new EventTarget();
    setNavigator({
        usb: Object.assign(bus, {
            requestDevice: async (options: any) => {
                requests.push(options);

                return device;
            },
        }),
    });
    const source = new UsbSource();
    source.timing.measure = 10;
    running.push(source);

    return { bus, device, requests, source, ...record() };
};

test('the USB adapter records, and only listens', async () => {
    const { clocks, device, events, frames, sink, source } = usb();
    // Its clock starts over soon.
    device.offset = 2 ** 32 - 30000;
    assert.match(
        (await source.start(250, sink))!,
        /^CAN adapter USB 1d50:606f, gs_usb protocol, times from the adapter, sample point 87.5 %, /
    );
    assert.equal(device.reads, 30);
    const modes = device.messages.filter(([x]) => x === 2);
    assert.deepEqual(modes, [
        [2, 0, 0, 0],
        [2, 0, 1, 0b10001],
    ]);
    const requests = device.messages.map(([x]) => x);
    assert.deepEqual(requests.slice(0, 5), [0, 4, 2, 1, 2]);
    assert.deepEqual(device.messages[0], [0, 1, 0xbeef]);
    assert.deepEqual(device.messages[3], [1, 0, 6, 7, 2, 1, 12]);

    for (let i = 0; i < 100; i += 1) {
        device.receive(frame(i, i));
    }

    await wait(60);
    device.receive(frame(100, 100));
    await until('all arrived', () => frames.length === 101);
    assert.deepEqual(
        frames.map((x) => [x.id, x.data[0]]),
        Array.from({ length: 101 }, (_unused, i) => [i, i])
    );
    assert.equal(device.reads, 30);
    const passed = frames[100].time - frames[0].time;
    assert.ok(passed > 55000 && passed < 500000, `${passed}`);
    assert.ok(clocks.length > 2 && clocks.every((x) => x.sent! < x.received));
    // An empty packet, an echo, an error, a loss and a damaged one
    device.receiveRaw(new DataView(new ArrayBuffer(0)));
    device.receive(frame(200), 0, 5);
    device.receive(frame(0x20000000));
    device.receive(frame(201), 1);
    device.receiveRaw(new DataView(new ArrayBuffer(3)));
    await until('the last', () => events.includes('damaged'));
    assert.deepEqual(events.slice(101), [
        'errors 1',
        'lost null',
        '201',
        'damaged',
    ]);
    await source.stop();
    assert.deepEqual(device.messages.at(-1), [2, 0, 0, 0]);
    assert.equal(device.opened, false);
    await wait(20);
    assert.equal(events.includes('failed'), false);
});

test('the USB adapter works without a clock', async () => {
    const { clocks, device, frames, sink, source } = usb();
    device.features = 1;
    assert.match(
        (await source.start(500, sink))!,
        /times from when frames arrived/
    );
    device.receive(frame(5, 1));
    await until('it arrived', () => frames.length === 1);
    assert.ok(Math.abs(frames[0].time - Date.now() * 1000) < 1e6);
    await wait(15);
    assert.deepEqual(clocks, []);
});

test('says why the USB adapter can not be used', async () => {
    const attempt = async (id: string, change: (x: SimUsb) => void) => {
        const { device, requests, sink, source } = usb();
        change(device);
        await assert.rejects(source.start(250, sink), problem(id));
        assert.equal(device.opened, false, id);
        // It was never switched on.
        assert.ok(
            !device.messages.some(([request, , on]) => request === 2 && on),
            id
        );
        await assert.rejects(source.start(250, sink));
        assert.equal(requests.length, 2, 'can choose another');
    };
    await attempt('usbAccess', (x) => (x.canOpen = false));
    await attempt('usbBusy', (x) => (x.canClaim = false));
    await attempt('usbNotSilent', (x) => (x.features = 0b110010));
    await attempt('usbBitRate', (x) => (x.clock = 1234567));
    await attempt('usbUnknown', (x) => {
        x.config = { interfaces: [] };
    });
});

test('says when the USB adapter was unplugged', async () => {
    const { bus, device, events, failures, requests, sink, source } = usb();
    await source.start(250, sink);
    device.unplug();
    bus.dispatchEvent(Object.assign(new Event('disconnect'), { device }));
    await until('it noticed', () => events.includes('failed'));
    assert.deepEqual(events, ['failed']);
    assert.ok(problem('usbLost')(failures[0]));
    await source.stop();
    await source.start(250, sink);
    assert.equal(requests.length, 2);
});

test('a loss that the USB adapter reports, and an endpoint that fails', async () => {
    const { device, events, sink, source } = usb();
    await source.start(250, sink);
    // CAN_ERR_CRTL with CAN_ERR_CRTL_RX_OVERFLOW
    device.receive(frame(0x20000004, 0, 1, 0, 0, 0, 0, 0, 0));
    await until('the loss', () => events.length === 1);
    assert.deepEqual(events, ['lost null']);
    device.receiveRaw(new DataView(new ArrayBuffer(0)), 'stall');
    await until('it ended', () => events.includes('failed'));
    assert.deepEqual(events, ['lost null', 'failed']);
});

test('closing the list of USB devices is no problem', async () => {
    const { sink, source } = usb();
    (navigator as any).usb.requestDevice = async () => {
        throw new DOMException('No device selected.', 'NotFoundError');
    };
    assert.equal(await source.start(250, sink), null);
});
