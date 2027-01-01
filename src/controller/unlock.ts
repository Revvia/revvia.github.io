import { applyPlan, isLocked, WritePlan } from './write-order';
import { changedFields, readField, Settings, writeField } from './field-values';
import { ControllerRecord } from './write-state';
import { FieldName, fields } from '../fields';
import { isFromCan } from './can-setting';
import { Problem } from './problem';
import { startsLearning } from './write-plan';

// Ends the factory mode of a controller that keeps it, see docs/read-only-settings.md.
// Everything here is a pure function, and WriteService does the rest. Each step is one
// write, and then a restart, because only that shows what was stored:
//
// 1. "limits": all as it was read, with brand 15, but the new limit as the battery
//    current. That is a factory mode write, so it only stores the limits. Without it,
//    the next write would cut the settings to the old ones.
// 2. "brand": all as it was read, but the common brand. A firmware like version 30
//    stores that, and is done. One like version 94 keeps the 15.
// 3. "undervoltage": only when the 15 is still there. The same with an undervoltage of
//    2.1 V. In version 94, that is a factory mode write which also stores the brand.
//    Version 30 would use the 2.1 V as the real limit, so it must never get this.
// 4. "restore": only when the 2.1 V are there after that. No known version does this.
//
// All but the last one is played through in the model of both versions, and the third
// one was done on a real version 94.
export type UnlockStep = 'brand' | 'limits' | 'restore' | 'undervoltage';

// The language file has "unlock.cannot.<id>".
export type CannotUnlock =
    // Not through an adapter that doesn't pass on everything
    | 'adapter'
    // A port is set to self-learning, so the motor may turn at a restart.
    | 'learning'
    // See mayBeMixed.
    | 'mixed'
    | 'notLocked'
    // A value is so high that the adapter would cut it, or the undervoltage is 2.1 V
    // already.
    | 'unusual';

const COMMON = 0;
const MAGIC_UNDERVOLTAGE = 2.1;
// The blue adapter cuts more than these. See docs/blue-adapter.md.
const HIGHEST: Partial<Record<FieldName, number>> = {
    busCurrentLimit: 1000,
    fluxWeakening: 5000,
    overvoltage: 200,
    phaseCurrentMax: 12450,
    sportCurrentLimit: 1000,
};

const valueOf = (settings: Settings, name: FieldName) =>
    readField(settings, fields[name]);

export const hasMagicUndervoltage = (settings: Settings) =>
    valueOf(settings, 'underVoltage') === MAGIC_UNDERVOLTAGE;

// What the new limit can be. The settings have to fit, and with at least 1 A more than
// now, the next reading shows if the controller restarted.
export const limitRange = (settings: Settings) => ({
    max: HIGHEST.busCurrentLimit!,
    min: Math.max(
        valueOf(settings, 'busCurrentLimit') + 1,
        valueOf(settings, 'sportCurrentLimit')
    ),
});

export const checkLimit = (before: Settings, limit: number) => {
    const { max, min } = limitRange(before);

    if (!Number.isInteger(limit) || limit < min || limit > max) {
        throw new Problem('unlockLimit', `REV_4750 A limit of ${limit} A`, {
            max,
            min,
        });
    }
};

export const cannotUnlock = (
    settings: Settings,
    known: ControllerRecord | null,
    isBridge: boolean
): CannotUnlock | null => {
    if (!isLocked(settings)) {
        return 'notLocked';
    }

    if (isBridge || isFromCan(settings)) {
        return 'adapter';
    }

    if (known?.mayBeMixed) {
        return 'mixed';
    }

    if (
        [settings, known?.base, known?.now, known?.wanted].some(
            (x) => x && startsLearning(x)
        )
    ) {
        return 'learning';
    }

    const { max, min } = limitRange(settings);
    const isHigh = Object.entries(HIGHEST).some(
        ([name, highest]) => valueOf(settings, name as FieldName) > highest
    );

    return isHigh || min > max || hasMagicUndervoltage(settings)
        ? 'unusual'
        : null;
};

// What the controller should have in the end: all as before, without the factory mode
export const unlocked = (settings: Settings) =>
    writeField(settings, fields.brand, COMMON);

// What to write in this step. "now" is what the controller has, and "before" what it
// had at the start.
export const unlockPlan = (
    step: UnlockStep,
    now: Settings,
    before: Settings,
    limit: number
): WritePlan => {
    checkLimit(before, limit);
    const withLimit = (x: Settings) =>
        writeField(x, fields.busCurrentLimit, limit);
    const goal = unlocked(before);
    const desired = {
        brand: () => goal,
        limits: () => withLimit(before),
        restore: () => goal,
        undervoltage: () =>
            writeField(
                withLimit(goal),
                fields.underVoltage,
                MAGIC_UNDERVOLTAGE
            ),
    }[step]();
    const plan: WritePlan = {
        before: now,
        bytes: [],
        desired,
        faults: [],
        fields: changedFields(now, desired),
        isWhole: false,
    };

    // The user confirmed the whole unlock, and these are the writes that are meant to
    // start the factory mode.
    return step === 'limits' || step === 'undervoltage'
        ? { ...plan, factory: applyPlan(now, plan) }
        : plan;
};
