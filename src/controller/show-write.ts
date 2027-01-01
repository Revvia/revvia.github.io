import { CAN_BYTE, canText, hasVersions, VERSIONS } from './can-setting';
import { changedFields, readField, Settings } from './field-values';
import { Edited, editedFields } from './edits';
import {
    countText,
    optionText,
    showAllValues,
    showChanges,
    ShownChange,
    showFieldNames,
    showValue,
} from './show-fields';
import {
    applyPlan,
    Differences,
    differences,
    isFactoryWrite,
    isLocked,
    isSameSettings,
    MEMORY_FAULT,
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
    WriteOptions,
    WriteSource,
} from './write-plan';
import { FieldName, fields } from '../fields';
import { dayTime } from './time-text';
import { longTime, shortTime, showDate } from '../i18n/format';
import { GetText } from '../i18n/fill-text';
import { faultName } from './show';
import { limitRisks } from './risks';
import { changesText, showDeviations, whatText } from './show-outcome';
import { ControllerRecord, takenFromFile } from './write-state';
import { SettingsState } from '../services/settings.service';
import { TemperatureUnit } from './temperature';
import type { Backup } from '../services/write-store';

// Turns a write that is possible into the texts of the page for writing. What
// happened to one is in show-outcome.ts. Everything here is a pure function.

// What the user has to confirm. The language file has "write.check.<id>".
export type WriteCheck =
    | 'backup'
    | 'canId'
    | 'canSetting'
    | 'fault'
    | 'learning'
    | 'oldFunction'
    | 'otherModel'
    // The same, and the number isn't written.
    | 'otherModelStays'
    | 'otherVersion'
    // The same, and the numbers aren't written.
    | 'otherVersionStays'
    | 'sameController'
    | 'sameInFile'
    // It isn't known what changes. For settings from somewhere else
    | 'unknown'
    // The same, for settings that a controller had before
    | 'unknownBackup'
    // Nobody can tell if the file is for this model.
    | 'unknownModel'
    // Data without a known meaning goes back to what it was.
    | 'unknownData';

export interface WriteFormRow extends ShownChange {
    // It is a change of the user, when it isn't known what the controller has.
    edited: string;
    // The user has to confirm it.
    needsTick: boolean;
    // This app would not allow the value.
    unusual: boolean;
}

// What would be sent
export type WriteWork =
    | { kind: 'blind'; settings: Settings }
    | { kind: 'plan'; left: Differences; plan: WritePlan };

export interface WriteForm {
    // Only settings that were opened have these two: a question about calibration
    // and one about CAN bus settings that are different, which can be left out
    calibration: string;
    can: string;
    cannot: CannotWrite | null;
    // For everything that isn't about one setting
    checks: { id: WriteCheck; text: string }[];
    count: string;
    // What is sent may start the factory mode, because of these values. The user
    // has to confirm exactly these settings.
    factory: { settings: Settings; values: string } | null;
    // All settings of a backup, which nobody has to check one by one
    isLong: boolean;
    // What was ticked is only for this. It is different for other settings.
    key: string;
    // Where settings that were opened are from
    origin: string;
    // The controller that the settings are from, when that is all that is known
    source: string;
    tabs: { id: string; label: string; rows: WriteFormRow[] }[];
    // Everything that has to be ticked, "check:<id>" and "field:<name>"
    ticks: string[];
    // Data without a known meaning is different, and isn't written.
    unknownStays: boolean;
    withCalibration: boolean;
    withCan: boolean;
    work: WriteWork | null;
}

export interface WriteChoices extends WriteOptions {
    // Without reading first
    blind: boolean;
    // The user was asked about this change when it was made.
    isConfirmed?: (from: Settings, to: Settings, name: FieldName) => boolean;
    // It isn't known which controller is connected.
    isWhich: boolean;
    source: WriteSource;
}

const showValues = (
    settings: Settings,
    names: FieldName[],
    temperatureUnit: TemperatureUnit,
    text: GetText
) =>
    names
        .map((x) =>
            text('write.valueNow', {
                field: text(`field.${x}`),
                value: showValue(settings, x, temperatureUnit, text),
            })
        )
        .join(', ');

const emptyForm = (cannot: CannotWrite): WriteForm => ({
    calibration: '',
    can: '',
    cannot,
    checks: [],
    count: '',
    factory: null,
    isLong: false,
    key: '',
    origin: '',
    source: '',
    tabs: [],
    ticks: [],
    unknownStays: false,
    withCalibration: false,
    withCan: false,
    work: null,
});

// Nobody reads a long list where most is marked and the same is said ten times. So
// what is marked comes first, and each text about risks is there once. A setting
// that has to be ticked keeps its own.
const markedFirst = (tabs: WriteForm['tabs'], text: GetText) => {
    const said = new Set<string>();
    const isMarked = (x: WriteFormRow) => !!(x.risk || x.needsTick || x.edited);
    const part = (matches: (x: WriteFormRow) => boolean, end = '') =>
        tabs
            .map((x) => ({
                ...x,
                id: `${x.id}${end}`,
                rows: x.rows.filter(matches),
            }))
            .filter((x) => x.rows.length);
    const sayOnce = (row: WriteFormRow) => {
        const risks = row.risk.split('\n\n');
        const isWhole = row.needsTick || !!row.edited;
        const shown = risks.filter((x) => isWhole || !said.has(x));
        risks.forEach((x) => said.add(x));

        return {
            ...row,
            risk: [
                ...shown,
                ...(shown.length < risks.length
                    ? [text('write.riskAbove')]
                    : []),
            ].join('\n\n'),
        };
    };

    return [
        ...part(isMarked).map((x) => ({ ...x, rows: x.rows.map(sayOnce) })),
        ...part((x) => !isMarked(x), '-others'),
    ];
};

// "from" is null when it isn't known what the controller has. Then "edited" has the
// changes of the user.
const fillForm = (
    from: Settings | null,
    edited: Edited,
    to: Settings,
    count: number,
    checks: WriteForm['checks'],
    work: WriteWork,
    temperatureUnit: TemperatureUnit,
    text: GetText,
    isConfirmed: WriteChoices['isConfirmed'] = () => false
): WriteForm => {
    const unusual = unusualFields(to);
    const own = from ? [] : editedFields(edited);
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
            // The versions can't be chosen, and only go back. They have a box.
            const isUnusual =
                unusual.includes(row.id) && !fields[row.id].readOnly;

            return {
                ...row,
                edited: own.includes(row.id)
                    ? text('write.edited', {
                          value: showValue(
                              edited.original,
                              row.id,
                              temperatureUnit,
                              text
                          ),
                      })
                    : '',
                // Without knowing what changes, most values are the usual ones.
                needsTick:
                    isUnusual ||
                    (from
                        ? !!row.risk && !isConfirmed(from, to, row.id)
                        : limitRisks(to, row.id).length > 0),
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
        count: countText(rows.length, text),
        factory: isFactoryWrite(to)
            ? {
                  settings: to,
                  values: showValues(
                      to,
                      isLocked(to) ? ['brand'] : ['underVoltage'],
                      temperatureUnit,
                      text
                  ),
              }
            : null,
        key: JSON.stringify(work),
        tabs: from ? tabs : markedFirst(tabs, text),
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
        isConfirmed,
        isWhich,
        source,
        withCalibration,
        withCan,
    }: WriteChoices,
    temperatureUnit: TemperatureUnit,
    text: GetText
): WriteForm => {
    const { known, origin } = source;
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

    const model = (from: Settings, to: Settings) => ({
        now: showValue(from, 'model', temperatureUnit, text),
        other: showValue(to, 'model', temperatureUnit, text),
    });

    if (blind) {
        const {
            before,
            cannot,
            now: from,
            otherModel,
            otherVersion,
            settings,
            unknownDiffers,
            unknownStays,
        } = prepareBlindWrite(state, source);

        if (!settings) {
            return emptyForm(cannot!);
        }

        // Read by this device, but maybe from another controller
        const isBackup = origin !== 'file' || state.view !== 'file';
        const isOwn = origin === 'backup' || origin === 'wanted';
        const edited = state.viewed!;
        const form = fillForm(
            from,
            edited,
            settings,
            from ? changedFields(from, settings).length : 0,
            [
                ...check(isBackup ? 'unknownBackup' : 'unknown', !from),
                ...check('sameController', origin !== 'backup'),
                ...(before
                    ? check('otherModel', otherModel, model(before, settings))
                    : []),
                ...check('otherVersion', otherVersion),
                ...check('unknownData', unknownDiffers),
                ...check('backup'),
                ...check(
                    'canSetting',
                    // Also when an adapter made up the old one. It is written.
                    !from || from[CAN_BYTE] !== settings[CAN_BYTE],
                    {
                        from: from
                            ? canText(from, text)
                            : text('controller.unknownValue'),
                        to: canText(settings, text),
                    }
                ),
                // Without knowing what the controller has, it can be new.
                ...check('canId', selectsCanId(settings)),
                ...check('learning', startsLearning(settings)),
                ...(before ? oldFunction(before, settings) : []),
            ],
            { kind: 'blind', settings },
            temperatureUnit,
            text
        );
        const ownCount = from ? 0 : editedFields(edited).length;

        return {
            ...form,
            count: from
                ? text('write.allKnown', {
                      changes: form.count,
                      time: dayTime(known!.readTime),
                  })
                : text(
                      ownCount ? 'write.allUnknownEdited' : 'write.allUnknown',
                      { changes: countText(ownCount, text) }
                  ),
            isLong: isBackup && !from,
            origin: isOwn
                ? ''
                : text(
                      isBackup
                          ? 'write.blindOrigin.backup'
                          : 'write.blindOrigin.file'
                  ),
            source: from
                ? ''
                : showValues(
                      settings,
                      ['model', ...(hasVersions(settings) ? VERSIONS : [])],
                      temperatureUnit,
                      text
                  ),
            unknownStays,
        };
    }

    const {
        calibration,
        canDiffers,
        cannot,
        left,
        otherModel,
        otherVersion,
        plan,
        unknownModel,
        unknownStays,
        ...included
    } = prepareWrite(state, source, { faults, withCalibration, withCan });
    const notes = {
        calibration: calibration.length
            ? text(
                  origin === 'backup'
                      ? 'write.calibrationBack'
                      : 'write.calibration',
                  { fields: showFieldNames(calibration, text) }
              )
            : '',
        can: canDiffers
            ? text('write.can', { can: canText(state.viewed!.current, text) })
            : '',
        // Not when there is nothing that the user could write
        origin:
            state.view === 'file' && (plan || calibration.length || canDiffers)
                ? text(`write.origin.${origin}`)
                : '',
        unknownStays,
        ...included,
    };

    if (!plan) {
        return { ...emptyForm(cannot!), ...notes };
    }

    const planned = applyPlan(plan.before, plan);
    // The last write is the reason for this one, until a restart.
    const isExpected =
        !!known?.fault && !known.isRestarted && !known.faultStays;
    const unexpected = faults.filter((x) => x !== MEMORY_FAULT || !isExpected);
    const versionStays = left.fields.some((x) => VERSIONS.includes(x));

    return {
        ...fillForm(
            plan.before,
            state.viewed!,
            planned,
            plan.fields.length,
            [
                ...check('fault', unexpected.length > 0, {
                    faults: unexpected
                        .map((x) => faultName(x, text))
                        .join(', '),
                }),
                ...check(
                    'otherModelStays',
                    otherModel,
                    model(plan.before, plan.desired)
                ),
                ...check('unknownModel', unknownModel),
                ...check('otherVersion', otherVersion && !versionStays),
                ...check('otherVersionStays', versionStays, {
                    now: showValues(
                        plan.before,
                        VERSIONS,
                        temperatureUnit,
                        text
                    ),
                    other: showValues(
                        plan.desired,
                        VERSIONS,
                        temperatureUnit,
                        text
                    ),
                }),
                ...check(
                    'unknownData',
                    plan.bytes.some((x) => x !== CAN_BYTE)
                ),
                ...check('canSetting', plan.bytes.includes(CAN_BYTE), {
                    from: canText(plan.before, text),
                    to: canText(planned, text),
                }),
                ...check('learning', startsLearning(planned)),
                ...oldFunction(plan.before, planned),
                ...sameInFile(plan),
            ],
            { kind: 'plan', left, plan },
            temperatureUnit,
            text,
            isConfirmed
        ),
        ...notes,
    };
};

export interface ShownBackup {
    id: number;
    label: string;
}

export const showBackups = (
    records: Backup[],
    temperatureUnit: TemperatureUnit,
    text: GetText
): ShownBackup[] => {
    const label = (backup: Backup, showTime = shortTime) =>
        text('write.backupLabel', {
            time: `${showDate(backup.time)} ${showTime(backup.time)}`,
            what: changesText(backup, temperatureUnit, text),
        });
    const backups = records.filter((x) => x.before);
    const labels = backups.map((x) => label(x));

    return backups.map((x, i) => ({
        id: x.id,
        // With the seconds when there are two of them
        label:
            labels.filter((y) => y === labels[i]).length > 1
                ? label(x, longTime)
                : labels[i],
    }));
};

// Which write a question is about. A silent controller can't be compared, so it
// doesn't matter if it was off. "now" is what it has, when that is known.
export const showQuestion = (
    { isUnread, now: last, readTime, write }: ControllerRecord,
    isSilent: boolean,
    now: Settings | null,
    text: GetText
) => {
    const values = {
        since: dayTime(isUnread ? write.time : readTime),
        time: dayTime(write.time),
        what: whatText(write.fields, text),
    };
    const question = text(
        isSilent ? 'write.whichSilent' : 'write.which',
        values
    );

    return now && last && !isUnread && !isSameSettings(last, now)
        ? `${text('write.whichDifferent', values)} ${question}`
        : question;
};
