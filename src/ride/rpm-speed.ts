import type { Fix } from './ride';
import type { Sample } from '../controller/history';
import { GOOD_ACCURACY } from './gps';

// In ms
const STRETCH = 5000;
const MAX_FIX_STEP = 2000;
const MAX_SAMPLE_STEP = 1500;
// In m/s, which is 20 km/h. The error of the GPS counts less at higher speeds.
const MIN_SPEED = 20 / 3.6;
// The highest value is at most this much above the lowest one.
const STEADY = 1.04;
const MIN_STRETCHES = 5;
// In ms. Rows that are closer than this to the one before are left out. No device
// needs them, and a damaged file with thousands of them would take forever.
const FIX_DISTANCE = 100;
const SAMPLE_DISTANCE = 50;

export interface RpmPerSpeed {
    // Of 10 stretches, 8 are between these.
    high: number;
    low: number;
    // In RPM per m/s
    middle: number;
    stretches: number;
}

const isSteady = (values: number[]) =>
    Math.min(...values) > 0 &&
    Math.max(...values) <= Math.min(...values) * STEADY;
const mean = (values: number[]) =>
    values.reduce((sum, x) => sum + x, 0) / values.length;

const thin = <Row extends { time: number }>(rows: Row[], distance: number) => {
    let last = -Infinity;

    return rows.filter(({ time }) => {
        const isUsed = time - last >= distance;
        last = isUsed ? time : last;

        return isUsed;
    });
};

// How fast the motor turns for the speed that the GPS measured. Only from
// stretches of some seconds where neither changed much, because the GPS is a bit
// late. Speeds that were calculated from positions are not exact enough.
export const rpmPerSpeed = (ride: {
    fixes: Fix[];
    samples: Sample[];
}): RpmPerSpeed | null => {
    const fixes = thin(ride.fixes, FIX_DISTANCE);
    const samples = thin(ride.samples, SAMPLE_DISTANCE);
    const ratios: number[] = [];
    let sample = 0;
    let start = 0;

    for (let i = 0; i < fixes.length; i += 1) {
        const { accuracy, derived, speed, time } = fixes[i];

        if (
            speed === null ||
            derived ||
            accuracy > GOOD_ACCURACY ||
            speed < MIN_SPEED
        ) {
            start = i + 1;
            continue;
        }

        if (i > start && time - fixes[i - 1].time > MAX_FIX_STEP) {
            start = i;
        }

        const speeds = () => fixes.slice(start, i + 1).map((x) => x.speed!);

        while (!isSteady(speeds())) {
            start += 1;
        }

        // Not longer than needed, also when there are no values from a controller
        while (time - fixes[start + 1]?.time >= STRETCH) {
            start += 1;
        }

        const from = fixes[start].time;

        if (time - from < STRETCH) {
            continue;
        }

        while (sample < samples.length && samples[sample].time < from) {
            sample += 1;
        }

        let end = sample;

        while (end < samples.length && samples[end].time <= time) {
            end += 1;
        }

        const inside = samples.slice(sample, end);
        const times = [from, ...inside.map((x) => x.time), time];
        const rpms = inside.map((x) => x.rpm);

        if (
            inside.length &&
            isSteady(rpms) &&
            inside.every((x) => x.connection === inside[0].connection) &&
            times.every((x, j) => !j || x - times[j - 1] <= MAX_SAMPLE_STEP)
        ) {
            ratios.push(mean(rpms) / mean(speeds()));
            // Each second counts once.
            start = i + 1;
        }
    }

    if (ratios.length < MIN_STRETCHES) {
        return null;
    }

    ratios.sort((a, b) => a - b);
    const part = (x: number) => ratios[Math.round(x * (ratios.length - 1))];

    return {
        high: part(0.9),
        low: part(0.1),
        middle: part(0.5),
        stretches: ratios.length,
    };
};
