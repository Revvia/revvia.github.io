import { changedFields, Settings } from './field-values';
import {
    countText,
    showChanges,
    ShownChange,
    showFieldNames,
} from './show-fields';
import { FieldName } from '../fields';
import { GetText } from '../i18n/fill-text';
import { PAGES } from './protocol';
import {
    CannotWrite,
    plannedSettings,
    prepareBlindWrite,
    prepareWrite,
    selectsCanId,
    startsLearning,
    unusualFields,
} from './write-plan';
import { SettingsState } from '../services/settings.service';
import { TemperatureUnit } from './temperature';
import { WritePlan } from './write-order';
import type { WriteState } from '../services/write.service';

// Turns a write that is possible, and what happened to one, into the texts of the
// page for writing. Everything here is a pure function.

// What the user has to confirm. The language file has "write.check.<id>".
export type WriteCheck =
    | 'backup'
    | 'canId'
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
    // Only a file has it: calibration that is different
    calibration: string;
    cannot: CannotWrite | null;
    // For everything that isn't about one setting
    checks: WriteCheck[];
    count: string;
    // What was ticked is only for this. It is different for other settings.
    key: string;
    tabs: { id: string; label: string; rows: WriteFormRow[] }[];
    // Everything that has to be ticked, "check:<id>" and "field:<name>"
    ticks: string[];
    work: WriteWork | null;
}

const emptyForm = (cannot: CannotWrite, calibration = ''): WriteForm => ({
    calibration,
    cannot,
    checks: [],
    count: '',
    key: '',
    tabs: [],
    ticks: [],
    work: null,
});

const fillForm = (
    from: Settings,
    to: Settings,
    names: readonly FieldName[],
    checks: WriteCheck[],
    work: WriteWork,
    calibration: string,
    temperatureUnit: TemperatureUnit,
    text: GetText
): WriteForm => {
    const unusual = unusualFields(to);
    const tabs = showChanges(
        { current: to, entries: {}, original: from },
        temperatureUnit,
        text
    ).map((tab) => ({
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
    if (rows.length !== names.length) {
        throw new Error('REV_4730 A setting is not on any tab');
    }

    return {
        calibration,
        cannot: null,
        checks,
        count: countText(rows.length, text),
        key: JSON.stringify([work, checks]),
        tabs,
        ticks: [
            ...rows.filter((x) => x.needsTick).map((x) => `field:${x.id}`),
            ...checks.map((x) => `check:${x}`),
        ],
        work,
    };
};

export const writeForm = (
    state: SettingsState,
    { blind, withCalibration }: { blind: boolean; withCalibration: boolean },
    temperatureUnit: TemperatureUnit,
    text: GetText
): WriteForm => {
    if (blind) {
        const { before, cannot, otherVersion, settings } =
            prepareBlindWrite(state);

        if (!settings) {
            return emptyForm(cannot!);
        }

        const from = before ?? settings;

        return fillForm(
            from,
            settings,
            changedFields(from, settings),
            [
                ...(before ? [] : ['unknown' as const]),
                'sameController',
                ...(otherVersion ? ['otherVersion' as const] : []),
                'backup',
                // Without knowing what the controller has, it can be new.
                ...(selectsCanId(settings) ? ['canId' as const] : []),
                ...(startsLearning(settings) ? ['learning' as const] : []),
                'standing',
            ],
            { before, kind: 'blind', settings },
            '',
            temperatureUnit,
            text
        );
    }

    const { calibration, cannot, otherVersion, plan } = prepareWrite(
        state,
        withCalibration
    );
    const names = showFieldNames(calibration, text);

    if (!plan) {
        return emptyForm(cannot!, names);
    }

    const planned = plannedSettings(plan);

    return fillForm(
        plan.before,
        planned,
        plan.fields,
        [
            ...(otherVersion ? ['otherVersion' as const] : []),
            ...(startsLearning(planned) ? ['learning' as const] : []),
            'standing',
        ],
        { kind: 'plan', plan },
        names,
        temperatureUnit,
        text
    );
};

// What is known about the last write
export interface WriteOutcome {
    details: string[];
    level: 'ok' | 'problem' | 'warning';
    // What to do now, in this order
    steps: string[];
    title: string;
}

export const writeOutcome = (
    { memoryFault, record, result }: WriteState,
    text: GetText
): WriteOutcome | null => {
    if (!record) {
        return null;
    }

    const learning = startsLearning(record.sent)
        ? [text('write.step.learning')]
        : [];
    const names = (list: FieldName[]) => showFieldNames(list, text);

    if (record.state === 'stored') {
        return {
            details: [
                text('write.stored.details'),
                ...(record.confirmed ? [] : [text('write.notConfirmed')]),
            ],
            level: 'ok',
            steps: [
                text('write.step.restart'),
                ...learning,
                text('write.step.checkAgain'),
                text('write.step.test'),
            ],
            title: text('write.stored'),
        };
    }

    const different = result && [
        ...(memoryFault ? [text('write.memoryFault')] : []),
        ...(result.missing.length
            ? [text('write.missing', { fields: names(result.missing) })]
            : []),
        ...(result.unexpected.length
            ? [text('write.unexpected', { fields: names(result.unexpected) })]
            : []),
        ...(result.otherBytes.length
            ? [
                  text('write.otherBytes', {
                      bytes: result.otherBytes.join(', '),
                  }),
              ]
            : []),
    ];
    const restore = text(
        record.before ? 'write.step.restore' : 'write.step.noBackup'
    );

    if (record.state === 'partly') {
        return {
            details: different ?? [],
            level: 'problem',
            steps: [
                text('write.step.doNotDrive'),
                ...learning,
                text('write.step.writeAgain'),
                restore,
            ],
            title: text('write.partly'),
        };
    }

    // It was read, but not by the controller that was written, or it is damaged.
    if (different) {
        return {
            details: [text('write.other.details'), ...different],
            level: 'problem',
            steps: [
                text('write.step.doNotDrive'),
                text('write.step.sameController'),
                restore,
            ],
            title: text('write.other'),
        };
    }

    return {
        details: [
            text('write.unknown.details'),
            text('write.pages', { count: record.pages, total: PAGES }),
        ],
        level: 'problem',
        steps: [
            text('write.step.doNotDrive'),
            text('write.step.keepOn'),
            text('write.step.connect'),
            text('write.step.compare'),
            ...learning,
            restore,
            text('write.step.blind'),
        ],
        title: text('write.unknown'),
    };
};
