import { FLOATING_MS, Metric, Sample } from './history';
import { Zone, Zones } from './zones';

// Anything that has values at some times. The connection is only there when they
// are from a controller.
export interface ChartRow {
    connection?: number;
    time: number;
}

export type ChartMetric<Row> = Pick<Metric, 'max' | 'minRange'> & {
    value: (row: Row) => number | null;
};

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
    // The red and the yellow areas
    danger: string;
    // The top of the graph, which can be above the highest value
    high: number;
    highest: number;
    line: string;
    low: number;
    lowest: number;
    points: ChartPoint[];
    warning: string;
    zones: Zone[];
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
    connection: number | undefined;
    // The time of the first value. The one of the point is from the last.
    first: number;
    high: number;
    low: number;
}

export interface ChartOptions {
    // Where each row is between "from" and "to", when that isn't its time. Null
    // for one that has no place. They must not go back.
    places?: (number | null)[];
    // Values that have to fit as well, to compare two graphs
    scale?: { high: number; low: number };
    zones?: Zones;
}

// Draws the 5-second average as a line, on top of a band from the lowest to the
// highest value. There is one point for each unit of width at most.
export const drawChart = <Row extends ChartRow>(
    samples: Row[],
    metric: ChartMetric<Row>,
    from: number,
    to: number,
    { places, scale, zones }: ChartOptions = {}
): Chart | null => {
    const buckets: Bucket[] = [];
    const span = Math.max(1, to - from);
    const recent: { time: number; value: number }[] = [];
    let oldest = 0;
    let sum = 0;
    let column = -1;
    let connection: number | undefined = -1;

    // The samples just before the start are part of the first averages.
    let index = places ? 0 : samples.length;

    while (index > 0 && samples[index - 1].time > from - FLOATING_MS) {
        index -= 1;
    }

    for (; index < samples.length; index += 1) {
        const time = samples[index].time;
        const value = metric.value(samples[index]);
        const place = places ? places[index] : time;

        if (value === null || place === null || place > to) {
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

        if (place < from) {
            continue;
        }

        const average = sum / (recent.length - oldest);
        const x = ((place - from) / span) * CHART_WIDTH;
        const last = buckets[buckets.length - 1];

        // By distance, a gap in time has no width.
        const isNext = !places || (last && time - last.time <= GAP_MS);

        if (last && isNext && Math.floor(x) === column) {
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
                first: time,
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

    // There can be too many for the arguments of a function.
    let [highest, lowest] = [-Infinity, Infinity];

    for (const bucket of buckets) {
        highest = Math.max(highest, bucket.high);
        lowest = Math.min(lowest, bucket.low);
    }

    let high = Math.max(
        highest,
        scale?.high ?? highest,
        zones?.reach ?? highest
    );
    let low = Math.min(lowest, scale?.low ?? lowest);
    const extra = metric.minRange - (high - low);

    if (extra > 0) {
        // Something that is never negative shouldn't have a graph below zero.
        const below = low >= 0 ? Math.min(low, extra / 2) : extra / 2;
        low -= below;
        high += extra - below;
        const above = Math.max(0, high - (metric.max ?? high));
        low -= above;
        high -= above;
    }

    const yOf = (value: number) =>
        PADDING +
        (1 - (value - low) / (high - low)) * (CHART_HEIGHT - 2 * PADDING);
    const point = (x: number, value: number) =>
        `${x.toFixed(1)} ${yOf(value).toFixed(1)}`;
    // To the edge, where no value is
    const area = (level: Zone['level']) =>
        (zones?.zones ?? [])
            .filter((x) => x.level === level && x.from < high && x.to > low)
            .map(({ from: bottom, to: top }) => {
                const start = top >= high ? 0 : yOf(top);
                const end = bottom <= low ? CHART_HEIGHT : yOf(bottom);

                return `M0 ${start.toFixed(1)}H${CHART_WIDTH}V${end.toFixed(1)}H0Z`;
            })
            .join('');
    const runs: Bucket[][] = [];
    // Two columns can be further apart than the longest gap.
    const columns = places ? 0 : (2 * span) / CHART_WIDTH;

    for (const bucket of buckets) {
        bucket.y = yOf(bucket.average);
        const run = runs[runs.length - 1];
        const previous = run?.[run.length - 1];

        if (
            previous &&
            previous.connection === bucket.connection &&
            (places ? bucket.first : bucket.time) - previous.time <=
                Math.max(GAP_MS, columns)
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
        danger: area('danger'),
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
        warning: area('warning'),
        zones: zones?.zones ?? [],
    };
};

// The zone of a value. On a border, it is in the more dangerous one.
export const zoneOf = ({ zones }: Chart, value: number) => {
    const levels = zones
        .filter((x) => value >= x.from && value <= x.to)
        .map((x) => x.level);

    return levels.includes('danger') ? 'danger' : (levels[0] ?? null);
};
