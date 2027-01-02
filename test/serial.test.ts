import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { ControllerService } from '../src/services/controller.service';
import { di } from 'fudgel';
import { LogService } from '../src/services/log.service';
import { MessageService, MessageState } from '../src/services/message.service';
import { problemText } from '../src/controller/problem';
import { until } from './helpers';
import { setImmediate as settle } from 'node:timers/promises';
import {
    SerialMethod,
    SerialService,
    SerialState,
} from '../src/services/serial.service';

const events: string[] = [];
di(LogService)
    .events()
    .subscribe((message) => events.push(message));
beforeEach(() => void events.splice(0));

class Port extends EventTarget {
    closed = 0;
    controller!: ReadableStreamDefaultController<Uint8Array>;
    readable: ReadableStream<Uint8Array> | null = null;
    writable: WritableStream<Uint8Array> | null = null;
    writes: Uint8Array[] = [];

    getInfo() {
        return { usbProductId: 0x55d8, usbVendorId: 0x1a86 };
    }

    async open() {
        this.readable = new ReadableStream({
            start: (controller) => void (this.controller = controller),
        });
        this.writable = new WritableStream({
            write: (chunk) => void this.writes.push(chunk),
        });
    }

    // Like the browser, refuses to close while a stream is locked.
    async close() {
        if (this.readable?.locked || this.writable?.locked) {
            throw new TypeError('Cannot close a locked port');
        }

        this.readable = null;
        this.writable = null;
        this.closed += 1;
    }
}

const setup = () => {
    const port = new Port();
    const listeners: Record<string, (event: any) => void> = {};
    Object.defineProperty(globalThis, 'navigator', {
        configurable: true,
        value: {
            serial: {
                addEventListener: (name: string, fn: (event: any) => void) =>
                    (listeners[name] = fn),
                requestPort: async () => port,
            },
        },
    });
    const service = new SerialService();
    const lost: string[] = [];
    const received: number[][] = [];
    const states: SerialState[] = [];
    let ready = false;
    service.lost().subscribe((error) => lost.push(error.message));
    service.receive().subscribe((bytes) => received.push([...bytes]));
    service.state().subscribe((state) => states.push(state));
    service.ready().subscribe((value) => (ready = value));

    return {
        listeners,
        lost,
        port,
        ready: () => ready,
        received,
        service,
        states,
    };
};

test('is connected and ready after the port opens', async () => {
    const { port, ready, received, service, states } = setup();
    await service.connect();
    assert.equal(states.at(-1), SerialState.CONNECTED);
    assert.equal(ready(), true);
    port.controller.enqueue(Uint8Array.of(1, 2));
    await settle();
    assert.deepEqual(received, [[1, 2]]);
    await service.sendBytes(Uint8Array.of(3));
    assert.equal(port.writes.length, 1);
    await service.disconnect();
});

test('disconnect closes the port and allows connecting again', async () => {
    const { port, ready, service, states } = setup();
    await service.connect();
    await service.disconnect();
    assert.equal(port.closed, 1);
    assert.equal(states.at(-1), SerialState.CLOSED);
    assert.equal(ready(), false);
    await service.connect();
    assert.equal(states.at(-1), SerialState.CONNECTED);
    await service.disconnect();
});

test('unplugging this adapter disconnects, others are ignored', async () => {
    const { listeners, lost, port, ready, service, states } = setup();
    listeners.connect({ target: port });
    assert.equal(states.at(-1), SerialState.CLOSED);
    await service.connect();
    listeners.disconnect({ target: new Port() });
    await settle();
    assert.equal(ready(), true);
    port.controller.error(new Error('device lost'));
    port.readable = null;
    listeners.disconnect({ target: port });
    await settle();
    assert.equal(states.at(-1), SerialState.CLOSED);
    assert.equal(lost.length, 1);
});

test('disconnecting on purpose is not a lost connection', async () => {
    const { lost, service } = setup();
    await service.connect();
    await service.disconnect();
    assert.deepEqual(lost, []);
});

test('nothing can be sent while the port closes', async () => {
    const { port, service, states } = setup();
    let closePort = () => {};
    port.close = () => new Promise<void>((resolve) => (closePort = resolve));
    await service.connect();
    const messages = new MessageService();
    messages.open(service);
    let state!: MessageState;
    messages.state().subscribe((x) => (state = x));
    service.disconnect();
    assert.equal(state, MessageState.CLOSED);
    assert.equal(states.at(-1), SerialState.CLOSING);
    await settle();
    await assert.rejects(service.connect(), /REV_8514/);
    closePort();
    await settle();
    assert.equal(states.at(-1), SerialState.CLOSED);
});

test('a port that never closes does not block the next connection', async () => {
    const { port, service, states } = setup();
    service.timing.close = 5;
    port.close = () => new Promise(() => {});
    await service.connect();
    await service.disconnect();
    assert.equal(states.at(-1), SerialState.CLOSED);
    assert.match(events.join('\n'), /REV_8515/);
});

test('closing the list of ports is not a problem', async () => {
    for (const setupMethod of [setup, setupUsb]) {
        const { service, states } = setupMethod();
        const cancel = async () => {
            throw new DOMException(
                'No port selected by the user.',
                'NotFoundError'
            );
        };
        (navigator as any).serial.requestPort = cancel;

        if ((navigator as any).usb) {
            (navigator as any).usb.requestDevice = cancel;
        }

        assert.equal(await service.connect(), false);
        assert.deepEqual(states.slice(-2), [
            SerialState.PENDING,
            SerialState.CLOSED,
        ]);
    }
});

test('problems with opening are explained', async () => {
    const { port, service, states } = setup();
    const { open } = port;
    port.open = async () => {
        throw new DOMException('Failed to open serial port.', 'NetworkError');
    };
    const explain = async () => {
        try {
            await service.connect();
        } catch (error) {
            return problemText(error, (id) => id);
        }

        return 'no problem';
    };
    assert.equal(await explain(), 'problem.cableOpen (REV_8518)');
    (navigator as any).serial.requestPort = async () => {
        throw new DOMException('no', 'SecurityError');
    };
    assert.equal(await explain(), 'problem.blocked (REV_8519)');
    (navigator as any).serial.requestPort = async () => port;
    // It opens after giving up, and must not stay open.
    service.timing.open = 5;
    let finish = () => {};
    port.open = () =>
        new Promise<void>((resolve) => (finish = resolve)).then(() =>
            open.call(port)
        );
    assert.equal(await explain(), 'problem.cableOpen (REV_8517)');
    assert.equal(states.at(-1), SerialState.CLOSED);
    finish();
    await settle();
    assert.equal(port.closed, 1);
});

test('connecting can be cancelled while the port opens', async () => {
    const { port, service, states } = setup();
    const { open } = port;
    let finish = () => {};
    port.open = () =>
        new Promise<void>((resolve) => (finish = resolve)).then(() =>
            open.call(port)
        );
    const connecting = service.connect();
    await settle();
    await service.disconnect();
    assert.equal(states.at(-1), SerialState.CLOSED);
    finish();
    assert.equal(await connecting, false);
    assert.equal(port.closed, 1);
    assert.equal(states.at(-1), SerialState.CLOSED);
});

test('sending without a port fails', async () => {
    const { service } = setup();
    await assert.rejects(service.sendBytes(Uint8Array.of(1)), /REV_6127/);
});

const iface = (
    interfaceNumber: number,
    interfaceClass: number,
    endpoints: object[] = []
) => ({
    alternates: [{ endpoints, interfaceClass }],
    interfaceNumber,
});

class Device {
    calls: any[] = [];
    configuration: any = {
        interfaces: [
            iface(0, 2),
            iface(1, 10, [
                { direction: 'out', endpointNumber: 3, type: 'bulk' },
                { direction: 'in', endpointNumber: 2, type: 'bulk' },
            ]),
        ],
    };
    productId = 0x55d8;
    productName = 'Cable';
    reads: PromiseWithResolvers<any>[] = [];
    status = 'ok';
    vendorId = 0x1a86;

    async open() {
        this.calls.push(['open']);
    }

    // Like the browser, closing ends any waiting read.
    async close() {
        this.calls.push(['close']);
        this.reads
            .splice(0)
            .forEach((read) => read.reject(new Error('closed')));
    }

    async claimInterface(number: number) {
        this.calls.push(['claim', number]);
    }

    async controlTransferOut(setup: any, data?: ArrayBuffer) {
        this.calls.push([
            'control',
            setup.request,
            setup.value,
            setup.index,
            [...new Uint8Array(data || new ArrayBuffer(0))],
        ]);

        return { status: this.status };
    }

    async transferOut(endpoint: number, data: Uint8Array) {
        this.calls.push(['out', endpoint, [...data]]);

        return { status: this.status };
    }

    transferIn(endpoint: number) {
        assert.equal(endpoint, 2);
        const read = Promise.withResolvers<any>();
        this.reads.push(read);

        return read.promise;
    }

    receive(...bytes: number[]) {
        this.reads.shift()!.resolve({
            data: new DataView(Uint8Array.from(bytes).buffer),
            status: 'ok',
        });
    }
}

const setupUsb = (userAgent = 'Linux; Android 10; K') => {
    const device = new Device();
    const listeners: Record<string, (event: any) => void> = {};
    Object.defineProperty(globalThis, 'navigator', {
        configurable: true,
        value: {
            serial: {
                addEventListener: () => {},
                requestPort: async () => new Port(),
            },
            usb: {
                addEventListener: (name: string, fn: (event: any) => void) =>
                    (listeners[name] = fn),
                requestDevice: async () => device,
            },
            userAgent,
        },
    });
    const service = new SerialService();
    const lost: string[] = [];
    const received: number[][] = [];
    const states: SerialState[] = [];
    service.lost().subscribe((error) => lost.push(error.message));
    service.receive().subscribe((bytes) => received.push([...bytes]));
    service.state().subscribe((state) => states.push(state));

    return { device, listeners, lost, received, service, states };
};

test('Android sets up the cable over WebUSB, then reads and writes', async () => {
    const { device, received, service } = setupUsb();
    await service.connect();
    assert.deepEqual(device.calls, [
        ['open'],
        ['claim', 0],
        ['claim', 1],
        // 115200 is 0x1c200, sent lowest byte first.
        ['control', 0x20, 0, 0, [0x00, 0xc2, 0x01, 0, 0, 0, 8]],
        ['control', 0x22, 3, 0, []],
    ]);
    assert.deepEqual(events.slice(1, -2), [
        'USB device chosen: USB 1a86:55d8, "" "Cable", interface 0 class 2 (), interface 1 class 10 (bulk out 3, bulk in 2)',
        'Opening serial port',
        'Opening the USB device',
        'Claiming interface 0',
        'Claiming interface 1',
        'Setting the speed to 115200',
        'Turning on DTR and RTS',
        'Serial port opened',
    ]);
    device.receive();
    await settle();
    device.receive(1, 2);
    await settle();
    assert.deepEqual(received, [[1, 2]]);
    await service.sendBytes(Uint8Array.of(9));
    assert.deepEqual(device.calls.at(-1), ['out', 3, [9]]);
    await service.disconnect();
});

test('a WebUSB cable can be closed while reading, then reopened', async () => {
    const { device, service, states } = setupUsb();
    await service.connect();
    await service.disconnect();
    assert.equal(device.calls.at(-1)[0], 'close');
    assert.equal(states.at(-1), SerialState.CLOSED);
    await service.connect();
    assert.equal(states.at(-1), SerialState.CONNECTED);
    await service.disconnect();
});

test('unplugging the WebUSB cable disconnects, others are ignored', async () => {
    const { device, listeners, service, states } = setupUsb();
    await service.connect();
    listeners.disconnect({ device: new Device() });
    await settle();
    assert.equal(states.at(-1), SerialState.CONNECTED);
    device.reads.shift()!.reject(new Error('device lost'));
    await settle();
    listeners.disconnect({ device });
    await settle();
    assert.equal(states.at(-1), SerialState.CLOSED);
});

test('a read error on a plugged in cable ends the connection', async () => {
    for (const end of ['stall', 'babble', 'reject']) {
        const { device, lost, service, states } = setupUsb();
        await service.connect();
        const read = device.reads.shift()!;

        if (end === 'reject') {
            read.reject(new Error('transfer error'));
        } else {
            read.resolve({ status: end });
        }

        await settle();
        await settle();
        assert.equal(states.at(-1), SerialState.CLOSED, end);
        assert.equal(device.calls.at(-1)[0], 'close');
        assert.deepEqual(lost.length, 1);
        assert.match(lost[0], /REV_8520/);
        // And it can be used again.
        await service.connect();
        assert.equal(states.at(-1), SerialState.CONNECTED);
        await service.disconnect();
    }
});

test('an unsupported USB chip is named and released', async () => {
    const { device, service, states } = setupUsb();
    device.configuration.interfaces = [iface(0, 255)];
    await assert.rejects(service.connect(), /REV_3318.*1a86:55d8.*class 255/);
    assert.equal(device.calls.at(-1)[0], 'close');
    assert.equal(states.at(-1), SerialState.CLOSED);
});

test('a refused setup or write is an error', async () => {
    const { device, service } = setupUsb();
    device.status = 'stall';
    await assert.rejects(
        service.connect(),
        /REV_3322 Setting the speed to 115200 failed.*REV_3320.*stall/
    );
    device.status = 'ok';
    await service.connect();
    device.status = 'stall';
    await assert.rejects(service.sendBytes(Uint8Array.of(1)), /REV_3319/);
    await service.disconnect();
});

test('computers keep using Web Serial', async () => {
    const { device, service } = setupUsb('X11; Linux x86_64');
    await service.connect();
    assert.ok(events.includes('Web Serial port chosen: USB 1a86:55d8'));
    assert.deepEqual(device.calls, []);
    await service.disconnect();
});

test('either method can be used, and either cable can be unplugged', async () => {
    const { device, listeners, service, states } =
        setupUsb('X11; Linux x86_64');
    assert.deepEqual(service.methods(), [
        SerialMethod.WEB_SERIAL,
        SerialMethod.WEB_USB,
    ]);
    await service.connect(SerialMethod.WEB_USB);
    assert.equal(states.at(-1), SerialState.CONNECTED);
    assert.deepEqual(device.calls[0], ['open']);
    assert.equal(service.isBlueAdapter(), true);
    listeners.disconnect({ device });
    await settle();
    assert.equal(states.at(-1), SerialState.CLOSED);
});

test('Android starts with WebUSB and still offers Web Serial', async () => {
    const { device, service } = setupUsb();
    assert.deepEqual(service.methods(), [
        SerialMethod.WEB_USB,
        SerialMethod.WEB_SERIAL,
    ]);
    await service.connect(SerialMethod.WEB_SERIAL);
    assert.deepEqual(device.calls, []);
    await service.disconnect();
});

test('a browser with one method offers only that', () => {
    setupUsb();
    delete (navigator as any).serial;
    assert.deepEqual(new SerialService().methods(), [SerialMethod.WEB_USB]);
    delete (navigator as any).usb;
    assert.equal(new SerialService().supported(), false);
});

test('only the blue adapter counts as one', async () => {
    const { port, service } = setup();
    assert.equal(service.isBlueAdapter(), false);
    await service.connect();
    assert.equal(service.isBlueAdapter(), true);
    // A common adapter for the serial connector
    port.getInfo = () => ({ usbProductId: 0x7523, usbVendorId: 0x1a86 });
    assert.equal(service.isBlueAdapter(), false);
    await service.disconnect();
    assert.equal(service.isBlueAdapter(), false);
});

test('the PIN of the blue adapter stays out of everything', async () => {
    const { port, received, service } = setup();
    await service.connect();

    for (const part of ['AT+P', 'IN75', '39\r\n']) {
        port.controller.enqueue(
            Uint8Array.from([...part].map((x) => x.charCodeAt(0)))
        );
        await settle();
    }

    assert.equal(String.fromCharCode(...received.flat()), 'AT+PIN****\r\n');
    await service.disconnect();
});

test('the app sends a silent blue adapter back to channel A', async (t) => {
    const { port } = setup();
    const serial = di(SerialService);
    t.after(() => serial.disconnect());
    const controller = new ControllerService();
    controller.timing = {
        ...controller.timing,
        channel: 5,
        readTimeout: 5,
        settle: 1,
    };
    await serial.connect(SerialMethod.WEB_SERIAL);
    di(MessageService).open(serial);
    const sent = () =>
        port.writes.map((x) => String.fromCharCode(...x.slice(3, 7)));
    await until('the message', () => sent().includes('SHOY'));
    assert.ok(!sent().includes('REST'));
    await until('no answer', () => controller.snapshot().state === 'noAnswer');
});
