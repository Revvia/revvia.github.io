import { findHeat, type Heat } from './heat';
import { findHills, type Hills } from './hills';
import { type Ride, rideSettings, type RideTotals } from './ride';
import { RideCounter } from './counters';
import { rpmPerSpeed, type RpmPerSpeed } from './rpm-speed';
import { usableSpeed } from './gps';

// In m. Less than this says nothing about the energy for a distance.
const MIN_DISTANCE = 500;
// How much of the energy must be known, to tell it apart
const MIN_KNOWN = 0.95;

export interface RideAnalysis extends RideTotals {
    // From the start in m, for each position
    distances: number[];
    // If the distance since the position before it is known
    isKnown: boolean[];
    // In ms, how long the distance and the energy are known
    distanceTime: number;
    energyTime: number;
    heat: Heat[];
    // In m/s. Null also when the highest one is calculated from positions, because
    // their errors make it too high.
    highestSpeed: number | null;
    hills: Hills | null;
    // For the distance where the energy is known. In Wh per m.
    perDistance: {
        distance: number;
        negative: number;
        positive: number;
    } | null;
    rpmPerSpeed: RpmPerSpeed | null;
}

// A total that is only known at some times. In between, it goes straight.
class Curve {
    private _index = 0;
    private _points: [number, number][] = [];

    add(time: number, value: number) {
        this._points.push([time, value]);
    }

    // The times that are asked for must not go back.
    at(time: number) {
        const points = this._points;

        while (
            this._index < points.length - 1 &&
            points[this._index + 1][0] <= time
        ) {
            this._index += 1;
        }

        const from = points[this._index];
        const to = points[this._index + 1];

        if (!from || time <= from[0] || !to) {
            return from?.[1] ?? 0;
        }

        return (
            from[1] + ((to[1] - from[1]) * (time - from[0])) / (to[0] - from[0])
        );
    }
}

export const analyzeRide = (ride: Ride): RideAnalysis => {
    const { events, fixes, info, samples } = ride;
    const counter = new RideCounter();
    const curves = {
        negative: new Curve(),
        positive: new Curve(),
        time: new Curve(),
    };

    for (const sample of samples) {
        if (counter.addSample(sample)) {
            curves.negative.add(sample.time, counter.totals.negative ?? 0);
            curves.positive.add(sample.time, counter.totals.positive ?? 0);
            curves.time.add(sample.time, counter.energyTime);
        }
    }

    const both = { distance: 0, negative: 0, positive: 0 };
    let before = { negative: 0, positive: 0, time: 0 };
    const highest = { calculated: 0, measured: -1 };
    const isKnown: boolean[] = [];
    const distances = fixes.map((fix, i) => {
        const distance = counter.addFix(fix);
        isKnown.push(distance !== null);
        const speed = usableSpeed(fix);
        const now = {
            negative: curves.negative.at(fix.time),
            positive: curves.positive.at(fix.time),
            time: curves.time.at(fix.time),
        };
        const known = now.time - before.time;

        if (speed !== null) {
            const kind = fix.derived ? 'calculated' : 'measured';
            highest[kind] = Math.max(highest[kind], speed);
        }

        // Only where both are known, or the energy for the distance is wrong.
        if (
            distance !== null &&
            known >= MIN_KNOWN * (fix.time - fixes[i - 1].time)
        ) {
            both.distance += distance;
            both.negative += now.negative - before.negative;
            both.positive += now.positive - before.positive;
        }

        before = now;

        return counter.totals.distance ?? 0;
    });
    const { distanceTime, energyTime, totals } = counter;

    return {
        ...totals,
        distances,
        distanceTime,
        energyTime,
        heat: findHeat(samples, rideSettings(events)),
        highestSpeed:
            highest.measured >= highest.calculated ? highest.measured : null,
        hills: findHills(
            fixes,
            distances,
            isKnown,
            (info.ended ?? info.saved) - info.started
        ),
        isKnown,
        perDistance:
            both.distance >= MIN_DISTANCE
                ? {
                      distance: both.distance,
                      negative: both.negative / both.distance,
                      positive: both.positive / both.distance,
                  }
                : null,
        rpmPerSpeed: rpmPerSpeed(ride),
    };
};

// The distance from the start in m at these times, which must not go back. Null
// while the distance isn't known.
export const distancesAt = (
    times: number[],
    fixes: { time: number }[],
    { distances, isKnown }: Pick<RideAnalysis, 'distances' | 'isKnown'>
) => {
    let i = 0;

    return times.map((time) => {
        while (i < fixes.length - 1 && fixes[i + 1].time <= time) {
            i += 1;
        }

        if (fixes[i]?.time === time) {
            return distances[i];
        }

        if (!isKnown[i + 1] || time < fixes[i].time) {
            return null;
        }

        const part =
            (time - fixes[i].time) / (fixes[i + 1].time - fixes[i].time);

        return distances[i] + part * (distances[i + 1] - distances[i]);
    });
};
