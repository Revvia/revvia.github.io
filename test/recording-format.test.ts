import assert from 'node:assert/strict';
import { frame, framePacket } from './recording-devices';
import { test } from 'node:test';
import {
    assertCommand,
    commands,
    FrameNumbers,
    parsePacket,
    parseStatus,
    parseVersion,
} from '../src/recording/adapter-protocol';
import {
    bitTiming,
    GsLimits,
    hostFormat,
    listenMode,
    LongClock,
    parseGsFrame,
    parseLimits,
    stopMode,
    timingMessage,
} from '../src/recording/gs-usb';
import {
    ClockEstimator,
    ClockRelation,
    toHostTime,
} from '../src/recording/clock-relation';
import {
    EXTENDED,
    FrameBuffer,
    readFrame,
    REMOTE,
} from '../src/recording/frames';
import {
    frameText,
    headerText,
    logTime,
    RecordingWriter,
} from '../src/recording/recording-text';
import { RecordingEvent, RecordingInfo } from '../src/recording/recording';
import { fromHex, text } from './helpers';
import {
    missingText,
    resultTitle,
    showMarks,
    showRecording,
    spaceText,
} from '../src/recording/show-recording';

const view = (...bytes: number[]) =>
    new DataView(Uint8Array.from(bytes).buffer);
const words = (buffer: ArrayBuffer) => [...new Uint32Array(buffer)];

test('reads a packet of the homemade adapter', () => {
    const frames = [
        { ...frame(0x123, 1, 2, 0xff), time: 2 ** 40 + 5 },
        { ...frame(EXTENDED + 0x1fffffff, 9), time: 2 ** 40 + 65540 },
        { ...frame(REMOTE + 0x7ff), dlc: 4, time: 2 ** 40 + 65540 },
        { ...frame(0, 1, 2, 3, 4, 5, 6, 7, 8), dlc: 15, time: 2 ** 40 + 65541 },
    ];
    const packet = framePacket(0xfffffffe, frames);
    assert.deepEqual(parsePacket(packet), {
        filtered: false,
        frames,
        sequence: 0xfffffffe,
    });

    // The view doesn't always start at the start of its memory.
    const bytes = new Uint8Array(packet.byteLength + 7);
    bytes.set(new Uint8Array(packet.buffer), 3);
    assert.deepEqual(
        parsePacket(new DataView(bytes.buffer, 3, packet.byteLength))!.frames,
        frames
    );

    for (let size = 0; size < packet.byteLength; size += 1) {
        assert.equal(parsePacket(new DataView(packet.buffer, 0, size)), null);
    }

    // Too long
    assert.equal(parsePacket(new DataView(bytes.buffer, 3)), null);
});

// The same bytes are in packet_has_the_documented_bytes() of
// test/test_frames/test_main.cpp in the adapter's project.
test('reads the packet from the tests of the adapter', () => {
    const bytes = fromHex(
        `c3 04 00 00 00 00 07 00 00 00 09 00 00 00 02 40 42 0f 00 00 00 00 00
        00 00 01 ff 03 01
        02 01 82 78 56 34 12 01 02
        01 00 44 ff 07
        01 00 2f fe 03 01 02 03 04 05 06 07 08`
    );
    const frames = [
        { ...frame(0x3ff, 1), time: 1000000 },
        { ...frame(EXTENDED + 0x12345678, 1, 2), time: 1000258 },
        { ...frame(REMOTE + 0x7ff), dlc: 4, time: 1000259 },
        {
            ...frame(0x3fe, 1, 2, 3, 4, 5, 6, 7, 8),
            dlc: 15,
            isOwn: true,
            time: 1000260,
        },
    ];
    assert.deepEqual(parsePacket(view(...bytes)), {
        filtered: true,
        frames,
        sequence: 0,
    });
    // The simulated adapter says the same.
    const simulated = framePacket(0, frames, {
        filter: 2,
        leftOut: 9,
        lost: 7,
    });
    assert.deepEqual([...new Uint8Array(simulated.buffer)], bytes);
});

// From test/test_control/test_main.cpp in the adapter's project
test('reads the status from the tests of the adapter', () => {
    const bytes = [
        1, 0x39, 1, 0, 250, 0, 1, 2, 3, 0, 4, 3, 2, 1, 4, 0, 0, 0, 5, 0, 0, 0,
        6, 0, 0, 0, 7, 0, 0, 0, 8, 7, 6, 5, 4, 3, 2, 1, 1, 0x0b, 0x0a, 0, 0,
    ];
    assert.deepEqual(parseStatus(view(...bytes)), {
        bitRate: 250,
        busErrors: 5,
        detecting: true,
        filtered: true,
        inUse: false,
        lostEarly: 6,
        maySend: false,
        mtuTooSmall: false,
        received: 0x01020304,
        running: true,
        stored: 0x01020304 + 4 - 0x0a0b,
        streaming: true,
        time: 0x01020304 * 2 ** 32 + 0x05060708,
    });
});

test('refuses packets that can not be right', () => {
    const change = (at: number, value: number) => {
        const packet = framePacket(1, [{ ...frame(0x7ff, 1), time: 9 }]);
        packet.setUint8(at, value);

        return parsePacket(packet);
    };
    assert.ok(change(14, 2));
    assert.equal(change(0, 0xc2), null);
    assert.equal(change(14, 3), null);
    // An ID above 7ff
    assert.equal(change(27, 8), null);
});

test('reads the status', () => {
    const status = new DataView(new ArrayBuffer(43));
    status.setUint8(0, 1);
    status.setUint8(1, 0x10);
    status.setUint8(2, 1);
    status.setUint16(4, 500, true);
    status.setUint32(18, 7, true);
    status.setUint32(22, 70000, true);
    status.setUint32(30, 5, true);
    status.setUint32(34, 1, true);
    const good = {
        bitRate: 500,
        busErrors: 7,
        detecting: false,
        filtered: false,
        inUse: false,
        lostEarly: 70000,
        maySend: false,
        mtuTooSmall: false,
        received: 0,
        running: true,
        stored: 0,
        streaming: false,
        time: 2 ** 32 + 5,
    };
    assert.deepEqual(parseStatus(status), good);
    const changed = (at: number, value: number) => {
        const copy = new DataView(status.buffer.slice(0));
        copy.setUint8(at, value);

        return parseStatus(copy);
    };
    assert.deepEqual(changed(1, 0x34), {
        ...good,
        filtered: true,
        mtuTooSmall: true,
    });
    // Each of these alone means that it may send.
    assert.equal(changed(1, 0)!.maySend, true);
    assert.equal(changed(1, 0x12)!.maySend, true);
    assert.equal(changed(3, 1)!.maySend, true);
    assert.equal(changed(2, 0)!.running, false);
    // A closed bus says nothing, but the other two still count.
    status.setUint8(2, 0);
    assert.equal(changed(1, 0)!.maySend, false);
    assert.equal(changed(1, 0x02)!.maySend, true);
    assert.equal(changed(3, 1)!.maySend, true);
    status.setUint8(2, 1);
    assert.equal(changed(0, 2), null);
    assert.equal(parseStatus(view()), null);
    assert.equal(parseStatus(new DataView(status.buffer, 0, 42)), null);
});

test('reads the version and refuses other formats', () => {
    // The example in docs/protocol.md of the adapter's project
    const example = fromHex('81 00 01 00 00 01 c3 00 10 20 03 00 00 00');
    const expected = { features: 3, firmware: '1.0.0', memory: 4096 };
    assert.deepEqual(parseVersion(view(...example)), expected);
    // A later version can add something.
    assert.deepEqual(parseVersion(view(...example, 1, 2)), expected);

    // Without all of the features, they are unknown.
    for (const length of [9, 10, 13]) {
        assert.deepEqual(parseVersion(view(...example.slice(0, length))), {
            ...expected,
            features: null,
        });
    }

    const others = [...example.slice(0, 10), 1, 2, 3, 0x84];
    assert.equal(parseVersion(view(...others))!.features, 0x84030201);
    assert.equal(parseVersion(view(0x81, 0, 1, 2, 3, 2, 0xc3, 0, 1, 1)), null);
    assert.equal(parseVersion(view(0x81, 0, 1, 2, 3, 1, 0xc4, 0, 1, 1)), null);
    assert.equal(parseVersion(view(0x81, 0, 1, 2, 3)), null);
});

test('only knows commands that never send on the bus', () => {
    const all = [
        commands.version(),
        commands.bitRate(1000),
        commands.start(true),
        commands.start(false),
        commands.stop(),
        commands.recordAllIds(),
        commands.onlyListen(),
    ].map((x) => [...x]);
    assert.deepEqual(all, [
        [1],
        [2, 0xe8, 3],
        [3, 1],
        [3, 0],
        [4],
        [7],
        [6, 0],
    ]);
    all.forEach((x) => assertCommand(Uint8Array.from(x)));

    for (let command = 0; command < 256; command += 1) {
        for (let size = 1; size < 20; size += 1) {
            const bytes = new Uint8Array(size).fill(1);
            bytes[0] = command;

            if (!all.some((x) => x[0] === command && x.length === size)) {
                assert.throws(() => assertCommand(bytes), /REV_6201/);
            }
        }
    }

    assert.throws(() => assertCommand(new Uint8Array()), /REV_6201/);
});

// The frame with number n came at this time, unless the adapter started again.
const timesFrom = (first: number, count: number, offset = 0) =>
    Array.from({ length: count }, (_unused, i) => (first + i) * 10 + offset);

test('finds missing and repeated frames by their numbers', () => {
    const numbers = new FrameNumbers();
    const add = (first: number, count: number) => {
        // The numbers start over, but not the time.
        const { known, missing, restarted } = numbers.add(
            first,
            timesFrom(first < 100 ? first + 2 ** 32 : first, count)
        );
        assert.equal(restarted, false);

        return [known, missing];
    };
    assert.equal(numbers.next, null);
    assert.ok(isNaN(numbers.newest));
    assert.deepEqual(add(100, 5), [0, 0]);
    assert.deepEqual(add(105, 5), [0, 0]);
    assert.deepEqual(add(113, 2), [0, 3]);
    assert.deepEqual([numbers.next, numbers.newest], [115, 1140]);
    // The memory comes again.
    assert.deepEqual(add(100, 10), [10, 0]);
    // What was counted as missing stays missing.
    assert.deepEqual(add(110, 10), [5, 0]);
    assert.deepEqual(add(120, 1), [0, 0]);
    numbers.reset();
    assert.deepEqual(add(0xfffffffe, 1), [0, 0]);
    assert.deepEqual(add(0xffffffff, 1), [0, 0]);
    assert.deepEqual(add(0, 1), [0, 0]);
    assert.deepEqual(add(1, 1), [0, 0]);
    assert.deepEqual(add(0xffffffff, 1), [1, 0]);
    assert.deepEqual(add(5, 1), [0, 3]);
    assert.deepEqual(numbers.add(7, []), {
        confirmed: false,
        known: 0,
        missing: 0,
        restarted: false,
    });
});

test('the same number at another time is another frame', () => {
    const numbers = new FrameNumbers();
    numbers.add(0, timesFrom(0, 20));
    // Twenty frames after another start, and the first ones came already.
    assert.deepEqual(numbers.add(0, timesFrom(0, 11, 3)), {
        confirmed: false,
        known: 0,
        missing: 0,
        restarted: true,
    });
    assert.deepEqual(numbers.add(11, timesFrom(11, 1, 3)), {
        confirmed: false,
        known: 0,
        missing: 0,
        restarted: false,
    });
    // More frames than before, but the clock went back
    assert.deepEqual(numbers.add(50, [7]), {
        confirmed: false,
        known: 0,
        missing: 0,
        restarted: true,
    });
    // Older than anything that the memory can have
    numbers.reset(8);
    numbers.add(1000, [5000]);
    assert.equal(numbers.add(991, [6000]).restarted, true);
    numbers.reset(8);
    numbers.add(1000, [5000]);
    assert.equal(numbers.add(993, [4000]).restarted, false);
});

test('frames that were lost are not taken for others', () => {
    const numbers = new FrameNumbers();
    numbers.reset(8);
    numbers.add(0, timesFrom(0, 8));
    // 8 to 10 are lost. They have the places of 0 to 2.
    assert.equal(numbers.add(11, timesFrom(11, 1)).missing, 3);
    assert.deepEqual(numbers.add(4, timesFrom(4, 4)), {
        confirmed: false,
        known: 4,
        missing: 0,
        restarted: false,
    });
    assert.equal(numbers.add(8, timesFrom(8, 3)).restarted, false);
});

test('no frame comes twice when only something else says that it restarted', () => {
    const numbers = new FrameNumbers();
    numbers.add(0, timesFrom(0, 20));
    numbers.restart();
    assert.equal(numbers.next, null);
    assert.deepEqual(numbers.add(0, timesFrom(0, 20)), {
        confirmed: false,
        known: 20,
        missing: 0,
        restarted: false,
    });
    assert.equal(numbers.next, 20);
    // This time it is true.
    numbers.restart();
    assert.deepEqual(numbers.add(0, timesFrom(0, 5, 1)), {
        confirmed: true,
        known: 0,
        missing: 0,
        restarted: false,
    });
    assert.equal(numbers.next, 5);
    // It doesn't look back any more.
    assert.equal(numbers.add(5, timesFrom(5, 5)).known, 0);
    // Nothing to compare yet
    numbers.restart();
    assert.equal(numbers.add(12, timesFrom(12, 1)).confirmed, false);
});

const LIMITS: GsLimits = {
    brpInc: 1,
    brpMax: 1024,
    brpMin: 1,
    clock: 48e6,
    features: 0,
    sjwMax: 4,
    tseg1Max: 16,
    tseg1Min: 1,
    tseg2Max: 8,
    tseg2Min: 1,
};

test('finds the bit timing', () => {
    assert.deepEqual(bitTiming(LIMITS, 250000), {
        brp: 12,
        samplePoint: 0.875,
        sjw: 1,
        tseg1: 13,
        tseg2: 2,
    });

    // The clocks of a CANable, a newer one, and others
    for (const clock of [48e6, 170e6, 80e6, 64e6, 42e6, 36e6]) {
        for (const rate of [125000, 250000, 500000, 1000000]) {
            const x = bitTiming({ ...LIMITS, clock }, rate)!;
            const name = `${clock} ${rate} ${JSON.stringify(x)}`;
            assert.equal(clock / (x.brp * (1 + x.tseg1 + x.tseg2)), rate, name);
            assert.ok(x.tseg1 >= 1 && x.tseg1 <= 16, name);
            assert.ok(x.tseg2 >= 1 && x.tseg2 <= 8, name);
            assert.ok(x.sjw >= 1 && x.sjw <= x.tseg2 && x.sjw <= 4, name);
            assert.ok(Math.abs(x.samplePoint - 0.8) < 0.11, name);
        }
    }

    // Only exact ones, and only within the limits
    assert.equal(bitTiming({ ...LIMITS, clock: 1.1e6 }, 250000), null);
    assert.equal(bitTiming({ ...LIMITS, brpMax: 2 }, 125000), null);
    assert.equal(bitTiming({ ...LIMITS, brpInc: 5 }, 250000)?.brp, 16);
});

test('writes the messages of gs_usb', () => {
    assert.deepEqual(words(hostFormat()), [0xbeef]);
    assert.deepEqual(words(stopMode()), [0, 0]);
    // Always listen-only, and nothing else that the device offers
    assert.deepEqual(words(listenMode(0xffffffff)), [1, 0b10001]);
    assert.deepEqual(words(listenMode(0)), [1, 1]);
    assert.deepEqual(
        words(timingMessage(bitTiming(LIMITS, 250000)!)),
        [6, 7, 2, 1, 12]
    );
    const data = new Uint32Array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    assert.deepEqual(parseLimits(new DataView(data.buffer)), {
        brpInc: 10,
        brpMax: 9,
        brpMin: 8,
        clock: 2,
        features: 1,
        sjwMax: 7,
        tseg1Max: 4,
        tseg1Min: 3,
        tseg2Max: 6,
        tseg2Min: 5,
    });
});

test('reads the frames of gs_usb', () => {
    const hex = (x: string) => view(...fromHex(x));
    const received =
        'ff ff ff ff 23 01 00 00 03 00 00 00 0a 0b 0c 00 00 00 00 00';
    assert.deepEqual(parseGsFrame(hex(`${received} 01 02 00 80`), true), {
        frame: frame(0x123, 10, 11, 12),
        kind: 'frame',
        lost: false,
        timestamp: 0x80000201,
    });
    assert.equal((parseGsFrame(hex(received), false) as any).timestamp, null);
    const change = (at: number, value: number, hasTimestamp = false) => {
        const data = hex(received);
        data.setUint8(at, value);

        return parseGsFrame(data, hasTimestamp) as any;
    };
    // The time is missing.
    assert.equal(change(0, 0xff, true).kind, 'damaged');
    // An echo, the second channel, CAN FD
    assert.equal(change(0, 0).kind, 'other');
    assert.equal(change(9, 1).kind, 'other');
    assert.equal(change(10, 2).kind, 'other');
    assert.equal(change(10, 1).lost, true);
    assert.equal(change(8, 16).kind, 'damaged');
    assert.equal(change(5, 8).kind, 'damaged');
    assert.equal(change(7, 0x80).frame.id, EXTENDED + 0x123);
    // Eight bytes at most, or it would get bytes of the next frame.
    assert.equal(change(8, 9).frame.data.length, 8);
    assert.equal(change(8, 9).frame.dlc, 9);
    assert.deepEqual([...change(7, 0x40).frame.data], []);
    assert.equal(change(7, 0x40).frame.dlc, 3);
    // Errors of the bus, and one that says that frames were lost
    assert.deepEqual(change(7, 0x20), { kind: 'error', lost: false });
    const overflow = hex(received);
    overflow.setUint32(4, 0x20000004, true);
    overflow.setUint8(13, 1);
    assert.deepEqual(parseGsFrame(overflow, false), {
        kind: 'error',
        lost: true,
    });
    assert.equal(parseGsFrame(view(1, 2), false).kind, 'damaged');
});

test('continues a clock of 32 bits', () => {
    const clock = new LongClock();
    const wrap = 2 ** 32;
    const start = 1.7e15;
    assert.equal(clock.add(wrap - 100, start), wrap - 100);
    assert.equal(clock.add(50, start + 150), wrap + 50);
    // A bit older than the one before
    assert.equal(clock.add(wrap - 10, start + 200), wrap - 10);
    assert.equal(clock.add(90, start + 300), wrap + 90);
    // Hours without any message, and it arrives late
    assert.equal(clock.add(500, start + 300 + 3 * wrap + 2e6), 4 * wrap + 500);
});

// A device whose clock has an offset and a drift, and messages that are late
const estimate = (options: {
    asks: boolean;
    drift: number;
    minutes: number;
    seed: number;
}) => {
    let { seed } = options;
    const random = () => {
        seed = (seed * 16807) % 2147483647;

        return seed / 2147483647;
    };
    const start = 1.79e15;
    const device = (host: number) =>
        Math.round((host - start) * (1 + options.drift)) + 5e6;
    const estimator = new ClockEstimator();

    for (let at = 0; at < options.minutes * 60e6; at += 1e5) {
        const host = start + at;
        // Mostly late, and sometimes very late
        const late = 8000 + random() ** 4 * 60000 + (random() > 0.98 ? 2e6 : 0);
        const isQuestion = options.asks && at % 1e7 === 0;
        estimator.add(
            device(host),
            Math.floor((host + late) / 1000) * 1000,
            isQuestion ? host - 5000 - random() * 40000 : undefined
        );
    }

    const relation = estimator.relation()!;
    let worst = 0;

    for (let at = 0; at <= options.minutes * 60e6; at += 1e7) {
        const error = toHostTime(relation, device(start + at)) - (start + at);
        worst = Math.max(worst, Math.abs(error));
    }

    return { relation, worst };
};

test('estimates how the clocks belong together', () => {
    for (const drift of [0, 5e-5, -5e-5, 3e-4, -5e-4]) {
        for (const minutes of [0.1, 0.75, 0.98, 2, 10, 60]) {
            for (const seed of [1, 22, 333]) {
                const { relation, worst } = estimate({
                    asks: true,
                    drift,
                    minutes,
                    seed,
                });
                const name = JSON.stringify({
                    drift,
                    minutes,
                    relation,
                    worst,
                });
                assert.ok(worst <= relation.accuracy!, name);
                assert.ok(worst < 35000, name);

                // The drift is only known after a minute.
                if (minutes > 1) {
                    assert.ok(relation.accuracy! < 20000, name);
                } else {
                    assert.equal(relation.drift, 0, name);
                }
            }
        }
    }

    // Without questions, times are too late by the shortest delay.
    const { relation, worst } = estimate({
        asks: false,
        drift: 5e-5,
        minutes: 10,
        seed: 5,
    });
    assert.equal(relation.accuracy, null);
    assert.ok(worst < 15000, `${worst}`);
    assert.equal(new ClockEstimator().relation(), null);
});

test('one message is enough, and old ones do no harm', () => {
    let estimator = new ClockEstimator();
    estimator.add(1000, 5000, 2000);
    // In the middle of what is possible
    assert.deepEqual(estimator.relation(), {
        accuracy: 2500,
        drift: 0,
        offset: 2500,
    });
    estimator = new ClockEstimator();
    estimator.add(1000, 5000);
    assert.deepEqual(estimator.relation(), {
        accuracy: null,
        drift: 0,
        offset: 4000,
    });

    for (let i = 1; i < 100; i += 1) {
        estimator.add(i * 1e7, i * 1e7 + 4000);
        // The memory of the adapter, after a reconnect
        estimator.add(i * 1e7 - 3e7, i * 1e7 + 5000);
    }

    const { drift, offset } = estimator.relation()!;
    assert.ok(Math.abs(drift) < 1e-9);
    assert.ok(Math.abs(offset - 4000) < 2);
});

test('a clock that jumps all the time does no harm', () => {
    const estimator = new ClockEstimator();

    for (let i = 0; i < 200000; i += 1) {
        estimator.add(i * 6e6, 1.79e15 + i, 1.79e15 + i - 5);
    }

    const kept = estimator as any;
    assert.ok(kept._highest.length <= 10000);
    assert.ok(kept._lowest.length <= 10000);
    assert.ok(estimator.relation());
});

test('a clock can not be faster than clocks are', () => {
    for (const drift of [0.01, -0.01]) {
        const estimator = new ClockEstimator();

        for (let i = 0; i < 100; i += 1) {
            estimator.add(i * 5e6, i * 5e6 * (1 + drift));
        }

        assert.equal(
            Math.abs(estimator.relation()!.drift - Math.sign(drift) * 5e-4) <
                1e-12,
            true
        );
    }
});

test('a frame keeps to its place in storage', () => {
    const buffer = new FrameBuffer();
    const long = { ...frame(1, 1, 2, 3, 4, 5, 6, 7, 8), dlc: 12, time: 5 };
    const next = { ...frame(2, 9, 9, 9, 9), time: 6 };
    buffer.add(long, 0);
    buffer.add(next, 0);
    const bytes = buffer.take()!;
    assert.deepEqual([...readFrame(bytes, 0).data], [...long.data]);
    assert.equal(readFrame(bytes, 0).dlc, 12);
    assert.deepEqual([...readFrame(bytes, 1).data], [...next.data]);
});

test('a very long note does not make an endless line', () => {
    const line = new RecordingWriter(
        [{ accuracy: null, drift: 0, offset: 0 }],
        [{ kind: 'mark', mark: 1, n: 1, text: 'x'.repeat(1e5), time: 1 }]
    ).end();
    assert.ok(line.length < 2100 && line.length > 2000);
});

test('a long recording keeps the best points', () => {
    const estimator = new ClockEstimator();

    // 100 hours, where only one message in 500 seconds is on time
    for (let i = 0; i < 72000; i += 1) {
        const late = i % 100 === 1 ? 0 : 50000;
        estimator.add(i * 5e6, i * 5e6 + late, i * 5e6 - 1000 - late);
    }

    const { drift, offset, accuracy } = estimator.relation()!;
    assert.ok(Math.abs(drift) < 1e-6, `${drift}`);
    assert.ok(Math.abs(offset) < 5000 && accuracy! < 5000, `${offset}`);
});

test('the memory of the adapter does not change the drift', () => {
    const estimator = new ClockEstimator();

    for (let i = 1; i < 30; i += 1) {
        estimator.add(i * 1e7, i * 1e7);
    }

    // Older than the last ones, but in the order in which they were
    for (let i = 10; i < 29; i += 1) {
        estimator.add(i * 1e7 + 1, 3e8);
    }

    estimator.add(3.1e8, 3.1e8);
    assert.deepEqual(estimator.relation(), {
        accuracy: null,
        drift: 0,
        offset: 0,
    });
});

test('keeps frames as bytes', () => {
    const buffer = new FrameBuffer();
    const frames = Array.from({ length: 1000 }, (_unused, i) => ({
        ...frame(
            i % 2 ? EXTENDED + i : i,
            ...Array.from({ length: i % 9 }, () => i % 256)
        ),
        segment: i % 3,
        time: 2 ** 45 + i,
    }));
    frames.forEach((x) => buffer.add(x, x.segment));
    assert.equal(buffer.count, 1000);
    const bytes = buffer.take();
    assert.equal(bytes.length, 24000);
    assert.equal(buffer.count, 0);
    frames.forEach((x, i) => assert.deepEqual(readFrame(bytes, i), x));
    buffer.add(frames[3], 3);
    assert.deepEqual(readFrame(buffer.take(), 0), { ...frames[3], segment: 3 });
});

test('writes frames like candump -L', () => {
    assert.equal(logTime(1790000000123456), '(1790000000.123456)');
    assert.equal(logTime(5), '(0.000005)');
    const show = (id: number, dlc: number, ...data: number[]) =>
        frameText({ ...frame(id, ...data), dlc });
    assert.equal(show(0x5, 2, 0, 0xab), '005#00AB');
    assert.equal(show(EXTENDED + 0x5, 1, 1), '00000005#01');
    assert.equal(show(REMOTE + 0x7ff, 0), '7FF#R');
    assert.equal(show(EXTENDED + REMOTE + 1, 3), '00000001#R3');
    assert.equal(show(1, 9, 1, 2, 3, 4, 5, 6, 7, 8), '001#0102030405060708_9');
});

const info = (changes: Partial<RecordingInfo> = {}): RecordingInfo => ({
    app: '2026-12-26 abc',
    background: 0,
    bitRate: 250,
    damaged: 0,
    ended: 1790000060000,
    frames: 3,
    id: 1,
    interrupted: 0,
    lost: 0,
    lostUnknown: 0,
    saved: 1790000061000,
    segments: [{ accuracy: 5000, drift: 1e-6, offset: 1.79e15 }],
    source: 'Test',
    sourceKind: 'usb',
    started: 1790000000000,
    ...changes,
});

test('writes a file', () => {
    const relation: ClockRelation = {
        accuracy: null,
        drift: 0,
        offset: 1.79e15,
    };
    const later = { ...relation, offset: 1.79e15 + 5e6 };
    const buffer = new FrameBuffer();
    const events: RecordingEvent[] = [
        // Not in order, because it was changed later
        {
            kind: 'mark',
            mark: 1,
            n: 3,
            text: 'Brake\n(1.0) can0 1#00\u2028x',
            time: 1790000000001,
        },
        { kind: 'source', n: 1, text: 'Test', time: 1789999999999 },
        {
            device: { segment: 0, time: 2000 },
            kind: 'lost',
            n: 2,
            text: '3 frames',
            // It arrived late, but belongs before its frame.
            time: 1790000009999,
        },
        {
            kind: 'mark',
            mark: 2,
            n: 5,
            text: 'undone by hand',
            time: 1790000007000,
            undone: true,
        },
        // Noticed late, but it goes to the first frame of its clock.
        { clock: 1, kind: 'clock', n: 6, text: 'x', time: 1790000005500 },
        // Without frames
        { clock: 2, kind: 'clock', n: 7, text: 'y', time: 1790000006000 },
    ];
    const writer = new RecordingWriter([relation, later], events);
    buffer.add({ ...frame(1, 1), time: 500 }, 0);
    buffer.add({ ...frame(2, 2), time: 2000 }, 0);
    const first = writer.add(buffer.take());
    buffer.add({ ...frame(3, 3), time: 100 }, 1);
    assert.deepEqual(
        (first + writer.add(buffer.take()) + writer.end()).split('\n'),
        [
            '# (1789999999.999000) source Test',
            '(1790000000.000500) can0 001#01',
            '# (1790000000.001000) mark 1 Brake (1.0) can0 1#00 x',
            '# (1790000000.002000) lost 3 frames',
            '(1790000000.002000) can0 002#02',
            '# (1790000005.000100) clock 2 x',
            '(1790000005.000100) can0 003#03',
            '# (1790000006.000000) clock 3 y',
            '# (1790000007.000000) mark-undone 2 undone by hand',
            '',
        ]
    );
});

test('writes what the file needs to be understood', () => {
    const header = headerText(
        info({ lost: 4, lostUnknown: 1, interrupted: 2, damaged: 3 }),
        2
    );
    assert.ok(
        header
            .split('\n')
            .slice(0, -1)
            .every((x) => x.startsWith('# '))
    );

    for (const line of [
        '# Revvia CAN recording, format 1',
        '# app: Revvia 2026-12-26 abc',
        '# source: Test',
        '# bit rate: 250 kbit/s',
        '# listen-only: yes, but this adapter can not confirm it',
        '# ID filter: off',
        '# started: 2026-09-21T14:13:20.000Z',
        '# ended: 2026-09-21T14:14:20.000Z',
        '# frames: 3',
        '# missing: 4 counted, 1 times an unknown number, 2 interruptions, 3 damaged messages, 0 times in the background',
        '# marks: 2',
        '# clock 1: time = adapter * 1.000001000 + 1790000000.000000, accuracy about 0.005000 s',
    ]) {
        assert.ok(header.includes(`${line}\n`), `${line} in ${header}`);
    }

    assert.match(
        headerText(info({ ended: null }), 0),
        /ended: .*21.000Z, cut off\n/
    );
    assert.match(headerText(info({ unfinished: true }), 0), /, cut off\n/);
    assert.match(
        headerText(info({ sourceKind: 'bluetooth' }), 0),
        /\n# listen-only: yes, confirmed by the adapter\n/
    );
    assert.match(
        headerText(info({ sourceKind: 'usbSerial' }), 0),
        /\n# listen-only: yes, the software of the adapter says so\n/
    );
    // The Revvia CAN Bridge is as good over USB.
    assert.match(
        headerText(info({ isBridge: true, sourceKind: 'usbSerial' }), 0),
        /\n# listen-only: yes, confirmed by the adapter\n/
    );
    assert.doesNotMatch(header, /incomplete/);
    assert.match(
        headerText(info(), 0, 1),
        /\n# frames: 1\n# incomplete: 3 frames were recorded, but only 1 could/
    );
});

test('shows a recording', () => {
    const shown = showRecording(
        info({ frames: 1e6, interrupted: 1, lost: 1 }),
        false,
        text
    );
    assert.equal(
        shown.details,
        `1:00, ${(1e6).toLocaleString()} frames, 24 MB`
    );
    assert.equal(shown.warnings.length, 2);
    assert.equal(
        showRecording(info({ unfinished: true }), false, text).warnings[0],
        'The end is missing.'
    );
    assert.equal(missingText(info(), text), '0');
    assert.equal(missingText(info({ lost: 7 }), text), '7');

    for (const id of [
        'background',
        'damaged',
        'interrupted',
        'lostUnknown',
    ] as const) {
        assert.equal(missingText(info({ [id]: 1 }), text), 'Unknown');
        assert.equal(
            missingText(info({ [id]: 1, lost: 7 }), text),
            '7, maybe more'
        );
    }

    // Two of them in one minute look different.
    assert.notEqual(
        showRecording(info({ started: 1790000001000 }), false, text).title,
        showRecording(info(), false, text).title
    );
    assert.match(shown.deleteDetails, /1:00, .* frames\. You have not saved/);
    assert.doesNotMatch(
        showRecording(info({ exported: true }), false, text).deleteDetails,
        /saved/
    );
    assert.match(
        showRecording(info({ exported: false }), false, text).deleteDetails,
        /not saved it as a file since the last change/
    );
    assert.equal(
        resultTitle(info(), 'stored', text),
        'Recording stored: 1:00, 3 frames'
    );
    const empty = info({ frames: 0 });
    assert.match(
        resultTitle(empty, 'stored', text),
        /^No CAN frames were received/
    );
    assert.match(
        resultTitle(empty, 'short', text),
        /ended too early.* 0 frames/
    );
    assert.match(
        spaceText([info({ frames: 1e6 })], 5e8, text),
        /24 MB.*500 MB/
    );
    assert.match(spaceText([info()], null, text), /^Recordings use 0 MB\.$/);
    const mark = { kind: 'mark' as const, n: 1, text: '', time: 1790000065000 };
    const marks = showMarks(
        [
            { ...mark, mark: 1 },
            { ...mark, mark: 2, undone: true },
        ],
        1790000000000,
        text
    );
    assert.deepEqual(
        marks.map((x) => [x.id, x.undone]),
        [
            [1, false],
            [2, true],
        ]
    );
    assert.match(marks[0].time, /\(1:05 after the start\)/);
});
