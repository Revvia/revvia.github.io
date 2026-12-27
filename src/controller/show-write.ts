import { CAN_BYTE, canText } from './can-setting';
import { changedFields, readField, Settings } from './field-values';
import {
    countText,
    optionText,
    showAllValues,
    showChanges,
    ShownChange,
    showFieldNames,
    showValue,
} from './show-fields';
import { applyPlan, Differences, differences, WritePlan } from './write-order';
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
import { fields } from '../fields';
import { dayTime } from './time-text';
import { GetText } from '../i18n/fill-text';
import { faultName } from './show';
import { limitRisks } from './risks';
import { showDeviations, whatText } from './show-outcome';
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
    | 'otherVersion'
    | 'sameController'
    | 'sameInFile'
    | 'standing'
    // It isn't known what changes. For settings from somewhere else
    | 'unknown'
    // The same, for settings that a controller had before
    | 'unknownBackup'
    // Data without a known meaning goes back to what it was.
    | 'unknownData';

export interface WriteFormRow extends ShownChange {
    // The user has to confirm it.
    needsTick: boolean;
    // This app would not allow the value.
    unusual: boolean;
}

// What would be sent
export type WriteWork =
    | { before: Settings | null; kind: 'blind'; settings: Settings }
    | { kind: 'plan'; left: Differences; plan: WritePlan };

export interface WriteForm {
    // Only settings that were opened have these two: calibration and CAN bus
    // settings that are different, which the user can leave out
    calibration: string;
    can: string;
    cannot: CannotWrite | null;
    // For everything that isn't about one setting
    checks: { id: WriteCheck; text: string }[];
    count: string;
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
    // It isn't known which controller is connected.
    isWhich: boolean;
    source: WriteSource;
}

const emptyForm = (cannot: CannotWrite): WriteForm => ({
    calibration: '',
    can: '',
    cannot,
    checks: [],
    count: '',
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
                // Without knowing what changes, most values are the usual ones.
                needsTick:
                    isUnusual ||
                    (from ? !!row.risk : limitRisks(to, row.id).length > 0),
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
    { blind, faults, isWhich, source, withCalibration, withCan }: WriteChoices,
    temperatureUnit: TemperatureUnit,
    text: GetText
): WriteForm => {
    const { known, origin } = source;
    const originText =
        state.view === 'file' ? text(`write.origin.${origin}`) : '';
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
            isCertain,
            otherModel,
            otherVersion,
            settings,
            unknownStays,
        } = prepareBlindWrite(state, source);

        if (!settings) {
            return emptyForm(cannot!);
        }

        // Only then, it is known what changes.
        const from = isCertain ? before : null;
        const isBackup = origin !== 'file' || state.view === 'last';
        const form = fillForm(
            from,
            settings,
            from ? changedFields(from, settings).length : 0,
            [
                ...check(isBackup ? 'unknownBackup' : 'unknown', !from),
                ...check('sameController', origin !== 'backup'),
                ...(before
                    ? check('otherModel', otherModel, model(before, settings))
                    : []),
                ...check('otherVersion', otherVersion),
                ...check('backup'),
                ...check(
                    'canSetting',
                    from?.[CAN_BYTE] !== settings[CAN_BYTE],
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
        const time = state.controller?.source.time ?? known?.readTime;

        return {
            ...form,
            count: from
                ? text('write.allKnown', {
                      changes: form.count,
                      time: dayTime(time!),
                  })
                : text('write.allUnknown'),
            isLong: isBackup && !from,
            origin: originText,
            source: from ? '' : about.join(', '),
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
        unknownStays,
        ...included
    } = prepareWrite(state, source, { faults, withCalibration, withCan });
    const notes = {
        calibration: showFieldNames(calibration, text),
        can: canDiffers ? canText(state.viewed!.current, text) : '',
        // Not when there is nothing that the user could write
        origin: plan || calibration.length || canDiffers ? originText : '',
        unknownStays,
        ...included,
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
                ...check(
                    'otherModel',
                    otherModel,
                    model(plan.before, plan.desired)
                ),
                ...check('otherVersion', otherVersion),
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
                ...check('standing'),
            ],
            { kind: 'plan', left, plan },
            temperatureUnit,
            text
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
    text: GetText
): ShownBackup[] => {
    const label = (
        { fields: names, time }: Backup,
        options: Intl.DateTimeFormatOptions = { timeStyle: 'short' }
    ) => {
        const date = new Date(time);

        return text('write.backupLabel', {
            time: `${date.toLocaleDateString()} ${date.toLocaleTimeString([], options)}`,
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
        time: dayTime(write.time),
        what: whatText(write.fields, text),
    });
