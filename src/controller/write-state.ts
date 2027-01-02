import { changedFields, readField, Settings } from './field-values';
import {
    applyPlan,
    copyDifferences,
    Differences,
    differences,
    isFactoryWrite,
    isLocked,
    isSameSettings,
    WritePlan,
} from './write-order';
import { FieldName, fields } from '../fields';
import { learningPorts, mayRestart, startsLearning } from './write-plan';
import { PAGES } from './protocol';
import { VERSIONS } from './can-setting';

// What is known about a controller that was written to. Everything here is a pure
// function, and nothing else decides what the app says about it. The rules are in
// /docs/en/revvia/writing/, and the numbers below are the ones from there.
//
// There is one record for each controller, not for each write. writeVerdict()
// compares what it should have ("wanted") with what was read last ("now"). So a
// wrong value stays a problem, whatever else is written, until it is right,
// accepted, or written again and read back. And one comparison solves everything
// at once. The list of backups decides nothing here.

export interface LastWrite {
    // Everything was as it should be when it was read back.
    arrived: boolean;
    // The controller confirmed it. It can also store something without that.
    confirmed: boolean;
    // What was to be changed. Null when that was everything, without reading.
    fields: readonly FieldName[] | null;
    // Settings that were read from this controller before went back completely.
    isBack: boolean;
    // The command to restart was sent after it. Not there in older records.
    isReset?: boolean;
    // What was not written of the opened settings, and stays different
    left: Differences;
    // How many of the 7 pages were sent completely
    pages: number;
    // The write before had the same new values for these, and they weren't kept.
    repeated: readonly FieldName[];
    time: number;
}

export interface ControllerRecord {
    // What the user accepted since the last write, only to say so
    accepted: Differences;
    // What was read last while nothing was wrong, before the last write. Null
    // when it isn't known.
    base: Settings | null;
    // The controller reports something about its memory. Null when it didn't say.
    fault: boolean | null;
    // Also after a restart. Before that, it is normal after a write.
    faultStays: boolean;
    id: number;
    // It was in the factory mode or had self-learning on, and what it has stored
    // can still be like that, until it was restarted. Not there in records of
    // older versions.
    isByHand?: boolean;
    // The user doesn't want to be reminded until the next write.
    isClosed: boolean;
    // What it has now was read after a restart, or is still the same since then.
    isRestarted: boolean;
    // It was as wanted, and the user goes on without a proof of a restart. Not
    // there in records of older versions.
    isUnproven?: boolean;
    isUnread: boolean;
    // A write over the CAN bus was not confirmed. Until a restart, the controller gives
    // a mix of old and new settings, and another write would store that. Not there in
    // records of older versions.
    mayBeMixed?: boolean;
    // What self-learning has changed
    learned: readonly FieldName[];
    now: Settings | null;
    // The functions that ports had before they were set to self-learning
    portsBefore: Partial<Record<FieldName, number>>;
    readTime: number;
    wanted: Settings;
    write: LastWrite;
}

export type WriteVerdict =
    // As wanted, but the memory fault is still there after a restart.
    | 'failed'
    // As wanted, also after a restart
    | 'kept'
    // As wanted, with what self-learning found out
    | 'learned'
    // Different from what is wanted, or with the memory fault. That is normal until
    // it is restarted, so nobody can judge it yet.
    | 'memory'
    // See mayBeMixed. What was read says nothing, so nothing can be written either.
    | 'mixed'
    // As before the last write, and that was right
    | 'old'
    // Everything with a known meaning is as wanted, but other data is different.
    // That may be normal.
    | 'otherData'
    // Different from what is wanted
    | 'partly'
    // As wanted
    | 'stored'
    // As wanted, but the controller didn't say if storing failed.
    | 'unchecked'
    // Bytes may have been sent, and it wasn't read since.
    | 'unknown'
    // As wanted, and that is enough for the user, although nothing proves that it
    // was restarted
    | 'unproven';

// What the user still has to do. The language file has "notice.write.<id>".
export type WriteTask =
    // Compare after the vehicle was turned off and on
    | 'compare'
    // The same, but it has the settings from before.
    | 'compareOld'
    // Set a port back
    | 'learning'
    // The same as "compare", and don't use the vehicle before that
    | 'memory'
    // Data without a known meaning is different.
    | 'otherData'
    // Don't use the vehicle
    | 'problem';

const LEARNED: FieldName[] = [
    'exchangeHallYellowBlue',
    'exchangePhaseBlueGreen',
    'hallShiftAngle',
    'motorRotationReversed',
    'polePairs',
];
// One try says enough about these. When the first one stays as it is, what is known
// about its place is wrong. The others are versions, which a controller may ignore.
const TRIED_ONCE: FieldName[] = ['weakFluxCalibration', ...VERSIONS];
// The firmware cuts these to limits that can't be read.
const LIMITED: FieldName[] = [
    'busCurrentLimit',
    'overvoltage',
    'phaseCurrentMax',
    'sportCurrentLimit',
];
const NONE: Differences = { bytes: [], fields: [] };

// What isn't as it should be, as far as that is known
export const deviations = ({ isUnread, now, wanted }: ControllerRecord) =>
    now && !isUnread ? differences(wanted, now) : NONE;

export const hasAny = ({ bytes, fields: names }: Differences) =>
    bytes.length + names.length > 0;

// It may be in the factory mode, which stores none of the settings.
export const isFactory = ({ now, wanted }: ControllerRecord) =>
    isFactoryWrite(wanted) || (!!now && isLocked(now));

// Every write sets the memory fault, and a controller can show what was sent or what
// it had, whatever it stored. So before a restart, a difference says nothing. Only
// when a write broke off, the pages that weren't sent are the simple reason.
export const isWaiting = (record: ControllerRecord) => {
    const { fault, faultStays, isRestarted, write } = record;

    return (
        !isRestarted &&
        !faultStays &&
        (write.pages === PAGES ||
            fault !== false ||
            !deviations(record).fields.length ||
            isFactory(record))
    );
};

export const writeVerdict = (record: ControllerRecord): WriteVerdict => {
    const { base, fault, faultStays, isRestarted, isUnread, learned, now } =
        record;

    if (record.mayBeMixed) {
        return 'mixed';
    }

    if (isUnread || !now) {
        return 'unknown';
    }

    const different = deviations(record);

    if (hasAny(different)) {
        const waits = isWaiting(record);

        if ((waits || fault === false) && base && isSameSettings(base, now)) {
            return 'old';
        }

        if (waits) {
            return 'memory';
        }

        return fault === false && !different.fields.length
            ? 'otherData'
            : 'partly';
    }

    if (record.isUnproven && !isRestarted && !faultStays) {
        return 'unproven';
    }

    if (fault !== false) {
        return fault ? (faultStays ? 'failed' : 'memory') : 'unchecked';
    }

    if (learned.length && isRestarted) {
        return 'learned';
    }

    return isRestarted ? 'kept' : 'stored';
};

// Not solved, also when the user doesn't want to be reminded (rule 2)
export const isOpen = (record: ControllerRecord) => {
    const verdict = writeVerdict(record);

    return (
        [
            'failed',
            'memory',
            'mixed',
            'otherData',
            'partly',
            'unknown',
        ].includes(verdict) ||
        (verdict === 'old' && record.fault !== false)
    );
};

// Something is different that self-learning finds, and it was on. Only the user can
// know if it ran.
export const mayBeLearned = (record: ControllerRecord) =>
    (isLearning(record) || Object.keys(record.portsBefore).length > 0) &&
    deviations(record).fields.some((x) => LEARNED.includes(x));

// The last write sent it completely, and it was no older value of the controller.
const wasTried = (
    { base, wanted, write: { fields: names, pages } }: ControllerRecord,
    x: FieldName
) =>
    pages === PAGES &&
    (!names || names.includes(x)) &&
    (!base || readField(base, fields[x]) !== readField(wanted, fields[x]));

// Only such values are different, and lower than they were sent.
export const isLimited = (record: ControllerRecord) => {
    const { fields: names } = deviations(record);

    return (
        names.length > 0 &&
        names.every(
            (x) =>
                LIMITED.includes(x) &&
                wasTried(record, x) &&
                readField(record.now!, fields[x]) <
                    readField(record.wanted, fields[x])
        )
    );
};

// Something is different, and writing the same again would not help: a fault stays
// after a restart, the factory mode, or it was tried often enough.
export const isInVain = (record: ControllerRecord) => {
    const { faultStays, write } = record;
    const different = deviations(record);

    return (
        hasAny(different) &&
        !isWaiting(record) &&
        (faultStays ||
            isFactory(record) ||
            isLimited(record) ||
            (write.pages === PAGES &&
                different.fields.some(
                    (x) =>
                        write.repeated.includes(x) ||
                        (TRIED_ONCE.includes(x) && wasTried(record, x))
                )))
    );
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

    if (['failed', 'partly', 'unknown'].includes(verdict)) {
        return 'problem';
    }

    if (isLearning(record)) {
        return 'learning';
    }

    if (verdict === 'mixed') {
        return 'memory';
    }

    if (verdict === 'memory' || verdict === 'otherData') {
        return verdict;
    }

    if (
        verdict === 'unproven' ||
        (record.isRestarted && verdict !== 'unchecked')
    ) {
        return null;
    }

    return verdict === 'old' ? 'compareOld' : 'compare';
};

// The most important one of them comes first.
const TASKS = [
    'problem',
    'memory',
    'otherData',
    'learning',
    'compare',
    'compareOld',
];

export const mostImportant = (records: readonly ControllerRecord[]) =>
    TASKS.map((task) => records.find((x) => writeTask(x) === task)).find(
        Boolean
    ) ?? null;

export interface Reading {
    // The controller says that storing failed. Null when it didn't answer that.
    fault: boolean | null;
    // The user doesn't need a proof of a restart.
    isAnyway?: boolean;
    // Right after sending. So nothing was learned yet.
    isFirst: boolean;
    // Turned off and on since the last reading. Only the user knows that.
    isRestart: boolean;
    settings: Settings;
    time: number;
}

export const isAsRead = (
    { isUnread, now }: ControllerRecord,
    settings: Settings
) => !!now && !isUnread && isSameSettings(now, settings);

// The app has read other settings since they were compared. That may have been from
// this controller.
export const isOutdated = (
    record: ControllerRecord,
    read: { original: Settings } | null
) => !record.isUnread && !!read && !isAsRead(record, read.original);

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

// Only for a reading that is certainly from this controller
export const readBack = (
    record: ControllerRecord,
    reading: Reading
): ControllerRecord => {
    const { fault, isAnyway, isFirst, settings, time } = reading;
    const { base } = record;
    // It had what was sent, and then the old settings again. Only a restart, or
    // something that is the same for the user, does that.
    const isLost =
        !isFirst &&
        fault !== true &&
        !record.isUnread &&
        !!record.now &&
        !!base &&
        !hasAny(differences(record.wanted, record.now)) &&
        hasAny(differences(record.wanted, settings)) &&
        isSameSettings(base, settings);
    const isRestart = reading.isRestart || isLost;
    const learned = learnedFields(record, reading);
    const next: ControllerRecord = {
        ...record,
        // A fault stays until the controller says that there is none.
        fault: fault ?? (record.fault || null),
        faultStays:
            fault !== false &&
            (record.faultStays || (isRestart && fault === true)),
        isClosed: false,
        isRestarted:
            isRestart || (record.isRestarted && isAsRead(record, settings)),
        isUnread: false,
        learned: [...new Set([...record.learned, ...learned])],
        mayBeMixed: !!record.mayBeMixed && !isRestart,
        now: settings,
        readTime: time,
        wanted: copyDifferences(settings, record.wanted, {
            bytes: [],
            fields: learned,
        }),
    };
    const isRight = !hasAny(deviations(next));

    return {
        ...next,
        isByHand: !!record.isByHand && !next.isRestarted,
        isUnproven:
            isRight &&
            !next.isRestarted &&
            (isAnyway || (!!record.isUnproven && isAsRead(record, settings))),
        // From here on, the ones from before the write are only one more mistake.
        base: writeVerdict(next) === 'kept' ? next.wanted : next.base,
        write: {
            ...next.write,
            arrived: next.write.arrived || (isRight && !next.mayBeMixed),
        },
    };
};

type Plan = Pick<WritePlan, 'bytes' | 'desired' | 'fields' | 'isWhole'>;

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
    // What was read from this controller at some time
    had?: readonly Settings[];
    // It reported the memory fault already.
    hadFault?: boolean;
    id: number;
    left?: Differences;
    settings: Settings;
    time: number;
}

// "last" is what is known about this controller from before, with what was read
// right before this write.
export const startWrite = (
    last: ControllerRecord | null,
    {
        before,
        had = [],
        hadFault = false,
        id,
        left = NONE,
        plan,
        settings,
        time,
    }: StartedWrite
): ControllerRecord => {
    const verdict = last && writeVerdict(last);
    // What it should have until now. A write that didn't arrive changes nothing.
    const agreed = last && (verdict === 'old' ? last.base : last.wanted);
    const known = agreed ?? before;
    // Going back is only possible to something that was right. A new problem
    // keeps the way back that an old one had.
    // Without a proof, the memory fault is still open, whatever the user decided.
    const base =
        last &&
        (isOpen(last) ||
            !last.now ||
            (verdict === 'unproven' && last.fault === true))
            ? last.base
            : (last?.now ?? before);
    // With a plan, it was read before, so there is always something.
    const wanted =
        plan && known && before
            ? applyPlan(
                  copyDifferences(
                      before,
                      known,
                      takenFromFile(known, before, plan)
                  ),
                  plan
              )
            : settings;
    // Also when self-learning ends with this write, because it may not arrive.
    const ports = known
        ? [...learningPorts(known), ...learningPorts(wanted)]
        : [];
    const portsBefore = Object.fromEntries(
        ports.flatMap((x) => {
            const old = learningPorts(known!).includes(x)
                ? last?.portsBefore[x]
                : readField(known!, fields[x]);

            return old === undefined ? [] : [[x, old]];
        })
    );

    return {
        accepted: NONE,
        base,
        fault: last ? last.fault : hadFault || null,
        // This write sets it again, so only the next restart shows if it stays.
        faultStays: false,
        id: last?.id ?? id,
        isByHand: !!last && !mayRestart(null, last),
        isClosed: false,
        isRestarted: false,
        isUnproven: false,
        isUnread: true,
        learned: startsLearning(wanted) ? (last?.learned ?? []) : [],
        now: last ? last.now : before,
        portsBefore: {
            // Until it is known if that found something
            ...(last && mayBeLearned(last) && last.portsBefore),
            ...portsBefore,
        },
        readTime: last?.readTime ?? time,
        wanted,
        write: {
            arrived: false,
            confirmed: false,
            fields: plan && [...plan.fields],
            isBack:
                !!plan?.isWhole &&
                !hasAny(left) &&
                had.some((x) => isSameSettings(x, wanted)),
            left,
            pages: 0,
            repeated:
                plan && last?.write.pages === PAGES
                    ? plan.fields.filter(
                          (x) =>
                              (last.write.fields?.includes(x) ?? true) &&
                              readField(last.wanted, fields[x]) ===
                                  readField(wanted, fields[x])
                      )
                    : [],
            time,
        },
    };
};

// The user can go on with what the controller has, when that is known. Another
// model number, too, because nothing here can change it back.
export const canAccept = (record: ControllerRecord) =>
    ['otherData', 'partly'].includes(writeVerdict(record));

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
        // What it has stored can still be something else.
        isByHand: !record.isRestarted && !mayRestart(null, record),
        wanted: record.now!,
    };
};

// What is known about the controller that is connected now
export interface Contact {
    // The controller has other settings than the ones that were read last from
    // this one. So it was off, or something else changed it, or it is another.
    doubt: number | null;
    // The record of it, when that is certain: it was written since the last
    // silence, or the user said so.
    id: number | null;
    // The user said that it is none of these.
    others: readonly number[];
    // If it was off and on since it was read last, as the user said. Null when
    // nobody was asked, or when it was compared since.
    wasOff: boolean | null;
}

export const NO_CONTACT: Contact = {
    doubt: null,
    id: null,
    others: [],
    wasOff: null,
};

// Certainly not the one of this record
export const isAnother = ({ id, others }: Contact, record: ControllerRecord) =>
    others.includes(record.id) || (id !== null && id !== record.id);

// The one that the user has to be asked about before anything is decided about it.
// "now" is what the controller has, when that is known. One that was closed before
// a restart was compared may have lost its settings since. Before writing, also a
// problem that the user closed isn't solved, and one that has other settings than
// before may be the same one.
export const askAbout = (
    contact: Contact,
    records: readonly ControllerRecord[],
    isWriting: boolean,
    now: Settings | null
) => {
    const { doubt, id, others } = contact;

    if (id !== null) {
        return null;
    }

    const isFound = !!now && !!recordOf(contact, records, now);

    return (
        records.find(
            (x) =>
                !others.includes(x.id) &&
                (writeTask(x) ||
                    x.id === doubt ||
                    (!!now &&
                        !isFound &&
                        !x.isRestarted &&
                        !isOpen(x) &&
                        !isAsRead(x, now)) ||
                    (isWriting && (isOpen(x) || !(x.isClosed || isFound))))
        ) ?? null
    );
};

// The record of the controller with these settings. Without an answer, that can
// only be one where nothing is left to do.
export const recordOf = (
    { id, others }: Contact,
    records: readonly ControllerRecord[],
    settings: Settings
) =>
    records.find((x) =>
        id === null
            ? !others.includes(x.id) &&
              !writeTask(x) &&
              !isOpen(x) &&
              isAsRead(x, settings)
            : x.id === id
    ) ?? null;

// Where the settings that somebody opened are from. The language file has
// "write.origin.<id>".
export type Origin =
    // Read from this controller
    | 'backup'
    // From somewhere else, or nobody knows
    | 'file'
    // Read from a controller, but maybe from another one
    | 'otherBackup'
    // What this controller should have. Maybe it never had it.
    | 'wanted';

interface ReadSettings {
    before: Settings | null;
    // The record of it
    controller: number;
}

// What was really read from this controller, the last one first
export const readFrom = (
    id: number | null,
    records: readonly ControllerRecord[],
    backups: readonly ReadSettings[]
): Settings[] =>
    [
        ...records
            .filter((x) => x.id === id)
            .flatMap(({ base, now }) => [now, base]),
        ...backups.filter((x) => x.controller === id).map((x) => x.before),
    ].filter((x) => x !== null);

export const originOf = (
    settings: Settings,
    id: number | null,
    records: readonly ControllerRecord[],
    backups: readonly ReadSettings[]
): Origin => {
    const isIn = (sets: readonly (Settings | null)[]) =>
        sets.some((x) => x && isSameSettings(x, settings));

    if (isIn(readFrom(id, records, backups))) {
        return 'backup';
    }

    if (records.some((x) => x.id === id && isIn([x.wanted]))) {
        return 'wanted';
    }

    return isIn([
        ...records.flatMap(({ base, now }) => [base, now]),
        ...backups.map((x) => x.before),
    ])
        ? 'otherBackup'
        : 'file';
};
