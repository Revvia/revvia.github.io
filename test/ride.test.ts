import assert from 'node:assert/strict';
import { test } from 'node:test';
import { analyzeRide, distancesAt } from '../src/ride/analysis';
import { displayUnit, TemperatureUnit } from '../src/controller/temperature';
import {
    commonRange,
    drawRide,
    pointPlace,
    RideFormat,
    rideHelp,
    rideNumbers,
    rideWarnings,
    showRide,
} from '../src/ride/show-ride';
import { defaultSpeedUnit, inUnit, SpeedUnit, units } from '../src/ride/units';
import { fields } from '../src/fields';
import { findHeat } from '../src/ride/heat';
import { findHills, liftEnergy, upsAndDowns } from '../src/ride/hills';
import {
    distanceBetween,
    movingSpeed,
    speedFromPositions,
    toFix,
    usableSpeed,
} from '../src/ride/gps';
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
    dCurrentRaw: null,
    dVoltageRaw: null,
    faults: 0,
    flags: 0,
    gear: 0,
    motorTemp: 40,
    qCurrentRaw: null,
    qVoltageRaw: null,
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
    assert.equal(counter.addFix(fix(1000, { speed: 10 })), null);
    // One alone says nothing yet, so it isn't 0.
    assert.equal(counter.totals.distance, null);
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
    const warnings = rideWarnings(ride, analysis, text);
    assert.equal(warnings.length, 2);
    assert.match(warnings[0], /distance only counts 16:4\d of 20:00/);
    assert.match(warnings[1], /energy only counts 16:4\d of 20:00/);
});

test('energy that comes back counts for the same distance', () => {
    const { perDistance } = analyzeRide(
        simulateRide({
            noController: (second) => second >= 600,
            power: () => -800,
            seconds: 1200,
            speed: () => 10,
        })
    );
    // 800 W at 10 m/s are 80 J for each m.
    near(perDistance!.negative, 80 / 3600, 1e-4);
    near(perDistance!.positive, 0);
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

// 300 m up and down again, 1 %
const mountain = (d: number) => (d < 30000 ? d / 100 : 600 - d / 100);
// From one top to the next one in m
const wave = (height: number, length: number) => (d: number) =>
    (height / 2) * (1 - Math.cos((2 * Math.PI * d) / length));

test('a large hill has a range that the real height is in', () => {
    for (const [altitudeError, altitudeAccuracy] of [
        [0, null],
        [3, null],
        [3, 3],
        [5, null],
        [5, 5],
    ] as const) {
        for (let seed = 1; seed <= 10; seed += 1) {
            const { climb, descent, threshold } = analyzeRide(
                simulateRide({
                    altitudeAccuracy,
                    altitudeError,
                    height: mountain,
                    seconds: 3600,
                    seed,
                    speed: () => 16,
                })
            ).hills!;
            assert.equal(threshold, 60);
            // 57.6 km, so it doesn't go all the way down.
            assert.ok(climb!.low <= 300 && climb!.high >= 300);
            assert.ok(descent!.low <= 276 && descent!.high >= 276);
            // The range says something. The first 2 minutes are 19 m of it.
            assert.ok(climb!.low > 220 && climb!.high < 520);
        }
    }
});

test('no hills are made up on a flat road, at any usual error', () => {
    for (const altitudeError of [3, 5, 8, 10]) {
        for (const altitudeAccuracy of [null, altitudeError]) {
            for (let seed = 1; seed <= 10; seed += 1) {
                const { climb, descent } = analyzeRide(
                    simulateRide({
                        altitudeAccuracy,
                        altitudeError,
                        seconds: 3600,
                        seed,
                    })
                ).hills!;
                // Not 0 either, because small hills would look the same.
                assert.deepEqual([climb, descent], [null, null]);
            }
        }
    }
});

// The phone is far too high when it finds the GPS again, and gets better slowly.
test('a gap in the GPS makes no hill on a flat road', () => {
    const find = (gap: number, off: number, seed = 1) => {
        const ride = simulateRide({
            altitudeError: 3,
            noGps: (x) => x > 300 && x < 300 + gap,
            seconds: 900,
            seed,
        });

        for (const fix of ride.fixes) {
            const since = (fix.time - START) / 1000 - 300 - gap;

            if (since >= 0) {
                fix.altitude! += off * Math.exp(-since / 40);
            }
        }

        return analyzeRide(ride).hills!;
    };

    for (let seed = 1; seed <= 10; seed += 1) {
        const { climb, descent } = find(20, 200, seed);
        assert.deepEqual([climb, descent], [null, null]);
    }

    // Without a gap, a change like that is a hill.
    assert.ok(find(4, 200).descent);
});

test('small hills have no number, also when the elevations are perfect', () => {
    for (const height of [wave(20, 7540), wave(38, 7540), wave(50, 3000)]) {
        const ride = simulateRide({ height, seconds: 3600 });
        ride.info.weight = 205;
        const numbers = numbersOf(ride);
        const rough = text('ride.tooRough');
        assert.deepEqual(
            [numbers.climb, numbers.descent, numbers.lift, numbers.drop],
            [rough, rough, rough, rough]
        );
        assert.equal(numbers.rest, undefined);
    }
});

test('a phone that says that it is worse is believed', () => {
    const find = (altitudeAccuracy: number | null) =>
        analyzeRide(
            simulateRide({ altitudeAccuracy, height: mountain, seconds: 3600 })
        ).hills!;
    assert.equal(find(9).threshold, 60);
    assert.equal(find(20).threshold, 120);
    // 300 m are less than 6 times 51 m.
    assert.equal(find(51).climb, null);
});

test('hills need elevations for nearly the whole ride', () => {
    const find = (missing: number, changes = {}) => {
        const ride = simulateRide({
            height: (d) => d / 50,
            seconds: 1000,
            ...changes,
        });
        ride.fixes.forEach((x) => {
            if (x.time >= START + (1000 - missing) * 1000) {
                x.altitude = null;
            }
        });

        return analyzeRide(ride).hills;
    };
    assert.ok(find(0)!.climb);
    assert.ok(find(49)!.climb);
    assert.equal(find(52), null);
    // The page was hidden while climbing.
    const noGps = (second: number) => second > 400 && second < 500;
    assert.equal(find(0, { noGps }), null);
    // Less than 500 m say nothing.
    assert.equal(find(0, { speed: () => 0.5 }), null);
});

test('the range of some hills, worked out by hand', () => {
    // One position for each 50 m
    // One position for each 50 m, after standing until the elevations are right
    const standing = 125;
    const find = (
        heights: number[],
        { from = 0, ms = 1000, step = 50 } = {}
    ) => {
        const all = [...Array(standing).fill(heights[0]), ...heights];

        return findHills(
            all.map((altitude, i) => fix(i * ms, { altitude })),
            all.map((_x, i) => from + Math.max(0, i - standing) * step),
            all.map((_x, i) => i > 0),
            (all.length - 1) * ms
        );
    };
    const flat = (height: number) => Array(10).fill(height);
    const up = [20, 40, 60, 80];
    const down = [...up].reverse();
    // Three times up by 100 m and down again
    const hill = [...flat(0), ...up, ...flat(100), ...down];
    const three = [...hill, ...hill, ...hill, ...flat(0)];
    // Both ends of each can be off by 30 m together.
    const { climb, descent } = find(three)!;
    near(climb!.low, 210, 1e-6);
    near(climb!.high, 390, 1e-6);
    near(descent!.low, 210, 1e-6);
    near(descent!.high, 390, 1e-6);
    // Every 5 s is enough, and every 6 s is not.
    assert.ok(find(three, { ms: 5000 }));
    assert.equal(find(three, { ms: 6000 }), null);
    // 490 m and 539 m, also when the first elevation came late
    assert.equal(find(three.slice(0, 11), { from: 5000, step: 49 }), null);
    assert.ok(find(three.slice(0, 12), { from: 5000, step: 49 }));
});

test('single wrong elevations are no hills', () => {
    // 100 m too high and too low by turns, every 50 m. The average of 5 is off by
    // 20 m, so none is a hill of 60 m.
    const fixes = Array.from({ length: 300 }, (_x, i) =>
        fix(i * 1000, { altitude: i % 2 ? 250 : 50, altitudeAccuracy: 4 })
    );
    const hills = findHills(
        fixes,
        fixes.map((_x, i) => i * 50),
        fixes.map((_x, i) => i > 0),
        299000
    )!;
    assert.deepEqual([hills.climb, hills.descent], [null, null]);
});

test('the energy to lift something', () => {
    // 367 kg by 1 m is 3600 J.
    near(liftEnergy(3600 / 9.80665, 1), 1);
});

test('the energy for hills is a range too', () => {
    // 100 pieces of 50 m, each 4 m higher than the last. The averages at both
    // ends are 4 m further in, so it goes up by 99 * 4 - 8 = 388 m. Before that, it
    // stands for 125 s.
    const ride = {
        ...simulateRide({ seconds: 0 }),
        fixes: Array.from({ length: 225 }, (_x, i) =>
            fix(START + i * 1000, {
                altitude: 100 + Math.max(0, i - 125) * 4,
                speed: i < 125 ? 0 : 50,
            })
        ),
    };
    ride.info.ended = START + 224000;
    const { climb, descent } = analyzeRide(ride).hills!;
    // 3 times 10 m
    near(climb!.low, 358);
    near(climb!.high, 418);
    assert.equal(descent, null);
    assert.equal(numbersOf(ride).lift, '-');
    ride.info.weight = 200;
    const numbers = numbersOf(ride);
    assert.equal(numbers.climb, '358 to 418 m');
    assert.equal(numbers.descent, 'Too rough to tell');
    // 200 * 9.80665 * 358 / 3600 = 195.04, and 227.73 for 418 m
    assert.equal(numbers.lift, '195 to 228 Wh');
    assert.equal(numbers.drop, 'Too rough to tell');
    // 358 m are 1174.5 ft, and 418 m are 1371.4 ft.
    assert.equal(
        numbersOf(ride, { speedUnit: SpeedUnit.MPH }).climb,
        '1174 to 1372 ft'
    );
    // More than twice as much isn't worth a number: 3 times 130 m
    ride.fixes.forEach((x) => (x.altitudeAccuracy = 43));
    near(analyzeRide(ride).hills!.climb!.high, 388 + 129);
    ride.fixes.forEach((x) => (x.altitudeAccuracy = 44));
    assert.equal(analyzeRide(ride).hills!.climb, null);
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
    // The time after a value belongs to it, not the time before.
    const step = [100, 50, 50].map((controllerTemp, i) =>
        sample([0, 1000, 3000][i], { controllerTemp })
    );
    assert.equal(findHeat(step, settings)[0].near, 1000);
    // Without settings there is no limit, and none is made up.
    assert.deepEqual(findHeat(samples, new Map())[0], {
        highest: 120,
        id: 'controllerTemp',
        limit: null,
        near: null,
        over: null,
    });
    // The settings of another controller say nothing.
    const others = samples.map((x) => ({ ...x, connection: 2 }));
    assert.equal(findHeat(others, settings)[0].limit, null);
    // Two controllers, and each has its own limit: 5 s at 100 °C are near 105 °C,
    // and above 90 °C.
    const lower = [...settings.get(1)!];
    const { byte } = fields.controllerTempLimit;
    lower[byte] = 0;
    lower[byte + 1] = 90;
    const two = [1, 2].flatMap((connection) =>
        [0, 1, 2].map((i) =>
            sample(connection * 10000 + i * 1000, {
                connection,
                controllerTemp: 100,
            })
        )
    );
    const both = findHeat(two, new Map([...settings, [2, lower]]))[0];
    assert.deepEqual([both.limit, both.near, both.over], [105, 2000, 2000]);
    // Never two values close enough: nobody knows for how long.
    const rare = samples.map((x, i) => ({ ...x, time: i * 3001 }));
    assert.deepEqual(
        [findHeat(rare, settings)[0].near, findHeat(rare, settings)[0].over],
        [null, null]
    );
    assert.deepEqual(findHeat([], settings), []);
    // A limit of 0 is none.
    const off = [...settings.get(1)!];
    off.fill(
        0,
        fields.controllerTempLimit.byte,
        fields.controllerTempLimit.byte + 2
    );
    assert.equal(findHeat(samples, new Map([[1, off]]))[0].limit, null);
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
    assert.match(warnings({ hidden: 1 })[0], /background once/);
    assert.match(warnings({ unfinished: true })[0], /end is missing/);
    assert.match(warnings({ clockJumps: 1 })[0], /clock of this device/);
    const [first] = ride.events as any[];
    ride.events.push({ ...first, connection: 2, n: 2 });
    // The same settings after another connection
    assert.deepEqual(warnings({}), []);
    ride.events.push({
        ...first,
        connection: 3,
        n: 3,
        settings: first.settings.map((x: number, i: number) => x + +(i === 8)),
    });
    assert.match(warnings({})[0], /settings or the controller changed/);
});

test('what a ride never had is no problem', () => {
    const ride = simulateRide({ seconds: 60 });

    for (const x of [
        { ...ride, fixes: [] },
        { ...ride, samples: [] },
    ]) {
        assert.deepEqual(rideWarnings(x, analyzeRide(x), text), []);
    }
});

test('the help for two rides has the larger limit of both', () => {
    const [good, bad] = [4, 20].map((altitudeAccuracy) =>
        analyzeRide(simulateRide({ altitudeAccuracy, altitudeError: 1 }))
    );
    assert.match(rideHelp('hills', [good, bad], format), /at least 120 m/);
    assert.match(rideHelp('hills', [good], format), /at least 60 m/);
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
        byTime.filter((x) => x.chart!.danger).map((x) => x.id),
        ['controllerTemp', 'motorTemp']
    );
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

    ride.samples.forEach((x) => (x.batteryLevel = 66));
    const level = drawRide(ride, analysis, 'time', format).find(
        (x) => x.id === 'batteryLevel'
    )!;
    assert.match(level.last, /66.*%/);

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

test('what is never known for any time is not 0', () => {
    // 36 km with a position every 6 s, and 500 Wh with a value every 3.5 s
    const ride = simulateRide({
        noController: (second) => second % 3.5 !== 0,
        noGps: (second) => second % 6 !== 0,
        seconds: 1800,
    });
    const analysis = analyzeRide(ride);
    const numbers = numbersOf(ride);
    assert.deepEqual(
        [
            numbers.distance,
            numbers.averageSpeed,
            numbers.positive,
            numbers.negative,
            numbers.controllerTempNear,
            numbers.controllerTempOver,
        ],
        ['-', '-', '-', '-', '-', '-']
    );
    assert.deepEqual(rideWarnings(ride, analysis, text), [
        text('ride.warning.noDistance'),
        text('ride.warning.noEnergy'),
    ]);
    // Standing is known, and it is 0.
    const standing = simulateRide({ power: () => 0, speed: () => 0 });
    assert.equal(numbersOf(standing).distance, '0.00 km');
    assert.equal(numbersOf(standing).positive, '0.0 Wh');
});

test('the average speed is for the time when it is known', () => {
    // 20 m/s are 72 km/h, with a tunnel of half of the time.
    const ride = simulateRide({ noGps: (second) => second > 300 });
    near(parseFloat(numbersOf(ride).averageSpeed), 72, 0.5);
    // It says so from 10 s on.
    const missing = (seconds: number) =>
        rideWarnings(
            ride,
            {
                ...analyzeRide(ride),
                distanceTime: 600000 - seconds * 1000,
            },
            text
        ).length;
    assert.deepEqual([missing(10), missing(11)], [0, 1]);
});

test('a margin of 10 °C is 18 °F', () => {
    const labels = rideNumbers(simulateRide(), analyzeRide(simulateRide()), {
        ...format,
        temperatureUnit: TemperatureUnit.FAHRENHEIT,
    }).flatMap((x) => x.numbers.map((y) => y.label));
    assert.ok(labels.includes('Controller, time within 18 °F of the limit'));
});

test('a bad position says nothing about the highest speed', () => {
    const ride = simulateRide({ seconds: 60, speed: () => 10 });
    ride.fixes[30] = { ...ride.fixes[30], accuracy: 51, speed: 90 };
    ride.fixes[40] = { ...ride.fixes[40], accuracy: 50, speed: 12 };
    assert.equal(analyzeRide(ride).highestSpeed, 12);
});

test('a calculated speed is never the highest one', () => {
    const ride = simulateRide({ seconds: 60 });
    const speeds = (measured: number | null, calculated: number) => {
        ride.fixes.forEach((x, i) => {
            x.derived = i > 30;
            x.speed = i > 30 ? calculated : measured;
        });
        const analysis = analyzeRide(ride);

        return [
            analysis.highestSpeed,
            rideWarnings(ride, analysis, text).includes(
                text('ride.warning.calculated')
            ),
        ];
    };
    // This phone has no speed while it stands.
    assert.deepEqual(speeds(15, 0), [15, false]);
    assert.deepEqual(speeds(15, 15), [15, false]);
    assert.deepEqual(speeds(15, 15.1), [null, true]);
    assert.deepEqual(speeds(null, 15), [null, true]);
    // Standing all the time
    assert.deepEqual(speeds(0, 0), [0, false]);
    assert.equal(numbersOf(ride).highestSpeed, '0.0 km/h');
    speeds(null, 15);
    assert.equal(numbersOf(ride).highestSpeed, '-');
});

test('the list tells unknown from missing', () => {
    const details = (changes: Partial<Ride['info']>) =>
        showRide({ ...simulateRide().info, ...changes }, false, format).details;
    const nothing = { distance: null, positive: null };
    assert.match(
        details({ ...nothing, fixes: 0, rows: 0 }),
        /, no GPS, no controller, /
    );
    assert.match(
        details({ ...nothing, fixes: 300, rows: 300 }),
        /, distance unknown, no controller, /
    );
    assert.match(
        details({ ...nothing, fixes: 0, rows: 1 }),
        /, no GPS, energy unknown, /
    );
    assert.match(
        details({ distance: 1000, fixes: 1, positive: 5, rows: 2 }),
        /, 1\.0 km, 5\.0 Wh, /
    );
});

// 3 hills of 200 m in 2000 s, so 600 m up
const passes = () =>
    simulateRide({ height: wave(200, 8000), seconds: 2000, speed: () => 12 });

test('elevations only count where the distance is known', () => {
    assert.ok(analyzeRide(passes()).hills!.climb!.high > 600);

    for (const change of [
        { accuracy: 60 },
        { speed: null },
    ] as Partial<Fix>[]) {
        const find = (seconds: number) => {
            const ride = passes();
            ride.fixes.forEach((x, i) => {
                if (i > 800 && i <= 800 + seconds) {
                    Object.assign(x, change);
                }
            });

            return analyzeRide(ride).hills;
        };
        // 98 positions are 99 s without a distance, and 5 % are 100 s.
        assert.ok(find(98)!.climb);
        assert.ok(find(99));
        assert.equal(find(100), null);
        assert.equal(find(600), null);
    }

    // Wrong ones there don't count either.
    const ride = passes();
    const wrong = passes();
    ride.fixes.forEach((x, i) => {
        if (i > 800 && i <= 850) {
            x.accuracy = 60;
            Object.assign(wrong.fixes[i], { accuracy: 60, altitude: 900 });
        }
    });
    assert.deepEqual(analyzeRide(wrong).hills, analyzeRide(ride).hills);
});

test('an elevation that stands still is not known', () => {
    const find = (seconds: number, times = 1, speed = 12) => {
        const ride = passes();

        for (let i = 0; i < times; i += 1) {
            const from = 200 + i * 300;

            for (let j = from; j <= from + seconds; j += 1) {
                ride.fixes[j].altitude = ride.fixes[from].altitude;
                ride.fixes[j].speed = speed;
            }
        }

        return analyzeRide(ride).hills;
    };
    // 60 s are not too long, so 5 times that hides nothing.
    assert.ok(find(60, 5)!.climb);
    // 61 s are 3 % of the ride, and two of them are 6 %.
    assert.ok(find(61)!.climb);
    assert.equal(find(61, 2), null);
    // At the end too
    const ride = passes();
    ride.fixes.slice(-150).forEach((x) => (x.altitude = 100));
    assert.equal(analyzeRide(ride).hills, null);
    // Waiting somewhere, the same elevation is right.
    assert.ok(find(280, 5, 0));
});

test('wrong elevations at the start are no hill', () => {
    const find = (
        off: (second: number) => number,
        height = 0,
        // Without an elevation until then
        first = 0
    ) => {
        const ride = simulateRide({
            altitudeError: 1,
            height: (d) => height * wave(1, 21600)(d),
            speed: () => 12,
            seconds: 1800,
        });
        ride.fixes.forEach((x, i) => {
            x.altitude = i < first ? null : x.altitude! + off(i);
        });

        return analyzeRide(ride).hills!;
    };
    const rough = [null, null];

    for (const off of [
        (second: number) => (second < 60 ? 150 : 0),
        (second: number) => (second < 119 ? 150 : 0),
        (second: number) => 150 * Math.exp(-second / 60),
    ]) {
        const { climb, descent } = find(off);
        assert.deepEqual([climb, descent], rough);
        // A real hill of 300 m after it is found. While the error goes away
        // slowly, it hides the first meters of that.
        const real = find(off, 300);
        assert.ok(real.climb!.low <= 300 && real.climb!.high >= 295);
        const down = real.descent;
        assert.ok(!down || down.low <= 300);
    }

    assert.ok(find(() => 0, 300).descent);
    // The 2 minutes begin with the first elevation.
    const late = find((second) => (second < 160 ? 150 : 0), 0, 60);
    assert.deepEqual([late.climb, late.descent], rough);
});

test('energy for a distance needs 500 m', () => {
    // 10 m/s
    const per = (seconds: number) =>
        analyzeRide({
            ...simulateRide({ seconds, speed: () => 10 }),
            fixes: Array.from({ length: seconds + 1 }, (_x, i) =>
                fix(START + i * 1000)
            ),
        }).perDistance;
    assert.equal(per(49), null);
    assert.equal(per(50)!.distance, 500);
});

test('distance between positions, worked out by hand', () => {
    const at = (latitude: number | null, longitude: number | null) => ({
        latitude,
        longitude,
    });
    // The circumference of the earth is 40030 km, so 0.01° are 1111.95 m. At a
    // latitude of 60°, it is half of that from east to west.
    near(distanceBetween(at(0, 0), at(0.01, 0)), 1111.95, 0.01);
    near(distanceBetween(at(60, 10), at(60, 10.01)), 555.97, 0.01);
    near(distanceBetween(at(60, 180), at(60, -179.99)), 555.97, 0.01);
    assert.equal(distanceBetween(at(1, null), at(1, 1)), null);
});

test('limits of what a position is good for', () => {
    assert.equal(usableSpeed(fix(0, { accuracy: 50 })), 10);
    assert.equal(usableSpeed(fix(0, { accuracy: 50.1 })), null);
    assert.equal(movingSpeed(fix(0, { speed: 1 })), 1);
    assert.equal(movingSpeed(fix(0, { speed: 0.99 })), 0);
    const from = (coords: Partial<GeolocationCoordinates>) =>
        toFix({ coords: { ...fix(0), ...coords } } as any, 0, [])!;
    assert.equal(from({ speed: -1 }).speed, null);
    // Rounded like in a file, so that opening it changes nothing
    assert.equal(from({ accuracy: 50.04 }).accuracy, 50);
    assert.deepEqual(
        from({
            accuracy: 20.06,
            altitude: 200.04,
            altitudeAccuracy: 3.16,
            latitude: 40.123456789,
            longitude: -90.987654321,
            speed: 10.12349,
        }),
        fix(0, {
            accuracy: 20.1,
            altitude: 200,
            altitudeAccuracy: 3.2,
            heading: null,
            latitude: 40.1234568,
            longitude: -90.9876543,
            measured: null,
            speed: 10.123,
        })
    );
    const { heading, measured } = toFix(
        { coords: { ...fix(0), heading: 123.45 }, timestamp: 5.4 } as any,
        0,
        []
    )!;
    assert.deepEqual([heading, measured], [123.5, 5]);
    // While standing
    assert.equal(from({ heading: NaN }).heading, null);
});

test('less exact positions need more time for a speed', () => {
    // 10 m/s to the north
    const at = (second: number, accuracy: number) =>
        fix(second * 1000, {
            accuracy,
            latitude: 40 + (second * 10) / 111195.08,
            speed: null,
        });
    const speed = (accuracy: number) =>
        speedFromPositions(
            [0, 1, 2, 3, 4, 5, 6, 7, 8].map((x) =>
                // Each one has another place, to see which was used.
                at(x, accuracy)
            ),
            at(9, accuracy)
        );
    near(speed(3), 10, 0.001);
    // 6 m twice are off by 8.5 m, which is too much in 4 s and fine in 5 s.
    near(speed(6), 10, 0.001);
    // 11 m: 15.6 m in 8 s. 12 m: 17 m in 8 s are more than 2 m/s.
    near(speed(11), 10, 0.001);
    assert.equal(speed(12), null);
    // 4 s are not enough for 8.5 m, and enough for 7.1 m.
    assert.equal(speedFromPositions([at(5, 6)], at(9, 6)), null);
    near(speedFromPositions([at(5, 5)], at(9, 5)), 10, 0.001);
    // Rounded like in a file
    const stored = toFix(
        { coords: { ...at(9, 5), speed: null } } as any,
        9000,
        [{ ...at(5, 5), latitude: 40.00000011 }]
    )!;
    assert.equal(stored.derived, true);
    assert.equal(stored.speed, +stored.speed!.toFixed(3));
    // Of the ones that are good enough, the newest is used.
    const late = [at(1, 3), { ...at(5, 3), latitude: 40 }];
    near(speedFromPositions(late, at(9, 3)), 90 / 4, 0.001);
});

test('the limits of steady speeds', () => {
    const rpm = (low: number, high: number) =>
        rpmPerSpeed({
            fixes: Array.from({ length: 61 }, (_x, i) =>
                fix(i * 1000, { speed: i % 2 ? low : high })
            ),
            samples: Array.from({ length: 61 }, (_x, i) => sample(i * 1000)),
        });
    // 6 positions in each part, so its average is 10.2 m/s.
    near(rpm(10, 10.4)!.middle, 1000 / 10.2);
    assert.equal(rpm(10, 10.41), null);
    // 20 km/h are 5.556 m/s.
    assert.ok(rpm(5.6, 5.6));
    assert.equal(rpm(5.5, 5.5), null);
});

test('thousands of rows at the same moment are no work', () => {
    // Without a limit, this is 10^10 steps. The time limit of the tests is far
    // above what it needs, and far below that.
    const fixes = Array.from({ length: 200000 }, (_x, i) =>
        fix(i < 100000 ? 1000 : 6000)
    );
    const samples = fixes.map(({ time }) => sample(time));
    assert.equal(rpmPerSpeed({ fixes, samples }), null);
    // Too many for the arguments of a function
    const steady = Array.from({ length: 20 }, (_x, i) => fix(i * 1000));
    assert.equal(
        rpmPerSpeed({
            fixes: steady,
            samples: Array.from({ length: 300000 }, () => sample(3000)),
        }),
        null
    );
});

test('a graph with very many gaps', () => {
    const ride = simulateRide({ seconds: 1 });
    ride.samples = Array.from({ length: 200000 }, (_x, i) =>
        sample(START + Math.floor(i / 200), { connection: i % 2, rpm: i })
    );
    const chart = drawRide(ride, analyzeRide(ride), 'time', format).find(
        (x) => x.id === 'rpm'
    )!.chart!;
    assert.deepEqual([chart.lowest, chart.highest], [0, 199999]);
});

test('the help for the motor speed says what two rides have together', () => {
    const analysis = analyzeRide(simulateRide({ altitudeError: 1 }));
    const help = rideHelp('rpm', [analysis], format);
    assert.match(help, /divide the motor speed \(RPM\) by the speed/);
    // For two rides, what one of them has counts.
    const none = analyzeRide(simulateRide({ noGps: () => true }));
    assert.equal(rideHelp('rpm', [none, analysis], format), help);
    assert.equal(rideHelp('rpm', [none], format), text('ride.help.rpmMissing'));
    assert.match(rideHelp('hills', [none, analysis], format), /at least 60 m/);
    assert.equal(
        rideHelp('hills', [none], format),
        text('ride.help.hillsMissing')
    );
    assert.equal(rideHelp('ride', [none], format), '');
});
