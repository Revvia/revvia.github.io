// Finds out when something happened that has a time from the adapter's clock.
//
// A message says "it is D on my clock" and arrives at H on the clock of this
// phone or computer. The way takes time, so D was at H or earlier. Sometimes
// this asked before, at S. Then D was at S or later. Many of these together only
// leave little room for the relation, also when most of them are late.

// Host = device + offset + drift * device, all in microseconds
export interface ClockRelation {
    // The relation is at most this far off, in microseconds. Null when that isn't
    // known, because nothing was asked. Then the times can only be too late.
    accuracy: number | null;
    drift: number;
    offset: number;
}

// For one log. The clock of an adapter that starts again all the time is of no use.
export const MAX_CLOCKS = 1000;

interface Point {
    // The adapter's clock
    x: number;
    // The difference between the clocks, plus the time that it took
    y: number;
}

// One point is kept for each, so a long recording doesn't need much memory. With
// too many points, each gets twice as long. That is after 14 hours, or at once
// with a clock that jumps.
const WINDOW = 5e6;
const MAX_POINTS = 10000;
// Clocks differ by up to 0.05 % without a crystal. A larger value isn't real.
const MAX_DRIFT = 5e-4;
// Before, the drift can't be told from different delays.
const MIN_DRIFT_TIME = 60e6;

const cross = (a: Point, b: Point, c: Point) =>
    (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);

// The slope of the line below all points that is the closest to them. It is the
// edge of their lower hull that is at the middle.
const slopeBelow = (points: Point[]) => {
    const first = points[0];
    const last = points[points.length - 1];

    if (last.x - first.x < MIN_DRIFT_TIME) {
        return 0;
    }

    const hull: Point[] = [];

    for (const point of points) {
        while (
            hull.length > 1 &&
            cross(hull[hull.length - 2], hull[hull.length - 1], point) <= 0
        ) {
            hull.pop();
        }

        hull.push(point);
    }

    const middle = points.reduce((sum, { x }) => sum + x, 0) / points.length;
    const index = Math.max(
        1,
        hull.findIndex(({ x }) => x >= middle)
    );
    const [a, b] = [hull[index - 1], hull[index]];
    const slope = (b.y - a.y) / (b.x - a.x);

    return Math.min(MAX_DRIFT, Math.max(-MAX_DRIFT, slope));
};

export class ClockEstimator {
    // The highest differences that are possible, in the order of time
    private _highest: Point[] = [];
    private _lowest: Point[] = [];
    private _window = WINDOW;

    // The adapter said "it is this time" and that arrived now. "sent" is from
    // before it said it.
    add(device: number, received: number, sent: number | null = null) {
        this._keep(this._highest, { x: device, y: received - device }, -1);

        if (sent !== null) {
            this._keep(this._lowest, { x: device, y: sent - device }, 1);
        }
    }

    // Null before the first message
    relation(): ClockRelation | null {
        if (!this._highest.length) {
            return null;
        }

        const drift = slopeBelow(this._highest);
        const rest = ({ x, y }: Point) => y - drift * x;
        const high = this._highest.reduce(
            (least, x) => Math.min(least, rest(x)),
            Infinity
        );

        if (!this._lowest.length) {
            return { accuracy: null, drift, offset: high };
        }

        const low = this._lowest.reduce(
            (most, x) => Math.max(most, rest(x)),
            -Infinity
        );
        const passed =
            this._highest[this._highest.length - 1].x - this._highest[0].x;
        // Until the drift is known, it can be anything that is possible.
        const unknown = passed < MIN_DRIFT_TIME ? MAX_DRIFT * passed : 0;

        return {
            // The clock of the browser has milliseconds.
            accuracy: Math.abs(high - low) / 2 + 1000 + unknown,
            drift,
            offset: (high + low) / 2,
        };
    }

    // Keeps the better one of every two points when there are too many.
    private _limit(points: Point[], sign: number) {
        if (points.length <= MAX_POINTS) {
            return;
        }

        this._window *= 2;
        const half = points.filter((point, i) => {
            const other = points[i ^ 1];

            return (
                !other ||
                (point.y - other.y) * sign > 0 ||
                (point.y === other.y && i < (i ^ 1))
            );
        });
        points.splice(0, points.length, ...half);
    }

    // Keeps the point that says the most. The sign tells which one that is.
    private _keep(points: Point[], point: Point, sign: number) {
        const last = points[points.length - 1];
        const before = points[points.length - 2];

        // The hull needs them in order. A frame can be a bit older than what was
        // asked for before it.
        if (before && point.x <= before.x) {
            return;
        }

        if (
            !last ||
            point.x >= last.x - (last.x % this._window) + this._window
        ) {
            points.push(point);
            this._limit(points, sign);
        } else if ((point.y - last.y) * sign > 0) {
            points[points.length - 1] = point;
        }
    }
}

export const toHostTime = (relation: ClockRelation, device: number) =>
    Math.round(device + relation.offset + relation.drift * device);
