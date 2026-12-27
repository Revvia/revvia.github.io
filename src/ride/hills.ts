import type { Fix } from './ride';

// Elevations of phones are off by several meters, and wander while standing. So
// they are averaged over places instead of times, and only ups and downs that are
// clearly larger than their error count.

// In m
const BIN = 50;
// Bins on each side that are averaged
const NEIGHBORS = 2;
const MAX_ERROR = 30;
// When the device doesn't say
const UNKNOWN_ERROR = 10;
const MIN_THRESHOLD = 5;
// How many times the error of a single elevation. The error of a GPS wanders, so
// an hour on a flat road can have ups and downs of 4 times that.
const THRESHOLD_FACTOR = 4;
const MIN_DISTANCE = 500;
const GRAVITY = 9.80665;

export interface Hills {
    // All in m
    climb: number;
    descent: number;
    // Both can be off by this much.
    climbError: number;
    descentError: number;
    // Smaller ups and downs don't count.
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

// "distances" has the distance from the start in m for each position. Null when
// there are too few elevations, or the vehicle hardly moved.
export const findHills = (fixes: Fix[], distances: number[]): Hills | null => {
    const bins = new Map<number, number[]>();
    const errors: number[] = [];
    let [first, last] = [Infinity, 0];

    fixes.forEach(({ altitude, altitudeAccuracy }, i) => {
        const error = altitudeAccuracy ?? UNKNOWN_ERROR;

        if (altitude === null || error > MAX_ERROR) {
            return;
        }

        const place = Math.floor(distances[i] / BIN);
        const bin = bins.get(place) ?? [];
        bin.push(altitude);
        bins.set(place, bin);
        errors.push(error);
        first = Math.min(first, distances[i]);
        last = distances[i];
    });

    if (last - first < MIN_DISTANCE) {
        return null;
    }

    const places = [...bins.values()].map(mean);
    const smooth = places.map((_x, i) =>
        mean(places.slice(Math.max(0, i - NEIGHBORS), i + NEIGHBORS + 1))
    );
    const error = middle(errors);
    const threshold = Math.max(MIN_THRESHOLD, THRESHOLD_FACTOR * error);
    const steps = upsAndDowns(smooth, threshold);
    const ups = steps.filter((x) => x > 0);
    const downs = steps.filter((x) => x < 0);
    const sum = (values: number[]) =>
        values.reduce((total, x) => total + Math.abs(x), 0);
    // Both ends of each one can be off. Without any, one could have been missed.
    const errorOf = ({ length }: number[]) =>
        error * Math.sqrt(2 * Math.max(1, length));

    return {
        climb: sum(ups),
        climbError: errorOf(ups),
        descent: sum(downs),
        descentError: errorOf(downs),
        threshold,
    };
};

// In Wh, to lift this many kg by so many m
export const liftEnergy = (weight: number, height: number) =>
    (weight * GRAVITY * height) / 3600;
