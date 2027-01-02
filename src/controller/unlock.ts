import {
    applyPlan,
    forbiddenFaults,
    hasMagicUndervoltage,
    isLocked,
    isSameSettings,
    MAGIC_UNDERVOLTAGE,
    MEMORY_FAULT,
    WritePlan,
} from './write-order';
import { changedFields, readField, Settings, writeField } from './field-values';
import { ControllerRecord, isAsRead } from './write-state';
import { FieldName, fields } from '../fields';
import { isFromBlueAdapter } from './can-setting';
import { Problem } from './problem';
import { startsLearning } from './write-plan';

// Ends the factory mode of a controller that keeps it, see /docs/en/settings/locked/.
// Everything here is a pure function, and WriteService does the rest. Each step is one
// write, and then a restart, because only that shows what was stored:
//
// 1. "limits": all as it was read, with brand 15, but the new limit as the battery
//    current. That is a factory mode write, so it only stores the limits. Without it,
//    the next write would cut the settings to the old ones.
// 2. "brand": all as it was read, but the common brand. A firmware like version 30
//    stores that, and is done. One like version 94 keeps the 15.
// 3. "brandAgain": the same once more when the 15 is still there. If version 30 didn't
//    store the first one, for whatever reason, it looks like version 94.
// 4. "undervoltage": only when the 15 is there after that, too. The same with an
//    undervoltage of 2.1 V. In version 94, that is a factory mode write which also
//    stores the brand. Version 30 would store the 2.1 V as the real limit, so everything
//    above is there to keep it from getting this.
// 5. "restore": only when the 2.1 V are there after that.
export type UnlockStep =
    'brand' | 'brandAgain' | 'limits' | 'restore' | 'undervoltage';

// How it ended. The language file has "unlock.result.<id>".
export type UnlockResult =
    // It has other settings than it should have by then.
    | 'different'
    // See "failure" in WriteState for why.
    | 'failed'
    // It has the settings from before, with the brand 15.
    | 'locked'
    // Nothing shows that it restarted, so nobody knows what it stored.
    | 'notRestarted'
    // The same as "failed", before anything was sent
    | 'notStarted'
    | 'unlocked'
    // What was read at the start was never stored, and the first restart ended that.
    | 'unstored';

// The language file has "unlock.cannot.<id>".
export type CannotUnlock =
    // One that Revvia doesn't write with, unless the user wants that
    | 'fault'
    // A port is set to self-learning, so the motor may turn at a restart.
    | 'learning'
    | 'notLocked'
    // What was read may not be what it has stored.
    | 'restart'
    // A value is so high that it would be cut, or it may have been cut already. Or the
    // undervoltage is 2.1 V.
    | 'unusual'
    // The user has to say first which controller it is.
    | 'which';

export interface UnlockContext {
    // The ones that are active now
    faults: readonly number[];
    isAsked: boolean;
    known: ControllerRecord | null;
}

const COMMON = 0;
// The limits of firmware 30 and 94 when nobody set others
const HIGHEST: Partial<Record<FieldName, number>> = {
    busCurrentLimit: 1000,
    fluxWeakening: 5000,
    overvoltage: 200,
    phaseCurrentMax: 15000,
    sportCurrentLimit: 1000,
};
// The blue adapter cuts more than this, also when it reads. See /docs/en/adapters/blue/.
const ADAPTER_PHASE_CURRENT = 12450;

const valueOf = (settings: Settings, name: FieldName) =>
    readField(settings, fields[name]);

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

const isUnusual = (settings: Settings) => {
    const { max, min } = limitRange(settings);

    return (
        min > max ||
        hasMagicUndervoltage(settings) ||
        (isFromBlueAdapter(settings) &&
            valueOf(settings, 'phaseCurrentMax') >= ADAPTER_PHASE_CURRENT) ||
        Object.entries(HIGHEST).some(
            ([name, highest]) => valueOf(settings, name as FieldName) > highest
        )
    );
};

export const cannotUnlock = (
    settings: Settings,
    { faults, isAsked, known }: UnlockContext
): CannotUnlock | null => {
    if (!isLocked(settings)) {
        return 'notLocked';
    }

    if (isAsked) {
        return 'which';
    }

    const active = forbiddenFaults(faults);

    // After a write, the controller shows what was sent. So it can have something else
    // stored, such as self-learning.
    if (
        (known &&
            (known.mayBeMixed ||
                !known.isRestarted ||
                !isAsRead(known, settings))) ||
        (active.includes(MEMORY_FAULT) && !known?.faultStays)
    ) {
        return 'restart';
    }

    if (active.length) {
        return 'fault';
    }

    return startsLearning(settings)
        ? 'learning'
        : isUnusual(settings)
          ? 'unusual'
          : null;
};

// What the controller should have in the end: all as before, without the factory mode
export const unlocked = (settings: Settings) =>
    writeField(settings, fields.brand, COMMON);

// What is sent in this step. "before" is what the controller had at the start.
const settingsOf = (step: UnlockStep, before: Settings, limit: number) => {
    const withLimit = (x: Settings) =>
        writeField(x, fields.busCurrentLimit, limit);
    const goal = unlocked(before);

    switch (step) {
        case 'limits':
            return withLimit(before);
        case 'undervoltage':
            return writeField(
                withLimit(goal),
                fields.underVoltage,
                MAGIC_UNDERVOLTAGE
            );
        default:
            return goal;
    }
};

// "now" is what the controller has.
export const unlockPlan = (
    step: UnlockStep,
    now: Settings,
    before: Settings,
    limit: number
): WritePlan => {
    checkLimit(before, limit);
    const desired = settingsOf(step, before, limit);
    const plan: WritePlan = {
        before: now,
        bytes: [],
        desired,
        // Only this one is urgent. When the controller didn't restart, it has the
        // memory fault because of the write before.
        faults: step === 'restore' ? [MEMORY_FAULT] : [],
        fields: changedFields(now, desired),
        isWhole: false,
    };

    // The user confirmed the whole unlock, and these are the writes that are meant to
    // start the factory mode.
    return step === 'limits' || step === 'undervoltage'
        ? { ...plan, factory: applyPlan(now, plan) }
        : plan;
};

export interface StepOutcome {
    before: Settings;
    // The controller should have confirmed the write, and didn't. So it may have stored
    // nothing. The blue adapter's word proves nothing, so there this is never known.
    isUnconfirmed: boolean;
    // There is a proof of the restart.
    isRestarted: boolean;
    limit: number;
    // What the controller has after the restart
    now: Settings;
    // What was read right before the restart. Until then, a controller shows what was
    // sent, so otherwise it didn't take it.
    shown: Settings;
}

// What comes after a step: the next one, or the result
export const afterStep = (
    step: UnlockStep,
    { before, isRestarted, isUnconfirmed, limit, now, shown }: StepOutcome
): UnlockResult | UnlockStep => {
    if (step === 'undervoltage' && hasMagicUndervoltage(now)) {
        return 'restore';
    }

    if (!isRestarted) {
        return 'notRestarted';
    }

    if (isSameSettings(now, unlocked(before))) {
        return 'unlocked';
    }

    if (!isSameSettings(now, before)) {
        return step === 'limits' && valueOf(now, 'busCurrentLimit') !== limit
            ? 'unstored'
            : 'different';
    }

    // Nothing says then which firmware it is like.
    if (!isSameSettings(shown, settingsOf(step, before, limit))) {
        return 'locked';
    }

    switch (step) {
        case 'limits':
            return 'brand';
        case 'brand':
            return 'brandAgain';
        case 'brandAgain':
            // One like 30 would store the 2.1 V.
            return isUnconfirmed ? 'locked' : 'undervoltage';
        default:
            return 'locked';
    }
};

const STEPS: readonly string[] = [
    'brand',
    'brandAgain',
    'limits',
    'restore',
    'undervoltage',
] satisfies UnlockStep[];

export const isStep = (x: UnlockResult | UnlockStep): x is UnlockStep =>
    STEPS.includes(x);
