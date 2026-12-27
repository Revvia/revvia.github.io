import { CAN_BYTE, canText } from './can-setting';
import { changedFields, Settings } from './field-values';
import {
    countText,
    fieldLabel,
    showAllValues,
    showChanges,
    ShownChange,
    showFieldNames,
    showValue,
} from './show-fields';
import { applyPlan, WritePlan } from './write-order';
import {
    CannotWrite,
    learningPorts,
    prepareBlindWrite,
    prepareWrite,
    selectsCanId,
    startsLearning,
    unusualFields,
} from './write-plan';
import { FieldName } from '../fields';
import { GetText } from '../i18n/fill-text';
import { faultName } from './show';
import { PAGES } from './protocol';
import { refusedFields, resultOf, writeVerdict } from './write-verdict';
import { SettingsState } from '../services/settings.service';
import { shortTime } from './time-text';
import { TemperatureUnit } from './temperature';
import type { WriteRecord } from '../services/write-journal';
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
    | 'otherVersion'
    | 'sameController'
    | 'standing'
    | 'unknown';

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
    // What was ticked is only for this. It is different for other settings.
    key: string;
    // The controller that the settings are from, when that is all that is known
    source: string;
    tabs: { id: string; label: string; rows: WriteFormRow[] }[];
    // Everything that has to be ticked, "check:<id>" and "field:<name>"
    ticks: string[];
    work: WriteWork | null;
}

export interface WriteChoices {
    // Without reading first
    blind: boolean;
    // The ones that the controller has now and that forbid writing
    faults: readonly number[];
    withCalibration: boolean;
    withCan: boolean;
}

const emptyForm = (
    cannot: CannotWrite,
    calibration = '',
    can = ''
): WriteForm => ({
    calibration,
    can,
    cannot,
    checks: [],
    count: '',
    key: '',
    source: '',
    tabs: [],
    ticks: [],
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
    { blind, faults, withCalibration, withCan }: WriteChoices,
    temperatureUnit: TemperatureUnit,
    text: GetText
): WriteForm => {
    const check = (id: WriteCheck, isNeeded = true, values = {}) =>
        isNeeded ? [{ id, text: text(`write.check.${id}`, values) }] : [];

    if (blind) {
        const { before, cannot, otherVersion, settings } =
            prepareBlindWrite(state);

        if (!settings) {
            return emptyForm(cannot!);
        }

        const form = fillForm(
            before,
            settings,
            before ? changedFields(before, settings).length : 0,
            [
                ...check('unknown', !before),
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

        return { ...form, source: before ? '' : about.join(', ') };
    }

    const { calibration, canDiffers, cannot, otherVersion, plan } =
        prepareWrite(state, { faults, withCalibration, withCan });
    const names = showFieldNames(calibration, text);
    const can = canDiffers ? canText(state.viewed!.current, text) : '';

    if (!plan) {
        return emptyForm(cannot!, names, can);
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
                ...check('standing'),
            ],
            { kind: 'plan', plan },
            temperatureUnit,
            text
        ),
        calibration: names,
        can,
    };
};

// Such as "Deceleration rate" or "32 changes"
const whatText = ({ before, fields, sent }: WriteRecord, text: GetText) => {
    const names =
        fields ?? (before ? changedFields(before, sent) : ([] as FieldName[]));

    if (names.length > 2) {
        return countText(names.length, text);
    }

    if (names.length) {
        return names.map((x) => fieldLabel(x, text)).join(', ');
    }

    return text(fields ? 'write.canSettings' : 'write.everything');
};

export interface ShownBackup {
    id: number;
    label: string;
}

export const showBackups = (
    records: WriteRecord[],
    text: GetText
): ShownBackup[] => {
    const label = (
        record: WriteRecord,
        options?: Intl.DateTimeFormatOptions
    ) => {
        const date = new Date(record.time);

        return text('write.backupLabel', {
            time: `${date.toLocaleDateString()} ${options ? date.toLocaleTimeString([], options) : shortTime(date)}`,
            what: whatText(record, text),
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

// What is known about the last write
export interface WriteOutcome {
    // The user can go on with what the controller has instead.
    canAccept: boolean;
    details: string[];
    level: 'ok' | 'problem' | 'warning';
    // What to do now, in this order
    steps: string[];
    title: string;
}

// More of them would hide the rest.
const MAX_VALUES = 8;

export const writeOutcome = (
    { failure, record }: Pick<WriteState, 'failure' | 'record'>,
    temperatureUnit: TemperatureUnit,
    text: GetText
): WriteOutcome | null => {
    if (!record) {
        return null;
    }

    const { before, check, confirmed, fields, pages, sent } = record;
    const verdict = writeVerdict(record);
    const time = shortTime(record.time);
    const list = (...ids: (string | false)[]) =>
        ids.filter((x) => x !== false).map((x) => text(x));
    const refused = refusedFields(record);
    const what = whatText(record, text);
    const written = text('write.written', { time, what });

    // Everything that was sent is there.
    const isThere = record.accepted.length
        ? text('write.accepted.details', {
              fields: showFieldNames(record.accepted, text),
          })
        : text('write.stored.details');

    // "Battery current limit is still 120 A. Sent was 140 A."
    const values = (names: FieldName[]) => [
        ...names.slice(0, MAX_VALUES).map((x) => {
            const value = (settings: Settings) =>
                showValue(settings, x, temperatureUnit, text);
            const isOld =
                before && !changedFields(before, check!.now).includes(x);

            return text(isOld ? 'write.stillOld' : 'write.isOther', {
                field: fieldLabel(x, text),
                now: value(check!.now),
                sent: value(sent),
            });
        }),
        ...(names.length > MAX_VALUES
            ? [
                  text('write.alsoOther', {
                      fields: showFieldNames(names.slice(MAX_VALUES), text),
                  }),
              ]
            : []),
    ];
    const differences = () => {
        const { missing, otherBytes, unexpected } = resultOf(record)!;
        const unknown = otherBytes.filter((x) => x !== CAN_BYTE);

        return [
            ...(fields && missing.length
                ? [
                      text('write.count', {
                          count: fields.length - missing.length,
                          total: fields.length,
                      }),
                  ]
                : []),
            ...values(missing),
            ...(unexpected.length ? list('write.unexpected') : []),
            ...values(unexpected),
            ...(otherBytes.includes(CAN_BYTE)
                ? [
                      text('write.canOther', {
                          now: canText(check!.now, text),
                          sent: canText(sent, text),
                      }),
                  ]
                : []),
            ...(unknown.length
                ? [text('write.otherBytes', { bytes: unknown.join(', ') })]
                : []),
            ...(check!.memoryFault ? list('write.memoryFault') : []),
            ...(check!.memoryFault === null ? list('write.noMemoryState') : []),
        ];
    };

    // The old functions of the ports that are set to self-learning
    const ports = learningPorts(sent);
    // What it has now counts too, such as when the old settings had it already.
    const isLearning =
        (verdict !== 'old' && ports.length > 0) ||
        (!!check && startsLearning(check.now));
    const setPortBack = text('write.step.learningPort', {
        ports: ports
            .map((x) => {
                const old =
                    before && showValue(before, x, temperatureUnit, text);

                return old && !startsLearning(before)
                    ? `${showFieldNames([x], text)}: ${old}`
                    : showFieldNames([x], text);
            })
            .join(', '),
    });
    const mayMoveCanId =
        selectsCanId(sent) ||
        (!!before && before[CAN_BYTE] !== sent[CAN_BYTE]) ||
        !before;
    const restore = before ? 'write.step.restore' : 'write.step.noBackup';
    const outcome = ((): Omit<WriteOutcome, 'canAccept' | 'title'> => {
        switch (verdict) {
            case 'stored':
                return {
                    details: [
                        written,
                        isThere,
                        ...list(!confirmed && 'write.notConfirmed'),
                    ],
                    level: isLearning ? 'warning' : 'ok',
                    steps: isLearning
                        ? [
                              ...list(
                                  'write.step.learning',
                                  'write.step.learningRestart'
                              ),
                              setPortBack,
                          ]
                        : list(
                              'write.step.restart',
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
                            time: shortTime(check!.time),
                        }),
                        ...(record.accepted.length
                            ? [
                                  text('write.accepted.kept', {
                                      fields: showFieldNames(
                                          record.accepted,
                                          text
                                      ),
                                  }),
                              ]
                            : []),
                    ],
                    level: isLearning ? 'warning' : 'ok',
                    steps: isLearning
                        ? [text('write.step.learning'), setPortBack]
                        : list('write.step.wasOff', 'write.step.testAndUse'),
                };
            case 'learned':
                return {
                    details: [
                        written,
                        text('write.learned.details'),
                        ...values(changedFields(sent, check!.now)),
                    ],
                    level: 'warning',
                    steps: [text('write.step.learning'), setPortBack],
                };
            case 'old':
                return {
                    details: [
                        written,
                        text(
                            check!.isKept
                                ? 'write.old.kept'
                                : 'write.old.details'
                        ),
                        ...(pages === PAGES ? list('write.old.refused') : []),
                    ],
                    level: 'warning',
                    steps: list(
                        isLearning && 'write.step.learning',
                        !check!.isKept && 'write.step.restart',
                        !check!.isKept && 'write.step.checkOld',
                        'write.step.oldAgain'
                    ),
                };
            case 'unchecked':
                return {
                    details: [written, isThere, text('write.noMemoryState')],
                    level: 'warning',
                    steps: list(
                        isLearning && 'write.step.learning',
                        'write.step.restart',
                        'write.step.checkAgain'
                    ),
                };
            case 'memory':
                return {
                    details: [written, ...list('write.memoryFault')],
                    level: 'problem',
                    steps: list(
                        'write.step.doNotDrive',
                        isLearning && 'write.step.learning',
                        'write.step.restart',
                        'write.step.checkAgain',
                        'write.step.memoryStays'
                    ),
                };
            case 'partly':
                return {
                    details: [written, ...differences()],
                    level: 'problem',
                    steps: list(
                        'write.step.doNotDrive',
                        isLearning && 'write.step.learning',
                        'write.step.writeAgain',
                        refused.length > 0 && 'write.step.accept',
                        restore
                    ),
                };
            case 'other':
                return {
                    details: [
                        written,
                        ...list(
                            'write.other.details',
                            isLearning && 'write.learned.details'
                        ),
                        ...differences(),
                    ],
                    level: 'problem',
                    steps: list(
                        'write.step.doNotDrive',
                        isLearning && 'write.step.learning',
                        'write.step.sameController',
                        restore,
                        'write.step.otherStays'
                    ),
                };
            case 'unknown':
                return {
                    details: [
                        ...(failure?.id === 'interrupted'
                            ? [failure.text]
                            : []),
                        text('write.started', { time, what }),
                        text('write.unknown.details'),
                        text('write.pages', { count: pages, total: PAGES }),
                    ],
                    level: 'problem',
                    steps: list(
                        'write.step.doNotDrive',
                        isLearning && 'write.step.learning',
                        'write.step.keepOn',
                        'write.step.connect',
                        'write.step.compare',
                        'write.step.power',
                        'write.step.blind'
                    ),
                };
        }
    })();

    // Nothing is green next to something that went wrong now.
    if (failure && outcome.level === 'ok') {
        return {
            canAccept: false,
            details: [
                ...outcome.details,
                text('write.earlier.details', { time: shortTime(check!.time) }),
            ],
            level: 'warning',
            steps: outcome.steps,
            title: text('write.earlier', { time }),
        };
    }

    return {
        ...outcome,
        canAccept: refused.length > 0,
        title: text(`write.verdict.${verdict}`),
    };
};
