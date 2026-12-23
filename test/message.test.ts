import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BehaviorSubject, Subject } from 'rxjs';
import { MessageService, MessageState } from '../src/services/message.service';

const hex = (text: string) =>
    Uint8Array.from(text.trim().split(/\s+/), (byte) => parseInt(byte, 16));

// Samples from https://metacyclopedia.github.io/serial-protocol/
const request = hex(
    'c9 14 02 4c 44 47 45 54 00 00 00 00 00 00 00 00 00 00 00 00 00 00 81 0d'
);
const response = hex(
    'c0 14 05 52 01 14 02 03 5c 02 3a 0a 00 78 22 60 02 26 05 d2 00 51 61 0d'
);

const setup = () => {
    const ready = new BehaviorSubject(true);
    const bytes = new Subject<Uint8Array>();
    const sent: Uint8Array[] = [];
    let disconnects = 0;
    const iface = {
        disconnect: () => void (disconnects += 1),
        ready: () => ready.asObservable(),
        receive: () => bytes.asObservable(),
        sendBytes: async (data: Uint8Array) => void sent.push(data),
    };
    const service = new MessageService();
    const received: number[][] = [];
    const states: MessageState[] = [];
    service.listen().subscribe((message) => received.push(message));
    service.state().subscribe((state) => states.push(state));

    return {
        bytes,
        disconnects: () => disconnects,
        iface,
        ready,
        received,
        sent,
        service,
        states,
    };
};

test('wraps a payload exactly like the documented LDGET request', async () => {
    const { iface, sent, service } = setup();
    service.open(iface);
    await service.sendMessage(request.slice(2, 22));
    assert.deepEqual(sent, [request]);
});

test('refuses a payload that is not 20 bytes', async () => {
    const { iface, sent, service } = setup();
    service.open(iface);
    await assert.rejects(async () => service.sendMessage(new Uint8Array(19)));
    assert.equal(sent.length, 0);
});

test('reassembles a message split at every position', () => {
    for (let i = 1; i < response.length; i += 1) {
        const { bytes, iface, received, service } = setup();
        service.open(iface);
        bytes.next(response.slice(0, i));
        assert.equal(received.length, 0);
        bytes.next(response.slice(i));
        assert.equal(received.length, 1, `split at ${i}`);
    }
});

test('waits quietly for the rest of a message', () => {
    const { service } = setup();
    service._receiveBytes(response.slice(0, 20));
    assert.deepEqual(service.logs(), []);
    service._receiveBytes(response.slice(20));
    assert.equal(service.logs().length, 1);
});

test('reads messages that arrive together', () => {
    const { bytes, iface, received, service } = setup();
    service.open(iface);
    bytes.next(Uint8Array.from([...response, ...response]));
    assert.equal(received.length, 2);
});

test('drops garbage and corrupt messages, then recovers', () => {
    const { bytes, iface, received, service } = setup();
    service.open(iface);

    for (const index of [1, 5, 22, 23]) {
        const corrupt = response.slice();
        corrupt[index] ^= 0x01;
        bytes.next(Uint8Array.from([0x41, 0xc0, 0x54, ...corrupt]));
    }

    assert.equal(received.length, 0);
    bytes.next(Uint8Array.from([...response, ...response]));
    assert.equal(received.length, 2);
});

test('continues after the interface reconnects', async () => {
    const { bytes, iface, ready, received, sent, service, states } = setup();
    service.open(iface);
    bytes.next(response.slice(0, 10));
    ready.next(false);
    await assert.rejects(async () =>
        service.sendMessage(request.slice(2, 22))
    );
    assert.equal(sent.length, 0);
    ready.next(true);
    assert.equal(states.at(-1), MessageState.OPEN);
    bytes.next(response);
    assert.equal(received.length, 1);
    await service.sendMessage(request.slice(2, 22));
    assert.equal(sent.length, 1);
});

test('does not deliver messages twice after opening again', () => {
    const { bytes, iface, ready, received, service } = setup();
    service.open(iface);
    ready.next(false);
    ready.next(true);
    service.open(iface);
    bytes.next(response);
    assert.equal(received.length, 1);
});

test('an interface that is not ready does not block another one', () => {
    const first = setup();
    const second = setup();
    first.ready.next(false);
    first.service.open(first.iface);
    first.service.open(second.iface);
    assert.equal(first.states.at(-1), MessageState.OPEN);
    assert.throws(() => first.service.open(first.iface), /REV_1140/);
});

test('reports a failed send', async () => {
    const { iface, service } = setup();
    service.open({
        ...iface,
        sendBytes: () => Promise.reject(new Error('gone')),
    });
    await assert.rejects(
        async () => service.sendMessage(request.slice(2, 22)),
        /gone/
    );
});

// Suspected protocol error, see the comment in the test. Not changed because it
// has not been checked with a controller.
test('delivers all 20 payload bytes', { todo: true }, () => {
    const { bytes, iface, received, service } = setup();
    service.open(iface);
    bytes.next(response);
    // The length byte says 0x14 = 20, but only 18 bytes are delivered. The last
    // two are settings (here the current calibration, 0x0051).
    assert.deepEqual(received[0], [...response.slice(2, 22)]);
});
