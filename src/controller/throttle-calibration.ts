import { FieldName, fields, formats } from '../fields';
import { parseTyped, readField, Settings } from './field-values';

// Compares the four throttle voltages of the controller with what the user
// measured, and suggests others. Why it needs a multimeter, and where the margins
// are from, is in docs/remote-control.md.

export interface Readings {
    // With the throttle closed, in V
    closed: readonly number[];
    // Fully open
    open: readonly number[];
    // Of the wire that supplies the throttle
    supply: number | null;
}

export const THROTTLE_FIELDS = [
    'throttleLowProtect',
    'throttleStart',
    'throttleEnd',
    'throttleHighProtect',
] as const satisfies readonly FieldName[];
export type ThrottleField = (typeof THROTTLE_FIELDS)[number];

const USUAL_SUPPLY = 5;
// How far the suggestions are from the readings
const LOW_MARGIN = 0.3;
const START_MARGIN = 0.3;
const END_MARGIN = 0.2;
const HIGH_MARGIN = 0.3;
// A broken wire is about 0 V, and a short circuit about the supply.
const LOWEST = 0.25;
const BELOW_SUPPLY = 0.15;
// With less than this, normal use could be a fault, or make the motor creep.
const LEAST_MARGIN = 0.1;
// More than this is not needed, and some of the travel does nothing.
const MOST_MARGIN = 0.6;
// From the start to full throttle
const LEAST_RANGE = 1;
const MOST_SPREAD = 0.3;

export type ReadingProblem =
    'highOpen' | 'lowClosed' | 'missing' | 'range' | 'swapped' | 'voltage';

export type VoltageVerdict =
    // The motor can turn with the throttle closed.
    | 'creeps'
    // Full throttle is reached early.
    | 'early'
    // Normal use is a fault.
    | 'faults'
    | 'fits'
    // Much of the travel does nothing.
    | 'late'
    // Never reaches full throttle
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
    top: (supply ?? USUAL_SUPPLY) - BELOW_SUPPLY,
});

const wanted = (readings: Readings): Record<ThrottleField, number> => {
    const { closedMax, closedMin, openMax, openMin, top } = limitsOf(readings);

    return {
        throttleLowProtect: Math.max(LOWEST, closedMin - LOW_MARGIN),
        throttleStart: closedMax + START_MARGIN,
        throttleEnd: openMin - END_MARGIN,
        throttleHighProtect: Math.min(top, openMax + HIGH_MARGIN),
    };
};

// Why nothing can be suggested for these readings, or null
export const readingProblem = (readings: Readings): ReadingProblem | null => {
    const { closed, open, supply } = readings;

    if (!closed.length || !open.length) {
        return 'missing';
    }

    if (
        [...closed, ...open].some((x) => x < 0 || x > 5.5) ||
        (supply !== null && (supply < 3 || supply > 5.5))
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
    const [margin, otherwise]: [number, VoltageVerdict] = {
        throttleLowProtect: [closedMin - now, 'faults'] as const,
        throttleStart: [now - closedMax, 'creeps'] as const,
        throttleEnd: [openMin - now, 'never'] as const,
        throttleHighProtect: [now - openMax, 'faults'] as const,
    }[field] as [number, VoltageVerdict];

    if (margin <= 0) {
        return otherwise;
    }

    if (
        (field === 'throttleLowProtect' && now < LOWEST - 0.05) ||
        (field === 'throttleHighProtect' && now > top + 0.05)
    ) {
        return 'unnoticed';
    }

    if (margin < LEAST_MARGIN) {
        return 'tight';
    }

    if (margin > MOST_MARGIN && field === 'throttleStart') {
        return 'late';
    }

    return margin > MOST_MARGIN && field === 'throttleEnd' ? 'early' : 'fits';
};

// Needs readings without a problem.
export const throttleAdvice = (
    readings: Readings,
    settings: Settings | null
): VoltageAdvice[] => {
    const { parse, show } = formats.throttle;
    const values = wanted(readings);

    return THROTTLE_FIELDS.map((field) => {
        const now = settings
            ? Number(show(readField(settings, fields[field])))
            : null;

        return {
            field,
            now,
            suggested: Number(show(parse(values[field]))),
            verdict: now === null ? null : verdictOf(field, now, readings),
        };
    });
};
