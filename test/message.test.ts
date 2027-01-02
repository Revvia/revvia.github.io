import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BehaviorSubject, Subject } from 'rxjs';
import { MessageService, MessageState } from '../src/services/message.service';
import { approveBlindWrite } from '../src/controller/write-order';
import { EXAMPLE_PAGES } from './helpers';

const hex = (text: string) =>
    Uint8Array.from(text.trim().split(/\s+/), (byte) => parseInt(byte, 16));

// Samples from https://revvia.github.io/docs/en/protocol/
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
    const iface = {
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
        assert.deepEqual(
            received,
            [[...response.slice(2, 22)]],
            `split at ${i}`
        );
    }
});

test('waits quietly for the rest of a message', () => {
    const { bytes, iface, received, service } = setup();
    const { log } = console;
    const lines: string[] = [];
    console.log = (line: string) => void lines.push(line);

    try {
        service.open(iface);
        bytes.next(response.slice(0, 20));
        assert.deepEqual(received, []);
        bytes.next(response.slice(20));
        assert.equal(received.length, 1);
        assert.deepEqual(lines, []);
        bytes.next(Uint8Array.of(1, 2));
        assert.match(lines[0], /Discarding bytes: 01 02/);
    } finally {
        console.log = log;
    }
});

test('refuses everything that is not a request to read', async () => {
    const { iface, sent, service } = setup();
    service.open(iface);
    const refused = [
        // From the protocol page: P, RESET, CLERR and RESTT
        'c9 14 02 50 01 14 02 03 5c 02 3a 0a 00 78 26 e8 02 26 05 d2 00 51 e1 0d',
        'c9 14 02 52 45 53 45 54 00 00 00 00 00 00 00 00 00 00 00 00 00 00 8a 0d',
        'c9 14 02 43 4c 45 52 52 00 00 00 00 00 00 00 00 00 00 00 00 00 00 95 0d',
        'c9 14 02 52 45 53 54 54 00 00 00 00 00 00 00 00 00 00 00 00 00 00 9b 0d',
        // The blue adapter to channel A, and to another speed
        'c9 14 02 53 48 4f 59 00 00 00 00 00 aa 00 00 00 00 00 00 00 00 00 78 0d',
        'c9 14 02 53 48 4f 58 00 00 00 00 00 aa 00 00 00 00 00 00 00 00 00 79 0d',
        // SHOW with remote control, and SHOW that saves the calibration
        'c9 14 02 53 48 4f 57 00 00 00 00 00 55 00 00 00 0a aa 05 d2 00 51 af 0d',
        'c9 14 02 53 48 4f 57 00 00 00 00 00 aa 00 00 00 0a 55 05 d2 00 51 af 0d',
    ];

    for (const message of refused) {
        await assert.rejects(
            service.sendMessage(hex(message).slice(2, 22)),
            /REV_2549/
        );
    }

    assert.equal(sent.length, 0);
    await service.sendMessage(
        hex('02 53 48 4f 57 00 00 00 00 00 aa 00 00 00 0a aa 05 d2 00 51')
    );
    assert.deepEqual(sent, [
        hex(
            'c9 14 02 53 48 4f 57 00 00 00 00 00 aa 00 00 00 0a aa 05 d2 00 51 50 0d'
        ),
    ]);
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
    await assert.rejects(async () => service.sendMessage(request.slice(2, 22)));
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

test('delivers all 20 payload bytes', () => {
    const { bytes, iface, received, service } = setup();
    service.open(iface);
    bytes.next(response);
    // The last two are settings (here the current calibration, 0x0051).
    assert.deepEqual(received[0], [...response.slice(2, 22)]);
});

test('pages of settings are only sent with an order, and once', async () => {
    const { iface, ready, sent, service } = setup();
    const payloads: Uint8Array[] = [];
    const send = (order: any) =>
        service.sendPage(order, (x) => void payloads.push(x));
    const order = approveBlindWrite(EXAMPLE_PAGES.flat(), [], {
        answers: 0,
        bytes: 0,
        live: null,
    });
    // Not open yet. The page isn't used up by that.
    await assert.rejects(send(order), /REV_9082/);
    service.open(iface);
    ready.next(false);
    await assert.rejects(send(order), /REV_9082/);
    ready.next(true);
    service.open(iface);

    for (const bad of [
        undefined,
        {},
        EXAMPLE_PAGES[0],
        hex('02 50 01 14 02 03 5c 02 3a 0a 00 78 22 60 02 26 05 d2 00 51'),
    ]) {
        await assert.rejects(send(bad), TypeError);
    }

    assert.equal(sent.length, 0);

    for (let page = 1; page <= 7; page += 1) {
        await send(order);
        const bytes = [0xc9, 0x14, 2, 0x50, page, ...EXAMPLE_PAGES[page - 1]];

        // The calibration for flux weakening, see /docs/en/revvia/writing/
        if (page === 4) {
            bytes[21] = 0x0a;
        }

        assert.deepEqual(
            [...sent[page - 1]],
            [...bytes, bytes.reduce((a, b) => a ^ b), 0x0d]
        );
        assert.deepEqual(payloads[page - 1], sent[page - 1].slice(2, 22));
    }

    await assert.rejects(send(order), /REV_4710/);
    assert.equal(sent.length, 7);
});

test('only the blue adapter gets the command that restarts it', async () => {
    const { iface, sent, service } = setup();
    let isBlue = false;
    service.open({ ...iface, isBlueAdapter: () => isBlue });
    const told: Uint8Array[] = [];
    const restart = () => service.sendAdapterRestart((x) => void told.push(x));
    await assert.rejects(restart(), /REV_4808/);
    assert.deepEqual([sent.length, told.length], [0, 0]);
    isBlue = true;
    await restart();
    assert.deepEqual(sent, [
        hex(
            'c9 14 02 52 45 53 54 54 00 00 00 00 00 00 00 00 00 00 00 00 00 00 9b 0d'
        ),
    ]);
    assert.deepEqual(told, [sent[0].slice(2, 22)]);
});

test('only the blue adapter is moved to a CAN channel, without a calibration', async () => {
    const { iface, sent, service } = setup();
    let isBlue = false;
    service.open({ ...iface, isBlueAdapter: () => isBlue });
    const told: Uint8Array[] = [];
    const move = (channel = 'A') =>
        service.sendAdapterChannel(channel, (x) => void told.push(x));
    await assert.rejects(move(), /REV_4808/);
    assert.deepEqual([sent.length, told.length], [0, 0]);
    isBlue = true;
    await move();
    // "SHOY" and local mode. Byte 17 is not aa, which would make the controller use the
    // calibration after it, and give it back when its settings are read.
    assert.deepEqual(sent, [
        hex(
            'c9 14 02 53 48 4f 59 00 00 00 00 00 aa 00 00 00 00 00 00 00 00 00 78 0d'
        ),
    ]);
    assert.deepEqual(told, [sent[0].slice(2, 22)]);
    // Only the letter of the channel and the checksum are different.
    await move('H');
    assert.deepEqual(
        sent[1],
        hex(
            'c9 14 02 53 48 56 59 00 00 00 00 00 aa 00 00 00 00 00 00 00 00 00 61 0d'
        )
    );

    for (const channel of ['', 'I', 'AB']) {
        await assert.rejects(move(channel), /REV_4745/);
    }

    assert.equal(sent.length, 2);
});
