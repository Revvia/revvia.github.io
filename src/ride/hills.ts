import type { Fix } from './ride';

// Elevations of phones are off by several meters, and the error wanders slowly,
// so it looks like hills. How large it is can't be known: Android gives no
// accuracy to web pages. So there is no single number, but two that the real one
// is between:
//
// - At least: only ups and downs that are too large to be errors, less what both
//   of their ends can be off.
// - At most: every little up and down, errors too, and what their ends are off.
//
// When these are far apart, nobody can tell.

// In m
const BIN = 50;
// Bins on each side that are averaged
const NEIGHBORS = 2;
// A usual error (68 %) of a phone, in m. When it says that it is worse, that
// counts. When it says that it is better, it isn't believed.
const USUAL_ERROR = 10;
// How many times the usual error. In an hour, an error that wanders almost never
// has ups and downs that are larger than this.
const THRESHOLD_FACTOR = 6;
// How many times the usual error both ends of an up or down can be off together
const ENDS_FACTOR = 3;
// "At most" is not more than this many times "at least".
const MAX_RATIO = 2;
const MIN_DISTANCE = 500;
// How much of the ride needs elevations. Nobody knows about hills in a gap.
const MIN_KNOWN = 0.95;
// In ms. Longer than this without an elevation is a gap.
const MAX_STEP = 5000;
// In ms while moving. When the phone gives exactly the same elevation for longer,
// it has no new ones.
const MAX_REPEATS = 60000;
// In ms. The first elevations of a phone can be off by 100 m or more, also when it
// finds the GPS again after a gap.
const SETTLING = 120000;
const GRAVITY = 9.80665;

// In m
export interface HeightRange {
    high: number;
    low: number;
}

export interface Hills {
    // Null when it is too rough to tell
    climb: HeightRange | null;
    descent: HeightRange | null;
    // Smaller ups and downs can't be told from errors.
    threshold: number;
}

const middle = (values: number[]) =>
    [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
const mean = (values: number[]) =>
    values.reduce((sum, x) => sum + x, 0) / values.length;

// The ups and downs between turning points that are at least this far apart
export const upsAndDowns = (elevations: number[], threshold: number) => {
    const steps: number[] = [];
    let [low, high] = [elevations[0], elevations[0]];
    // The last turning point, and the direction since then. 0 is for the start.
    let base = elevations[0];
    let direction = 0;

    for (const x of elevations) {
        low = Math.min(low, x);
        high = Math.max(high, x);

        if (direction >= 0 && high - x >= threshold) {
            if (direction > 0) {
                steps.push(high - base);
            }

            base = high;
            low = x;
            direction = -1;
        } else if (direction <= 0 && x - low >= threshold) {
            if (direction < 0) {
                steps.push(low - base);
            }

            base = low;
            high = x;
            direction = 1;
        }
    }

    if (direction) {
        steps.push((direction > 0 ? high : low) - base);
    }

    return steps;
};

// An elevation of each position, or null where it says nothing: where the way
// since the last position isn't known, or where the phone only repeats itself.
const usableElevations = (
    fixes: Fix[],
    distances: number[],
    isKnown: boolean[]
) => {
    const usable = fixes.map(({ altitude }, i) =>
        isKnown[i] ? altitude : null
    );
    let last: number | null = null;
    let start = 0;
    // While it is the same, in ms
    let moving = 0;
    const endRepeats = (end: number) => {
        if (moving > MAX_REPEATS) {
            usable.fill(null, start, end);
        }
    };

    usable.forEach((altitude, i) => {
        if (altitude !== null && altitude !== last) {
            endRepeats(i);
            last = altitude;
            start = i;
            moving = 0;
        } else if (i && distances[i] > distances[i - 1]) {
            moving += fixes[i].time - fixes[i - 1].time;
        }
    });
    endRepeats(usable.length);

    return usable;
};

interface Row {
    altitude: number;
    distance: number;
    // Long enough after the start or the last gap
    isSettled: boolean;
}

// The elevation along the way, without what changes quickly
const smoothed = (rows: Row[]) => {
    const bins = new Map<number, number[]>();

    for (const { altitude, distance } of rows) {
        const place = Math.floor(distance / BIN);
        const bin = bins.get(place) ?? [];
        bin.push(altitude);
        bins.set(place, bin);
    }

    const places = [...bins.values()].map(mean);

    return places.map((_x, i) =>
        mean(places.slice(Math.max(0, i - NEIGHBORS), i + NEIGHBORS + 1))
    );
};

// Up with a sign of 1, and down with -1. Null when nothing is large enough.
const rangeOf = (smooth: number[], sign: number, error: number) => {
    const sum = (values: number[]) => values.reduce((total, x) => total + x, 0);
    const only = (steps: number[]) =>
        steps.map((x) => x * sign).filter((x) => x > 0);
    const large = only(upsAndDowns(smooth, THRESHOLD_FACTOR * error));
    const all = only(smooth.slice(1).map((x, i) => x - smooth[i]));
    const off = ENDS_FACTOR * error * large.length;

    return large.length
        ? { high: sum(all) + off, low: sum(large) - off }
        : null;
};

// "distances" has the distance from the start in m for each position, "isKnown"
// if the one since the position before is known, and "duration" is of the whole
// ride in ms. Null when there are too few elevations, or the vehicle hardly moved.
export const findHills = (
    fixes: Fix[],
    distances: number[],
    isKnown: boolean[],
    duration: number
): Hills | null => {
    const rows: Row[] = [];
    const errors: number[] = [];
    let known = 0;
    let before = -Infinity;
    // The last elevation, and the first one after the last gap
    let last = -Infinity;
    let first = 0;

    usableElevations(fixes, distances, isKnown).forEach((altitude, i) => {
        const { altitudeAccuracy, time } = fixes[i];

        if (altitude !== null) {
            first = time - last > MAX_STEP ? time : first;
            last = time;
            rows.push({
                altitude,
                distance: distances[i],
                isSettled: time - first >= SETTLING,
            });
            errors.push(altitudeAccuracy ?? 0);
            known += time - before <= MAX_STEP ? time - before : 0;
        }

        // The way from here on can be known again.
        if (altitude !== null || !isKnown[i]) {
            before = time;
        }
    });

    if (
        !rows.length ||
        rows[rows.length - 1].distance - rows[0].distance < MIN_DISTANCE ||
        known < MIN_KNOWN * duration
    ) {
        return null;
    }

    const error = Math.max(USUAL_ERROR, middle(errors));
    const all = smoothed(rows);
    const settled = smoothed(rows.filter((x) => x.isSettled));
    // Nobody knows if the others are right, so both have to fit.
    const both = (sign: number) => {
        const [a, b] = [all, settled].map((x) => rangeOf(x, sign, error));

        if (!a || !b) {
            return null;
        }

        const high = Math.max(a.high, b.high);
        const low = Math.min(a.low, b.low);

        return high <= low * MAX_RATIO ? { high, low } : null;
    };

    return {
        climb: both(1),
        descent: both(-1),
        threshold: THRESHOLD_FACTOR * error,
    };
};

// In Wh, to lift this many kg by so many m
export const liftEnergy = (weight: number, height: number) =>
    (weight * GRAVITY * height) / 3600;
