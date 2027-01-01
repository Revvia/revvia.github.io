import {
    changedFields,
    checkField,
    fieldRange,
    readField,
    Settings,
} from './field-values';
import { FieldName, fieldNames, fields } from '../fields';
import { SettingsState } from '../services/settings.service';
import {
    CAN_BYTE,
    hasVersions,
    isFromBlueAdapter,
    isFromCan,
    withVersionsOf,
} from './can-setting';
import {
    applyPlan,
    blindSettings,
    Differences,
    differentBytes,
    differences,
    hasUnknownOf,
    isFactoryWrite,
    WritePlan,
} from './write-order';
import type { ControllerRecord, Origin } from './write-state';
import { FIRST_CAN_ID, SELF_LEARNING } from './risks';

// Works out what a write would change: everything that is different between the
// settings that were read from the controller and the ones on the screen, which
// can be from a file.

// The language file has "write.cannot.<id>".
export type CannotWrite =
    // They don't have everything, see isFromCan().
    | 'fromCan'
    // See mayBeMixed.
    | 'mixed'
    | 'noChanges'
    | 'noController'
    | 'noSettings'
    | 'otherModel'
    | 'unused'
    // It isn't known which controller this is.
    | 'which';

// What the page knows about the settings on the screen, and about the controller
export interface WriteSource {
    // What this controller had at some time, the last one first
    had: readonly Settings[];
    // What is known about this controller from earlier writes
    known: ControllerRecord | null;
    origin: Origin;
}

export interface WriteOptions {
    faults: readonly number[];
    // Null is what is usual: everything goes back to what this controller had,
    // and the calibration in a file from elsewhere stays out.
    withCalibration: boolean | null;
    withCan: boolean | null;
}

export interface PreparedWrite {
    // Calibration that is different, only for a file
    calibration: FieldName[];
    // The CAN bus settings in the file are different.
    canDiffers: boolean;
    cannot: CannotWrite | null;
    // What the opened settings have, and that isn't written. Of a file from
    // elsewhere, only the model and version numbers.
    left: Differences;
    // It has another model number. That is never written after reading.
    otherModel: boolean;
    // The file is from other software or hardware.
    otherVersion: boolean;
    // It may not be from this controller, and the adapter can't tell which model it is for or
    // which one this is.
    unknownModel: boolean;
    plan: WritePlan | null;
    // Data without a known meaning is different too, and isn't written.
    unknownStays: boolean;
    withCalibration: boolean;
    withCan: boolean;
}

// These belong to one controller, not to a kind of vehicle.
const CALIBRATION: FieldName[] = [
    'voltageCalibration',
    'currentCalibration',
    'weakFluxCalibration',
];
const NOTHING = {
    calibration: [],
    canDiffers: false,
    left: { bytes: [], fields: [] },
    otherModel: false,
    otherVersion: false,
    plan: null,
    unknownModel: false,
    unknownStays: false,
    withCalibration: false,
    withCan: false,
};

const differs = (a: Settings, b: Settings, names: FieldName[]) =>
    changedFields(a, b).some((x) => names.includes(x));

const unknownBytes = (before: Settings, x: Settings) =>
    differences(before, x).bytes.filter((i) => i !== CAN_BYTE);

// Why these settings can't be written, with or without reading
const refusal = (
    { viewed }: SettingsState,
    before: Settings | null,
    { known, origin }: WriteSource
): CannotWrite | null => {
    if (!viewed) {
        return 'noSettings';
    }

    if (before && known?.mayBeMixed) {
        return 'mixed';
    }

    // The user sees something that isn't in the settings.
    if (Object.keys(viewed.entries).length) {
        return 'unused';
    }

    // Otherwise it may be the way back after the wrong file was written.
    const isExpected =
        origin === 'backup' ||
        origin === 'wanted' ||
        (!!known && !known.write.fields);

    return before && !isExpected && differs(before, viewed.current, ['model'])
        ? 'otherModel'
        : null;
};

export const prepareWrite = (
    state: SettingsState,
    source: WriteSource,
    options: WriteOptions
): PreparedWrite => {
    const { controller, current, view, viewed } = state;
    // It isn't known if the one that was read is still there.
    const isKnown = !!controller && current;
    const before = isKnown ? controller.original : null;
    const cannot = refusal(state, before, source);

    if (!before || !viewed || cannot) {
        return {
            ...NOTHING,
            cannot:
                cannot === 'noSettings'
                    ? cannot
                    : before
                      ? cannot
                      : 'noController',
        };
    }

    // A blue adapter makes up the versions and the CAN bus settings when it reads, and
    // doesn't pass them on when it writes. So they stay out with one on either side.
    const desired = [before, viewed.current].some(isFromBlueAdapter)
        ? withVersionsOf(before, viewed.current)
        : viewed.current;
    const isFile = view === 'file';
    const isOwn = ['backup', 'wanted'].includes(source.origin);
    const withCalibration = options.withCalibration ?? isOwn;
    const withCan = options.withCan ?? isOwn;
    const all = changedFields(before, desired);
    // The versions are only written back to the controller that had them, like the
    // original software does it. The model number is never written.
    const different = all.filter(
        (x) => !fields[x].readOnly || (isFile && isOwn && x !== 'model')
    );
    const calibration = isFile
        ? different.filter((x) => CALIBRATION.includes(x))
        : [];
    const names = withCalibration
        ? different
        : different.filter((x) => !calibration.includes(x));
    // Only a file can have others. They can't be edited.
    const canDiffers = differentBytes(before, desired).includes(CAN_BYTE);
    const unknown = unknownBytes(before, desired);
    const goesBack = isOwn && hasUnknownOf(desired, source.had);
    const bytes = [
        ...(goesBack ? unknown : []),
        ...(withCan && canDiffers ? [CAN_BYTE] : []),
    ];
    const isPlan = names.length + bytes.length > 0;

    return {
        calibration,
        canDiffers,
        cannot: isPlan ? null : 'noChanges',
        left:
            source.origin === 'file'
                ? { bytes: [], fields: all.filter((x) => fields[x].readOnly) }
                : {
                      bytes: [
                          ...(goesBack ? [] : unknown),
                          ...(canDiffers && !withCan ? [CAN_BYTE] : []),
                      ],
                      fields: all.filter((x) => !names.includes(x)),
                  },
        otherModel: differs(before, desired, ['model']),
        otherVersion: differs(before, desired, [
            'hardwareVersion',
            'softwareVersion',
        ]),
        plan: isPlan
            ? {
                  before,
                  bytes,
                  desired,
                  faults: options.faults,
                  fields: names,
                  isWhole: isFile,
              }
            : null,
        unknownModel:
            !isOwn && isFile && (isFromCan(before) || isFromCan(desired)),
        unknownStays: !goesBack && unknown.length > 0,
        withCalibration,
        withCan,
    };
};

export interface PreparedBlindWrite {
    // What was read last from this controller. Null when nobody knows.
    before: Settings | null;
    cannot: CannotWrite | null;
    // What it has now, if nothing was sent since then
    now: Settings | null;
    otherModel: boolean;
    otherVersion: boolean;
    settings: Settings | null;
    // Data without a known meaning is different too, and is written or not.
    unknownDiffers: boolean;
    unknownStays: boolean;
}

// Without reading, only everything can be written: a file, or the last known
// settings, with the changes of the user. A silent controller can always be
// another one than the one that was read, also on the same connection. So what is
// known about it is only what the user has said it is.
export const prepareBlindWrite = (
    state: SettingsState,
    source: WriteSource
): PreparedBlindWrite => {
    const { viewed } = state;
    const { had, known } = source;
    const before = known?.now ?? null;
    const now = known?.isUnread ? null : before;
    const settings = viewed && blindSettings(viewed.current, had);
    // It would write a 0 where nobody knows what belongs there.
    const cannot =
        refusal(state, before, source) ??
        (settings && isFromCan(settings) ? 'fromCan' : null);

    if (!viewed || cannot) {
        return {
            before,
            cannot,
            now,
            otherModel: false,
            otherVersion: false,
            settings: null,
            unknownDiffers: false,
            unknownStays: false,
        };
    }

    const desired = viewed.current;
    const isUnknown = had.length > 0 && !hasUnknownOf(desired, had);

    return {
        before,
        cannot: null,
        now,
        otherModel: !!before && differs(before, desired, ['model']),
        otherVersion:
            !!before &&
            hasVersions(desired) &&
            differs(before, desired, ['hardwareVersion', 'softwareVersion']),
        settings,
        unknownDiffers:
            !!before && !isUnknown && unknownBytes(before, desired).length > 0,
        unknownStays: isUnknown,
    };
};

// Values that can't be chosen in this app, but files can have them. Also the
// highest number that fits, when no limit is known: 65535 is what a damaged file
// or an empty memory has, and no setting.
export const unusualFields = (desired: Settings) =>
    fieldNames.filter((name) => {
        const field = fields[name];
        const value = readField(desired, field);
        const { known, max } = fieldRange(field);

        try {
            checkField(field, value);

            return field.type === 'number' && !known && value === max;
        } catch (_ignore) {
            return true;
        }
    });

const portsWith = (settings: Settings, matches: (x: number) => boolean) =>
    fieldNames.filter(
        (x) => x.endsWith('Program') && matches(readField(settings, fields[x]))
    );

export const learningPorts = (settings: Settings) =>
    portsWith(settings, (x) => x === SELF_LEARNING);

// The motor may turn by itself after the next start.
export const startsLearning = (settings: Settings) =>
    learningPorts(settings).length > 0;

// The controller may listen to another CAN ID than the adapter uses.
export const selectsCanId = (settings: Settings) =>
    portsWith(settings, (x) => x >= FIRST_CAN_ID).length > 0;

// If the app may restart the controller by itself. "record" is what is known about
// it, and "plan" what is written next. With self-learning in any of them, the motor
// may turn at the next start. In the factory mode, a restart brings back the old
// settings. Only the unlock restarts it then, after the user agreed, see unlock.ts.
export const mayRestart = (
    plan: WritePlan | null,
    record: ControllerRecord | null
) =>
    !record?.isByHand &&
    ![
        ...(plan ? [plan.before, applyPlan(plan.before, plan)] : []),
        ...(record ? [record.base, record.now, record.wanted] : []),
    ].some((x) => x && (isFactoryWrite(x) || startsLearning(x)));
