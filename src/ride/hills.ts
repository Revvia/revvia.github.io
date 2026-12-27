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

// "large" are the ones that can't be errors, and "all" is every one.
const range = (large: number[], all: number[], ends: number) => {
    const sum = (values: number[]) => values.reduce((total, x) => total + x, 0);
    const off = ends * large.length;
    const low = sum(large) - off;
    const high = sum(all) + off;

    return large.length && high <= low * MAX_RATIO ? { high, low } : null;
};

// "distances" has the distance from the start in m for each position, and
// "duration" is of the whole ride in ms. Null when there are too few elevations,
// or the vehicle hardly moved.
export const findHills = (
    fixes: Fix[],
    distances: number[],
    duration: number
): Hills | null => {
    const bins = new Map<number, number[]>();
    const errors: number[] = [];
    let [first, last] = [Infinity, 0];
    let known = 0;
    let before = -Infinity;

    fixes.forEach(({ altitude, altitudeAccuracy, time }, i) => {
        if (altitude === null) {
            return;
        }

        const place = Math.floor(distances[i] / BIN);
        const bin = bins.get(place) ?? [];
        bin.push(altitude);
        bins.set(place, bin);
        errors.push(altitudeAccuracy ?? 0);
        first = Math.min(first, distances[i]);
        last = distances[i];
        known += time - before <= MAX_STEP ? time - before : 0;
        before = time;
    });

    if (last - first < MIN_DISTANCE || known < MIN_KNOWN * duration) {
        return null;
    }

    const places = [...bins.values()].map(mean);
    const smooth = places.map((_x, i) =>
        mean(places.slice(Math.max(0, i - NEIGHBORS), i + NEIGHBORS + 1))
    );
    const error = Math.max(USUAL_ERROR, middle(errors));
    const threshold = THRESHOLD_FACTOR * error;
    const large = upsAndDowns(smooth, threshold);
    const all = smooth.slice(1).map((x, i) => x - smooth[i]);
    const rangeOf = (sign: number) => {
        const only = (steps: number[]) =>
            steps.map((x) => x * sign).filter((x) => x > 0);

        return range(only(large), only(all), ENDS_FACTOR * error);
    };

    return { climb: rangeOf(1), descent: rangeOf(-1), threshold };
};

// In Wh, to lift this many kg by so many m
export const liftEnergy = (weight: number, height: number) =>
    (weight * GRAVITY * height) / 3600;
