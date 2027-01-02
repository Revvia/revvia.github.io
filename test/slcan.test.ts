import { claimAdapter } from '../src/recording/adapter-use';
import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { BehaviorSubject } from 'rxjs';
import {
    CanFrame,
    EXTENDED,
    FrameBuffer,
    REMOTE,
} from '../src/recording/frames';
import { ClockEstimator } from '../src/recording/clock-relation';
import { FirstFirmware, NewFirmware, SimPort } from './slcan-devices';
import { frame } from './recording-devices';
import { headerText, RecordingWriter } from '../src/recording/recording-text';
import {
    CLEAR_LINE,
    parseSlcanLine,
    parseVersion,
    SlcanCommand,
    SlcanCommands,
    SlcanMessage,
    SlcanReader,
    speedCommand,
} from '../src/recording/slcan';
import { Problem } from '../src/controller/problem';
import { RecordingService } from '../src/services/recording.service';
import { SerialService, SerialState } from '../src/services/serial.service';
import { SerialSource } from '../src/recording/serial-source';
import { SourceSink } from '../src/recording/source';
import { steadyNow } from '../src/controller/clock';
import { until, wait } from './helpers';

Object.assign(globalThis, {
    __BUILD_DATE__: '',
    __REVVIA_VERSION__: 'test',
});

const running: (() => Promise<unknown>)[] = [];
afterEach(async () => {
    for (const stop of running.splice(0)) {
        await stop();
    }
});

const problem = (id: string) => (error: unknown) =>
    error instanceof Problem && error.id === id
        ? true
        : assert.fail(`${id}: ${error}`);

// The browser with the ports that are plugged in. Lets the user choose the first
// one that fits.
const setPorts = (...ports: SimPort[]) => {
    const requests: any[] = [];
    const listeners: ((event: any) => void)[] = [];
    const serial = {
        addEventListener: (name: string, listener: (event: any) => void) => {
            assert.ok(['connect', 'disconnect'].includes(name));

            if (name === 'disconnect') {
                listeners.push(listener);
            }
        },
        getPorts: async (): Promise<SimPort[]> => [],
        requestPort: async (options?: { filters: SerialPortFilter[] }) => {
            requests.push(options);
            const found = ports.find(
                (port) =>
                    !options ||
                    options.filters.some(
                        (x) =>
                            x.usbProductId === port.usbProductId &&
                            x.usbVendorId === port.usbVendorId
                    )
            );

            if (!found) {
                throw new DOMException('No port selected.', 'NotFoundError');
            }

            return found;
        },
    };
    Object.defineProperty(globalThis, 'navigator', {
        configurable: true,
        value: { serial, userAgent: 'test' },
    });

    return {
        ports,
        requests,
        serial,
        unplug: (port: SimPort) => {
            port.unplug();
            listeners.forEach((x) => x({ target: port }));
        },
    };
};

const newSink = () => {
    const events: string[] = [];
    const failures: Error[] = [];
    const frames: CanFrame[] = [];
    const batches: number[] = [];
    const sink: SourceSink = {
        busErrors: (count) => events.push(`errors ${count}`),
        clock: () => assert.fail('It has no clock.'),
        damaged: () => events.push('damaged'),
        failed: (error) => {
            events.push('failed');
            failures.push(error);
        },
        frames: (more, received) => {
            assert.ok(more.every((x) => x.time === received));
            batches.push(more.length);
            frames.push(...more);
            events.push(...more.map((x) => `${x.id}`));
        },
        interrupted: () => assert.fail('It never comes back by itself.'),
        lost: (count) => events.push(`lost ${count}`),
        restarted: () => assert.fail('It has no clock.'),
        resumed: () => assert.fail('It never comes back by itself.'),
    };

    return { batches, events, failures, frames, sink };
};

const setup = (port = new SimPort()) => {
    const browser = setPorts(port);
    const source = new SerialSource();
    // The limits are long, because the computer can be slow.
    Object.assign(source.timing, { answer: 3000, check: 5000, drain: 20 });
    running.push(() => source.stop());

    return {
        ...browser,
        firmware: port.firmware as NewFirmware,
        port,
        source,
        ...newSink(),
    };
};

const CLEAR = `${CLEAR_LINE}\r`;
const ASKED = `${CLEAR}C\rV\r`;

// Nothing that sends a frame, whatever the first letter means to an adapter
const checkHarmless = (written: string) => {
    for (const line of written.split('\r').slice(0, -1)) {
        assert.ok(line, 'no empty line');
        assert.doesNotMatch(line, /^[tTrRdDbB]/);
    }

    assert.ok(!written || written.endsWith('\r'));
};

test('makes only commands that are allowed', () => {
    const commands = new SlcanCommands();
    const text = (...x: string[]) =>
        new TextDecoder().decode(commands.bytes(...x));

    for (const command of [
        't1230',
        'T000001230',
        'r1230',
        'R000001230',
        'd1230',
        'D000001230',
        'b1230',
        'B000001230',
        'O',
        'ON',
        'OE',
        'OI',
        'M0',
        '',
        'C\rt1230',
    ]) {
        assert.throws(() => text(command), /REV_6601/, command);
    }

    // Only after the silent mode was confirmed, and closing forgets it.
    assert.throws(() => text(SlcanCommand.OPEN_SILENT), /REV_6601/);
    assert.throws(() => text('M1', 'OS'), /REV_6601/);
    commands.confirmSilent();
    assert.equal(text('OS'), 'OS\r');
    assert.equal(text('C'), 'C\r');
    assert.throws(() => text('OS'), /REV_6601/);
    commands.confirmSilent();
    assert.throws(() => text('C', 'OS'), /REV_6601/);
    assert.deepEqual([125, 250, 500, 1000, 750].map(speedCommand), [
        'S4',
        'S5',
        'S6',
        'S8',
        undefined,
    ]);
});

test('reads frames', () => {
    const read = (text: string) => {
        const message = parseSlcanLine(text);
        assert.equal(message.kind, 'frame', text);
        const { data, dlc, id } = (message as { frame: CanFrame }).frame;

        return [id, dlc, ...data];
    };
    assert.deepEqual(read('t12320aFF'), [0x123, 2, 0x0a, 0xff]);
    assert.deepEqual(read('t7FF0'), [0x7ff, 0]);
    assert.deepEqual(read('T1FFFFFFF101'), [EXTENDED + 0x1fffffff, 1, 1]);
    assert.deepEqual(read('r1234'), [REMOTE + 0x123, 4]);
    assert.deepEqual(read('R000001230'), [EXTENDED + REMOTE + 0x123, 0]);
    const eight = '0102030405060708';
    const bytes = [1, 2, 3, 4, 5, 6, 7, 8];
    assert.deepEqual(read(`t1238${eight}`), [0x123, 8, ...bytes]);
    // It adds bytes that were not on the bus.
    assert.deepEqual(read(`t1239${eight}`), [0x123, 9, ...bytes]);
    assert.deepEqual(read(`t1239${eight}AABBCCDD`), [0x123, 9, ...bytes]);
    assert.deepEqual(read(`t123F${eight}${'00'.repeat(56)}`), [
        0x123,
        15,
        ...bytes,
    ]);

    for (const text of [
        't',
        't12',
        't8000',
        'T200000000',
        't1232AA',
        't1232AABBCC',
        't1232AAB',
        't123GAA',
        't12320Ag0',
        'r1231AABB',
        `t1239${eight}AA`,
        'x1230',
        ' t1230',
        // CAN FD
        `d1238${eight}`,
        `B000001239${eight}AABBCCDD`,
        `b123F${'00'.repeat(64)}`,
        'E00',
        '#12',
    ]) {
        assert.equal(parseSlcanLine(text).kind, 'damaged', text);
    }
});

test('reads what the adapter says about itself', () => {
    const about = (text: string) => {
        const { text: _text, ...message } = parseSlcanLine(text);

        return message;
    };
    assert.deepEqual(about(''), { code: '', kind: 'answer' });
    assert.deepEqual(about('#'), { code: '', kind: 'answer' });
    assert.deepEqual(about('#4'), { code: '4', kind: 'answer' });
    assert.deepEqual(about('>x'), { kind: 'text' });
    const error = (busError: boolean, lost: boolean) => ({
        busError,
        kind: 'error',
        lost,
    });
    assert.deepEqual(about('E03000000'), error(true, false));
    assert.deepEqual(about('E20000080'), error(true, false));
    // It could not keep up, or USB couldn't.
    assert.deepEqual(about('E00010000'), error(false, true));
    assert.deepEqual(about('E00080000'), error(false, true));
    // Only about sending
    assert.deepEqual(about('E00160000'), error(false, false));

    const board = '+Board: Multiboard\tMCU: STM32G431\t';
    assert.deepEqual(parseVersion(`${board}Slcan: 107\tClock: 160`), {
        kind: 'silent',
        version: '107',
    });

    // Any version of the first firmware, and copies of it
    for (const [version, source] of [
        ['b158aa7', 'github.com/normaldotcom/canable2.git'],
        // From a real adapter
        ['16e7497-dirty', 'github.com/normaldotcom/canable2.git'],
        ['b158aa7', 'github.com/someone/canable2.git'],
        ['9fddea4', 'github.com/normaldotcom/canable-fw.git'],
        ['v1.2-3-gb158aa7-dirty', 'git@example.com:someone/adapter.git'],
        ['v1.2', 'github.com/someone/adapter.git'],
        ['b158aa7', ''],
    ]) {
        assert.deepEqual(
            parseVersion(`${version} ${source}`),
            { kind: 'first', version },
            version
        );
    }

    for (const text of [
        '',
        'V1013',
        `${board}Clock: 160`,
        `${board}Slcan: 1234567\tClock: 160`,
        't1230',
        't12381122334455667788',
        'b158aa7',
        'OK then',
        'OK',
    ]) {
        assert.equal(parseVersion(text), null, text);
    }
});

test('reads lines that are cut anywhere, with garbage between them', () => {
    const all =
        't1232AABB\r\x07T0000012300\rxt1\r#4\rt12\x07\r' +
        `${'9'.repeat(5000)}\rt7FF0\r\xff\x00\r${'9'.repeat(400)}\x07r1234\rt12`;
    const bytes = Uint8Array.from(all, (x) => x.charCodeAt(0));
    const kinds = (size: number) => {
        const reader = new SlcanReader();
        const messages: SlcanMessage[] = [];

        for (let i = 0; i < bytes.length; i += size) {
            messages.push(...reader.add(bytes.slice(i, i + size)));
        }

        return messages.map(({ kind }) => kind);
    };
    const expected = [
        'frame',
        'answer',
        'damaged',
        'damaged',
        'answer',
        // Cut off by a failed command
        'damaged',
        'answer',
        'answer',
        'damaged',
        'frame',
        'damaged',
        'damaged',
        'answer',
        'frame',
    ];

    for (const size of [1, 2, 3, 7, 64, 10000]) {
        assert.deepEqual(kinds(size), expected, `${size}`);
    }
});

test('records frames, and only listens', async () => {
    const { batches, events, firmware, frames, port, requests, sink, source } =
        setup();
    const before = steadyNow() * 1000;
    assert.equal(
        await source.start(250, sink),
        'CAN adapter USB 16d0:117e, slcan protocol, CANable 2.5 software with version 107, sample point 75.0 %, it may not report every loss, times from when frames arrived'
    );
    assert.deepEqual(requests, [
        {
            filters: [
                { usbProductId: 0x117e, usbVendorId: 0x16d0 },
                { usbProductId: 0x4001, usbVendorId: 0x303a },
                { usbProductId: 0x1001, usbVendorId: 0x303a },
            ],
        },
    ]);
    assert.equal(port.written, `${ASKED}MFED\rS5\rM1\rOS\r`);
    assert.deepEqual([firmware.bus, firmware.speed], ['silent', 250]);
    assert.ok(port.options.bufferSize > 10000);

    // In one read
    firmware.receive(frame(1, 1, 2), frame(EXTENDED + 2), frame(1, 3));
    await until('they arrived', () => frames.length === 3);
    assert.deepEqual(batches, [3]);
    assert.deepEqual(
        frames.map((x) => [x.id, ...x.data]),
        [[1, 1, 2], [EXTENDED + 2], [1, 3]]
    );
    assert.ok(frames[0].time >= before);
    // What goes wrong stays between the frames.
    port.say('t0050\rE03000000\rE00010000\rd0060\rt0070\rt00');
    port.say('80\r>text\r');
    await until('the last', () => events.includes('8'));
    assert.deepEqual(events.slice(3), [
        '5',
        'errors 1',
        'lost null',
        'damaged',
        '7',
        '8',
    ]);
    const finished = source.finish();
    firmware.receive(frame(9));
    await finished;
    assert.equal(events.at(-1), '9');
    // Closing the port doesn't throw it away.
    assert.ok(port.written.endsWith('OS\rC\r'));
    assert.deepEqual([firmware.bus, port.isOpen], [null, false]);
    assert.deepEqual(firmware.modes, ['silent']);
    assert.deepEqual(firmware.sent, []);
    checkHarmless(port.written);

    // The same adapter again, without a list
    await source.start(1000, sink);
    assert.equal(firmware.speed, 1000);
    assert.equal(requests.length, 1);
    await source.stop();
    assert.deepEqual(firmware.modes, ['silent', 'silent']);
    assert.equal(events.includes('failed'), false);
});

test('does not use the first firmware without asking', async () => {
    const { events, port, requests, sink, source } = setup(
        new SimPort(new FirstFirmware())
    );
    const firmware = port.firmware;
    await assert.rejects(source.start(250, sink), problem('serialNotSilent'));
    assert.equal(port.written, `${ASKED}C\r`);
    assert.deepEqual([firmware.modes, firmware.sent], [[], []]);
    assert.equal(port.isOpen, false);
    assert.deepEqual(events, []);
    // The next time, another one can be chosen.
    await assert.rejects(source.start(250, sink));
    assert.equal(requests.length, 2);

    // This is the reason: it takes M1, and is not silent.
    'M1\rO\r'.split('').forEach((x) => firmware.take(x.charCodeAt(0)));
    assert.deepEqual(firmware.modes, ['normal']);
});

// An adapter with the first firmware. Without "answer", the user has not answered.
const setupFirst = (answer?: number) => {
    const t = setup(new SimPort(new FirstFirmware()));
    const first = t.port.firmware as FirstFirmware;
    const asked: number[] = [];
    let give = (_bitRate: number) => {};
    const agree = (bitRate: number) => {
        asked.push(bitRate);

        return answer
            ? Promise.resolve(answer)
            : new Promise<number>((resolve) => (give = resolve));
    };

    return { ...t, agree, asked, first, give: (x: number) => give(x) };
};

const SETTINGS = 'C\rA0\rS5\rM1\rV\r';

test('records with the first firmware after the user agreed', async () => {
    const t = setupFirst();
    const started = t.source.start(250, t.sink, t.agree);
    await until('the question', () => t.asked.length === 1);
    await wait(20);
    // It is off the bus, however long this takes.
    assert.equal(t.port.written, ASKED);
    assert.deepEqual([t.asked, t.first.modes], [[250], []]);
    t.give(250);
    assert.equal(
        await started,
        'CAN adapter USB 16d0:117e, slcan protocol, first CANable 2 software b158aa7, it does not only listen but confirms frames, sample point probably 88.2 %, it reports no losses and no errors, times from when frames arrived'
    );
    await until('it is open', () => t.first.bus === 'normal');
    assert.equal(t.port.written, `${ASKED}${SETTINGS}O\r`);
    assert.deepEqual([t.first.speed, t.first.autoRetry], [250, false]);
    t.first.receive(frame(1, 5), { ...frame(REMOTE + 2), dlc: 3 });
    await until('they arrived', () => t.frames.length === 2);
    assert.deepEqual(
        t.frames.map((x) => [x.id, x.dlc, ...x.data]),
        [
            [1, 1, 5],
            [REMOTE + 2, 3],
        ]
    );
    // An answer that is late isn't a frame that is missing.
    t.port.say(`${t.first.version}\r`);
    await t.source.finish();
    assert.deepEqual(t.events, ['1', `${REMOTE + 2}`]);
    assert.equal(t.port.written, `${ASKED}${SETTINGS}O\rC\rA1\r`);
    assert.deepEqual(
        [t.first.bus, t.first.autoRetry, t.port.isOpen],
        [null, true, false]
    );
    checkHarmless(t.port.written);

    // It asks again each time.
    const again = t.source.start(500, t.sink, t.agree);
    await until('the question', () => t.asked.length === 2);
    assert.deepEqual([t.asked, t.first.bus], [[250, 500], null]);
    t.give(500);
    await again;
    await until('it is open', () => t.first.bus === 'normal');
    assert.equal(t.first.speed, 500);
    assert.deepEqual(t.first.transmitted, []);
});

test('records with another version of the first firmware', async () => {
    const t = setupFirst();
    t.first.version = '16e7497-dirty github.com/normaldotcom/canable2.git';
    const started = t.source.start(250, t.sink, t.agree);
    await until('the question', () => t.asked.length === 1);
    assert.deepEqual(t.first.modes, []);
    t.give(250);
    assert.match((await started)!, /first CANable 2 software 16e7497-dirty, /);
    await until('it is open', () => t.first.bus === 'normal');
    assert.equal(t.port.written, `${ASKED}${SETTINGS}O\r`);
});

test('only opens the first firmware with the speed that was confirmed', async () => {
    const t = setupFirst(500);
    await assert.rejects(
        t.source.start(250, t.sink, t.agree),
        problem('usbSetup')
    );
    assert.deepEqual([t.first.modes, t.port.isOpen], [[], false]);
    assert.ok(t.port.written.endsWith('V\rC\rA1\r'));

    const commands = new SlcanCommands();
    const refuses = (...x: string[]) =>
        assert.throws(() => commands.bytes(...x), /REV_6601/);
    commands.confirmNormal(250);
    refuses('O');
    commands.bytes('S6');
    refuses('O');
    commands.bytes('S5');
    refuses('OS');
    // The speed is changed after that.
    refuses('S6', 'O');
    commands.bytes('S5', 'O');
    // Only once
    refuses('O');
    commands.confirmNormal(250);
    refuses('C', 'O');
    refuses('S5', 'O');
    commands.confirmNormal(750);
    refuses('O');
});

test('cancelling the question sends nothing but closing', async () => {
    const t = setupFirst();
    const started = t.source.start(250, t.sink, t.agree);
    await until('the question', () => t.asked.length === 1);
    await t.source.stop();
    assert.equal(await started, null);
    assert.equal(t.port.written, `${ASKED}C\r`);
    assert.deepEqual([t.first.modes, t.port.isOpen], [[], false]);
    // An answer that comes too late
    t.give(250);
    await wait(20);
    assert.equal(t.port.written, `${ASKED}C\r`);
    assert.deepEqual(t.events, []);
});

test('the adapter can go away during the question', async () => {
    const t = setupFirst();
    const started = t.source.start(250, t.sink, t.agree);
    await until('the question', () => t.asked.length === 1);
    t.unplug(t.port);
    await assert.rejects(started, problem('usbUnplugged'));
    t.give(250);
    await wait(20);
    assert.equal(t.port.written, ASKED);
    assert.deepEqual([t.first.modes, t.port.isOpen], [[], false]);

    // It hangs when the answer comes.
    const second = setupFirst();
    const other = second.source.start(250, second.sink, second.agree);
    await until('the question', () => second.asked.length === 1);
    second.source.timing.answer = 50;
    second.port.isDead = true;
    second.give(250);
    await assert.rejects(other, problem('usbSetup'));
    assert.doesNotMatch(second.port.written, /O\r/);
});

test('does not ask for CANable 2.5, which only listens', async () => {
    const newer = setup();
    await newer.source.start(250, newer.sink, () =>
        assert.fail('It only listens.')
    );
    assert.equal(newer.firmware.bus, 'silent');
});

test('frames that another program left are never sent', async () => {
    const t = setupFirst(250);
    't1230\rt4560\rT1'.split('').forEach((x) => t.first.take(x.charCodeAt(0)));
    await t.source.start(250, t.sink, t.agree);
    await until('it is open', () => t.first.bus === 'normal');
    t.first.loop();
    assert.deepEqual(t.first.transmitted, []);
    assert.equal(t.first.sent.length, 2);
});

test('a first firmware that hangs is not a quiet bus', async () => {
    const t = setupFirst(250);
    Object.assign(t.source.timing, { answer: 200, check: 10 });
    await t.source.start(250, t.sink, t.agree);
    await until('some questions', () => /O\r(V\r){2,}$/.test(t.port.written));
    assert.deepEqual([t.events, t.first.bus], [[], 'normal']);
    Object.assign(t.source.timing, { answer: 20, close: 20 });
    t.port.isDead = true;
    await until('it noticed', () => t.events.includes('failed'));
    assert.deepEqual(t.events, ['lost null', 'failed']);
});

test('one answer that is missing does not end a recording', async () => {
    const t = setupFirst(250);
    Object.assign(t.source.timing, { answer: 200, check: 10 });
    await t.source.start(250, t.sink, t.agree);
    await until('it is open', () => t.first.bus === 'normal');
    const { say } = t.first;
    let missed = 0;
    t.first.say = () => {
        missed += 1;
        t.first.say = say;
    };
    t.source.timing.answer = 50;
    const asked = () => t.port.written.split('O\r')[1].length;
    await until('it was missed', () => missed === 1);
    const before = asked();
    t.source.timing.answer = 200;
    await until('more questions', () => asked() > before + 6);
    assert.deepEqual([t.events, t.first.bus], [[], 'normal']);
});

test('ends when the port never finishes closing', async () => {
    const t = setupFirst(250);
    await t.source.start(250, t.sink, t.agree);
    await until('it is open', () => t.first.bus === 'normal');
    t.source.timing.close = 50;
    let closes = 0;
    t.port.close = () => {
        closes += 1;

        return new Promise(() => {});
    };
    await t.source.stop();
    assert.deepEqual([closes, t.first.bus], [1, null]);
});

test('waits for the last frames at the end', async () => {
    const t = setupFirst(250);
    t.source.timing.drain = 200;
    await t.source.start(250, t.sink, t.agree);
    await until('it is open', () => t.first.bus === 'normal');
    const finished = t.source.finish();
    await wait(30);
    t.first.receive(frame(9, 1));
    await finished;
    assert.deepEqual(t.events, ['9']);
    assert.equal(t.first.bus, null);
});

test('ends what another program left in the adapter', async () => {
    const type = (port: SimPort, text: string) =>
        text.split('').forEach((x) => port.firmware.take(x.charCodeAt(0)));

    // Half a frame, with every length that fits
    for (let length = 1; length <= 155; length += 11) {
        const port = new SimPort(new FirstFirmware());
        const { sink, source } = setup(port);
        type(port, 'O\r');
        type(
            port,
            't1238112233445566778899'.padEnd(length, '0').slice(0, length)
        );
        await assert.rejects(
            source.start(250, sink),
            problem('serialNotSilent')
        );
        assert.deepEqual(port.firmware.sent, [], `${length}`);
        // It was open, and would go on confirming frames.
        assert.equal(port.firmware.bus, null);
    }

    // The first firmware sends a frame again with an empty line.
    const first = new FirstFirmware();
    't1230\r\r'.split('').forEach((x) => first.take(x.charCodeAt(0)));
    assert.equal(first.sent.length, 2);
    const again = new SimPort(new FirstFirmware());
    const t = setup(again);
    type(again, 't1230\r');
    await assert.rejects(t.source.start(250, t.sink));
    assert.equal(again.firmware.sent.length, 1);

    for (const left of [
        't',
        't1232',
        't1238112233445566778',
        'T0'.repeat(80),
    ]) {
        const { firmware, port, sink, source } = setup();
        // Open in the normal mode, with other reports
        type(port, 'S6\rON\rMF\r');
        assert.equal(firmware.bus, 'normal');
        type(port, left);
        await source.start(250, sink);
        assert.deepEqual([firmware.bus, firmware.speed], ['silent', 250]);
        assert.deepEqual(firmware.sent, []);
        await source.stop();
    }
});

test('frames of an adapter that was open do not matter', async () => {
    const port = new SimPort();
    const { events, firmware, sink, source } = setup(port);
    'S5\rON\r'.split('').forEach((x) => firmware.take(x.charCodeAt(0)));
    const { open } = port;
    port.open = async (options) => {
        await open.call(port, options);
        port.say('20102\r');
        firmware.receive(frame(1), frame(2));
    };
    await source.start(250, sink);
    assert.deepEqual(events, []);
    assert.deepEqual(firmware.modes, ['normal', 'silent']);
});

test('is only on the bus when the adapter says that it listens', async () => {
    const attempt = async (
        id: string,
        broken: Record<string, string | null>
    ) => {
        const { firmware, port, sink, source } = setup();
        source.timing.answer = 100;
        firmware.broken = broken;
        await assert.rejects(source.start(250, sink), problem(id));
        assert.deepEqual([firmware.bus, port.isOpen], [null, false]);
        checkHarmless(port.written);

        return port.written;
    };
    // An error, no answer, or the answer without the reports
    assert.doesNotMatch(await attempt('usbSetup', { M1: '2' }), /OS/);
    assert.doesNotMatch(await attempt('usbSetup', { M1: null }), /OS/);
    assert.doesNotMatch(await attempt('usbSetup', { MFED: '' }), /OS/);
    assert.doesNotMatch(await attempt('usbSetup', { S5: '6' }), /OS/);
    // Maybe it is open. So it is closed again.
    assert.match(await attempt('usbSetup', { OS: '5' }), /OS\rC\r$/);
    assert.match(await attempt('serialNotSilent', { OS: null }), /OS\rC\r$/);
    assert.match(await attempt('serialNotSilent', { OS: '' }), /OS\rC\r$/);
    assert.match(
        await attempt('serialNotSilent', { OS: '>Nominal: 250k baud, 75.0%' }),
        /OS\rC\r$/
    );
    assert.match(
        await attempt('serialNotSilent', {
            OS: '>Operation Mode: External Loopback',
        }),
        /OS\rC\r$/
    );
});

test('sends nothing to another device', async () => {
    const blue = new SimPort();
    Object.assign(blue, { usbProductId: 0x55d8, usbVendorId: 0x1a86 });
    const { requests, serial, sink, source } = setup(blue);
    // It isn't in the list.
    assert.equal(await source.start(250, sink), null);
    assert.equal(requests.length, 1);
    // Even if it were
    serial.requestPort = async () => blue;
    await assert.rejects(source.start(250, sink), problem('serialUnknown'));
    assert.deepEqual([blue.opens, blue.written], [0, '']);

    // One with the same IDs that says something else, or nothing
    for (const answer of ['V1013', null]) {
        const t = setup();
        t.source.timing.answer = 100;
        t.firmware.broken = {
            [CLEAR_LINE]: null,
            V: answer === null ? null : `>${answer}`,
        };
        await assert.rejects(
            t.source.start(250, t.sink),
            problem('serialUnknown')
        );
        assert.equal(t.port.written, ASKED);
        assert.deepEqual([t.firmware.modes, t.port.isOpen], [[], false]);
    }
});

test('says when the port can not be used', async () => {
    const { port, requests, sink, source } = setup();
    port.isBusy = true;
    await assert.rejects(source.start(250, sink), problem('serialAccess'));
    port.isBusy = false;
    await source.start(250, sink);
    assert.equal(requests.length, 2);
    await source.stop();

    port.isSlow = true;
    source.timing.open = 20;
    await assert.rejects(source.start(250, sink), problem('serialAccess'));
    // It opens too late.
    port.finishOpening();
    await until('it is closed again', () => port.closes === 2);
    assert.equal(port.isOpen, false);

    navigator.serial.requestPort = async () => {
        throw new DOMException('Policy', 'SecurityError');
    };
    await assert.rejects(source.start(250, sink), problem('blocked'));
    const other = setup();
    await assert.rejects(
        other.source.start(750, other.sink),
        problem('usbBitRate')
    );
});

test('can be stopped while it starts', async () => {
    const { firmware, port, sink, source } = setup();
    port.isSlow = true;
    const started = source.start(250, sink);
    await until('it opens', () => port.opens === 1);
    const stopped = source.stop();
    port.finishOpening();
    await stopped;
    assert.equal(await started, null);
    assert.equal(port.isOpen, false);
    port.isSlow = false;

    // Right when each command arrives
    for (const command of ['V', 'MFED', 'S5', 'M1', 'OS']) {
        let stopping: Promise<void> | null = null;
        firmware.onCommand = (line) => {
            if (line === command) {
                stopping ??= source.stop();
            }
        };
        assert.equal(await source.start(250, sink), null, command);
        assert.ok(stopping, command);
        await stopping;
        assert.deepEqual([firmware.bus, port.isOpen], [null, false], command);
    }

    firmware.onCommand = () => {};
    assert.ok(firmware.modes.every((x) => x === 'silent'));
    await source.start(250, sink);
    assert.equal(firmware.bus, 'silent');
});

test('says when the adapter was unplugged', async () => {
    const { events, failures, port, requests, sink, source, unplug } = setup();
    await source.start(250, sink);
    unplug(port);
    await until('it noticed', () => events.includes('failed'));
    await wait(10);
    assert.deepEqual(events, ['failed']);
    assert.ok(problem('usbLost')(failures[0]));
    await source.stop();
    assert.equal(port.isOpen, false);
    await source.start(250, sink);
    assert.equal(requests.length, 2);

    // While it starts
    const second = setup();
    second.firmware.broken = { V: null };
    const started = second.source.start(250, second.sink);
    await until('it asked', () => second.firmware.commands.includes('V'));
    second.unplug(second.port);
    await assert.rejects(started, problem('usbUnplugged'));
});

test('goes on after the browser lost something', async () => {
    const { events, firmware, port, sink, source } = setup();
    await source.start(250, sink);
    port.overrun();
    await until('it noticed', () => events.length === 1);
    firmware.receive(frame(3));
    await until('the frame', () => events.length === 2);
    assert.deepEqual(events, ['lost null', '3']);
});

test('an adapter that hangs or left the bus is not a quiet bus', async () => {
    const quiet = async (change: (x: ReturnType<typeof setup>) => void) => {
        const t = setup();
        Object.assign(t.source.timing, { answer: 200, check: 10 });
        await t.source.start(250, t.sink);
        const { commands } = t.firmware;
        const count = commands.length;
        // While it works, it stays open.
        await until('some questions', () => commands.length > count + 2);
        assert.deepEqual(t.events, []);
        assert.ok(commands.slice(count).every((x) => x === 'M1'));
        assert.equal(t.firmware.bus, 'silent');
        t.source.timing.answer = 20;
        change(t);
        await until('it noticed', () => t.events.includes('failed'));
        assert.deepEqual(t.events, ['lost null', 'failed']);
        assert.ok(problem('usbLost')(t.failures[0]));
        t.source.timing.close = 20;
        await t.source.stop();
        assert.equal(t.port.isOpen, false);
    };
    await quiet((t) => (t.port.isDead = true));
    // The computer slept.
    await quiet((t) => t.firmware.sleep());
});

test('closes the adapter when the page is left', async () => {
    const leave: (() => void)[] = [];
    const { addEventListener } = window;
    window.addEventListener = ((name: string, action: () => void) => {
        if (name === 'pagehide') {
            leave.push(action);
        }
    }) as any;

    try {
        const { firmware, sink, source } = setup();
        leave.forEach((x) => x());
        await source.start(250, sink);
        leave.forEach((x) => x());
        await until('it is closed', () => firmware.bus === null);
    } finally {
        window.addEventListener = addEventListener;
    }
});

test('the question does not disturb the port of the controller', async () => {
    const t = setupFirst();
    const blue = new SimPort();
    Object.assign(blue, { usbProductId: 0x55d8, usbVendorId: 0x1a86 });
    t.ports.unshift(blue);
    const serial = new SerialService();
    running.push(() => serial.disconnect());
    await serial.connect();
    const started = t.source.start(250, t.sink, t.agree);
    await until('the question', () => t.asked.length === 1);
    await serial.sendBytes(Uint8Array.of(0xc9));
    await until('it was sent', () => blue.written === '\xc9');
    // Nor the other way round
    t.unplug(blue);
    await serial.disconnect();
    t.give(250);
    assert.ok(await started);
    await until('it is open', () => t.first.bus === 'normal');
    assert.equal(blue.written, '\xc9');
});

test('the port of the controller and this one do not disturb each other', async () => {
    const blue = new SimPort();
    Object.assign(blue, { usbProductId: 0x55d8, usbVendorId: 0x1a86 });
    const can = new SimPort();
    // The controller's list has both, and the blue cable comes first.
    const browser = setPorts(blue, can);
    const serial = new SerialService();
    running.push(() => serial.disconnect());
    let state = SerialState.CLOSED;
    const lost: Error[] = [];
    const received: number[] = [];
    serial.state().subscribe((x) => (state = x));
    serial.lost().subscribe((x) => lost.push(x));
    serial.receive().subscribe((x) => received.push(...x));
    const source = new SerialSource();
    running.push(() => source.stop());
    const { events, frames, sink } = newSink();

    await serial.connect();
    await source.start(250, sink);
    assert.deepEqual([blue.isOpen, can.isOpen], [true, true]);
    await serial.sendBytes(Uint8Array.of(0xc9, 0x14));
    blue.say('\x0d\x59');
    can.firmware.receive(frame(5));
    await until('both arrived', () => !!frames.length && received.length === 2);
    await until('it was sent', () => blue.written.length === 2);
    assert.deepEqual(received, [0x0d, 0x59]);
    checkHarmless(can.written);

    // The CAN adapter, chosen for the controller. BluetoothService refuses it while it
    // records.
    await serial.disconnect();
    browser.ports.reverse();
    const { written } = can;
    const device = await serial.connect();
    assert.throws(
        () => claimAdapter('settings', device as BluetoothDevice),
        problem('bridgeRecords')
    );
    assert.equal(can.written, written);
    can.firmware.receive(frame(6));
    await until('it goes on', () => frames.length === 2);
    browser.ports.reverse();

    // Unplugging the controller's cable
    await serial.connect();
    browser.unplug(blue);
    await until('it is closed', () => state === SerialState.CLOSED);
    assert.equal(lost.length, 1);
    can.firmware.receive(frame(7));
    await until('it still goes on', () => frames.length === 3);
    assert.deepEqual(events, ['5', '6', '7']);

    // Unplugging the CAN adapter
    await serial.connect();
    browser.unplug(can);
    await until('it noticed', () => events.includes('failed'));
    await source.stop();
    blue.say('\x01');
    await until('the controller goes on', () => received.length === 3);
    assert.equal(state, SerialState.CONNECTED);
    assert.equal(lost.length, 1);

    // Stopping one leaves the other one.
    await source.start(250, sink);
    await source.stop();
    assert.deepEqual([blue.isOpen, can.isOpen], [true, false]);
    assert.equal(blue.written.includes('?'), false);
});

test('the file does not claim to know the times better than it does', async () => {
    const { firmware, frames, sink, source } = setup();
    const clock = new ClockEstimator();
    const buffer = new FrameBuffer();
    await source.start(250, {
        ...sink,
        frames: (more, received) => {
            sink.frames(more, received);
            clock.add(more.at(-1)!.time, received);
            more.forEach((x) => buffer.add(x, 0));
        },
    });

    for (let i = 1; i < 4; i += 1) {
        firmware.receive(frame(i), frame(i, 1), frame(i, 2));
        await until('they arrived', () => frames.length === i * 3);
    }

    const relation = clock.relation()!;
    assert.deepEqual(relation, { accuracy: null, drift: 0, offset: 0 });
    const lines = new RecordingWriter([relation], [])
        .add(buffer.take())
        .trim()
        .split('\n');
    assert.deepEqual(
        lines.map((x) => x.split(' ')[2]),
        ['1', '2', '3'].flatMap((x) =>
            ['', '01', '02'].map((y) => `00${x}#${y}`)
        )
    );
    assert.equal(lines[0].split(' ')[0], lines[2].split(' ')[0]);
    const time = Math.round(frames[0].time);
    assert.ok(lines[0].startsWith(`(${`${time}`.slice(0, -6)}.`));
    assert.match(
        headerText(
            {
                ended: 0,
                segments: [relation],
                sourceKind: 'usbSerial',
                started: 0,
            } as any,
            0
        ),
        /accuracy unknown, times can be too late/
    );
});

test('a recording that could not start does not leave the adapter open', async () => {
    const { firmware, port } = setup();
    const source = new SerialSource();
    const service = new RecordingService(
        { bluetooth: source, usb: source, usbSerial: source },
        {
            create: async () => {
                throw new Problem('storageFailed', 'REV_0000 test');
            },
            protect: () => {},
        } as any,
        { status: () => new BehaviorSubject({ state: 'notConnected' }) } as any
    );
    await service.start('usbSerial', 250);
    assert.match(service.snapshot().error!, /could not store/);
    assert.deepEqual(firmware.modes, ['silent']);
    assert.deepEqual([firmware.bus, port.isOpen], [null, false]);
});

test('the service asks, and the recording says that it agreed', async () => {
    const port = new SimPort(new FirstFirmware());
    const { firmware } = setup(port);
    const source = new SerialSource();
    const infos: any[] = [];
    const service = new RecordingService(
        { bluetooth: source, usb: source, usbSerial: source },
        {
            // Nothing after this matters here.
            create: async (info: object) => {
                infos.push(info);
                throw new Problem('storageFailed', 'REV_0000 test');
            },
            protect: () => {},
        } as any,
        { status: () => new BehaviorSubject({ state: 'notConnected' }) } as any
    );
    const ask = async (bitRate = 250) => {
        const started = service.start('usbSerial', bitRate);
        await until('the question', () => !!service.snapshot().question);
        assert.deepEqual(service.snapshot().question, { bitRate });

        return started;
    };
    // Nothing to agree to
    service.agree(250);

    let started = ask();
    await until('the question', () => !!service.snapshot().question);
    await service.stop();
    await started;
    assert.deepEqual(
        [service.snapshot().phase, service.snapshot().question],
        ['idle', null]
    );
    service.agree(250);
    await wait(10);
    assert.deepEqual([infos, firmware.modes], [[], []]);

    // The speed of the answer counts, and not what was asked for.
    started = ask();
    await until('the question', () => !!service.snapshot().question);
    service.agree(500);
    await started;
    assert.deepEqual([infos, firmware.modes], [[], []]);
    assert.equal(service.snapshot().question, null);

    started = ask();
    await until('the question', () => !!service.snapshot().question);
    service.agree(250);
    await started;
    assert.deepEqual(firmware.modes, ['normal']);
    assert.equal(firmware.bus, null);
    assert.equal(infos[0].confirmsFrames, true);
    assert.match(
        headerText({ ...infos[0], segments: [] }, 0),
        /\n# source: .*b158aa7.*\n(.*\n)*# listen-only: no, the adapter confirmed the frames of others\n/
    );

    // Unplugged during the question, which comes again for another speed
    started = ask(500);
    await until('the question', () => !!service.snapshot().question);
    port.unplug();
    await started;
    const { error, phase, question } = service.snapshot();
    assert.deepEqual([phase, question], ['idle', null]);
    assert.match(error!, /was lost before/);

    // The next one only listens, so its recording must not say otherwise.
    port.firmware = new NewFirmware();
    port.firmware.say = (text) => port.say(text);
    await service.start('usbSerial', 250);
    assert.equal(infos.length, 2);
    assert.equal(infos[1].confirmsFrames, undefined);
});

test('an adapter that was allowed before needs no list, unless it fails', async () => {
    const port = new SimPort();
    const { requests, serial } = setPorts(port);
    // The one of a controller doesn't count.
    const other = Object.assign(new SimPort(), { usbProductId: 1 });
    let known = [other, port];
    serial.getPorts = async () => known;
    const t = newSink();
    const source = new SerialSource();
    assert.ok(await source.start(250, t.sink));
    await source.stop();
    assert.equal(requests.length, 0);

    // It could be the wrong one, so the user chooses next time.
    const second = new SerialSource();
    port.isBusy = true;
    await assert.rejects(second.start(250, t.sink));
    port.isBusy = false;
    assert.equal(requests.length, 0);
    assert.ok(await second.start(250, t.sink));
    await second.stop();
    assert.equal(requests.length, 1);

    // Nobody knows which one of two, and one that isn't plugged in is no use.
    known = [port, new SimPort()];
    const third = new SerialSource();
    assert.ok(await third.start(250, t.sink));
    await third.stop();
    known = [Object.assign(new SimPort(), { connected: false })];
    const fourth = new SerialSource();
    assert.ok(await fourth.start(250, t.sink));
    await fourth.stop();
    assert.equal(requests.length, 3);
});
