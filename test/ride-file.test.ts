import assert from 'node:assert/strict';
import { analyzeRide } from '../src/ride/analysis';
import { test } from 'node:test';
import {
    hasHills,
    hasPositions,
    parseRide,
    rideToText,
} from '../src/ride/ride-file';
import { frame } from './recording-devices';
import { FRAME_BYTES, FrameBuffer, readFrame } from '../src/recording/frames';
import { NOTE_LENGTH, Ride } from '../src/ride/ride';
import { packFrames, unpackFrames } from '../src/ride/packed-frames';
import { Problem } from '../src/controller/problem';
import { rideNumbers, rideWarnings } from '../src/ride/show-ride';
import type { Sample } from '../src/controller/history';
import { randomNumbers, simulateRide, START } from './ride-simulation';
import { SpeedUnit } from '../src/ride/units';
import { TemperatureUnit } from '../src/controller/temperature';
import { text } from './helpers';

// The format is in /docs/en/files/rides/.

const ALL = { hills: true, positions: true };
const NOTHING = { hills: false, positions: false };

const makeRide = (): Ride => {
    const ride = simulateRide({
        altitudeError: 2,
        height: (d) => d / 40,
        noGps: (second) => second > 60 && second < 90,
        power: (second) => (second % 50 < 40 ? 1500 : -400),
        seconds: 300,
    });
    ride.info = {
        ...ride.info,
        clockJumps: 1,
        hidden: 1,
        note: 'New <b>tires</b>\n"x"',
        weight: 210.5,
    };
    ride.events.push(
        { kind: 'hidden', n: 2, time: START + 60000 },
        { kind: 'shown', n: 3, time: START + 90500 },
        { kind: 'clock', n: 4, time: START + 95000 }
    );
    // An answer about the axes instead of the battery
    ride.samples[5] = {
        ...ride.samples[5],
        current: null,
        qCurrentRaw: 123,
        voltage: null,
    };
    // A phone without elevation for a moment
    ride.fixes[0].altitude = null;
    ride.fixes[0].altitudeAccuracy = null;
    ride.fixes[3].derived = true;

    return ride;
};
const near = (a: number | null, b: number | null, error: number) =>
    assert.ok(
        a === null ? b === null : Math.abs(a - b!) <= error,
        `${a} is not ${b}`
    );
const edited = (change: (file: any) => void) => {
    const file = JSON.parse(rideToText(makeRide(), ALL));
    change(file);

    return JSON.stringify(file);
};
const problem = (id: string) => (error: unknown) =>
    error instanceof Problem && error.id === id;

test('a file has everything of the ride when positions are included', () => {
    const ride = makeRide();
    const read = parseRide(rideToText(ride, ALL));
    assert.deepEqual(read.samples, ride.samples);
    assert.deepEqual(read.events, ride.events);
    assert.equal(read.fixes.length, ride.fixes.length);
    ride.fixes.forEach((fix, i) => {
        const other = read.fixes[i];
        assert.equal(other.time, fix.time);
        assert.equal(other.derived, fix.derived);
        assert.equal(other.heading, fix.heading);
        assert.equal(other.measured, fix.measured);
        assert.equal(other.accuracy, fix.accuracy);
        assert.equal(other.altitudeAccuracy, fix.altitudeAccuracy);
        near(other.latitude, fix.latitude, 1e-7);
        near(other.longitude, fix.longitude, 1e-7);
        near(other.altitude, fix.altitude, 0.05001);
        near(other.speed, fix.speed, 0.00051);
    });
    const { distance, negative, positive, ...info } = read.info;
    assert.deepEqual(info, {
        app: 'test',
        clockJumps: 1,
        cutOffNews: false,
        ended: ride.info.ended,
        exported: true,
        fixes: ride.fixes.length,
        hidden: 1,
        id: 0,
        imported: true,
        leftOut: [],
        note: ride.info.note,
        rows: ride.info.rows,
        saved: ride.info.ended,
        started: START,
        unfinished: false,
        weight: 210.5,
    });
    const totals = analyzeRide(ride);
    near(distance, totals.distance, 0.1);
    near(positive, totals.positive, 0.001);
    near(negative, totals.negative, 0.001);
    // Once more, it is the same.
    assert.deepEqual(parseRide(rideToText(read, ALL)), read);
});

test('by itself, nothing in the file says where it was', () => {
    const ride = makeRide();
    const contents = rideToText(ride, NOTHING);
    const file = JSON.parse(contents);
    assert.deepEqual(
        [file.positions, file.hills, file.elevationFrom],
        [false, false, null]
    );
    assert.deepEqual(file.gps.columns, [
        'seconds',
        'accuracy',
        'speed',
        'calculated',
        'measured',
    ]);
    assert.doesNotMatch(contents, /latitude|longitude|heading|"elevation"/);
    // The time zone would say it roughly.
    assert.equal(file.started, '2026-12-26T18:50:00.000Z');
    assert.equal(
        Object.keys(file).join(),
        'format,version,description,app,started,seconds,cutOff,note,weightKg,' +
            'positions,hills,leftOut,elevationFrom,summary,settings,events,controller,gps'
    );
    // The same ride somewhere else
    const other = makeRide();
    other.fixes.forEach((x) => {
        x.latitude = -33;
        x.longitude = 151;
        x.heading = 180;
        x.altitude = x.altitude && x.altitude + 1234.5;
    });
    assert.equal(rideToText(other, NOTHING), contents);

    // The rest is all there.
    const read = parseRide(contents);
    assert.equal(hasPositions(read.fixes), false);
    assert.equal(hasPositions(ride.fixes), true);
    near(analyzeRide(read).distance, analyzeRide(ride).distance, 0.1);
    // It can't come back, also when somebody asks for it.
    const again = JSON.parse(rideToText(read, ALL));
    assert.deepEqual([again.positions, again.hills], [false, false]);
    assert.deepEqual(again.leftOut, ['hills', 'positions']);
    assert.deepEqual(again.gps, file.gps);
});

test('hills and positions are two choices', () => {
    const ride = makeRide();
    const columns = (hills: boolean, positions: boolean) => {
        const file = JSON.parse(rideToText(ride, { hills, positions }));
        assert.deepEqual(file.leftOut, [
            ...(hills ? [] : ['hills']),
            ...(positions ? [] : ['positions']),
        ]);
        assert.deepEqual([file.hills, file.positions], [hills, positions]);

        return [file.gps.columns.slice(1, -4), file.elevationFrom, file];
    };
    const [names, from, file] = columns(true, false);
    assert.deepEqual(
        [names, from],
        [['elevation', 'elevationAccuracy'], 'first value']
    );
    // It was at 200 m. Only differences are left, and the first is 0.
    const elevations = file.gps.rows
        .map((x: number[]) => x[1])
        .filter((x: number | null) => x !== null);
    assert.equal(elevations[0], 0);
    assert.ok(Math.max(...elevations) < 170);
    assert.deepEqual(columns(false, true).slice(0, 2), [
        ['latitude', 'longitude', 'heading'],
        null,
    ]);
    assert.deepEqual(columns(true, true).slice(0, 2), [
        ['latitude', 'longitude', 'heading', 'elevation', 'elevationAccuracy'],
        'sea level',
    ]);
});

test('a file without hills opens and says what is missing', () => {
    const format = {
        speedUnit: SpeedUnit.KMH,
        temperatureUnit: TemperatureUnit.CELSIUS,
        text,
    };
    const open = (hills: boolean) => {
        const ride = parseRide(
            rideToText(makeRide(), { hills, positions: false })
        );
        const analysis = analyzeRide(ride);

        return {
            climb: rideNumbers(ride, analysis, format)
                .flatMap((x) => x.numbers)
                .find((x) => x.id === 'climb')!.value,
            hasHills: hasHills(ride.fixes),
            missing: rideWarnings(ride, analysis, text).includes(
                text('ride.warning.noHills')
            ),
        };
    };
    assert.deepEqual(open(false), {
        climb: '-',
        hasHills: false,
        missing: true,
    });
    assert.equal(open(true).missing, false);
    // A phone without elevations is not a file without them.
    const own = simulateRide({ seconds: 60 });
    own.fixes.forEach((x) => (x.altitude = null));
    assert.deepEqual(rideWarnings(own, analyzeRide(own), text), []);
    const saved = JSON.parse(rideToText(own, NOTHING));
    assert.deepEqual([saved.hills, saved.leftOut], [false, ['positions']]);
    const warnings = (file: unknown) => {
        const ride = parseRide(JSON.stringify(file));

        return rideWarnings(ride, analyzeRide(ride), text);
    };
    assert.deepEqual(warnings(saved), []);
    // Nobody knows, so nothing is claimed. Also not in the next file.
    delete saved.leftOut;
    assert.deepEqual(warnings(saved), []);
    const next = JSON.parse(
        rideToText(parseRide(JSON.stringify(saved)), NOTHING)
    );
    assert.equal(next.leftOut, null);
    // A ride with only the controller has nothing to leave out.
    const noGps = simulateRide({ noGps: () => true, seconds: 60 });
    const file = JSON.parse(rideToText(noGps, NOTHING));
    assert.deepEqual(file.leftOut, []);
    assert.deepEqual(warnings(file), []);
    // Only what this app knows
    file.leftOut = ['x', 'hills', 5];
    assert.deepEqual(parseRide(JSON.stringify(file)).info.leftOut, ['hills']);
    // Somebody added the elevations again.
    const added = JSON.parse(rideToText(makeRide(), ALL));
    added.leftOut = ['hills'];
    assert.ok(!warnings(added).includes(text('ride.warning.noHills')));
});

test('the summary, worked out by hand', () => {
    const ride = simulateRide({ seconds: 600 });
    // 36 km/h for 6 km. 1 % up for 1.5 km, 10 % up to 240 m, and down to 15 m.
    ride.fixes.forEach((x, i) => {
        const up = i <= 150 ? i / 10 : i - 135;
        x.altitude = 200 + (i <= 375 ? up : 615 - i);
        x.altitudeAccuracy = null;
        x.speed = 10;
    });
    // One value each second: 3600 W for 300 s, then -1200 W
    ride.samples = ride.samples.filter((_x, i) => i % 4 === 0);
    ride.samples.forEach((x, i) => {
        x.current = i <= 300 ? 45 : -15;
        x.voltage = 80;
        // 100 parts, each with another speed of the motor
        x.rpm = 1000 + 10 * Math.floor(i / 6);
    });
    const { summary } = JSON.parse(
        rideToText(ride, { hills: true, positions: false })
    );
    assert.deepEqual(summary, {
        distanceMeters: 6000,
        distanceSeconds: 600,
        highestMetersPerSecond: 10,
        // 300 s * 3600 W, and 3/4 s with 1800 W on average: 1081350 Ws
        positiveCurrentWh: 300.4,
        // 299 s * 1200 W, and 1/4 s with 600 W: 358950 Ws
        negativeCurrentWh: 99.7,
        energySeconds: 600,
        positiveCurrentWhPerKm: 50.06,
        negativeCurrentWhPerKm: 16.62,
        // The pieces of 50 m have 0.25 (without the first position), 0.7, 1.2 ...
        // 237, 238, 233 ... 23, 18 and 15 m. The averages go from 0.72 m to 233.6 m
        // and to 18.67 m. That is 232.88 m up and 214.93 m down, and 30 m less or
        // more. Without the first 120 s, it begins with 12.25, 12.7 and 13.2 m, so
        // the average is 12.72 m, and it goes up by only 220.88 m.
        climbLowMeters: 191,
        climbHighMeters: 263,
        descentLowMeters: 185,
        descentHighMeters: 245,
        // 1500, 1100 and 1890 RPM at 36 km/h
        rpmPerKmh: 41.667,
        rpmPerKmhLow: 30.556,
        rpmPerKmhHigh: 52.5,
    });
    // Without hills, their totals are left out too, and everything else stays.
    for (const positions of [false, true]) {
        assert.deepEqual(
            JSON.parse(rideToText(ride, { hills: false, positions })).summary,
            {
                ...summary,
                climbHighMeters: null,
                climbLowMeters: null,
                descentHighMeters: null,
                descentLowMeters: null,
            }
        );
    }

    // When less is known, the times say so.
    const gap = JSON.parse(
        rideToText(
            simulateRide({
                noController: (second) => second > 100,
                noGps: (second) => second > 50,
            }),
            NOTHING
        )
    ).summary;
    assert.deepEqual([gap.distanceSeconds, gap.energySeconds], [50, 100]);
    const empty = simulateRide({ noController: () => true, noGps: () => true });
    const { distanceSeconds, energySeconds, ...others } = JSON.parse(
        rideToText(empty, ALL)
    ).summary;
    assert.deepEqual([distanceSeconds, energySeconds], [0, 0]);
    assert.deepEqual([...new Set(Object.values(others))], [null]);
});

test('rides from before the battery level was known still work', () => {
    // As they are stored in the browser
    const stored = makeRide();
    stored.samples.forEach((x) => delete x.batteryLevel);
    const contents = rideToText(stored, NOTHING);
    assert.equal(parseRide(contents).samples[0].batteryLevel, null);
    // And as a file
    const file = JSON.parse(contents);
    const column = file.controller.columns.indexOf('batteryLevel');
    [file.controller.columns, ...file.controller.rows].forEach((x) =>
        x.splice(column, 1)
    );
    const { samples } = parseRide(JSON.stringify(file));
    assert.equal(samples[0].batteryLevel, null);
    assert.equal(samples[0].rpm, stored.samples[0].rpm);
    // No battery has more than 100 %.
    const wrong = JSON.parse(contents);
    wrong.controller.rows[0][column] = 101;
    assert.throws(() => parseRide(JSON.stringify(wrong)), /REV_6501/);
});

test('older rides have a tenth of the axis values, and show the same numbers', () => {
    const ride = makeRide();
    const axes = [
        ['qCurrent', 'qCurrentRaw', 500],
        ['dCurrent', 'dCurrentRaw', -32768],
        ['qVoltage', 'qVoltageRaw', 32767],
        ['dVoltage', 'dVoltageRaw', 11],
    ] as const;
    const [, , first, second] = ride.samples;
    axes.forEach(([, raw, value]) => (second[raw] = value));
    const expected = structuredClone(ride.samples);
    Object.assign(expected[2], second, { time: first.time });
    // As older versions stored it in the browser. The next one is new.
    Object.assign(first, second, { time: first.time });
    axes.forEach(([old, raw, value]) => {
        delete (first as Partial<Sample>)[raw];
        first[old] = value / 10;
    });
    const contents = rideToText(ride, NOTHING);
    assert.deepEqual(parseRide(contents).samples, expected);
    assert.doesNotMatch(contents, /"[qd](Current|Voltage)"/);

    // As older versions wrote it to a file
    const file = JSON.parse(contents);
    const { columns, rows } = file.controller;
    axes.forEach(([old, raw]) => {
        const column = columns.indexOf(raw);
        columns[column] = old;
        rows.forEach((row: (number | null)[]) => {
            row[column] = row[column] === null ? null : row[column]! / 10;
        });
    });
    assert.deepEqual(parseRide(JSON.stringify(file)).samples, expected);
    // Somebody edited it. The controller only sends whole numbers.
    const cell = columns.indexOf('qCurrent');
    rows[0][cell] = 1.14;
    assert.equal(parseRide(JSON.stringify(file)).samples[0].qCurrentRaw, 11);

    // More than two bytes can hold
    for (const wrong of [3276.9, -3276.9]) {
        rows[0][cell] = wrong;
        assert.throws(() => parseRide(JSON.stringify(file)), /REV_6501/);
    }
});

test('a phone or a clock can not make a file that does not open', () => {
    // In winter, going backward, with a fault of the highest bits
    const ride = makeRide();
    Object.assign(ride.samples[0], {
        controllerTemp: -50,
        faults: 0xffffffff,
        motorTemp: -20,
        rpm: -32768,
    });
    Object.assign(ride.samples[1], {
        controllerTemp: 205,
        motorTemp: 205,
        rpm: 32767,
    });
    ride.samples[0].batteryLevel = 0;
    ride.samples[1].batteryLevel = 100;
    // The page was hidden while the last part was stored.
    const ended = ride.info.ended!;
    ride.events.push({ kind: 'hidden', n: 9, time: ended + 5 });
    const contents = rideToText(ride, NOTHING);
    const read = parseRide(contents);
    assert.deepEqual(read.samples.slice(0, 2), ride.samples.slice(0, 2));
    const { events, seconds } = JSON.parse(contents);
    assert.equal(events.at(-1).seconds, seconds);
    assert.equal(read.events.at(-1)!.time, ended);
    // A file from before this was fixed
    const old = JSON.parse(contents);
    old.events.at(-1).seconds += 0.005;
    const again = parseRide(JSON.stringify(old));
    assert.equal(again.events.at(-1)!.time, ended);

    // The clock began in 1970 and was corrected while riding.
    const long = makeRide();
    long.info.started = 1000;
    [...long.samples, ...long.fixes, ...long.events].forEach((x) => {
        x.time = Math.max(1000, x.time);
    });
    assert.equal(
        parseRide(rideToText(long, NOTHING)).info.ended,
        long.info.ended
    );
});

test('settings have names, for a person or an AI', () => {
    const { settings } = JSON.parse(rideToText(makeRide(), NOTHING));
    assert.equal(settings.length, 1);
    assert.equal(settings[0].connection, 1);
    assert.equal(settings[0].bytes.length, 119);
    assert.equal(settings[0].values.controllerTempLimit, 105);
});

test('other columns and an empty ride are fine', () => {
    const more = parseRide(
        edited((x) => {
            x.something = 'new';
            x.gps.columns.push('weather');
            x.gps.rows.forEach((row: number[]) => row.push(5));
            x.weightKg = null;
        })
    );
    assert.equal(more.info.weight, null);
    assert.equal(more.fixes.length, makeRide().fixes.length);
    const empty = simulateRide({ noController: () => true, noGps: () => true });
    empty.events = [];
    const read = parseRide(rideToText(empty, ALL));
    assert.deepEqual([read.samples, read.fixes, read.events], [[], [], []]);
    assert.equal(read.info.distance, null);
    assert.equal(read.info.positive, null);
});

test('a ride without its end still has none', () => {
    const ride = makeRide();
    ride.info = { ...ride.info, ended: null, unfinished: true };
    const read = parseRide(rideToText(ride, NOTHING));
    assert.equal(read.info.unfinished, true);
    assert.equal(read.info.ended, ride.info.saved);
});

test('refuses files that no ride can have', () => {
    const refused: [string, string][] = [
        ['', 'text'],
        ['null', 'null'],
        ['[]', 'a list'],
        ['{"format":"other","version":1}', 'another format'],
    ];
    const changes: Record<string, (file: any) => void> = {
        'a negative time': (x) => (x.gps.rows[0][0] = -1),
        'a text as a number': (x) => (x.controller.rows[0][2] = '5'),
        'a time after the end': (x) => (x.gps.rows.at(-1)[0] = 301),
        'a time in the next century': (x) => (x.seconds = 3e9),
        'a time that goes back': (x) => (x.gps.rows[9][0] = 1),
        'an event at another time': (x) => (x.events[0].seconds = -1),
        'an unknown event': (x) => (x.events[0].kind = 'settings'),
        'half an RPM': (x) => (x.controller.rows[0][8] = 0.5),
        'no accuracy': (x) => (x.gps.rows[0][6] = null),
        'no column for the time': (x) => (x.gps.columns[0] = 'x'),
        'no column for the RPM': (x) => (x.controller.columns[8] = 'x'),
        'no note': (x) => delete x.note,
        'no rows': (x) => delete x.gps.rows,
        'no settings': (x) => (x.settings = {}),
        'no table': (x) => (x.controller = []),
        'no time': (x) => (x.started = 'yesterday'),
        'rows that are no lists': (x) => (x.gps.rows[2] = { 0: 1 }),
        'settings that are no bytes': (x) => (x.settings[0].bytes[3] = 256),
        'the wrong latitude': (x) => (x.gps.rows[0][1] = 91),
        'too few settings': (x) => x.settings[0].bytes.pop(),
        'too light': (x) => (x.weightKg = 0),
        'too long': (x) => (x.seconds = 1e12),
        'too old': (x) => (x.started = '1066-10-14T00:00:00Z'),
    };

    for (const [name, change] of Object.entries(changes)) {
        refused.push([edited(change), name]);
    }

    for (const [text, name] of refused) {
        assert.throws(() => parseRide(text), problem('rideFile'), name);
    }

    assert.throws(
        () => parseRide(edited((x) => (x.version = 2))),
        problem('rideVersion')
    );
});

test('a long note and app version are cut', () => {
    const { info } = parseRide(
        edited((x) => {
            x.note = 'n'.repeat(1e5);
            x.app = 'a'.repeat(1e5);
        })
    );
    assert.equal(info.note.length, NOTE_LENGTH);
    assert.equal(info.app.length, 100);
});

const withRaw = async () => {
    const ride = makeRide();
    const frames = new FrameBuffer();
    frames.add({ ...frame(0x90261051, 1, 2, 3), time: 5000 }, 0);
    frames.add({ ...frame(0x3fe), isOwn: true, time: 6000 }, 1);
    const clock = { accuracy: null, drift: -1e-5, offset: START * 1000 };
    ride.raw = {
        can: {
            clocks: [clock, { ...clock, accuracy: 1000 }],
            count: 2,
            packed: await packFrames((add) => add(frames.take())),
        },
        messages: [
            { bytes: '0a', isSent: true, time: START + 100 },
            { bytes: '0d5942', isSent: false, time: START + 150 },
        ],
    };
    ride.events.push({ count: 7, kind: 'lost', n: 5, time: START + 2000 });

    return ride;
};

test('a file has everything that was said, and what is missing', async () => {
    const ride = await withRaw();
    const contents = rideToText(ride, NOTHING);
    const read = parseRide(contents);
    assert.deepEqual(read.raw, ride.raw);
    assert.deepEqual(read.events, ride.events);
    assert.deepEqual(read.info.clocks, ride.raw!.can!.clocks);
    assert.deepEqual([read.info.frames, read.info.messages], [2, 2]);
    assert.equal(rideToText(read, NOTHING), contents);
    const { can, events, messages } = JSON.parse(contents);
    assert.deepEqual(messages, {
        columns: ['seconds', 'kind', 'bytes'],
        rows: [
            [0.1, 'sent', '0a'],
            [0.15, 'received', '0d5942'],
        ],
    });
    assert.deepEqual(can.lost, [{ count: 7, seconds: 2 }]);
    // What is noticed while storing the end is from the end.
    ride.events.at(-1)!.time = ride.info.ended! + 3;
    const late = JSON.parse(rideToText(ride, NOTHING));
    assert.equal(late.can.lost[0].seconds, late.seconds);
    late.can.lost[0].seconds += 1;
    assert.equal(
        parseRide(JSON.stringify(late)).events.at(-1)!.time,
        ride.info.ended
    );
    // Older versions refuse a file with an event that they don't know.
    assert.ok(!events.some((x: any) => x.kind === 'lost'));
});

test('refuses what was never said', async () => {
    const contents = rideToText(await withRaw(), NOTHING);
    const changes: Record<string, (file: any) => void> = {
        'a clock without an offset': (x) => delete x.can.clocks[0].offset,
        'a loss of nothing': (x) => (x.can.lost[0].count = 0),
        'a loss before the start': (x) => (x.can.lost[0].seconds = -1),
        'a loss in another century': (x) => (x.can.lost[0].seconds = 1e10),
        'a message from nobody': (x) => (x.messages.rows[0][1] = 'x'),
        'a message with half a byte': (x) => (x.messages.rows[0][2] = '0'),
        'no list of losses': (x) => delete x.can.lost,
        'no text': (x) => (x.can.packed = 5),
        'too many clocks': (x) =>
            (x.can.clocks = Array(1001).fill(x.can.clocks[0])),
        'too many frames': (x) => (x.can.count = 1e9),
    };

    for (const [name, change] of Object.entries(changes)) {
        const file = JSON.parse(contents);
        change(file);
        assert.throws(
            () => parseRide(JSON.stringify(file)),
            problem('rideFile'),
            name
        );
    }
});

test('CAN messages are packed and come back in parts', async () => {
    const random = randomNumbers(1);
    const frames = new FrameBuffer();
    const count = 12345;

    for (let i = 0; i < count; i += 1) {
        const data = Array.from({ length: i % 9 }, () => random() * 256);
        frames.add(
            {
                ...frame(i % 2048, ...data),
                // The adapter's own ones are marked next to this.
                dlc: i % 16,
                isOwn: i % 3 === 0,
                time: i * 7000.5,
            },
            0
        );
    }

    const all = frames.take();
    const packed = await packFrames(async (add) => {
        // Parts that don't fit to anything
        for (let at = 0; at < all.length; at += 50001) {
            await add(all.subarray(at, at + 50001));
        }
    });
    const can = {
        clocks: [{ accuracy: null, drift: 0, offset: 0 }],
        count,
        packed,
    };
    const parts: Uint8Array[] = [];
    await unpackFrames(can, async (part) => parts.push(part));
    assert.deepEqual(
        parts.map((x) => x.length / FRAME_BYTES),
        [5000, 5000, 2345]
    );
    assert.deepEqual(Buffer.concat(parts), Buffer.from(all));
    assert.deepEqual(
        [14, 15, 16].map((i) => {
            const { dlc, isOwn } = readFrame(parts[0], i);

            return [dlc, isOwn];
        }),
        [
            [14, undefined],
            [15, true],
            [0, undefined],
        ]
    );
    // The bit has this place in every file.
    assert.equal(all[15 * FRAME_BYTES + 14], 0x8f);
    const pack = (bytes: Uint8Array) => packFrames((add) => add(bytes));
    const broken = (at: number, value: number) => {
        const bytes = all.slice(0, FRAME_BYTES);
        bytes[at] = value;

        return pack(bytes);
    };
    const one = { ...can, count: 1 };

    for (const [name, wrong] of Object.entries({
        'another clock': { ...one, packed: await broken(13, 1) },
        'a time that is none': { ...one, packed: await broken(0, 0xff) },
        'half a message': { ...one, packed: await pack(all.slice(0, 12)) },
        'more than it says': { ...can, count: count - 1 },
        'less than it says': { ...can, count: count + 1 },
        'not base64': { ...can, packed: '???' },
        'not gzip': { ...can, packed: btoa('x'.repeat(100)) },
        'only a part': { ...can, packed: packed.slice(0, 40000) },
        'too long': { ...one, packed: await broken(15, 9) },
        'too long for the code': { ...one, packed: await broken(14, 16) },
    })) {
        await assert.rejects(
            unpackFrames(wrong, async () => {}),
            problem('rideFile'),
            name
        );
    }

    // What fails while packing or storing is not a problem of the file.
    await assert.rejects(
        packFrames(() => Promise.reject(new Error('gone'))),
        /gone/
    );
    await assert.rejects(
        unpackFrames(can, () =>
            Promise.reject(new Problem('storageFull', 'full'))
        ),
        problem('storageFull')
    );
});
