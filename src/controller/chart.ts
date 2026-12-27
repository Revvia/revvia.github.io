import { FLOATING_MS, Metric, Sample } from './history';

export interface ChartPoint {
    time: number;
    // 5-second average
    average: number;
    value: number;
    x: number;
    y: number;
}

export interface Chart {
    // The range of the values
    band: string;
    high: number;
    line: string;
    low: number;
    points: ChartPoint[];
}

export const CHART_WIDTH = 300;
export const CHART_HEIGHT = 80;
const PADDING = 3;
// Longer than this without data is a gap in the line.
const GAP_MS = 5000;

interface Bucket extends ChartPoint {
    high: number;
    low: number;
}

// Draws the 5-second average as a line, on top of a band from the lowest to the
// highest value. There is one point for each unit of width at most.
export const drawChart = (
    samples: Sample[],
    metric: Metric,
    from: number,
    to: number
): Chart | null => {
    const buckets: Bucket[] = [];
    const span = Math.max(1, to - from);
    const recent: { time: number; value: number }[] = [];
    let oldest = 0;
    let sum = 0;
    let column = -1;

    // The samples just before the start are part of the first averages.
    let index = samples.length;

    while (index > 0 && samples[index - 1].time > from - FLOATING_MS) {
        index -= 1;
    }

    for (; index < samples.length; index += 1) {
        const time = samples[index].time;
        const value = metric.value(samples[index]);

        if (value === null || time > to) {
            continue;
        }

        recent.push({ time, value });
        sum += value;

        while (recent[oldest].time <= time - FLOATING_MS) {
            sum -= recent[oldest].value;
            oldest += 1;
        }

        if (time < from) {
            continue;
        }

        const average = sum / (recent.length - oldest);
        const x = ((time - from) / span) * CHART_WIDTH;
        const last = buckets[buckets.length - 1];

        if (last && Math.floor(x) === column) {
            Object.assign(last, { average, time, value });
            last.high = Math.max(last.high, value);
            last.low = Math.min(last.low, value);
        } else {
            column = Math.floor(x);
            buckets.push({ average, high: value, low: value, time, value, x, y: 0 });
        }
    }

    if (!buckets.length) {
        return null;
    }

    let high = Math.max(...buckets.map((x) => x.high));
    let low = Math.min(...buckets.map((x) => x.low));
    const extra = metric.minRange - (high - low);

    if (extra > 0) {
        // Something that is never negative shouldn't have a graph below zero.
        const below = low >= 0 ? Math.min(low, extra / 2) : extra / 2;
        low -= below;
        high += extra - below;
    }

    const yOf = (value: number) =>
        PADDING +
        (1 - (value - low) / (high - low)) * (CHART_HEIGHT - 2 * PADDING);
    const point = (x: number, value: number) =>
        `${x.toFixed(1)} ${yOf(value).toFixed(1)}`;
    const runs: Bucket[][] = [];

    for (const bucket of buckets) {
        bucket.y = yOf(bucket.average);
        const run = runs[runs.length - 1];

        if (run && bucket.time - run[run.length - 1].time <= Math.max(GAP_MS, (2 * span) / CHART_WIDTH)) {
            run.push(bucket);
        } else {
            runs.push([bucket]);
        }
    }

    return {
        band: runs
            .map(
                (run) =>
                    `M${run.map((x) => point(x.x, x.high)).join('L')}L${[...run]
                        .reverse()
                        .map((x) => point(x.x, x.low))
                        .join('L')}Z`
            )
            .join(''),
        high,
        // A single point is only visible when the line goes somewhere.
        line: runs
            .map(
                (run) =>
                    `M${run.map((x) => point(x.x, x.average)).join('L')}h0.1`
            )
            .join(''),
        low,
        points: buckets,
    };
};
