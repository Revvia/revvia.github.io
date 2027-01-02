import { FieldName, fields, formats } from '../fields';
import { parseTyped, readField, Settings } from './field-values';

// Compares the four throttle voltages of the controller with what the user
// measured, and suggests others. Why it needs a multimeter, and where the margins
// are from, is in /docs/en/revvia/remote-control/.

export interface Readings {
    // With the throttle closed, in V
    closed: readonly number[];
    // Fully open
    open: readonly number[];
    // Of the wire that supplies the throttle. It differs between controllers, and
    // without it, nobody knows which voltage a short circuit has.
    supply: number | null;
}

export const THROTTLE_FIELDS = [
    'throttleLowProtect',
    'throttleStart',
    'throttleEnd',
    'throttleHighProtect',
] as const satisfies readonly FieldName[];
export type ThrottleField = (typeof THROTTLE_FIELDS)[number];

// How far the suggestions are from the readings
const LOW_MARGIN = 0.3;
const START_MARGIN = 0.3;
const END_MARGIN = 0.2;
const HIGH_MARGIN = 0.3;
// A broken wire is about 0 V, and a short circuit about the supply.
const LOWEST = 0.25;
const BELOW_SUPPLY = 0.15;
// Settings may be a little closer to those than the suggestions.
const TOLERANCE = 0.05;
// With less than this, normal use could be a fault. Water in the throttle can raise
// the voltage, so the start needs more.
const LEAST_MARGIN = 0.1;
const LEAST_START_MARGIN = 0.2;
// More than this is not needed, and some of the travel does nothing.
const MOST_MARGIN = 0.6;
// From the start to full throttle
const LEAST_RANGE = 1;
const MOST_SPREAD = 0.3;
// One reading can be the best one by chance.
const LEAST_CLOSED = 2;
// Between settings, as they are stored. A step is about 0.02 V. Remote control needs
// a safe value between the low fault voltage and the start.
const LEAST_LOW_TO_START = 20;
const LEAST_START_TO_END = 40;
// A little more than LEAST_LOW_TO_START, because storing rounds
const LOW_TO_START = 0.47;

export type ReadingProblem =
    'highOpen' | 'lowClosed' | 'missing' | 'range' | 'swapped' | 'voltage';

export type VoltageVerdict =
    // The motor can turn with the throttle closed.
    | 'creeps'
    // Not far enough from the setting next to it
    | 'close'
    // Full throttle is reached early.
    | 'early'
    // Normal use is a fault.
    | 'faults'
    | 'fits'
    // Much of the travel does nothing.
    | 'late'
    // Doesn't always reach full throttle
    | 'never'
    // It works, but only just.
    | 'tight'
    // A broken wire or a short circuit isn't noticed.
    | 'unnoticed';

export interface VoltageAdvice {
    field: ThrottleField;
    // As the controller has it. Null without settings.
    now: number | null;
    // As the controller would store it
    suggested: number;
    verdict: VoltageVerdict | null;
}

// The texts from the user. Empty ones are skipped. Throws a Problem for others that
// are no numbers.
export const parseReadings = (texts: readonly string[]) =>
    texts.filter((x) => x.trim()).map((x) => parseTyped(x, 3));

// The readings of one position are far from each other.
export const isSpread = (values: readonly number[]) =>
    values.length > 0 &&
    Math.max(...values) - Math.min(...values) > MOST_SPREAD;

const limitsOf = ({ closed, open, supply }: Readings) => ({
    closedMax: Math.max(...closed),
    closedMin: Math.min(...closed),
    openMax: Math.max(...open),
    openMin: Math.min(...open),
    top: (supply ?? 0) - BELOW_SUPPLY,
});

const wanted = (readings: Readings): Record<ThrottleField, number> => {
    const { closedMax, closedMin, openMax, openMin, top } = limitsOf(readings);

    const low = Math.max(LOWEST, closedMin - LOW_MARGIN);

    return {
        throttleLowProtect: low,
        throttleStart: Math.max(closedMax + START_MARGIN, low + LOW_TO_START),
        throttleEnd: openMin - END_MARGIN,
        throttleHighProtect: Math.min(top, openMax + HIGH_MARGIN),
    };
};

// Why nothing can be suggested for these readings, or null
export const readingProblem = (readings: Readings): ReadingProblem | null => {
    const { closed, open, supply } = readings;

    if (closed.length < LEAST_CLOSED || !open.length || supply === null) {
        return 'missing';
    }

    if (
        [...closed, ...open].some((x) => x < 0 || x > 5.5) ||
        supply < 3 ||
        supply > 5.5
    ) {
        return 'voltage';
    }

    const { closedMax, closedMin, openMax, openMin } = limitsOf(readings);

    if (closedMax >= openMin) {
        return 'swapped';
    }

    const values = wanted(readings);

    if (closedMin - values.throttleLowProtect < LEAST_MARGIN) {
        return 'lowClosed';
    }

    if (values.throttleHighProtect - openMax < LEAST_MARGIN) {
        return 'highOpen';
    }

    return values.throttleEnd - values.throttleStart < LEAST_RANGE
        ? 'range'
        : null;
};

const verdictOf = (
    field: ThrottleField,
    now: number,
    readings: Readings
): VoltageVerdict => {
    const { closedMax, closedMin, openMax, openMin, top } = limitsOf(readings);
    // How far it is on the right side of the readings, and what it is otherwise
    const margins: Record<ThrottleField, [number, VoltageVerdict]> = {
        throttleLowProtect: [closedMin - now, 'faults'],
        throttleStart: [now - closedMax, 'creeps'],
        throttleEnd: [openMin - now, 'never'],
        throttleHighProtect: [now - openMax, 'faults'],
    };
    const [margin, otherwise] = margins[field];
    const isStart = field === 'throttleStart';

    if (margin <= 0) {
        return otherwise;
    }

    if (
        (field === 'throttleLowProtect' && now < LOWEST - TOLERANCE) ||
        (field === 'throttleHighProtect' && now > top + TOLERANCE)
    ) {
        return 'unnoticed';
    }

    if (margin < (isStart ? LEAST_START_MARGIN : LEAST_MARGIN)) {
        return 'tight';
    }

    if (margin > MOST_MARGIN && isStart) {
        return 'late';
    }

    return margin > MOST_MARGIN && field === 'throttleEnd' ? 'early' : 'fits';
};

// If these settings, as they are stored, are in the right order and far enough from
// each other. Remote control asks this too.
export const isLowFarFromStart = (low: number, start: number) =>
    start - low >= LEAST_LOW_TO_START;
export const isStartFarFromEnd = (start: number, end: number) =>
    end - start >= LEAST_START_TO_END;

// Needs readings without a problem.
export const throttleAdvice = (
    readings: Readings,
    settings: Settings | null
): VoltageAdvice[] => {
    const { parse, show } = formats.throttle;
    const values = wanted(readings);
    const advice = THROTTLE_FIELDS.map((field) => {
        const raw = settings ? readField(settings, fields[field]) : null;
        const suggestedRaw = parse(values[field]);
        const now = raw === null ? null : Number(show(raw));

        return {
            field,
            now,
            raw,
            suggested: Number(show(suggestedRaw)),
            suggestedRaw,
            verdict: now === null ? null : verdictOf(field, now, readings),
        };
    });
    const [low, start, end] = advice;
    // What it will be, when only what doesn't fit is changed
    const next = (x: (typeof advice)[number]) =>
        x.raw === null || x.verdict !== 'fits' ? x.suggestedRaw : x.raw;
    const change = (x: (typeof advice)[number]) => {
        if (x.verdict === 'fits') {
            x.verdict = 'close';
        }
    };

    // Changing one of them can bring it closer to the other, so look twice.
    for (let i = 0; i < 2; i += 1) {
        if (!isLowFarFromStart(next(low), next(start))) {
            [low, start].forEach(change);
        }

        if (!isStartFarFromEnd(next(start), next(end))) {
            [start, end].forEach(change);
        }
    }

    return advice.map(({ field, now, suggested, verdict }) => ({
        field,
        now,
        suggested,
        verdict,
    }));
};
