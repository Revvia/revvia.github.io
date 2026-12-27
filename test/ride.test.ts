import assert from 'node:assert/strict';
import { test } from 'node:test';
import { analyzeRide, distancesAt } from '../src/ride/analysis';
import { displayUnit, TemperatureUnit } from '../src/controller/temperature';
import {
    commonRange,
    drawRide,
    pointPlace,
    RideFormat,
    rideNumbers,
    rideWarnings,
} from '../src/ride/show-ride';
import { defaultSpeedUnit, inUnit, SpeedUnit, units } from '../src/ride/units';
import { findHeat } from '../src/ride/heat';
import { findHills, liftEnergy, upsAndDowns } from '../src/ride/hills';
import type { Fix, Ride } from '../src/ride/ride';
import { RideCounter, sampleStep, stepEnergy } from '../src/ride/counters';
import { rpmPerSpeed } from '../src/ride/rpm-speed';
import type { Sample } from '../src/controller/history';
import { simulateRide, START } from './ride-simulation';
import { text } from './helpers';

const near = (value: number | null | undefined, expected: number, off = 1e-9) =>
    assert.ok(
        typeof value === 'number' && Math.abs(value - expected) <= off,
        `${value} is not ${expected} ± ${off}`
    );
const sample = (time: number, changes: Partial<Sample> = {}): Sample => ({
    connection: 1,
    controllerTemp: 40,
    current: 10,
    dCurrent: null,
    dVoltage: null,
    faults: 0,
    flags: 0,
    gear: 0,
    motorTemp: 40,
    qCurrent: null,
    qVoltage: null,
    rpm: 1000,
    status: 3,
    time,
    voltage: 80,
    ...changes,
});
const fix = (time: number, changes: Partial<Fix> = {}): Fix => ({
    accuracy: 5,
    altitude: null,
    altitudeAccuracy: null,
    derived: false,
    latitude: 40,
    longitude: -90,
    speed: 10,
    time,
    ...changes,
});
const format: RideFormat = {
    speedUnit: SpeedUnit.KMH,
    temperatureUnit: TemperatureUnit.CELSIUS,
    text,
};
const count = (samples: Sample[]) => {
    const counter = new RideCounter();
    samples.forEach((x) => counter.addSample(x));

    return counter;
};
const numbersOf = (ride: Ride, changes: Partial<RideFormat> = {}) =>
    Object.fromEntries(
        rideNumbers(ride, analyzeRide(ride), { ...format, ...changes }).flatMap(
            (x) => x.numbers.map((y) => [y.id, y.value])
        )
    );

test('energy of one step, worked out by hand', () => {
    // 3600 W for a second is 1 Wh.
    assert.deepEqual(stepEnergy(3600, 3600, 1000), {
        negative: 0,
        positive: 1,
    });
    assert.deepEqual(stepEnergy(0, 7200, 1000), { negative: 0, positive: 1 });
    assert.deepEqual(stepEnergy(-3600, -3600, 1000), {
        negative: 1,
        positive: 0,
    });
    // From 3600 W to -1200 W it is zero after 3/4 of the time. The triangles are
    // 3600 * 0.75 / 2 = 1350 Ws and 1200 * 0.25 / 2 = 150 Ws.
    const down = stepEnergy(3600, -1200, 1000);
    near(down.positive, 1350 / 3600);
    near(down.negative, 150 / 3600);
    const up = stepEnergy(-1200, 3600, 1000);
    near(up.positive, 1350 / 3600);
    near(up.negative, 150 / 3600);
});

test('gaps and other controllers have no energy', () => {
    // 80 V and 10 A are 800 W. 2 s of that are 1600 Ws.
    const counter = count([
        sample(0),
        sample(1000),
        // Too long without an answer
        sample(4001),
        // The next one is 3 s later, which a slow connection can need.
        sample(7001),
        sample(7002, { connection: 2 }),
        sample(8002, { connection: 2 }),
    ]);
    assert.equal(counter.energyTime, 5000);
    near(counter.totals.positive, (800 * 5) / 3600);
    assert.equal(counter.totals.negative, 0);
    assert.equal(sampleStep(null, sample(0)), null);
    assert.equal(sampleStep(sample(5), sample(5)), null);
});

test('answers about the axes do not interrupt the energy', () => {
    const axis = { current: null, voltage: null };
    const counter = count([sample(0), sample(250, axis), sample(500)]);
    assert.equal(counter.energyTime, 500);
    // Without any about the battery, nobody knows.
    assert.deepEqual(count([sample(0, axis)]).totals, {
        distance: null,
        negative: null,
        positive: null,
    });
});

test('distance from speed, without gaps, bad signal and noise', () => {
    const counter = new RideCounter();
    assert.equal(counter.addFix(fix(0, { speed: null })), null);
    assert.equal(counter.totals.distance, null);
    assert.equal(counter.addFix(fix(1000, { speed: 10 })), null);
    assert.equal(counter.addFix(fix(2000, { speed: 20 })), 15);
    // A tunnel. Nothing is made up for it.
    assert.equal(counter.addFix(fix(7001, { speed: 20 })), null);
    assert.equal(counter.addFix(fix(12001, { speed: 20 })), 100);
    // Too inaccurate to say anything
    assert.equal(counter.addFix(fix(13001, { accuracy: 51 })), null);
    assert.equal(counter.addFix(fix(14001)), null);
    // Standing is never exactly 0.
    counter.addFix(fix(15001, { speed: 0.9 }));
    assert.equal(counter.addFix(fix(16001, { speed: 0.9 })), 0);
    near(counter.totals.distance, 120);
    assert.equal(counter.distanceTime, 8000);
});

test('an hour of standing with a wandering GPS is no distance', () => {
    const ride = simulateRide({
        altitudeAccuracy: 8,
        altitudeError: 4,
        seconds: 3600,
        speed: () => 0,
    });
    const analysis = analyzeRide(ride);
    assert.equal(analysis.distance, 0);
    assert.equal(analysis.hills, null);
    assert.equal(analysis.perDistance, null);
    assert.equal(analysis.rpmPerSpeed, null);
});

test('a simulated ride has the values that it was made from', () => {
    // 2000 W, but -500 W in the last quarter, for 20 minutes at 20 m/s
    const ride = simulateRide({
        power: (second) => (second < 900 ? 2000 : -500),
        seconds: 1200,
    });
    const analysis = analyzeRide(ride);
    near(analysis.distance, 24000, 30);
    near(analysis.positive, 500, 0.5);
    near(analysis.negative, (500 * 300) / 3600, 0.5);
    near(analysis.perDistance!.positive * 1000, 500 / 24, 0.1);
    near(analysis.perDistance!.negative * 1000, 41.67 / 24, 0.1);
    near(analysis.perDistance!.distance, 24000, 30);
    assert.equal(analysis.isComplete, true);
    near(analysis.highestSpeed, 20, 0.5);
    near(analysis.rpmPerSpeed!.middle, 150, 1);
});

test('energy for a distance only counts where both are known', () => {
    const ride = simulateRide({
        noController: (second) => second > 200 && second < 400,
        noGps: (second) => second > 700 && second < 900,
        // It is much more in the tunnel.
        power: (second) => (second > 650 && second < 950 ? 9000 : 1800),
        seconds: 1200,
    });
    const analysis = analyzeRide(ride);
    // 1200 s, without 200 s each
    near(analysis.distance, 20000, 100);
    near(analysis.perDistance!.distance, 16000, 150);
    // 1800 W for 700 s and 9000 W for 100 s
    near(
        analysis.perDistance!.positive * analysis.perDistance!.distance,
        (1800 * 700 + 9000 * 100) / 3600,
        12
    );
    assert.equal(analysis.isComplete, false);
    const warnings = rideWarnings(ride, analysis, text);
    assert.equal(warnings.length, 2);
    assert.match(warnings[0], /distance is only known for 16:4\d of 20:00/);
    assert.match(warnings[1], /energy is only known for 16:4\d of 20:00/);
    // The rest of the energy can't be told apart.
    ride.info.weight = 200;
    assert.equal(numbersOf(ride).rest, '-');
});

test('turning points', () => {
    assert.deepEqual(upsAndDowns([0, 4, 0, 4, 0], 5), []);
    assert.deepEqual(upsAndDowns([0, 5], 5), [5]);
    assert.deepEqual(upsAndDowns([0, 10, 8, 20, 10, 12, 0], 5), [20, -20]);
    // It went up a bit before it went down.
    assert.deepEqual(upsAndDowns([0, 3, -10, -5, -12, 3], 6), [-15, 15]);
    // Going down first
    assert.deepEqual(upsAndDowns([50, 0, 50], 10), [-50, 50]);
});

test('hills are found, and noise is not', () => {
    // 300 m up and down again, 1 %
    const mountain = (d: number) => (d < 30000 ? d / 100 : 600 - d / 100);
    const both = analyzeRide(
        simulateRide({
            altitudeError: 2,
            height: mountain,
            seconds: 3600,
            speed: () => 16,
        })
    ).hills!;
    near(both.climb, 300, 8);
    near(both.descent, 276, 8);
    // 4 m, twice for each
    near(both.climbError, 4 * Math.SQRT2);
    assert.equal(both.threshold, 16);

    for (let seed = 1; seed <= 5; seed += 1) {
        const flat = analyzeRide(
            simulateRide({ altitudeError: 2, seconds: 3600, seed })
        ).hills!;
        assert.deepEqual([flat.climb, flat.descent], [0, 0], `${seed}`);
        // It isn't known that well.
        assert.ok(flat.climbError > 5);
    }
});

test('a long stop on a hill does not change it', () => {
    // 100 m up, half an hour standing, 100 m more
    const hills = analyzeRide(
        simulateRide({
            altitudeError: 3,
            height: (d) => d / 50,
            seconds: 2800,
            speed: (second) => (second < 500 || second > 2300 ? 10 : 0),
        })
    ).hills!;
    near(hills.climb, 200, 12);
    assert.equal(hills.descent, 0);
});

test('elevations that nobody can trust are not used', () => {
    const fixes = Array.from({ length: 100 }, (_x, i) =>
        fix(i * 1000, { altitude: i * 10, altitudeAccuracy: 31 })
    );
    const distances = fixes.map((_x, i) => i * 20);
    assert.equal(findHills(fixes, distances), null);
    // Without an accuracy it may be anything, so it has to be a large hill.
    const unknown = fixes.map((x) => ({ ...x, altitudeAccuracy: null }));
    assert.equal(findHills(unknown, distances)!.threshold, 40);
    // Less than 500 m says nothing.
    assert.equal(
        findHills(
            unknown,
            fixes.map((_x, i) => i * 5)
        ),
        null
    );
});

test('single wrong elevations are no hills', () => {
    // 10 m too high and too low by turns, every 50 m
    const fixes = Array.from({ length: 100 }, (_x, i) =>
        fix(i * 1000, { altitude: i % 2 ? 110 : 90, altitudeAccuracy: 4 })
    );
    const hills = findHills(
        fixes,
        fixes.map((_x, i) => i * 50)
    )!;
    assert.deepEqual([hills.climb, hills.descent], [0, 0]);
});

test('the energy to lift something', () => {
    // 367 kg by 1 m is 3600 J.
    near(liftEnergy(3600 / 9.80665, 1), 1);
});

test('the energy for hills is told apart, with its error', () => {
    const ride = simulateRide({
        height: (d) => d / 60,
        power: () => 3000,
        seconds: 600,
    });
    assert.equal(numbersOf(ride).lift, '-');
    ride.info.weight = 200;
    const numbers = numbersOf(ride);
    // 12 km up by 200 m: 200 * 9.80665 * 200 / 3600 = 109 Wh, of 500 Wh
    assert.match(numbers.climb, /^19\d|200 ± 6 m$/);
    assert.match(numbers.lift, /^10[5-9] ± 3 Wh$/);
    assert.match(numbers.rest, /^39[1-5] Wh$/);
    assert.match(numbers.drop, /^0 ± 3 Wh$/);
});

test('RPM for a speed, only while both are steady', () => {
    // It gets faster and slower all the time.
    assert.equal(
        rpmPerSpeed(
            simulateRide({ speed: (second) => 20 + 8 * Math.sin(second / 3) })
        ),
        null
    );
    const steady = rpmPerSpeed(simulateRide({ ratio: 151.2 }))!;
    near(steady.middle, 151.2, 0.5);
    assert.ok(steady.low < steady.middle && steady.high > steady.middle);
    near(steady.low, 151.2, 1.5);
    near(steady.high, 151.2, 1.5);
    // Each stretch has 5 s between its first and its last position.
    assert.equal(steady.stretches, 100);

    // The wheel slips, so the motor is not steady.
    const slipping = simulateRide();
    slipping.samples.forEach((x, i) => (x.rpm += i % 8 ? 0 : 500));
    assert.equal(rpmPerSpeed(slipping), null);
});

test('RPM for a speed needs the right positions', () => {
    const good = simulateRide();
    const other = (changes: Partial<Fix>) =>
        rpmPerSpeed({
            ...good,
            fixes: good.fixes.map((x) => ({ ...x, ...changes })),
        });
    assert.ok(other({}));
    assert.equal(other({ accuracy: 21 }), null);
    assert.equal(other({ derived: true }), null);
    assert.equal(other({ speed: null }), null);
    // Below 20 km/h
    assert.equal(rpmPerSpeed(simulateRide({ speed: () => 5 })), null);
    // Not over a gap of either
    assert.equal(
        rpmPerSpeed(simulateRide({ noGps: (second) => second % 5 > 1 })),
        null
    );
    assert.equal(
        rpmPerSpeed(simulateRide({ noController: (second) => second % 5 > 2 })),
        null
    );
    // Not from 2 controllers
    const both = simulateRide();
    both.samples.forEach((x, i) => (x.connection = i % 2));
    assert.equal(rpmPerSpeed(both), null);
    // 4 stretches are not enough.
    assert.equal(rpmPerSpeed(simulateRide({ seconds: 24 })), null);
    assert.equal(rpmPerSpeed(simulateRide({ seconds: 30 }))!.stretches, 5);
});

test('time near the limits of the settings', () => {
    const settings = new Map(
        [[1, simulateRide().events[0] as any]].map(([connection, x]) => [
            connection,
            x.settings,
        ])
    );
    // The example has 105 °C for the controller and 140 °C for the motor.
    const samples = [94, 95, 104, 105, 120, 50].map((controllerTemp, i) =>
        sample(i * 1000, { controllerTemp, motorTemp: 20 })
    );
    const [controller, motor] = findHeat(samples, settings);
    assert.deepEqual(controller, {
        highest: 120,
        id: 'controllerTemp',
        limit: 105,
        near: 2000,
        over: 2000,
    });
    assert.deepEqual(motor, {
        highest: 20,
        id: 'motorTemp',
        limit: 140,
        near: 0,
        over: 0,
    });
    // Without settings there is no limit, and none is made up.
    assert.deepEqual(findHeat(samples, new Map())[0], {
        highest: 120,
        id: 'controllerTemp',
        limit: null,
        near: 0,
        over: 0,
    });
    // The settings of another controller say nothing.
    const others = samples.map((x) => ({ ...x, connection: 2 }));
    assert.equal(findHeat(others, settings)[0].limit, null);
    assert.deepEqual(findHeat([], settings), []);
});

test('the place of a moment on the way', () => {
    const fixes = [0, 1000, 2000, 9000, 10000].map((x) => fix(x));
    const { distances, isKnown } = analyzeRide({
        ...simulateRide({ seconds: 1 }),
        fixes,
    });
    assert.deepEqual(distances, [0, 10, 20, 20, 30]);
    assert.deepEqual(
        distancesAt([-1, 0, 500, 2000, 3000, 9000, 9500, 10000, 10001], fixes, {
            distances,
            isKnown,
        }),
        // Not in the gap, and not before or after it all
        [null, 0, 5, 20, null, 20, 25, 30, null]
    );
    assert.deepEqual(distancesAt([5], [], { distances: [], isKnown: [] }), [
        null,
    ]);
});

test('numbers in both units, worked out by hand', () => {
    // 100 km/h are 62.137 mph.
    assert.equal(inUnit(100 / 3.6, units.mph.speed, 2), '62.14 mph');
    assert.equal(inUnit(1609.344, units.mph.distance, 3), '1.000 mi');
    assert.equal(inUnit(100, units.mph.height), '328 ft');
    assert.equal(inUnit(100, units.mph.weight, 1), '220.5 lb');
    const ride = simulateRide({ seconds: 1200, speed: () => 100 / 3.6 });
    const kmh = numbersOf(ride);
    const mph = numbersOf(ride, {
        speedUnit: SpeedUnit.MPH,
        temperatureUnit: TemperatureUnit.FAHRENHEIT,
    });
    assert.match(kmh.distance, /^33\.3\d km$/);
    assert.match(mph.distance, /^20\.7\d mi$/);
    assert.match(kmh.averageSpeed, /^(100|99)\.\d km\/h$/);
    assert.match(mph.averageSpeed, /^62\.\d mph$/);
    // 1000 W at 100 km/h are 10 Wh for each km.
    assert.equal(kmh.positivePer, '10.0 Wh/km');
    assert.equal(mph.positivePer, '16.1 Wh/mi');
    // 150 RPM for 1 m/s, which is 3.6 km/h or 2.237 mph
    assert.match(kmh.rpmPerKmh, /^41\.[67]$/);
    assert.match(kmh.rpmPerMph, /^67\.[01]$/);
    assert.equal(kmh.rpmPerKmh, mph.rpmPerKmh);
    assert.match(kmh.speedAt, /^24\.0 km\/h$/);
    assert.match(mph.speedAt, /^14\.9 mph$/);
    assert.equal(kmh.controllerTempHighest, '40 °C');
    assert.equal(mph.controllerTempLimit, '221 °F');
    assert.equal(kmh.duration, '20:00');
});

test('what is not known is not a number', () => {
    const noGps = numbersOf(simulateRide({ noGps: () => true }));
    assert.deepEqual(
        [noGps.distance, noGps.averageSpeed, noGps.positivePer, noGps.climb],
        ['-', '-', '-', '-']
    );
    assert.equal(noGps.positive, '167 Wh');
    const noController = numbersOf(simulateRide({ noController: () => true }));
    assert.deepEqual(
        [noController.positive, noController.rpmPerKmh],
        ['-', '-']
    );
    assert.equal(noController.controllerTempHighest, undefined);
    const empty = simulateRide({
        noController: () => true,
        noGps: () => true,
    });
    assert.equal(numbersOf(empty).distance, '-');
    assert.deepEqual(drawRide(empty, analyzeRide(empty), 'time', format), []);
});

test('warnings about a ride', () => {
    const ride = simulateRide();
    const warnings = (changes: Partial<Ride['info']>) =>
        rideWarnings(
            { ...ride, info: { ...ride.info, ...changes } },
            analyzeRide(ride),
            text
        );
    assert.deepEqual(warnings({}), []);
    assert.match(warnings({ hidden: 2 })[0], /background 2 times/);
    assert.match(warnings({ unfinished: true })[0], /end is missing/);
    assert.match(warnings({ clockJumps: 1 })[0], /clock of this device/);
    const [first] = ride.events as any[];
    ride.events.push({ ...first, connection: 2, n: 2 });
    assert.match(warnings({})[0], /settings or the controller changed/);
});

test('graphs of a ride by time and by distance', () => {
    const ride = simulateRide({
        noGps: (second) => second > 100 && second < 200,
        // Standing for a third of the time
        speed: (second) => (second < 400 ? 20 : 0),
    });
    const analysis = analyzeRide(ride);
    const byTime = drawRide(ride, analysis, 'time', format);
    assert.deepEqual(
        byTime.map((x) => x.id),
        [
            'gpsSpeed',
            'power',
            'rpm',
            'controllerTemp',
            'motorTemp',
            'current',
            'voltage',
            'elevation',
        ]
    );
    const [speed, power] = byTime.map((x) => x.chart!);
    // The tunnel is a gap for the GPS and not for the controller.
    assert.equal(speed.line.match(/M/g)!.length, 2);
    assert.equal(power.line.match(/M/g)!.length, 1);
    assert.match(byTime[0].format(speed.highest), /^7\d\.\d km\/h$/);
    // The start is 0, not 200 m.
    near(byTime[7].chart!.highest, 0);

    const byDistance = drawRide(ride, analysis, 'distance', format);
    const rpm = byDistance[2].chart!;
    // Where the distance isn't known, there is no place for them.
    assert.equal(rpm.line.match(/M/g)!.length, 2);
    assert.ok(Math.max(...rpm.points.map((x) => x.x)) <= 300.001);
    // At 20 m/s, 100 s are 2 km of 6 km.
    const place = pointPlace(ride, 'distance', analysis.distance!, format);
    const point = rpm.points.find((x) => x.time >= START + 100000 - 2000)!;
    near(point.x, 100, 3);
    assert.match(place(point), /^(1\.9\d|2\.0\d) km$/);
    assert.match(
        pointPlace(ride, 'time', 1, format)({ time: START + 65000, x: 0 }),
        /^1:05 \(/
    );
});

test('two rides have the same scales', () => {
    const slow = simulateRide({ seconds: 300, speed: () => 10 });
    const fast = simulateRide({ seconds: 600, speed: () => 30 });
    const draw = (range?: ReturnType<typeof commonRange>) =>
        [slow, fast].map((x) =>
            drawRide(x, analyzeRide(x), 'time', format, range)
        );
    const range = commonRange(draw(), [300000, 600000]);
    assert.equal(range.length, 600000);
    // In any order
    assert.deepEqual(commonRange(draw().reverse(), [300000, 600000]), range);
    const [a, b] = draw(range).map((x) => x[2].chart!);
    assert.deepEqual([a.low, a.high], [b.low, b.high]);
    // The faster one, with the least range of a graph
    near(a.high, 4500, 51);
    near(a.low, 1450, 50);
    // What each of them really had stays.
    assert.equal(a.highest, 1500);
    assert.ok(Math.max(...a.points.map((x) => x.x)) < 151);
});

test('the unit of speed comes from the country', () => {
    assert.equal(defaultSpeedUnit('en-US'), 'mph');
    assert.equal(defaultSpeedUnit('en-GB'), 'mph');
    assert.equal(defaultSpeedUnit('de-DE'), 'kmh');
    assert.equal(defaultSpeedUnit('en'), 'kmh');
    assert.equal(displayUnit('°C', TemperatureUnit.CELSIUS).unit, '°C');
});
