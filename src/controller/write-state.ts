import { CAN_BYTE } from './can-setting';
import { changedFields, readField, Settings } from './field-values';
import {
    applyPlan,
    copyDifferences,
    Differences,
    differences,
    isSameSettings,
    WritePlan,
} from './write-order';
import { FieldName, fields } from '../fields';
import { learningPorts, startsLearning } from './write-plan';

// What is known about a controller that was written to. Everything here is a pure
// function, and nothing else decides what the app says about it.
//
// There is one record for each controller, not for each write:
//
// - "wanted" is what it should have. It starts with what was read before the first
//   write. After that, only three things change it: a write (only what it was to
//   change, or everything of a file), the user who accepts what is there, and
//   self-learning, see learnedFields().
// - "now" is what was read last, and "fault" if the controller said then that
//   storing failed. "isUnread" means that something was sent after that.
// - "base" is what it should have had before the last write. When it still has
//   exactly that, the write did not arrive, and "base" is what counts again.
//
// writeVerdict() compares them. So a wrong value stays a problem, whatever else is
// written, until it is right, accepted, or written again and read back. And one
// comparison solves everything at once.
//
// Which controller it is: they have no number of their own, and there can be two
// with the same settings. It is certainly the same one as long as it goes on
// answering. After a silence, the user is asked while anything is left to do.
// When nothing is, it only counts as the same if it has the same settings as then.
//
// The list of backups decides nothing.

export interface LastWrite {
    // The controller confirmed it. It can also store something without that.
    confirmed: boolean;
    // What was to be changed. Null when that was everything, without reading.
    fields: readonly FieldName[] | null;
    // How many of the 7 pages were sent completely
    pages: number;
    time: number;
}

export interface ControllerRecord {
    // What the user accepted, only to say so
    accepted: Differences;
    // Null when it isn't known
    base: Settings | null;
    // Null when the controller didn't say it
    fault: boolean | null;
    id: number;
    // The user doesn't want to know about it until the next write.
    isClosed: boolean;
    // It was read once more after a restart, and was still the same.
    isRestarted: boolean;
    // What was read last didn't fit, so it may be from another controller, and
    // isn't in here. The user has to say it.
    isStranger: boolean;
    isUnread: boolean;
    // What self-learning has changed
    learned: FieldName[];
    now: Settings | null;
    // The functions that ports had before they were set to self-learning
    portsBefore: Partial<Record<FieldName, number>>;
    readTime: number;
    wanted: Settings;
    write: LastWrite;
}

export type WriteVerdict =
    // As wanted, also after a restart
    | 'kept'
    // As wanted, with what self-learning found out
    | 'learned'
    // As wanted, but storing it failed
    | 'memory'
    // As before the last write, and that was right
    | 'old'
    // Something else was read, maybe from another controller.
    | 'other'
    // Different from what is wanted
    | 'partly'
    // As wanted
    | 'stored'
    // As wanted, but the controller didn't say if storing failed.
    | 'unchecked'
    // Bytes may have been sent, and it wasn't read since.
    | 'unknown';

// What the user still has to do. The language file has "notice.write.<id>".
export type WriteTask =
    // Compare after the vehicle was turned off and on
    | 'compare'
    // The same, but the write did not arrive.
    | 'compareOld'
    // Set a port back
    | 'learning'
    // Don't use the vehicle
    | 'problem';

const LEARNED: FieldName[] = [
    'exchangeHallYellowBlue',
    'exchangePhaseBlueGreen',
    'hallShiftAngle',
    'motorRotationReversed',
    'polePairs',
];
const NONE: Differences = { bytes: [], fields: [] };

// What isn't as it should be, as far as that is known
export const deviations = ({ isUnread, now, wanted }: ControllerRecord) =>
    now && !isUnread ? differences(wanted, now) : NONE;

const hasAny = ({ bytes, fields: names }: Differences) =>
    bytes.length + names.length > 0;

export const writeVerdict = (record: ControllerRecord): WriteVerdict => {
    const { base, fault, isRestarted, isStranger, isUnread, learned, now } =
        record;

    if (isUnread || !now) {
        return 'unknown';
    }

    if (isStranger) {
        return 'other';
    }

    if (hasAny(deviations(record))) {
        return base && isSameSettings(base, now) && fault === false
            ? 'old'
            : 'partly';
    }

    if (fault !== false) {
        return fault ? 'memory' : 'unchecked';
    }

    if (learned.length) {
        return 'learned';
    }

    return isRestarted ? 'kept' : 'stored';
};

// The motor may turn by itself at the next start.
export const isLearning = (record: ControllerRecord) =>
    (!!record.now && startsLearning(record.now)) ||
    (writeVerdict(record) !== 'old' && startsLearning(record.wanted));

export const writeTask = (record: ControllerRecord): WriteTask | null => {
    const verdict = writeVerdict(record);

    if (record.isClosed) {
        return null;
    }

    if (['memory', 'other', 'partly', 'unknown'].includes(verdict)) {
        return 'problem';
    }

    if (isLearning(record)) {
        return 'learning';
    }

    if (record.isRestarted && verdict !== 'unchecked') {
        return null;
    }

    return verdict === 'old' ? 'compareOld' : 'compare';
};

// The most important one of them comes first.
const TASKS = ['problem', 'learning', 'compare', 'compareOld'];

export const mostImportant = (records: readonly ControllerRecord[]) =>
    TASKS.map((task) => records.find((x) => writeTask(x) === task)).find(
        Boolean
    ) ?? null;

export interface Reading {
    // The controller says that storing failed. Null when it didn't answer that.
    fault: boolean | null;
    // Right after sending. So nothing was learned yet.
    isFirst: boolean;
    // Turned off and on since the last reading
    isRestart: boolean;
    // It is certainly the same controller.
    isSure: boolean;
    settings: Settings;
    time: number;
}

const isAsRead = ({ isUnread, now }: ControllerRecord, settings: Settings) =>
    !!now && !isUnread && isSameSettings(now, settings);

// What only self-learning can have changed. That happens at a start, so these were
// right before a restart, and are different after it. A value that the controller
// refused was never right, and one that it didn't keep is the old one again.
// Neither was learned, so both stay a problem.
const learnedFields = (
    record: ControllerRecord,
    { fault, isFirst, isRestart, settings }: Reading
): FieldName[] => {
    const { base, isUnread, now, wanted } = record;

    if (
        isFirst ||
        !isRestart ||
        fault !== false ||
        isUnread ||
        !now ||
        !startsLearning(wanted) ||
        !startsLearning(settings)
    ) {
        return [];
    }

    const wrong = changedFields(wanted, now);
    const other = base && changedFields(base, settings);

    return changedFields(wanted, settings).filter(
        (x) =>
            LEARNED.includes(x) &&
            !wrong.includes(x) &&
            (!other || other.includes(x))
    );
};

export const readBack = (
    record: ControllerRecord,
    reading: Reading
): ControllerRecord => {
    const { fault, isRestart, isSure, settings, time } = reading;

    if (!isSure && !isAsRead(record, settings)) {
        return { ...record, isClosed: false, isStranger: true };
    }

    const learned = learnedFields(record, reading);
    const next: ControllerRecord = {
        ...record,
        // A fault stays until the controller says that there is none.
        fault: fault ?? (record.fault || null),
        isClosed: false,
        isRestarted:
            isAsRead(record, settings) &&
            // A restart can hide a fault that nobody has seen.
            (record.isRestarted || (isRestart && record.fault !== null)),
        isStranger: false,
        isUnread: false,
        learned: [...new Set([...record.learned, ...learned])],
        now: settings,
        readTime: time,
        wanted: copyDifferences(settings, record.wanted, {
            bytes: [],
            fields: learned,
        }),
    };

    // From here on, the ones from before the write are only one more mistake.
    return writeVerdict(next) === 'kept'
        ? { ...next, base: next.wanted }
        : next;
};

type Plan = Pick<WritePlan, 'desired' | 'fields' | 'isWhole' | 'withCan'>;

// What isn't as it should be, but is the same in the file that is written. The
// user wants it, as soon as that is written.
export const takenFromFile = (
    wanted: Settings,
    before: Settings,
    { desired, isWhole }: Plan
): Differences => {
    const open = differences(wanted, before);
    const other = differences(desired, before);

    return isWhole
        ? {
              bytes: open.bytes.filter((x) => !other.bytes.includes(x)),
              fields: open.fields.filter((x) => !other.fields.includes(x)),
          }
        : NONE;
};

export interface StartedWrite {
    // Null without reading first. Then "settings" replace everything.
    plan: Plan | null;
    // What it had, or the last that is known. Null when nobody knows.
    before: Settings | null;
    id: number;
    settings: Settings;
    time: number;
}

// "last" is what is known about this controller from before, with what was read
// right before this write.
export const startWrite = (
    last: ControllerRecord | null,
    { before, id, plan, settings, time }: StartedWrite
): ControllerRecord => {
    // One that didn't arrive changes nothing.
    const agreed =
        last && (writeVerdict(last) === 'old' ? last.base : last.wanted);
    const base = agreed ?? before;
    // With a plan, it was read before, so there is always something.
    const wanted =
        plan && base && before
            ? applyPlan(
                  copyDifferences(
                      before,
                      base,
                      takenFromFile(base, before, plan)
                  ),
                  plan
              )
            : settings;
    // Also when self-learning ends with this write, because it may not arrive.
    const ports = base
        ? [...learningPorts(base), ...learningPorts(wanted)]
        : [];
    const portsBefore = Object.fromEntries(
        ports.flatMap((x) => {
            const old = learningPorts(base!).includes(x)
                ? last?.portsBefore[x]
                : readField(base!, fields[x]);

            return old === undefined ? [] : [[x, old]];
        })
    );

    return {
        accepted: {
            bytes: plan
                ? (last?.accepted.bytes ?? []).filter(
                      (x) => !(plan.withCan && x === CAN_BYTE)
                  )
                : [],
            fields: plan
                ? (last?.accepted.fields ?? []).filter(
                      (x) => !plan.fields.includes(x)
                  )
                : [],
        },
        base,
        fault: last?.fault ?? null,
        id: last?.id ?? id,
        isClosed: false,
        isRestarted: false,
        isStranger: false,
        isUnread: true,
        learned: startsLearning(wanted) ? (last?.learned ?? []) : [],
        now: last ? last.now : before,
        portsBefore,
        readTime: last?.readTime ?? time,
        wanted,
        write: {
            confirmed: false,
            fields: plan && [...plan.fields],
            pages: 0,
            time,
        },
    };
};

// The user can go on with what the controller has, when that is known, and when
// it isn't another model.
export const canAccept = (record: ControllerRecord) =>
    writeVerdict(record) === 'partly' &&
    !deviations(record).fields.includes('model');

export const accept = (record: ControllerRecord): ControllerRecord => {
    if (!canAccept(record)) {
        return record;
    }

    const { bytes, fields: names } = deviations(record);
    const { accepted } = record;

    return {
        ...record,
        accepted: {
            bytes: [...new Set([...accepted.bytes, ...bytes])],
            fields: [...new Set([...accepted.fields, ...names])],
        },
        base: record.now,
        wanted: record.now!,
    };
};

// What is known about the controller that is connected now
export interface Contact {
    // The record of it, when that is certain: it was written since the last
    // silence, or the user said so.
    id: number | null;
    // The user said that it is none of these.
    others: readonly number[];
}

export const NO_CONTACT: Contact = { id: null, others: [] };

// Certainly not the one of this record
export const isAnother = ({ id, others }: Contact, record: ControllerRecord) =>
    others.includes(record.id) || (id !== null && id !== record.id);

// The one that the user has to be asked about before anything is decided about it
export const askAbout = (
    { id, others }: Contact,
    records: readonly ControllerRecord[]
) =>
    (id === null &&
        records.find((x) => !others.includes(x.id) && writeTask(x))) ||
    null;

// The record of the controller with these settings. Without an answer, that can
// only be one where nothing is left to do.
export const recordOf = (
    { id, others }: Contact,
    records: readonly ControllerRecord[],
    settings: Settings
) =>
    records.find((x) =>
        id === null
            ? !others.includes(x.id) && !writeTask(x) && isAsRead(x, settings)
            : x.id === id
    ) ?? null;
