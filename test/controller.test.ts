import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BehaviorSubject, Subject } from 'rxjs';
import { fields } from '../src/fields';
import {
    ldgetPayload,
    LiveData,
    parseShowReply,
    ShowKind,
    showPayload,
    toHex,
} from '../src/controller/protocol';
import {
    ControllerService,
    ControllerStatus,
} from '../src/services/controller.service';

(globalThis as any).localStorage = { getItem: () => null, setItem: () => {} };

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
// 119 settings with the calibration bytes from the documented example
const settings = Array.from({ length: 119 }, (_ignore, i) => i);
settings.splice(13, 4, 0x05, 0xd2, 0x00, 0x51);
settings[33] = 0x0a;
const pages = (from: number[]) =>
    Array.from({ length: 7 }, (_ignore, i) => [
        0x05,
        0x52,
        i + 1,
        ...from.slice(i * 17, i * 17 + 17),
    ]);
const showReply = [0x0d, 0x59, 0x42, 3, 0x46, ...new Array(15).fill(0)];
const commandOf = (payload: Uint8Array) =>
    String.fromCharCode(...payload.slice(1, 5));

type Answer = (command: string, payload: Uint8Array) => number[][];
const goodAnswer: Answer = (command) =>
    command === 'LDGE' ? pages(settings) : [showReply];

const setup = (answer: Answer = goodAnswer) => {
    const connected = new BehaviorSubject(false);
    const messages = new Subject<number[]>();
    const sent: Uint8Array[] = [];
    const device = { answer, delay: 0 };
    const service = new ControllerService({
        connected,
        events: new Subject<string>(),
        messages,
        raw: new Subject<Uint8Array>(),
        send: async (payload) => {
            sent.push(payload);
            const replies = device.answer(commandOf(payload), payload);
            setTimeout(
                () => replies.forEach((reply) => messages.next(reply)),
                device.delay
            );
        },
    });
    service.timing = {
        liveInterval: 2,
        liveTimeout: 15,
        settle: 5,
        readTimeout: 15,
        readAttempts: 3,
    };
    const live: LiveData[] = [];
    service.live().subscribe((x) => live.push(x));
    let status!: ControllerStatus;
    service.status().subscribe((x) => (status = x));

    return {
        connected,
        device,
        live,
        messages,
        sent,
        service,
        status: () => status,
    };
};

test('requests match the documented examples', () => {
    assert.equal(
        toHex(ldgetPayload()),
        '02 4c 44 47 45 54 00 00 00 00 00 00 00 00 00 00 00 00 00 00'
    );
    assert.equal(
        toHex(showPayload(settings, ShowKind.BATTERY)),
        '02 53 48 4f 57 00 00 00 00 00 aa 00 00 00 0a aa 05 d2 00 51'
    );
});

test('live data matches the documented example', () => {
    const payload =
        '0d 59 42 03 46 ff f8 01 80 00 00 04 02 b8 5d 4b 22 d6 83 03'
            .split(' ')
            .map((x) => parseInt(x, 16));
    assert.deepEqual(parseShowReply(payload, ShowKind.BATTERY), {
        kind: ShowKind.BATTERY,
        first: 83.8,
        second: -0.8,
        faults: 0x80000004,
        rpm: 696,
        controllerTemp: 43,
        motorTemp: 25,
        tempCoefficient: 8918,
        gear: 3,
        flags: 0x80,
        status: 3,
    });
});

test('connecting reads the settings and starts live data', async () => {
    const { connected, live, sent, service, status } = setup();
    assert.equal(sent.length, 0);
    connected.next(true);
    await service.read();
    assert.equal(status().error, null);
    assert.equal(status().source?.file, null);
    assert.equal(service.settings().getField(fields.voltageCalibration), 1490);
    await wait(40);
    assert.ok(live.length > 1);
    assert.equal(live[0].first, 83.8);
    connected.next(false);
    await wait(20);
    const count = sent.length;
    await wait(20);
    assert.equal(sent.length, count, 'stops after disconnecting');
    assert.equal(status().live, false);
    // Read requests are the only thing that may ever be sent.
    assert.deepEqual(new Set(sent.map(commandOf)), new Set(['LDGE', 'SHOW']));
});

test('tries again when pages are missing', async () => {
    let count = 0;
    const { connected, service, status } = setup((command) =>
        command === 'LDGE' && ++count < 3
            ? pages(settings).slice(1)
            : goodAnswer(command, new Uint8Array())
    );
    connected.next(true);
    await service.read();
    assert.equal(count, 3);
    assert.ok(status().source);
    connected.next(false);
});

test('reports a controller that does not answer', async () => {
    const { connected, sent, service, status } = setup(() => []);
    connected.next(true);
    await service.read();
    assert.match(status().error!, /did not send its settings/);
    assert.equal(status().reading, false);
    assert.equal(status().live, false);
    assert.equal(sent.length, 3);
    service.startLive();
    await wait(10);
    assert.equal(sent.length, 3, 'no live data without calibration');
});

test('a file never changes what is sent to the controller', async () => {
    const { connected, sent, service, status } = setup();
    const file = settings.map(() => 7).join('\r\n');
    service.openFile('other.ini', file);
    assert.equal(status().source?.file, 'other.ini');
    assert.equal(sent.length, 0);
    connected.next(true);
    await service.read();
    service.openFile('other.ini', file);
    sent.length = 0;
    await wait(20);
    assert.ok(sent.length);

    for (const payload of sent) {
        assert.equal(toHex(payload.slice(16)), '05 d2 00 51');
    }

    connected.next(false);
});

test('a bad file keeps the settings that were shown', () => {
    const { service, status } = setup();
    service.openFile('good.ini', settings.join('\n'));
    service.openFile('bad.ini', 'hello');
    assert.match(status().error!, /REV_7315/);
    assert.equal(status().source?.file, 'good.ini');
    assert.equal(service.settings().getField(fields.voltageCalibration), 1490);
});

test('nothing is mixed up when another controller connects while reading', async () => {
    const { connected, device, sent, service, status } = setup();
    device.delay = 8;
    connected.next(true);
    const first = service.read();
    await wait(2);
    connected.next(false);
    const other = [...settings];
    other[14] = 0xd3;
    device.answer = (command) =>
        command === 'LDGE' ? pages(other) : [showReply];
    await wait(10);
    connected.next(true);
    await Promise.all([first, service.read()]);
    assert.equal(status().error, null);
    assert.equal(service.settings().getField(fields.voltageCalibration), 1491);
    await wait(15);
    const shows = sent.filter((x) => commandOf(x) === 'SHOW');
    assert.ok(shows.length);
    assert.ok(shows.every((x) => x[17] === 0xd3));
    connected.next(false);
});

test('axis replies are not mistaken for battery values', async () => {
    const { connected, live, service } = setup((command, payload) =>
        command === 'LDGE'
            ? pages(settings)
            : [[0x0d, 0x59, 0x42, 0, payload[13], ...new Array(15).fill(0)]]
    );
    service.showAxes = true;
    connected.next(true);
    await service.read();
    await wait(60);
    connected.next(false);
    assert.equal(new Set(live.map((x) => x.kind)).size, 3);
    assert.ok(live.every((x) => x.first === x.kind / 10));
});

test('says when live data stops, and recovers', async () => {
    const { connected, device, service, status } = setup();
    connected.next(true);
    await service.read();
    await wait(10);
    device.answer = () => [];
    await wait(40);
    assert.equal(status().liveSilent, true);
    device.answer = goodAnswer;
    await wait(50);
    assert.equal(status().liveSilent, false);
    connected.next(false);
});

test('pausing and starting quickly does not double the requests', async () => {
    const { connected, sent, service } = setup();
    connected.next(true);
    await service.read();
    service.timing.liveInterval = 20;
    await wait(10);

    for (let i = 0; i < 5; i += 1) {
        service.stopLive();
        service.startLive();
    }

    await wait(25);
    sent.length = 0;
    await wait(100);
    assert.ok(sent.length <= 6, `${sent.length} requests`);
    connected.next(false);
});

test('reads what a real Metacycle sent, last page first', async () => {
    const bytes = (text: string) => text.split(' ').map((x) => parseInt(x, 16));
    const recorded = [
        '05 52 07 3a c7 0f df 52 ff 00 00 00 00 e8 02 26 05 d2 00 51',
        '05 52 06 c0 00 c0 0f c0 8a c2 09 c1 10 c2 07 c0 00 cb 92 20',
        '05 52 05 c0 00 c0 00 c8 80 c0 0b c0 25 c3 11 c0 00 58 00 0a',
        '05 52 04 04 0c cc 03 e8 04 b0 51 5a 14 01 2c 13 88 00 28 03',
        '05 52 03 00 78 8c af b4 00 69 24 54 24 d4 0a 70 10 23 e8 71',
        '05 52 02 00 fa 50 64 64 0b b8 2e e0 17 70 04 25 08 78 1e 0a',
        '05 52 01 14 02 03 5c 02 3a 0a 00 78 26 e8 02 26 05 d2 00 51',
    ].map(bytes);
    // Side stand down, in park, with the brake held
    const show = bytes(
        '0d 59 42 03 03 ff ff 00 00 00 00 00 00 00 32 32 00 00 59 00'
    );
    const { connected, live, sent, service, status } = setup((command) =>
        command === 'LDGE' ? recorded : [show]
    );
    connected.next(true);
    await service.read();
    assert.equal(status().error, null);
    const get = (id: keyof typeof fields) =>
        service.settings().getField(fields[id]);
    assert.equal(get('busCurrentLimit'), 120);
    assert.equal(get('sportCurrentLimit'), 250);
    assert.equal(get('phaseCurrentMax'), 9960);
    await wait(20);
    connected.next(false);
    assert.equal(
        toHex(sent.find((x) => commandOf(x) === 'SHOW')!),
        '02 53 48 4f 57 00 00 00 00 00 aa 00 00 00 0a aa 05 d2 00 51'
    );
    assert.equal(live[0].first, 77.1);
    assert.equal(live[0].second, -0.1);
    assert.equal(live[0].gear, 1);
    assert.equal(live[0].flags, 0x40 | 0x10 | 0x08);
});
