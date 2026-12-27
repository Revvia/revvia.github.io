import { CAN_BYTE, canText } from './can-setting';
import { changedFields, readField, Settings } from './field-values';
import {
    countText,
    fieldLabel,
    showAllValues,
    showChanges,
    ShownChange,
    showFieldNames,
    optionText,
    showValue,
} from './show-fields';
import {
    applyPlan,
    Differences,
    differences,
    isSameSettings,
    WritePlan,
} from './write-order';
import {
    CannotWrite,
    learningPorts,
    prepareBlindWrite,
    prepareWrite,
    selectsCanId,
    startsLearning,
    unusualFields,
} from './write-plan';
import { FieldName, fields } from '../fields';
import { GetText } from '../i18n/fill-text';
import { faultName } from './show';
import { PAGES } from './protocol';
import {
    canAccept,
    ControllerRecord,
    deviations,
    isAnother,
    isLearning,
    takenFromFile,
    writeTask,
    writeVerdict,
} from './write-state';
import { SettingsState } from '../services/settings.service';
import { shortTime } from './time-text';
import { TemperatureUnit } from './temperature';
import type { Backup } from '../services/write-store';
import type { WriteState } from '../services/write.service';

// Turns a write that is possible, and what happened to one, into the texts of the
// page for writing. Everything here is a pure function.

// What the user has to confirm. The language file has "write.check.<id>".
export type WriteCheck =
    | 'backup'
    | 'canId'
    | 'canSetting'
    | 'fault'
    | 'learning'
    | 'oldFunction'
    | 'otherVersion'
    | 'sameController'
    | 'sameInFile'
    | 'standing'
    | 'unknown'
    // The same, for a backup from this device
    | 'unknownBackup';

export interface WriteFormRow extends ShownChange {
    // The user has to confirm it.
    needsTick: boolean;
    // This app would not allow the value.
    unusual: boolean;
}

// What would be sent
export type WriteWork =
    | { before: Settings | null; kind: 'blind'; settings: Settings }
    | { kind: 'plan'; plan: WritePlan };

export interface WriteForm {
    // Only a file has these two: calibration and CAN bus settings that are
    // different, and are only written when the user wants that
    calibration: string;
    can: string;
    cannot: CannotWrite | null;
    // For everything that isn't about one setting
    checks: { id: WriteCheck; text: string }[];
    count: string;
    // All settings of an own backup, which nobody has to check one by one
    isLong: boolean;
    // What was ticked is only for this. It is different for other settings.
    key: string;
    // The controller that the settings are from, when that is all that is known
    source: string;
    tabs: { id: string; label: string; rows: WriteFormRow[] }[];
    // Everything that has to be ticked, "check:<id>" and "field:<name>"
    ticks: string[];
    // Data without a known meaning is different, and isn't written.
    unknownStays: boolean;
    work: WriteWork | null;
}

export interface WriteChoices {
    // Without reading first
    blind: boolean;
    // The ones that the controller has now and that forbid writing
    faults: readonly number[];
    // What is on the screen was in a controller that this device wrote to.
    isBackup: boolean;
    // It isn't known which controller is connected.
    isWhich: boolean;
    // What is known about this controller from earlier writes
    known: ControllerRecord | null;
    withCalibration: boolean;
    withCan: boolean;
}

const emptyForm = (cannot: CannotWrite): WriteForm => ({
    calibration: '',
    can: '',
    cannot,
    checks: [],
    count: '',
    isLong: false,
    key: '',
    source: '',
    tabs: [],
    ticks: [],
    unknownStays: false,
    work: null,
});

// "from" is null when it isn't known what the controller has.
const fillForm = (
    from: Settings | null,
    to: Settings,
    count: number,
    checks: WriteForm['checks'],
    work: WriteWork,
    temperatureUnit: TemperatureUnit,
    text: GetText
): WriteForm => {
    const unusual = unusualFields(to);
    const shown = from
        ? showChanges(
              { current: to, entries: {}, original: from },
              temperatureUnit,
              text
          )
        : showAllValues(to, temperatureUnit, text);
    const tabs = shown.map((tab) => ({
        ...tab,
        rows: tab.rows.map((row) => {
            const isUnusual = unusual.includes(row.id);

            return {
                ...row,
                needsTick: isUnusual || !!row.risk,
                unusual: isUnusual,
            };
        }),
    }));
    const rows = tabs.flatMap((x) => x.rows);

    // Never write what the user can't see. It can only be a mistake in this app.
    if (from && rows.length !== count) {
        throw new Error('REV_4730 A setting is not on any tab');
    }

    return {
        ...emptyForm('noChanges'),
        cannot: null,
        checks,
        count: from
            ? countText(rows.length, text)
            : text('write.values', { count: rows.length }),
        key: JSON.stringify(work),
        tabs,
        ticks: [
            ...rows.filter((x) => x.needsTick).map((x) => `field:${x.id}`),
            ...checks.map((x) => `check:${x.id}`),
        ],
        work,
    };
};

export const writeForm = (
    state: SettingsState,
    {
        blind,
        faults,
        isBackup,
        isWhich,
        known,
        withCalibration,
        withCan,
    }: WriteChoices,
    temperatureUnit: TemperatureUnit,
    text: GetText
): WriteForm => {
    const check = (id: WriteCheck, isNeeded = true, values = {}) =>
        isNeeded ? [{ id, text: text(`write.check.${id}`, values) }] : [];

    // Going back to another function than before is easy to miss, and can turn off
    // a brake or the side stand.
    const oldFunction = (from: Settings, to: Settings) => {
        const ports = learningPorts(from).flatMap((x) => {
            const old = known?.portsBefore[x];
            const now = readField(to, fields[x]);
            const show = (value: number) => optionText(x, value, text);

            return old === undefined ||
                learningPorts(to).includes(x) ||
                now === old
                ? []
                : [
                      text('write.oldFunction', {
                          new: show(now),
                          old: show(old),
                          port: showFieldNames([x], text),
                      }),
                  ];
        });

        return check('oldFunction', ports.length > 0, {
            ports: ports.join(' '),
        });
    };

    // Something was reported as wrong, and nothing in the list of changes would
    // show that the file has the same. Not when that is only the way back.
    const sameInFile = (plan: WritePlan) => {
        const { before } = plan;

        if (!known) {
            return [];
        }

        const taken = takenFromFile(known.wanted, before, plan);
        const other = known.base && differences(known.base, before);
        const open = {
            bytes: taken.bytes.filter((x) => !other || other.bytes.includes(x)),
            fields: taken.fields.filter(
                (x) => !other || other.fields.includes(x)
            ),
        };

        return check('sameInFile', open.bytes.length + open.fields.length > 0, {
            values: showDeviations(
                { ...known, now: before },
                open,
                temperatureUnit,
                text
            ).join(' '),
        });
    };

    if (isWhich) {
        return emptyForm('which');
    }

    if (blind) {
        const { before, cannot, otherVersion, settings, unknownStays } =
            prepareBlindWrite(state, isBackup);

        if (!settings) {
            return emptyForm(cannot!);
        }

        const form = fillForm(
            before,
            settings,
            before ? changedFields(before, settings).length : 0,
            [
                ...check(isBackup ? 'unknownBackup' : 'unknown', !before),
                ...check('sameController'),
                ...check('otherVersion', otherVersion),
                ...check('backup'),
                ...check(
                    'canSetting',
                    before?.[CAN_BYTE] !== settings[CAN_BYTE],
                    {
                        from: before
                            ? canText(before, text)
                            : text('controller.unknownValue'),
                        to: canText(settings, text),
                    }
                ),
                // Without knowing what the controller has, it can be new.
                ...check('canId', selectsCanId(settings)),
                ...check('learning', startsLearning(settings)),
                ...(before ? oldFunction(before, settings) : []),
                ...check('standing'),
            ],
            { before, kind: 'blind', settings },
            temperatureUnit,
            text
        );
        const about = (
            ['model', 'hardwareVersion', 'softwareVersion'] as const
        ).map(
            (x) =>
                `${text(`field.${x}`)}: ${showValue(settings, x, temperatureUnit, text)}`
        );

        return {
            ...form,
            isLong: isBackup && !before,
            source: before ? '' : about.join(', '),
            unknownStays,
        };
    }

    const {
        calibration,
        canDiffers,
        cannot,
        otherVersion,
        plan,
        unknownStays,
    } = prepareWrite(state, { faults, withCalibration, withCan });
    const notes = {
        calibration: showFieldNames(calibration, text),
        can: canDiffers ? canText(state.viewed!.current, text) : '',
        unknownStays,
    };

    if (!plan) {
        return { ...emptyForm(cannot!), ...notes };
    }

    const planned = applyPlan(plan.before, plan);

    return {
        ...fillForm(
            plan.before,
            planned,
            plan.fields.length,
            [
                ...check('fault', faults.length > 0, {
                    faults: faults.map((x) => faultName(x, text)).join(', '),
                }),
                ...check('otherVersion', otherVersion),
                ...check('canSetting', plan.withCan, {
                    from: canText(plan.before, text),
                    to: canText(planned, text),
                }),
                ...check('learning', startsLearning(planned)),
                ...oldFunction(plan.before, planned),
                ...sameInFile(plan),
                ...check('standing'),
            ],
            { kind: 'plan', plan },
            temperatureUnit,
            text
        ),
        ...notes,
    };
};

// Such as "Deceleration rate" or "32 changes"
const whatText = (names: readonly FieldName[] | null, text: GetText) => {
    if (!names) {
        return text('write.everything');
    }

    if (names.length > 2) {
        return countText(names.length, text);
    }

    return names.length
        ? names.map((x) => fieldLabel(x, text)).join(', ')
        : text('write.canSettings');
};

export interface ShownBackup {
    id: number;
    label: string;
}

export const showBackups = (
    records: Backup[],
    text: GetText
): ShownBackup[] => {
    const label = (
        { fields: names, time }: Backup,
        options?: Intl.DateTimeFormatOptions
    ) => {
        const date = new Date(time);

        return text('write.backupLabel', {
            time: `${date.toLocaleDateString()} ${options ? date.toLocaleTimeString([], options) : shortTime(date)}`,
            what: whatText(names, text),
        });
    };
    const backups = records.filter((x) => x.before);
    const labels = backups.map((x) => label(x));

    return backups.map((x, i) => ({
        id: x.id,
        // With the seconds when there are two of them
        label:
            labels.filter((y) => y === labels[i]).length > 1
                ? label(x, { timeStyle: 'medium' })
                : labels[i],
    }));
};

// Which write a question is about
export const showQuestion = ({ write }: ControllerRecord, text: GetText) =>
    text('write.which', {
        time: shortTime(write.time),
        what: whatText(write.fields, text),
    });

// "Battery current limit: still 120 A. It should be 140 A."
const showDeviations = (
    { base, now, wanted }: ControllerRecord,
    { bytes, fields: names }: Differences,
    temperatureUnit: TemperatureUnit,
    text: GetText
) => {
    const unknown = bytes.filter((x) => x !== CAN_BYTE);

    return [
        ...names.slice(0, MAX_VALUES).map((x) => {
            const value = (settings: Settings) =>
                showValue(settings, x, temperatureUnit, text);
            const isOld = base && !changedFields(base, now!).includes(x);

            return text(isOld ? 'write.stillOld' : 'write.isOther', {
                field: fieldLabel(x, text),
                now: value(now!),
                wanted: value(wanted),
            });
        }),
        ...(names.length > MAX_VALUES
            ? [
                  text('write.alsoOther', {
                      fields: showFieldNames(names.slice(MAX_VALUES), text),
                  }),
              ]
            : []),
        ...(bytes.includes(CAN_BYTE)
            ? [
                  text('write.canOther', {
                      now: canText(now!, text),
                      wanted: canText(wanted, text),
                  }),
              ]
            : []),
        ...(unknown.length
            ? [text('write.otherBytes', { bytes: unknown.join(', ') })]
            : []),
    ];
};

// What is known about a controller
export interface WriteOutcome {
    // The user can go on with what the controller has instead.
    canAccept: boolean;
    // The user can say that it was turned off and on.
    canConfirmRestart: boolean;
    details: string[];
    // What should be in it can be opened, and the settings from before.
    hasBase: boolean;
    hasWanted: boolean;
    level: 'ok' | 'problem' | 'warning';
    // What to do now, in this order
    steps: string[];
    title: string;
    // What isn't as it should be. It is also in the details.
    values: string[];
}

// More of them would hide the rest.
const MAX_VALUES = 8;

export const writeOutcome = (
    {
        contact,
        failure,
        isStored,
        record,
    }: Pick<WriteState, 'contact' | 'failure' | 'isStored' | 'record'>,
    temperatureUnit: TemperatureUnit,
    text: GetText
): WriteOutcome | null => {
    if (!record) {
        return null;
    }

    const { accepted, base, fault, isRestarted, now, wanted } = record;
    const { confirmed, fields: names, pages } = record.write;
    const verdict = writeVerdict(record);
    const time = shortTime(record.write.time);
    const list = (...ids: (string | false)[]) =>
        ids.filter((x) => x !== false).map((x) => text(x));
    const what = whatText(names, text);
    const written = text('write.written', { time, what });
    const different = deviations(record);
    const values = showDeviations(record, different, temperatureUnit, text);
    const kept = [
        ...(accepted.fields.length
            ? [showFieldNames(accepted.fields, text)]
            : []),
        ...(accepted.bytes.includes(CAN_BYTE)
            ? [text('write.canSettings')]
            : []),
        ...(accepted.bytes.some((x) => x !== CAN_BYTE)
            ? [text('write.unknownData')]
            : []),
    ].join(', ');
    const acceptedText = kept
        ? [text('write.accepted.details', { fields: kept })]
        : [];
    // What was to be changed, and has the new value
    const count = names?.filter((x) => !different.fields.includes(x)).length;
    const learning = isLearning(record);
    const setPortBack = text('write.step.learningPort', {
        ports: learningPorts(wanted)
            .map((x) => {
                const old = record.portsBefore[x];
                const port = showFieldNames([x], text);

                return old === undefined
                    ? port
                    : `${port}: ${optionText(x, old, text)}`;
            })
            .join(', '),
    });
    const mayMoveCanId =
        selectsCanId(wanted) || !base || base[CAN_BYTE] !== wanted[CAN_BYTE];
    // It is no way back when it is there already.
    const hasBase =
        !!base &&
        !isSameSettings(base, wanted) &&
        (record.isUnread || !now || !isSameSettings(base, now));
    // The page for writing can't change anything else after reading.
    const canWriteAgain =
        different.fields.length > 0 || different.bytes.includes(CAN_BYTE);
    const outcome = ((): Pick<WriteOutcome, 'details' | 'level' | 'steps'> => {
        switch (verdict) {
            case 'stored':
                return {
                    details: [
                        written,
                        ...list('write.stored.details'),
                        ...acceptedText,
                        ...list(!confirmed && 'write.notConfirmed'),
                    ],
                    level: learning ? 'warning' : 'ok',
                    steps: learning
                        ? [
                              ...list(
                                  'write.step.learning',
                                  'write.step.learningRestart'
                              ),
                              setPortBack,
                          ]
                        : list(
                              'write.step.restartToUse',
                              'write.step.checkAgain',
                              mayMoveCanId && 'write.step.canId',
                              'write.step.test'
                          ),
                };
            case 'kept':
                return {
                    details: [
                        written,
                        text('write.kept.details', {
                            time: shortTime(record.readTime),
                        }),
                        ...acceptedText,
                    ],
                    level: learning ? 'warning' : 'ok',
                    steps: learning
                        ? [text('write.step.learning'), setPortBack]
                        : list('write.step.wasOff', 'write.step.testAndUse'),
                };
            case 'learned':
                return {
                    details: [
                        written,
                        text('write.learned.details', {
                            values: record.learned
                                .map(
                                    (x) =>
                                        `${fieldLabel(x, text)}: ${showValue(now!, x, temperatureUnit, text)}`
                                )
                                .join(', '),
                        }),
                        ...acceptedText,
                    ],
                    level: 'warning',
                    steps: [text('write.step.learning'), setPortBack],
                };
            case 'old':
                return {
                    details: [
                        written,
                        text(
                            isRestarted ? 'write.old.kept' : 'write.old.details'
                        ),
                        ...(pages === PAGES ? list('write.old.refused') : []),
                    ],
                    level: 'warning',
                    steps: list(
                        learning && 'write.step.learning',
                        !isRestarted && 'write.step.restart',
                        !isRestarted && 'write.step.checkOld',
                        isRestarted && 'write.step.oldAgain'
                    ),
                };
            case 'unchecked':
                return {
                    details: [
                        written,
                        ...list('write.stored.details'),
                        ...acceptedText,
                        text('write.noMemoryState'),
                    ],
                    level: 'warning',
                    steps: list(
                        learning && 'write.step.learning',
                        'write.step.restart',
                        'write.step.checkAgain'
                    ),
                };
            case 'memory':
                return {
                    details: [
                        written,
                        ...list('write.memoryFault'),
                        ...acceptedText,
                    ],
                    level: 'problem',
                    steps: list(
                        'write.step.doNotDrive',
                        learning && 'write.step.learning',
                        'write.step.restart',
                        'write.step.checkAgain',
                        'write.step.memoryStays'
                    ),
                };
            case 'other':
                return {
                    details: [written, ...list('write.other.details')],
                    level: 'problem',
                    steps: list(
                        'write.step.doNotDrive',
                        learning && 'write.step.learning',
                        'write.step.sameController'
                    ),
                };
            case 'partly':
                return {
                    details: [
                        written,
                        ...(names && count! < names.length
                            ? [
                                  text('write.count', {
                                      count: count!,
                                      total: names.length,
                                  }),
                              ]
                            : []),
                        ...values,
                        ...list(
                            fault === true && 'write.memoryFault',
                            fault === null && 'write.noMemoryState'
                        ),
                    ],
                    level: 'problem',
                    steps: list(
                        'write.step.doNotDrive',
                        learning && 'write.step.learning',
                        canWriteAgain && 'write.step.writeAgain',
                        canAccept(record) && 'write.step.accept',
                        hasBase && 'write.step.restore',
                        !base && 'write.step.noBackup'
                    ),
                };
            case 'unknown': {
                // Everything was sent to a controller that didn't answer before.
                const isBlind = !names && pages === PAGES;

                return {
                    details: [
                        ...(failure?.id === 'interrupted'
                            ? [failure.text]
                            : []),
                        text('write.started', { time, what }),
                        text(
                            isBlind
                                ? 'write.unknown.blind'
                                : 'write.unknown.details'
                        ),
                        text('write.pages', { count: pages, total: PAGES }),
                    ],
                    level: 'problem',
                    steps: isBlind
                        ? list(
                              'write.step.doNotDrive',
                              learning && 'write.step.learning',
                              'write.step.blindRestart',
                              'write.step.compare',
                              'write.step.blindHelp'
                          )
                        : list(
                              'write.step.doNotDrive',
                              learning && 'write.step.learning',
                              'write.step.keepOn',
                              'write.step.connect',
                              'write.step.compare',
                              'write.step.power',
                              'write.step.blind'
                          ),
                };
            }
        }
    })();
    // The settings from before would undo what was learned, and the others would
    // start it again. For another controller, they are wrong.
    const isOther = isAnother(contact, record);
    const canOpen =
        !isOther &&
        verdict !== 'other' &&
        !(learning && outcome.level !== 'problem');
    const result: WriteOutcome = {
        ...outcome,
        // Everything that is written now would go to another one.
        ...(isOther && outcome.level === 'problem'
            ? {
                  steps: list(
                      'write.step.doNotDrive',
                      learning && 'write.step.learning',
                      'write.step.connectThat'
                  ),
              }
            : {}),
        canAccept: canAccept(record) && !isOther,
        // Self-learning only counts after a restart, so it is asked for that, too.
        canConfirmRestart: ['compare', 'compareOld', 'learning'].includes(
            writeTask(record) ?? ''
        ),
        hasBase: hasBase && canOpen,
        hasWanted: canOpen && ['old', 'partly', 'unknown'].includes(verdict),
        title: text(`write.verdict.${verdict}`),
        values,
    };
    const details = isStored
        ? result.details
        : [text('write.notStored'), ...result.details];

    // Nothing is green next to something that went wrong now.
    return result.level === 'ok' && (failure || !isStored)
        ? {
              ...result,
              details: [
                  ...details,
                  ...(failure
                      ? [
                            text('write.earlier.details', {
                                time: shortTime(record.readTime),
                            }),
                        ]
                      : []),
              ],
              level: 'warning',
              title: failure ? text('write.earlier', { time }) : result.title,
          }
        : { ...result, details };
};
