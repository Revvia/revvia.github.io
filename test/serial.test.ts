import assert from 'node:assert/strict';
import { test } from 'node:test';
import { setImmediate as settle } from 'node:timers/promises';
import { SerialService, SerialState } from '../src/services/serial.service';

class Port extends EventTarget {
    closed = 0;
    controller!: ReadableStreamDefaultController<Uint8Array>;
    readable: ReadableStream<Uint8Array> | null = null;
    writable: WritableStream<Uint8Array> | null = null;
    writes: Uint8Array[] = [];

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
    const received: number[][] = [];
    const states: SerialState[] = [];
    let ready = false;
    service.receive().subscribe((bytes) => received.push([...bytes]));
    service.state().subscribe((state) => states.push(state));
    service.ready().subscribe((value) => (ready = value));

    return { listeners, port, ready: () => ready, received, service, states };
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
    const { listeners, port, ready, service, states } = setup();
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
});

test('sending without a port fails', async () => {
    const { service } = setup();
    await assert.rejects(service.sendBytes(Uint8Array.of(1)), /REV_6127/);
});
