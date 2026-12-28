import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { di } from 'fudgel';
import {
    envelope,
    EXAMPLE_PAGES,
    LDGET_MESSAGE,
    SHOW_MESSAGE,
    until,
    valueOf,
} from './helpers';

// The same as app.test.ts, but with a USB cable. This is about what connects the
// cable to the rest of the app.

const SHOW_REPLY = [0x0d, 0x59, 0x42, 0x03, 0x46, ...new Array(15).fill(0)];
const toHex = (data: Uint8Array) =>
    [...data].map((x) => x.toString(16).padStart(2, '0')).join(' ');

class Port extends EventTarget {
    closed = 0;
    controller!: ReadableStreamDefaultController<Uint8Array>;
    messages: string[] = [];
    readable: ReadableStream<Uint8Array> | null = null;
    writable: WritableStream<Uint8Array> | null = null;

    getInfo() {
        return {};
    }

    async open() {
        this.readable = new ReadableStream({
            start: (controller) => void (this.controller = controller),
        });
        this.writable = new WritableStream({
            write: (chunk) => this.answer(toHex(chunk)),
        });
    }

    async close() {
        assert.ok(!this.readable?.locked && !this.writable?.locked);
        this.closed += 1;
    }

    answer(message: string) {
        this.messages.push(message);
        const replies =
            message === LDGET_MESSAGE
                ? EXAMPLE_PAGES.map((page, i) => [0x05, 0x52, i + 1, ...page])
                : [SHOW_REPLY];
        replies.forEach((reply) =>
            this.controller.enqueue(Uint8Array.from(envelope(reply)))
        );
    }
}

let port = new Port();
let choose = async () => port;
const listeners: Record<string, (event: { target: Port }) => void> = {};
Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: {
        serial: {
            addEventListener: (
                name: string,
                listener: (event: { target: Port }) => void
            ) => (listeners[name] = listener),
            requestPort: () => choose(),
        },
        userAgent: 'test',
    },
});
(globalThis as any).__REVVIA_VERSION__ = 'test';

const { ReportService } = await import('../src/services/report.service');
const { ConnectService } = await import('../src/services/connect.service');
const { ControllerService } =
    await import('../src/services/controller.service');
const { SerialMethod } = await import('../src/services/serial.service');
const { SettingsService } = await import('../src/services/settings.service');

after(() => di(ControllerService).disconnect());

const connectService = di(ConnectService);
const service = di(ControllerService);
service.timing.liveInterval = 2;
let live = 0;
service.live().subscribe(() => (live += 1));
const connect = async () => {
    port = new Port();
    live = 0;
    assert.equal(await connectService.connect(SerialMethod.WEB_SERIAL), true);
    await until('live data', () => live > 1);
};

test('choosing a cable is connecting, and can be stopped', async () => {
    let chosen = (_port: Port) => {};
    choose = () => new Promise((resolve) => (chosen = resolve));
    const connecting = connectService.connect(SerialMethod.WEB_SERIAL);
    await until('the list', () => service.snapshot().state === 'connecting');
    service.disconnect();
    assert.equal(service.snapshot().state, 'notConnected');
    chosen(port);
    assert.equal(await connecting, false);
    choose = async () => port;
});

test('a cable has settings and live data, until it is disconnected', async () => {
    await connect();
    assert.equal(service.snapshot().state, 'live');
    assert.equal(valueOf(di(SettingsService), 'overvoltage'), 86);
    assert.deepEqual(
        new Set(port.messages),
        new Set([LDGET_MESSAGE, SHOW_MESSAGE])
    );
    // The problem report has what arrived too.
    assert.match(di(ReportService).text(), /RX.*c0 14 05 52 01/);
    service.disconnect();
    assert.equal(service.snapshot().state, 'notConnected');
    await until('the port is closed', () => port.closed === 1);
    assert.equal(service.snapshot().error, null);
});

test('connecting again right after disconnecting waits for the cable', async () => {
    await connect();
    const last = port;
    service.disconnect();
    assert.equal(last.closed, 0, 'it is still closing');
    await connect();
    assert.equal(last.closed, 1);
    assert.equal(connectService.snapshot().error, null);
    service.disconnect();
    await until('the port is closed', () => port.closed === 1);
});

test('pulling the cable out is reported', async () => {
    await connect();
    port.controller.error(new Error('The device has been lost.'));
    listeners.disconnect({ target: port });
    assert.equal(service.snapshot().state, 'notConnected');
    assert.match(service.snapshot().error!, /adapter was lost.*REV_8516/);
    await until('closing', () => port.closed === 1);
});

test('a cable that stops sending is closed, and says so', async () => {
    await connect();
    service.timing.liveTimeout = 20;
    port.answer = () => new Promise<void>(() => {}) as any;
    await until('the end', () => service.snapshot().state === 'notConnected');
    assert.match(service.snapshot().error!, /stopped accepting data.*REV_4043/);
});
