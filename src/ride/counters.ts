import type { Fix, RideTotals } from './ride';
import { movingSpeed } from './gps';
import type { Sample } from '../controller/history';

// Longer than this without values is a gap, in ms. Nothing is made up for it. A
// slow Bluetooth connection needs up to 3 seconds for an answer.
const MAX_SAMPLE_STEP = 3000;
const MAX_FIX_STEP = 5000;

const MS_PER_HOUR = 3600000;

// The time between two samples, or null for a gap or another controller
export const sampleStep = (before: Sample | null, sample: Sample) => {
    const ms = before ? sample.time - before.time : 0;

    return before?.connection === sample.connection &&
        ms > 0 &&
        ms <= MAX_SAMPLE_STEP
        ? ms
        : null;
};

// The energy in Wh while the power goes straight from one value in W to the
// next one. When it goes through zero, a part of it has the other sign.
export const stepEnergy = (from: number, to: number, ms: number) => {
    const hours = ms / MS_PER_HOUR;

    if (from * to >= 0) {
        const energy = ((from + to) / 2) * hours;

        return {
            negative: Math.max(0, -energy),
            positive: Math.max(0, energy),
        };
    }

    const crossing = from / (from - to);
    const first = Math.abs((from / 2) * crossing * hours);
    const second = Math.abs((to / 2) * (1 - crossing) * hours);

    return from > 0
        ? { negative: second, positive: first }
        : { negative: first, positive: second };
};

// Adds up a ride, while it is recorded and when it is opened again. So both have
// the same numbers.
export class RideCounter {
    // In ms, how long the values below are known
    distanceTime = 0;
    energyTime = 0;
    totals: RideTotals = { distance: null, negative: null, positive: null };
    private _fix: Fix | null = null;
    private _sample: Sample | null = null;

    // Returns the distance since the last one in m, or null for a gap.
    addFix(fix: Fix) {
        const last = this._fix;
        this._fix = fix;
        const ms = last ? fix.time - last.time : 0;
        const from = last && movingSpeed(last);
        const to = movingSpeed(fix);

        if (from === null || to === null || ms <= 0 || ms > MAX_FIX_STEP) {
            return null;
        }

        const distance = ((from + to) / 2) * (ms / 1000);
        // One value alone says nothing, so until here it isn't known.
        this.totals.distance = (this.totals.distance ?? 0) + distance;
        this.distanceTime += ms;

        return distance;
    }

    // Only the values about the battery have energy. Returns if this is one.
    addSample(sample: Sample) {
        if (sample.voltage === null || sample.current === null) {
            return false;
        }

        const last = this._sample;
        const ms = sampleStep(last, sample);
        this._sample = sample;

        if (ms !== null) {
            const { negative, positive } = stepEnergy(
                last!.voltage! * last!.current!,
                sample.voltage * sample.current,
                ms
            );
            this.totals.negative = (this.totals.negative ?? 0) + negative;
            this.totals.positive = (this.totals.positive ?? 0) + positive;
            this.energyTime += ms;
        }

        return true;
    }
}
