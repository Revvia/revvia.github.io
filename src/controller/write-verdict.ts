import { compareWrite, isSameSettings, WriteResult } from './write-order';
import { FieldName, fields } from '../fields';
import { Settings } from './field-values';
import { startsLearning } from './write-plan';
import type { WriteRecord } from '../services/write-journal';

// Decides what is said about a write. This is the only place that does, and only
// from what is stored about it, so it is the same after the page was reloaded.
// Everything here is a pure function.

// What the controller had when it was last read after a write
export interface Comparison {
    // It was the same before the controller was gone for some seconds. That is so
    // when the vehicle is turned off and on, but can have other reasons.
    isKept: boolean;
    // Not right after sending. So it can be another controller.
    isLater: boolean;
    // The controller says that storing failed. Null when it didn't answer that.
    memoryFault: boolean | null;
    now: Settings;
    time: number;
}

export type WriteVerdict =
    // As sent, also after the controller was gone for some seconds
    | 'kept'
    // Self-learning changed what it is there for.
    | 'learned'
    // As sent, but storing it failed
    | 'memory'
    // As before the write
    | 'old'
    // Different from what was sent, and maybe not the same controller
    | 'other'
    // Different from what was sent
    | 'partly'
    // As sent
    | 'stored'
    // As sent, but the controller didn't say if storing failed.
    | 'unchecked'
    // Bytes may have been sent, and it wasn't read since.
    | 'unknown';

const LEARNED: FieldName[] = [
    'exchangeHallYellowBlue',
    'exchangePhaseBlueGreen',
    'hallShiftAngle',
    'motorRotationReversed',
    'polePairs',
];

export const resultOf = ({ check, fields: names, sent }: WriteRecord) =>
    check && compareWrite(sent, check.now, names);

// Something is different that wasn't to be written. When everything was written,
// only the model and versions can tell.
export const isOther = ({ missing, otherBytes, unexpected }: WriteResult) =>
    unexpected.length > 0 ||
    otherBytes.length > 0 ||
    missing.some((x) => fields[x].readOnly);

export const writeVerdict = (record: WriteRecord): WriteVerdict => {
    const { before, check, sent } = record;
    const result = resultOf(record);

    if (!check || !result) {
        return 'unknown';
    }

    const { isKept, isLater, memoryFault, now } = check;

    if (isSameSettings(sent, now)) {
        if (memoryFault !== false) {
            return memoryFault ? 'memory' : 'unchecked';
        }

        return isKept ? 'kept' : 'stored';
    }

    if (before && isSameSettings(before, now) && memoryFault === false) {
        return 'old';
    }

    const different = [...result.missing, ...result.unexpected];

    if (
        isLater &&
        memoryFault === false &&
        startsLearning(sent) &&
        !result.otherBytes.length &&
        different.every((x) => LEARNED.includes(x))
    ) {
        return 'learned';
    }

    return isLater && isOther(result) ? 'other' : 'partly';
};

// What the user still has to do about it. The language file has
// "notice.write.<id>".
export type WriteTask =
    // Compare after the vehicle was turned off and on
    | 'compare'
    // Set a port back
    | 'learning'
    // Don't use the vehicle
    | 'problem';

export const writeTask = (record: WriteRecord): WriteTask | null => {
    const { check, isClosed } = record;
    const verdict = writeVerdict(record);

    if (isClosed) {
        return null;
    }

    if (['memory', 'other', 'partly', 'unknown'].includes(verdict)) {
        return 'problem';
    }

    if (check && startsLearning(check.now)) {
        return 'learning';
    }

    const isDone =
        verdict === 'learned' || (check?.isKept && verdict !== 'unchecked');

    return isDone ? null : 'compare';
};

// The controller didn't take some of the values, and everything else is as sent.
// Then the user can go on with what it has instead.
export const refusedFields = (record: WriteRecord): FieldName[] => {
    const { before, check } = record;
    const result = resultOf(record);

    return check &&
        result &&
        before &&
        writeVerdict(record) === 'partly' &&
        check.memoryFault === false &&
        !isOther(result) &&
        result.missing.every(
            (x) => !compareWrite(before, check.now, [x]).missing.length
        )
        ? result.missing
        : [];
};
