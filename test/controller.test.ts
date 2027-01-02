import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { BehaviorSubject, Subject } from 'rxjs';
import { di } from 'fudgel';
import { FieldName } from '../src/fields';
import { HistoryService } from '../src/services/history.service';
import {
    isReadRequest,
    ldgetPayload,
    LiveData,
    PageCollector,
    parseShowReply,
    ShowKind,
    showPayload,
    toHex,
} from '../src/controller/protocol';
import {
    ControllerService,
    ControllerState,
    TransportState,
} from '../src/services/controller.service';
import { Problem } from '../src/controller/problem';
import { ReportService } from '../src/services/report.service';
import { SettingsService } from '../src/services/settings.service';
import { until, valueOf, wait } from './helpers';

// 119 settings with the calibration bytes from the documented example
const settings = Array.from({ length: 119 }, (_ignore, i) => i);
settings.splice(13, 4, 0x05, 0xd2, 0x00, 0x51);
settings[84] = 0x0a;
// Another controller
const other = [...settings];
other[14] = 0xd3;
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

// Live data keeps running after a failed test, and then the tests never end.
const running: (() => void)[] = [];
afterEach(() => running.splice(0).forEach((stop) => stop()));

type Answer = (command: string, payload: Uint8Array) => number[][];
const answerWith =
    (from: number[]): Answer =>
    (command) =>
        command === 'LDGE' ? pages(from) : [showReply];
const goodAnswer = answerWith(settings);
// The value of the reply is the kind that was asked for.
const kindAnswer: Answer = (command, payload) =>
    command === 'LDGE'
        ? pages(settings)
        : [[0x0d, 0x59, 0x42, 0, payload[13], ...new Array(15).fill(0)]];

const setup = (answer: Answer = goodAnswer) => {
    const transport = new BehaviorSubject<TransportState>('closed');
    const lost = new Subject<Error>();
    const messages = new Subject<number[]>();
    const sent: Uint8Array[] = [];
    const device = {
        answer,
        closed: 0,
        delay: 0,
        // Like Bluetooth, which can connect again by itself
        restarts: false,
        send: null as (() => Promise<void>) | null,
    };
    const settingsService = new SettingsService();
    const service = new ControllerService(
        {
            cancelFirmware: () => assert.fail('This uploads nothing'),
            close: () => {
                device.closed += 1;
                transport.next('closed');
            },
            events: new Subject<string>(),
            lost,
            messages,
            raw: new Subject<Uint8Array>(),
            restart: () => {
                if (device.restarts) {
                    transport.next('reconnecting');
                }

                return device.restarts;
            },
            send: async (payload) => {
                sent.push(payload);
                // Nothing else may ever be sent.
                assert.ok(isReadRequest(payload), toHex(payload));

                if (device.send) {
                    return device.send();
                }

                const replies = device.answer(commandOf(payload), payload);
                setTimeout(
                    () => replies.forEach((reply) => messages.next(reply)),
                    device.delay
                );
            },
            sendFirmware: () => assert.fail('This uploads nothing'),
            sendPage: () => assert.fail('This never writes'),
            sendRemote: () => assert.fail('This controls nothing'),
            sendAdapterChannel: () => assert.fail('Not the blue adapter'),
            sendAdapterRestart: () => assert.fail('This never restarts'),
            sendRestart: () => assert.fail('This never restarts'),
            state: transport,
        },
        settingsService
    );
    service.timing = {
        liveInterval: 2,
        liveTimeout: 15,
        settle: 5,
        readTimeout: 15,
        readAttempts: 3,
        retryInterval: 5,
        trust: 200,
        writeTimeout: 15,
        bridgeTimeout: 15,
        remoteTimeout: 15,
        channel: 5,
        searchTimeout: 200,
    };
    running.push(() => transport.next('closed'));
    const live: LiveData[] = [];
    service.live().subscribe((x) => live.push(x));
    const states: ControllerState[] = [];
    service
        .status()
        .subscribe(
            ({ state }) => state === states.at(-1) || states.push(state)
        );

    return {
        connect: () => transport.next('open'),
        device,
        disconnect: () => transport.next('closed'),
        get: (field: FieldName) => valueOf(settingsService, field),
        live,
        lost,
        messages,
        sent,
        service,
        settingsService,
        shows: () => sent.filter((x) => commandOf(x) === 'SHOW'),
        states,
        status: () => service.snapshot(),
        transport,
    };
};
const openFile = (
    service: SettingsService,
    bytes: number[],
    name = 'other.ini'
) => {
    const contents = bytes.join('\r\n');

    return service.openFile({
        name,
        size: contents.length,
        text: async () => contents,
    });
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

test('only read requests are recognized as safe', () => {
    const { AXIS_CURRENT, AXIS_VOLTAGE, BATTERY } = ShowKind;
    const allowed = [
        ldgetPayload(),
        ...[BATTERY, AXIS_CURRENT, AXIS_VOLTAGE].map((kind) =>
            showPayload(settings, kind)
        ),
    ];
    // The byte of the kind, and the ones of the calibration
    const free = [14, 16, 17, 18, 19];

    for (const payload of allowed) {
        assert.ok(isReadRequest(payload));
        assert.ok(!isReadRequest(payload.slice(1)));
        assert.ok(!isReadRequest(payload.slice(0, 19)));
        assert.ok(!isReadRequest(Uint8Array.from([...payload, 0])));
        const isShow = commandOf(payload) === 'SHOW';

        for (let i = 0; i < 20; i += 1) {
            for (let value = 0; value < 256; value += 1) {
                const changed = payload.slice();
                changed[i] = value;
                const safe =
                    value === payload[i] ||
                    (isShow &&
                        (free.includes(i) ||
                            (i === 13 && [0x00, 0x08, 0x10].includes(value))));
                assert.equal(isReadRequest(changed), safe, toHex(changed));
            }
        }
    }

    for (const text of ['P', 'RESET', 'CLERR', 'RESTT', 'BLOOD', 'CALIB']) {
        const payload = new Uint8Array(20);
        payload.set([2, ...[...text].map((x) => x.charCodeAt(0))]);
        assert.ok(!isReadRequest(payload), text);
    }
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
        gear: 3,
        flags: 0x80,
        status: 3,
    });
    // For the axes, the same bytes are the numbers that the original software
    // shows.
    for (const kind of [ShowKind.AXIS_CURRENT, ShowKind.AXIS_VOLTAGE]) {
        const { first, rpm, second } = parseShowReply(payload, kind);
        assert.deepEqual([first, second, rpm], [838, -8, 696]);
    }
});

test('connecting reads the settings and starts live data', async () => {
    const t = setup();
    assert.equal(t.sent.length, 0);
    assert.equal(t.status().state, 'notConnected');
    t.transport.next('connecting');
    assert.equal(t.status().state, 'connecting');
    t.connect();
    assert.equal(t.status().state, 'reading');
    await t.service.read();
    assert.equal(t.status().error, null);
    assert.equal(t.status().state, 'live');
    assert.equal(t.settingsService.snapshot().viewed?.source.file, null);
    assert.equal(t.get('voltageCalibration'), 1490);
    await until('live data', () => t.live.length > 1);
    assert.equal(t.live[0].first, 83.8);
    t.disconnect();
    assert.equal(t.status().state, 'notConnected');
    const count = t.sent.length;
    await wait(40);
    assert.equal(t.sent.length, count, 'stops after disconnecting');
    assert.deepEqual(new Set(t.sent.map(commandOf)), new Set(['LDGE', 'SHOW']));
});

test('tries again when pages are missing', async () => {
    let count = 0;
    const t = setup((command) =>
        command === 'LDGE' && ++count < 3
            ? pages(settings).slice(1)
            : goodAnswer(command, new Uint8Array())
    );
    t.connect();
    await t.service.read();
    assert.equal(count, 3);
    assert.ok(t.settingsService.snapshot().viewed);
    assert.deepEqual(t.states, ['notConnected', 'reading', 'live']);
    t.disconnect();
});

test('a silent vehicle is a state, and it keeps trying by itself', async () => {
    const t = setup(() => []);
    t.service.timing.retryInterval = 30;
    t.connect();
    await t.service.read();
    assert.equal(t.status().state, 'noAnswer');
    assert.equal(t.status().error, null);
    assert.equal(t.sent.length, 3);
    // Gently
    await wait(20);
    assert.equal(t.sent.length, 3);
    t.device.answer = goodAnswer;
    await until('live data', () => t.live.length > 0);
    assert.equal(t.status().state, 'live');
    assert.equal(t.get('voltageCalibration'), 1490);
    assert.ok(!t.states.includes('paused'));
    // It didn't look like the user asked to read
    assert.equal(t.states.filter((x) => x === 'reading').length, 1);
    t.disconnect();
});

test('Try Again and Start work after a failed first read', async () => {
    for (const action of ['read', 'startLive'] as const) {
        const t = setup(() => []);
        t.service.timing.retryInterval = 60000;
        t.connect();
        await t.service.read();
        assert.equal(t.status().state, 'noAnswer');
        assert.equal(t.shows().length, 0, 'no live data without calibration');
        t.device.answer = goodAnswer;
        t.service[action]();
        assert.equal(t.status().state, 'reading');
        await until('live data', () => t.live.length > 0);
        assert.equal(t.status().state, 'live');
        t.disconnect();
    }
});

test('a file never changes what is sent, and stays on screen', async () => {
    const t = setup();
    const bytes = settings.map(() => 7);
    await openFile(t.settingsService, bytes);
    assert.equal(t.sent.length, 0);
    t.connect();
    await t.service.read();
    assert.equal(t.settingsService.snapshot().view, 'file');
    assert.equal(t.get('polePairs'), 7);
    await openFile(t.settingsService, bytes);
    t.sent.length = 0;
    await t.service.read();
    await until('requests', () => t.shows().length > 3);

    for (const payload of t.shows()) {
        assert.equal(toHex(payload.slice(16)), '05 d2 00 51');
    }

    assert.equal(t.get('polePairs'), 7);
    assert.ok(t.settingsService.snapshot().controller);
    t.disconnect();
});

test('a file that is opened during a read is not replaced', async () => {
    const t = setup();
    t.device.delay = 8;
    t.connect();
    await openFile(
        t.settingsService,
        settings.map(() => 7),
        'x.ini'
    );
    await t.service.read();
    assert.equal(t.settingsService.snapshot().viewed!.source.file, 'x.ini');
    assert.equal(t.get('polePairs'), 7);
    t.settingsService.show('controller');
    assert.equal(t.get('polePairs'), 47);
    t.disconnect();
});

test('changes of the user are never sent', async () => {
    const t = setup();
    t.connect();
    await t.service.read();
    t.settingsService.setText('voltageCalibration', '1');
    t.sent.length = 0;
    await until('requests', () => t.shows().length > 3);
    assert.ok(t.shows().every((x) => toHex(x.slice(16)) === '05 d2 00 51'));
    t.disconnect();
});

test('settings of the connection before are only shown, never used', async () => {
    const t = setup();
    t.connect();
    await t.service.read();
    t.disconnect();
    assert.equal(t.settingsService.snapshot().controller, null);
    assert.equal(t.settingsService.snapshot().view, 'last');
    t.device.answer = () => [];
    t.sent.length = 0;
    t.connect();
    await t.service.read();
    t.service.startLive();
    await t.service.read();
    assert.equal(t.status().state, 'noAnswer');
    assert.equal(t.settingsService.snapshot().controller, null);
    assert.equal(t.settingsService.snapshot().view, 'last');
    // SHOW contains the calibration, so it has to wait for settings.
    assert.equal(t.shows().length, 0);
    t.device.answer = answerWith(other);
    await t.service.read();
    assert.equal(t.settingsService.snapshot().last, null);
    assert.equal(t.settingsService.snapshot().view, 'controller');
    await until('requests', () => t.shows().length > 1);
    assert.ok(t.shows().every((x) => x[17] === 0xd3));
    t.disconnect();
});

test('a problem has a time and can be dismissed', async () => {
    const t = setup();
    t.connect();
    await t.service.read();
    t.disconnect();
    t.lost.next(new Problem('cableLost', 'REV_1 Unplugged'));
    assert.match(t.status().error!, /REV_1/);
    assert.ok(t.status().errorTime instanceof Date);
    t.service.clearError();
    assert.equal(t.status().error, null);
});

test('nothing is mixed up when another controller connects while reading', async () => {
    const t = setup();
    t.device.delay = 8;
    t.connect();
    const first = t.service.read();
    await wait(2);
    t.disconnect();
    await first;
    t.device.answer = answerWith(other);
    await wait(10);
    t.connect();
    await t.service.read();
    assert.equal(t.status().error, null);
    assert.equal(t.get('voltageCalibration'), 1491);
    await until('requests', () => t.shows().length > 1);
    assert.ok(t.shows().every((x) => x[17] === 0xd3));
    t.disconnect();
});

test('the connection changes right after the last page', async () => {
    for (let depth = 0; depth < 12; depth += 1) {
        const t = setup();
        t.connect();
        const subscription = t.messages.subscribe((message) => {
            if (message[2] !== 7) {
                return;
            }

            subscription.unsubscribe();
            let left = depth;
            const step = () => {
                if (left) {
                    left -= 1;
                    queueMicrotask(step);
                } else {
                    t.device.answer = () => [];
                    t.disconnect();
                    t.sent.length = 0;
                    t.connect();
                }
            };
            step();
        });
        await wait(12);
        assert.equal(
            t.settingsService.snapshot().controller,
            null,
            `after ${depth} microtasks`
        );
        assert.equal(t.shows().length, 0);
        t.disconnect();
    }
});

test('another controller behind the same adapter is noticed', async () => {
    const t = setup();
    t.connect();
    await t.service.read();
    await until('live data', () => t.live.length > 1);
    const { connection } = t.status();
    t.device.answer = () => [];
    await until('silence', () => t.status().state === 'noAnswer');
    t.sent.length = 0;
    t.device.answer = answerWith(other);
    t.live.length = 0;
    await until('live data', () => t.live.length > 1);
    assert.equal(t.get('voltageCalibration'), 1491);
    assert.equal(t.status().connection, connection + 1);
    // The settings are read before the first request with a calibration.
    assert.equal(commandOf(t.sent[0]), 'LDGE');
    assert.ok(t.shows().every((x) => x[17] === 0xd3));
    t.disconnect();
});

test('a short silence of the same controller keeps changes', async () => {
    const t = setup();
    t.connect();
    await t.service.read();
    t.settingsService.setText('polePairs', '4');
    const { connection } = t.status();
    t.device.answer = () => [];
    await until('silence', () => t.status().state === 'noAnswer');
    assert.equal(t.get('polePairs'), 4, 'still shown');
    t.device.answer = goodAnswer;
    await until('live data', () => t.status().state === 'live');
    assert.equal(t.get('polePairs'), 4);
    assert.equal(t.status().connection, connection);
    t.disconnect();
});

test('after a long pause, the settings are read before live data', async () => {
    const t = setup();
    t.service.timing.trust = 20;
    t.connect();
    await t.service.read();
    await until('live data', () => t.live.length > 1);
    t.service.pause();
    assert.equal(t.status().state, 'paused');
    await wait(30);
    t.device.answer = answerWith(other);
    t.sent.length = 0;
    await wait(20);
    assert.equal(t.sent.length, 0, 'pausing stops all requests');
    t.service.startLive();
    assert.equal(t.status().state, 'reading');
    await until('requests', () => t.shows().length > 1);
    assert.equal(commandOf(t.sent[0]), 'LDGE');
    assert.ok(t.shows().every((x) => x[17] === 0xd3));
    t.disconnect();
});

test('reading while paused stays paused', async () => {
    const t = setup();
    t.connect();
    await t.service.read();
    t.service.pause();
    await wait(5);
    t.sent.length = 0;
    await t.service.read();
    await wait(10);
    assert.equal(t.status().state, 'paused');
    assert.deepEqual(t.sent.map(commandOf), ['LDGE']);
    t.service.startLive();
    assert.equal(t.status().state, 'live');
    t.disconnect();
});

test('reading waits for a request for live data', async () => {
    const t = setup();
    t.service.timing.liveTimeout = 5000;
    t.connect();
    await t.service.read();
    await until('live data', () => t.live.length > 0);
    // This request only gets a reply at the end of the test.
    t.device.answer = (command) => (command === 'LDGE' ? pages(settings) : []);
    t.sent.length = 0;
    await until('a request', () => t.shows().length === 1);
    const reading = t.service.read();
    await wait(10);
    assert.equal(t.sent.length, 1);
    t.messages.next(showReply);
    await reading;
    assert.deepEqual(t.sent.slice(0, 2).map(commandOf), ['SHOW', 'LDGE']);
    t.disconnect();
});

test('after the phone slept, the settings are read before live data', async () => {
    const t = setup();
    t.service.timing.trust = 60000;
    t.connect();
    await until('live data', () => t.live.length > 1);
    const realNow = Date.now;

    try {
        // Nothing ran in this time, and another vehicle could be there now.
        t.device.answer = answerWith(other);
        t.sent.length = 0;
        Date.now = () => realNow() + 3600000;
        await until('requests', () => t.shows().length > 1);
        const first = t.sent.findIndex((x) => commandOf(x) === 'LDGE');
        // One may already have been on its way.
        assert.ok(first === 0 || first === 1, `${first}`);
        assert.ok(t.sent.slice(first + 1).every((x) => x[17] === 0xd3));
    } finally {
        Date.now = realNow;
        t.disconnect();
    }
});

test('after the phone slept, old numbers are not live', async () => {
    const t = setup();
    t.service.timing.trust = 60000;
    // Nothing is on its way while it sleeps.
    t.service.timing.liveInterval = 30;
    const history = new HistoryService(t.service, {
        release: () => {},
        request: () => {},
    } as any);
    t.connect();
    await until('live data', () => t.live.length > 1);
    assert.equal(history.isLive(), true);
    const realNow = Date.now;

    try {
        t.device.answer = () => [];
        t.service.timing.readTimeout = 500;
        t.sent.length = 0;
        Date.now = () => realNow() + 3600000;
        await until('a request', () => t.sent.length > 0);
        assert.equal(commandOf(t.sent[0]), 'LDGE');
        // Long before it is known that nobody answers
        assert.equal(t.status().state, 'reading');
        assert.equal(history.isLive(), false);
        assert.equal(t.settingsService.snapshot().current, false);
        t.device.answer = goodAnswer;
        t.live.length = 0;
        await until('live data', () => t.live.length > 0);
        assert.equal(history.isLive(), true);
    } finally {
        Date.now = realNow;
        t.disconnect();
    }
});

test('a new connection does not wait because the last one was silent', async () => {
    const t = setup();
    t.connect();
    await until('live data', () => t.live.length > 0);
    t.device.answer = () => [];
    await until('silence', () => t.status().state === 'noAnswer');
    t.disconnect();
    // It reads the settings, and then nothing.
    t.device.answer = (command) => {
        if (command !== 'LDGE') {
            return [];
        }

        t.service.timing.settle = 10000;
        t.service.timing.readTimeout = 10000;

        return pages(settings);
    };
    t.connect();
    await t.service.read();
    assert.equal(t.status().state, 'live');
    t.sent.length = 0;
    await until('live data is asked for', () => t.shows().length > 0);
    await until('silence', () => t.status().state === 'noAnswer');
});

test('live data that waited for another task does not use old settings', async () => {
    const t = setup();
    t.service.timing.trust = 300;
    t.connect();
    await until('live data', () => t.live.length > 1);
    // Like writing, which takes long
    const task = (t.service as any)._link.exclusive(async () => {
        t.sent.length = 0;
        await wait(400);
        t.device.answer = answerWith(other);
    });
    await task;
    await until('requests', () => t.shows().length > 1);
    assert.equal(commandOf(t.sent[0]), 'LDGE');
    assert.ok(t.shows().every((x) => x[17] === 0xd3));
    t.disconnect();
});

test('reconnecting is the same controller, connecting is not', async () => {
    const t = setup();
    t.connect();
    await t.service.read();
    const { connection } = t.status();
    t.transport.next('reconnecting');
    assert.equal(t.status().state, 'reconnecting');
    assert.equal(t.settingsService.snapshot().controller, null);
    t.connect();
    await t.service.read();
    assert.equal(t.status().connection, connection);
    t.transport.next('reconnecting');
    t.device.answer = answerWith(other);
    t.connect();
    await t.service.read();
    assert.equal(t.status().connection, connection + 1);
    t.disconnect();
    t.connect();
    await t.service.read();
    // It has the same settings, but so do many vehicles.
    assert.equal(t.status().connection, connection + 2);
    t.disconnect();
});

test('axis replies are not mistaken for battery values', async () => {
    const t = setup(kindAnswer);
    // Longer than a busy computer needs, or it asks for fewer kinds
    t.service.timing.liveTimeout = 1000;
    t.service.showAxes = true;
    t.connect();
    await until(
        'all kinds',
        () => new Set(t.live.map((x) => x.kind)).size === 3
    );
    await until('more data', () => t.live.length > 8);
    t.disconnect();
    assert.ok(t.live.every((x) => x.first === x.kind));
    // Half are for the battery, and the others take turns.
    assert.deepEqual(
        t.live.slice(0, 8).map((x) => x.kind),
        [
            ShowKind.BATTERY,
            ShowKind.AXIS_CURRENT,
            ShowKind.BATTERY,
            ShowKind.AXIS_VOLTAGE,
            ShowKind.BATTERY,
            ShowKind.AXIS_CURRENT,
            ShowKind.BATTERY,
            ShowKind.AXIS_VOLTAGE,
        ].map((_kind, i, all) => all[(i + all.indexOf(t.live[0].kind)) % 8])
    );
});

test('slow replies are still about the right thing', async () => {
    const t = setup(kindAnswer);
    t.service.timing.readTimeout = 100;
    // Later than the timeout and this is not supported.
    t.service.timing.settle = 40;
    t.service.showAxes = true;
    t.connect();
    await until('axis values', () => t.live.some((x) => x.kind));
    t.live.length = 0;
    // Slower than the timeout
    t.device.delay = 25;
    await until('slow data', () => t.live.length > 5);
    // Only one kind when it's slow
    assert.ok(t.live.slice(1).every((x) => x.kind === ShowKind.BATTERY));
    // Faster again, with replies that arrive at any time around the timeout
    let count = 0;
    t.device.answer = (command, payload) => {
        t.device.delay = [1, 14, 22, 3, 16, 40, 2, 13][(count += 1) % 8];

        return kindAnswer(command, payload);
    };
    t.live.length = 0;
    await until('live data', () => t.live.length > 10);
    t.disconnect();
    assert.ok(t.live.every((x) => x.first === x.kind));
});

test('a late reply does not count for the next request', async () => {
    const t = setup();
    t.service.timing.settle = 20;
    t.connect();
    await until('live data', () => t.live.length > 0);
    let silent = true;
    let shows = 0;
    t.device.answer = (command) => {
        if (command === 'LDGE') {
            // The late replies come after the settings.
            [2, 6, 12].forEach((ms) =>
                setTimeout(() => t.messages.next(showReply), ms)
            );

            return pages(settings);
        }

        shows += 1;

        return silent ? [] : [showReply];
    };
    await until('silence', () => t.status().state === 'noAnswer');
    silent = false;
    t.live.length = 0;
    const before = shows;
    await until('the settings', () => t.status().state === 'live');
    await wait(15);
    assert.equal(shows, before, 'waits until it is quiet');
    assert.equal(t.live.length, 0);
    await until('live data', () => t.live.length > 0);
    t.disconnect();
});

test('says when live data stops, and recovers', async () => {
    const t = setup();
    t.connect();
    await t.service.read();
    await until('live data', () => t.live.length > 0);
    t.device.answer = () => [];
    await until('silence', () => t.status().state === 'noAnswer');
    t.device.answer = goodAnswer;
    await until('recovery', () => t.status().state === 'live');
    assert.equal(t.status().error, null);
    t.disconnect();
});

test('setting the clock back does not stop live data', async () => {
    const t = setup();
    t.device.delay = 5;
    t.connect();
    await t.service.read();
    const realNow = Date.now;

    try {
        // While a reply is awaited
        const count = t.sent.length;
        await until('a request', () => t.sent.length > count);
        Date.now = () => realNow() - 3600000;
        const before = t.live.length;
        await until('live data', () => t.live.length > before + 3);
        await t.service.read();
        t.disconnect();
        t.connect();
        await t.service.read();
        assert.equal(t.status().state, 'live');
    } finally {
        Date.now = realNow;
        t.disconnect();
    }
});

test('a send that never finishes ends the connection', async () => {
    const t = setup();
    t.device.send = () => new Promise(() => {});
    t.connect();
    await t.service.read();
    await until('the end', () => t.status().state === 'notConnected');
    assert.equal(t.sent.length, 1);
    assert.equal(t.device.closed, 1);
    assert.match(t.status().error!, /stopped accepting data.*REV_4043/);
    // Also while live data is running
    t.device.send = null;
    t.connect();
    assert.equal(t.status().error, null);
    await until('live data', () => t.live.length > 0);
    t.device.send = () => new Promise(() => {});
    await until('the end', () => t.status().state === 'notConnected');
    assert.match(t.status().error!, /REV_4043/);
});

test('a failed send ends the connection', async () => {
    const t = setup();
    t.connect();
    await until('live data', () => t.live.length > 0);
    t.device.send = () => Promise.reject(new Error('gone'));
    await until('the end', () => t.status().state === 'notConnected');
    assert.equal(t.device.closed, 1);
    assert.match(t.status().error!, /Sending to the adapter failed.*REV_4044/);
    const count = t.sent.length;
    await wait(20);
    assert.equal(t.sent.length, count);
});

test('a normal disconnect is not a problem, a lost connection is', async () => {
    const t = setup();
    t.connect();
    await until('live data', () => t.live.length > 0);
    // Sending fails before the state changes.
    t.device.send = async () => {
        t.disconnect();
        throw new Error('port is closed');
    };
    await until('the end', () => t.status().state === 'notConnected');
    await wait(5);
    assert.equal(t.status().error, null);
    t.device.send = null;
    t.connect();
    t.disconnect();
    t.lost.next(new Error('unplugged'));
    assert.match(t.status().error!, /unplugged/);
    t.transport.next('connecting');
    assert.equal(t.status().error, null);
});

test('disconnecting closes the transport', () => {
    const t = setup();
    t.connect();
    t.service.disconnect();
    assert.equal(t.device.closed, 1);
    assert.equal(t.status().state, 'notConnected');
});

test('pausing and starting quickly does not double the requests', async () => {
    const t = setup();
    t.connect();
    await t.service.read();
    t.service.timing.liveInterval = 20;
    await wait(10);

    for (let i = 0; i < 5; i += 1) {
        t.service.pause();
        t.service.startLive();
    }

    await wait(25);
    t.sent.length = 0;
    await wait(100);
    assert.ok(t.sent.length <= 6, `${t.sent.length} requests`);
    assert.ok(t.sent.length >= 2, `${t.sent.length} requests`);
    t.disconnect();
});

test('requests for live data are not faster than the interval', () => {
    const { timing } = new ControllerService(
        {
            cancelFirmware: async () => {},
            close: () => {},
            events: new Subject<string>(),
            lost: new Subject<Error>(),
            messages: new Subject<number[]>(),
            raw: new Subject<Uint8Array>(),
            restart: () => false,
            send: async () => {},
            sendFirmware: async () => {},
            sendPage: async () => {},
            sendRemote: async () => {},
            sendAdapterChannel: async () => {},
            sendAdapterRestart: async () => {},
            sendRestart: async () => {},
            state: new BehaviorSubject<TransportState>('closed'),
        },
        new SettingsService()
    );
    // 4 per second is as fast as the original software.
    assert.equal(timing.liveInterval, 250);
    assert.ok(timing.retryInterval >= 1000);
    assert.ok(timing.trust > timing.liveInterval + timing.liveTimeout);
});

test('the report has what was sent, the settings and the silence', async () => {
    const report = di(ReportService);
    report.clear();
    const t = setup();
    t.connect();
    await t.service.read();
    await until('live data', () => t.live.length > 0);
    t.device.answer = () => [];
    await until('silence', () => t.status().state === 'noAnswer');
    t.disconnect();
    const text = report.text();
    assert.match(text, /NOTE Connected$/m);
    assert.match(text, /TX 02 4c 44 47 45 54( 00){14}$/m);
    assert.match(text, /TX 02 53 48 4f 57 .* 05 d2 00 51$/m);
    assert.ok(text.includes(`NOTE SETTINGS ${toHex(settings)}`));
    assert.match(text, /NOTE No answer to the request for live data$/m);
    assert.match(text, /NOTE Disconnected$/m);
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
    const { connect, disconnect, get, live, service, shows, status } = setup(
        (command) => (command === 'LDGE' ? recorded : [show])
    );
    connect();
    await service.read();
    assert.equal(status().error, null);
    assert.equal(get('busCurrentLimit'), 120);
    assert.equal(get('sportCurrentLimit'), 250);
    assert.equal(get('phaseCurrentMax'), 9960);
    await until('live data', () => live.length > 0);
    disconnect();
    assert.equal(
        toHex(shows()[0]),
        '02 53 48 4f 57 00 00 00 00 00 aa 00 00 00 0a aa 05 d2 00 51'
    );
    assert.equal(live[0].first, 77.1);
    assert.equal(live[0].second, -0.1);
    assert.equal(live[0].gear, 1);
    assert.equal(live[0].flags, 0x40 | 0x10 | 0x08);
});

test('pages only count when they are of one answer', () => {
    const collect = (order: number[]) => {
        const collector = new PageCollector();
        const results = order.map((page) =>
            // The first setting of a page says which one it is in the row.
            collector.add([0x05, 0x52, page, ...new Array(17).fill(page)])
        );

        return { collector, complete: results.indexOf(true) };
    };
    const good = Array.from({ length: 119 }, (_x, i) => 1 + Math.floor(i / 17));

    for (const [name, order, complete] of [
        ['last page first', [7, 6, 5, 4, 3, 2, 1], 6],
        ['first page first', [1, 2, 3, 4, 5, 6, 7], 6],
        ['a late page before', [1, 7, 6, 5, 4, 3, 2, 1], 7],
        ['late pages before', [3, 2, 1, 7, 6, 5, 4, 3, 2, 1], 9],
        ['an answer that was cut off', [7, 6, 5, 7, 6, 5, 4, 3, 2, 1], 9],
        ['a late page in the middle', [7, 6, 5, 1, 4, 3, 2], -1],
        ['a missing page', [7, 6, 5, 3, 2, 1], -1],
        ['a page twice', [7, 6, 6, 5, 4, 3, 2, 1], -1],
        ['two halves', [4, 3, 2, 1, 7, 6, 5], -1],
        ['nothing', [], -1],
    ] as const) {
        const result = collect([...order]);
        assert.equal(result.complete, complete, name);
        assert.deepEqual(
            result.collector.settings,
            complete < 0 ? null : good,
            name
        );
        assert.deepEqual(result.collector.seen, [...order], name);
    }

    const { collector } = collect([7, 6, 5, 4, 3, 2, 1]);
    assert.equal(
        collector.add([0x05, 0x52, 7, ...new Array(17).fill(9)]),
        true
    );
    assert.deepEqual(collector.settings, good, 'nothing changes it');
    // Not even all pages of another answer
    [6, 5, 4, 3, 2, 1].forEach((page) =>
        collector.add([0x05, 0x52, page, ...new Array(17).fill(9)])
    );
    assert.deepEqual(collector.settings, good);
    assert.equal(new PageCollector().add(showReply), false);
});

test('a read never has pages of the request before it', async () => {
    const t = setup();
    // The settings change between the two requests.
    const now = [...settings];
    now[1] = 3;
    now[14] = 0xd4;
    let count = 0;
    t.device.answer = (command) => {
        if (command !== 'LDGE') {
            return [showReply];
        }

        count += 1;

        if (count > 1) {
            return pages(now).reverse();
        }

        // The last page is late, but it was already under way.
        const [last, ...others] = pages(settings);
        setTimeout(() => t.messages.next(last), 22);

        return others.reverse();
    };
    t.service.timing.settle = 20;
    t.connect();
    await t.service.read();
    assert.equal(count, 2);
    assert.deepEqual(t.settingsService.snapshot().controller!.original, now);
    await until('requests', () => t.shows().length > 1);
    assert.ok(t.shows().every((x) => x[17] === 0xd4));
});

test('an incomplete read is waited for on the next connection too', async () => {
    const t = setup(() => []);
    t.service.timing.settle = 30;
    t.connect();
    await wait(2);
    assert.equal(t.sent.length, 1);
    t.transport.next('reconnecting');
    t.device.answer = goodAnswer;
    t.connect();
    await wait(10);
    assert.equal(t.sent.length, 1);
    await t.service.read();
    assert.equal(t.status().state, 'live');
});

test('settings are not current after any silence', async () => {
    const t = setup();
    const current = () => [
        t.settingsService.snapshot().current,
        t.service.settingsAreCurrent(),
    ];
    assert.deepEqual(current(), [false, false]);
    t.connect();
    assert.deepEqual(current(), [false, false], 'before they are read');
    await t.service.read();
    assert.deepEqual(current(), [true, true]);
    // The adapter moves to another vehicle, which is silent at first.
    t.settingsService.setText('polePairs', '4');
    t.device.answer = () => [];
    await until('silence', () => t.status().state === 'noAnswer');
    assert.deepEqual(current(), [false, false]);
    assert.equal(t.get('polePairs'), 4, 'the changes stay');
    await t.service.read();
    assert.deepEqual(current(), [false, false], 'after a failed read');
    t.device.answer = answerWith(other);
    await until('live data', () => t.status().state === 'live');
    assert.deepEqual(current(), [true, true]);
    assert.equal(t.get('voltageCalibration'), 1491);
    assert.deepEqual(t.settingsService.snapshot().editsNews, {
        fields: ['polePairs'],
        id: 'discarded',
    });
    t.disconnect();
    assert.deepEqual(current(), [false, false]);
});

test('settings are not current any more after a pause', async () => {
    const t = setup();
    t.service.timing.trust = 60;
    t.connect();
    await t.service.read();
    t.service.pause();
    assert.equal(t.settingsService.snapshot().current, true);
    await until(
        'they are not certain',
        () => !t.settingsService.snapshot().current
    );
    assert.equal(t.service.settingsAreCurrent(), false);
    t.sent.length = 0;
    await wait(10);
    assert.equal(t.sent.length, 0, 'this sends nothing');
    assert.equal(t.status().state, 'paused');
    await t.service.read();
    assert.equal(t.settingsService.snapshot().current, true);
    assert.equal(t.status().state, 'paused');
});

test('time that passed without running anything counts', async () => {
    const t = setup();
    t.service.timing.trust = 60000;
    t.connect();
    await t.service.read();
    const realNow = Date.now;

    try {
        Date.now = () => realNow() + 3600000;
        // Nothing could tell this one yet.
        assert.equal(t.settingsService.snapshot().current, true);
        assert.equal(t.service.settingsAreCurrent(), false);
    } finally {
        Date.now = realNow;
    }
});

test('changes survive a drop, and the user hears about anything else', async () => {
    const t = setup();
    t.connect();
    await t.service.read();
    t.settingsService.setText('polePairs', '4');
    t.transport.next('reconnecting');
    t.connect();
    await t.service.read();
    assert.equal(t.get('polePairs'), 4);
    assert.equal(t.settingsService.snapshot().editsNews, null);
    // Such as a cable that was plugged in again. It may be another vehicle.
    t.disconnect();
    t.connect();
    await t.service.read();
    assert.equal(t.get('polePairs'), 4);
    assert.equal(t.settingsService.snapshot().controller!.kept, true);
    t.transport.next('reconnecting');
    t.device.answer = answerWith(other);
    t.connect();
    await t.service.read();
    assert.equal(t.get('polePairs'), 47);
    assert.equal(t.settingsService.snapshot().editsNews?.id, 'discarded');
});

test('a problem with sending starts over when the connection can', async () => {
    for (const send of [
        () => Promise.reject(new Error('gone')),
        () => new Promise<void>(() => {}),
    ]) {
        const t = setup();
        t.device.restarts = true;
        t.connect();
        await until('live data', () => t.live.length > 0);
        t.states.length = 0;
        di(ReportService).clear();
        t.device.send = send;
        await until('the restart', () => t.status().state === 'reconnecting');
        assert.equal(t.device.closed, 0);
        assert.equal(t.status().error, null);
        await until('a line in the problem report', () =>
            /NOTE FAILED .*REV_404[34]/.test(di(ReportService).text())
        );
        const count = t.sent.length;
        await wait(30);
        assert.equal(t.sent.length, count, 'nothing is sent in between');
        t.device.send = null;
        t.live.length = 0;
        t.connect();
        await until('live data', () => t.live.length > 0);
        assert.equal(commandOf(t.sent[count]), 'LDGE', 'from the start');
        assert.deepEqual(t.states, ['reconnecting', 'reading', 'live']);
    }
});

test('Try Again during a failing read does not wait', async () => {
    const t = setup(() => []);
    t.service.timing.retryInterval = 60000;
    t.connect();
    await t.service.read();
    // This one is by itself, and the user asks while it runs.
    t.service.timing.retryInterval = 1;
    t.service.startLive();
    await t.service.read();
    await until('a request', () => t.status().state === 'noAnswer');
    const count = t.sent.length;
    await until('a request by itself', () => t.sent.length > count);
    t.service.timing.retryInterval = 60000;
    t.device.answer = goodAnswer;
    await t.service.read();
    assert.equal(t.status().state, 'live');
});

test('settings are not current while waiting after a failed read', async () => {
    const t = setup();
    t.connect();
    await t.service.read();
    t.service.pause();
    t.service.timing.retryInterval = 60000;
    t.device.answer = () => [];
    // The controller was trusted until this one.
    assert.equal(t.settingsService.snapshot().current, true);
    await t.service.read();
    assert.equal(t.status().state, 'noAnswer');
    assert.equal(t.settingsService.snapshot().current, false);
});
