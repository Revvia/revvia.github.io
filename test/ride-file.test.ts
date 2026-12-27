import assert from 'node:assert/strict';
import { analyzeRide } from '../src/ride/analysis';
import { test } from 'node:test';
import { hasPositions, parseRide, rideToText } from '../src/ride/ride-file';
import { NOTE_LENGTH, Ride } from '../src/ride/ride';
import { Problem } from '../src/controller/problem';
import { simulateRide, START } from './ride-simulation';

// The format is in docs/ride-format.md.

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
        qCurrent: 12.3,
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
    const file = JSON.parse(rideToText(makeRide(), true));
    change(file);

    return JSON.stringify(file);
};
const problem = (id: string) => (error: unknown) =>
    error instanceof Problem && error.id === id;

test('a file has everything of the ride when positions are included', () => {
    const ride = makeRide();
    const read = parseRide(rideToText(ride, true));
    assert.deepEqual(read.samples, ride.samples);
    assert.deepEqual(read.events, ride.events);
    assert.equal(read.fixes.length, ride.fixes.length);
    ride.fixes.forEach((fix, i) => {
        const other = read.fixes[i];
        assert.equal(other.time, fix.time);
        assert.equal(other.derived, fix.derived);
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
        ended: ride.info.ended,
        exported: true,
        fixes: ride.fixes.length,
        hidden: 1,
        id: 0,
        imported: true,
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
    assert.deepEqual(parseRide(rideToText(read, true)), read);
});

test('without positions, nothing in the file says where it was', () => {
    const ride = makeRide();
    const text = rideToText(ride, false);
    const file = JSON.parse(text);
    assert.equal(file.positions, false);
    assert.equal(file.elevationFrom, 'first value');
    assert.deepEqual(file.gps.columns, [
        'seconds',
        'accuracy',
        'elevation',
        'elevationAccuracy',
        'speed',
        'calculated',
    ]);
    assert.doesNotMatch(text, /latitude|longitude/);
    // It was at 200 m. Only differences are left, and the first is 0.
    const elevations = file.gps.rows
        .map((x: number[]) => x[2])
        .filter((x: number | null) => x !== null);
    assert.equal(elevations[0], 0);
    assert.ok(Math.max(...elevations) < 170);
    // The time zone would say it roughly.
    assert.equal(file.started, '2026-12-26T18:50:00.000Z');
    assert.equal(
        Object.keys(file).join(),
        'format,version,description,app,started,seconds,cutOff,note,weightKg,' +
            'positions,elevationFrom,summary,settings,events,controller,gps'
    );

    // The same results as with positions
    const read = parseRide(text);
    assert.equal(hasPositions(read.fixes), false);
    assert.equal(hasPositions(ride.fixes), true);
    const a = analyzeRide(read);
    const b = analyzeRide(ride);
    near(a.distance, b.distance, 0.1);
    near(a.hills!.climb, b.hills!.climb, 0.2);
    // It can't come back, also when somebody asks for it.
    const again = JSON.parse(rideToText(read, true));
    assert.equal(again.positions, false);
    assert.deepEqual(again.gps, file.gps);
});

test('the summary is what the app shows', () => {
    const { summary } = JSON.parse(rideToText(makeRide(), false));
    const { distance, hills, perDistance, positive } = analyzeRide(makeRide());
    assert.equal(summary.distanceMeters, Math.round(distance!));
    assert.equal(summary.positiveCurrentWh, +positive!.toFixed(1));
    assert.equal(
        summary.positiveCurrentWhPerKm,
        +(perDistance!.positive * 1000).toFixed(2)
    );
    near(summary.climbMeters, hills!.climb, 1);
    // 150 RPM for 1 m/s
    near(summary.rpmPerKmh, 150 / 3.6, 0.3);
    const empty = simulateRide({ noController: () => true, noGps: () => true });
    assert.deepEqual(
        [
            ...new Set(
                Object.values(JSON.parse(rideToText(empty, true)).summary)
            ),
        ],
        [null]
    );
});

test('settings have names, for a person or an AI', () => {
    const { settings } = JSON.parse(rideToText(makeRide(), false));
    assert.equal(settings.length, 1);
    assert.equal(settings[0].connection, 1);
    assert.equal(settings[0].bytes.length, 119);
    assert.equal(settings[0].values.controllerTempLimit, 105);
});

test('other columns and an empty ride are fine', () => {
    const more = parseRide(
        edited((x) => {
            x.something = 'new';
            x.gps.columns.push('heading');
            x.gps.rows.forEach((row: number[]) => row.push(5));
            x.weightKg = null;
        })
    );
    assert.equal(more.info.weight, null);
    assert.equal(more.fixes.length, makeRide().fixes.length);
    const empty = simulateRide({ noController: () => true, noGps: () => true });
    empty.events = [];
    const read = parseRide(rideToText(empty, true));
    assert.deepEqual([read.samples, read.fixes, read.events], [[], [], []]);
    assert.equal(read.info.distance, null);
    assert.equal(read.info.positive, null);
});

test('a ride without its end still has none', () => {
    const ride = makeRide();
    ride.info = { ...ride.info, ended: null, unfinished: true };
    const read = parseRide(rideToText(ride, false));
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
        'a time that goes back': (x) => (x.gps.rows[9][0] = 1),
        'an event at another time': (x) => (x.events[0].seconds = 1e9),
        'an unknown event': (x) => (x.events[0].kind = 'settings'),
        'half an RPM': (x) => (x.controller.rows[0][8] = 0.5),
        'no accuracy': (x) => (x.gps.rows[0][3] = null),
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
