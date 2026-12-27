import { FLOATING_MS, Metric, Sample } from './history';

export interface ChartPoint {
    time: number;
    // 5-second average
    average: number;
    x: number;
    y: number;
}

export interface Chart {
    // The range of the values
    band: string;
    // The top of the graph, which can be above the highest value
    high: number;
    highest: number;
    line: string;
    low: number;
    lowest: number;
    points: ChartPoint[];
}

export const CHART_WIDTH = 300;
export const CHART_HEIGHT = 80;
const PADDING = 3;
// Longer than this without data is a gap in the line.
const GAP_MS = 5000;
export const DRAW_INTERVAL_MS = 1000;
const MAX_DRAW_INTERVAL_MS = 10000;

// The range of the graphs. 0 minutes is everything.
export const chartRange = (samples: Sample[], minutes: number) => {
    const to = samples[samples.length - 1].time;
    const from = minutes
        ? to - minutes * 60000
        : Math.min(samples[0].time, to - 10000);

    return { from, to };
};

// How often drawing is useful. Long graphs are more work, and move less.
export const drawInterval = ({ from, to }: { from: number; to: number }) =>
    Math.max(
        DRAW_INTERVAL_MS,
        Math.min(MAX_DRAW_INTERVAL_MS, (to - from) / CHART_WIDTH)
    );

// A number that is higher than its maximum would look wrong.
export const isNewExtreme = (chart: Chart, value: number) =>
    value > chart.highest || value < chart.lowest;

interface Bucket extends ChartPoint {
    connection: number;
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
    let connection = -1;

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

        if (samples[index].connection !== connection) {
            connection = samples[index].connection;
            column = -1;
            oldest = recent.length;
            sum = 0;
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
            // Object.assign() takes most of the time of a long graph.
            last.average = average;
            last.time = time;
            last.high = Math.max(last.high, value);
            last.low = Math.min(last.low, value);
        } else {
            column = Math.floor(x);
            buckets.push({
                average,
                connection,
                high: value,
                low: value,
                time,
                x,
                y: 0,
            });
        }
    }

    if (!buckets.length) {
        return null;
    }

    const highest = Math.max(...buckets.map((x) => x.high));
    const lowest = Math.min(...buckets.map((x) => x.low));
    let high = highest;
    let low = lowest;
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

        const previous = run?.[run.length - 1];

        if (
            previous?.connection === bucket.connection &&
            bucket.time - previous.time <=
                Math.max(GAP_MS, (2 * span) / CHART_WIDTH)
        ) {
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
        highest,
        // A single point is only visible when the line goes somewhere.
        line: runs
            .map(
                (run) =>
                    `M${run.map((x) => point(x.x, x.average)).join('L')}h0.1`
            )
            .join(''),
        low,
        lowest,
        points: buckets,
    };
};
