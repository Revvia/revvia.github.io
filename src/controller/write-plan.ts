import {
    changedFields,
    checkField,
    fieldRange,
    readField,
    Settings,
} from './field-values';
import { FieldName, fieldNames, fields } from '../fields';
import { SettingsState } from '../services/settings.service';
import { CAN_BYTE } from './can-setting';
import { blindSettings, differences, WritePlan } from './write-order';
import { FIRST_CAN_ID, SELF_LEARNING } from './risks';

// Works out what a write would change: everything that is different between the
// settings that were read from the controller and the ones on the screen, which
// can be from a file.

// The language file has "write.cannot.<id>".
export type CannotWrite =
    | 'noChanges'
    | 'noController'
    | 'noSettings'
    | 'otherModel'
    | 'unused'
    // It isn't known which controller this is.
    | 'which';

export interface PreparedWrite {
    // Calibration in the file that is different. Only in the plan when the user
    // wants that.
    calibration: FieldName[];
    // The CAN bus settings in the file are different. The same as above.
    canDiffers: boolean;
    cannot: CannotWrite | null;
    // The file is from other software or hardware.
    otherVersion: boolean;
    plan: WritePlan | null;
    // Data without a known meaning is different too. It is never written after
    // reading.
    unknownStays: boolean;
}

// These belong to one controller, not to a kind of vehicle.
const CALIBRATION: FieldName[] = [
    'voltageCalibration',
    'currentCalibration',
    'weakFluxCalibration',
];

const differs = (a: Settings, b: Settings, names: FieldName[]) =>
    names.some((x) => readField(a, fields[x]) !== readField(b, fields[x]));

// "x" has other data without a known meaning. The CAN bus settings aren't that.
const hasOtherUnknown = (before: Settings, x: Settings) =>
    differences(before, x).bytes.some((i) => i !== CAN_BYTE);

export const prepareWrite = (
    { controller, current, view, viewed }: SettingsState,
    {
        faults,
        withCalibration,
        withCan,
    }: Pick<WritePlan, 'faults' | 'withCan'> & { withCalibration: boolean }
): PreparedWrite => {
    const nothing = (cannot: CannotWrite): PreparedWrite => ({
        calibration: [],
        canDiffers: false,
        cannot,
        otherVersion: false,
        plan: null,
        unknownStays: false,
    });

    if (!viewed) {
        return nothing('noSettings');
    }

    // It isn't known if the one that was read is still there.
    if (!controller || !current) {
        return nothing('noController');
    }

    // The user sees something that isn't in the settings.
    if (Object.keys(viewed.entries).length) {
        return nothing('unused');
    }

    const before = controller.original;
    const desired = viewed.current;

    if (differs(before, desired, ['model'])) {
        return nothing('otherModel');
    }

    const different = changedFields(before, desired).filter(
        (x) => !fields[x].readOnly
    );
    const calibration =
        view === 'file' ? different.filter((x) => CALIBRATION.includes(x)) : [];
    const names = withCalibration
        ? different
        : different.filter((x) => !calibration.includes(x));
    // Only a file can have others. They can't be edited.
    const canDiffers = before[CAN_BYTE] !== desired[CAN_BYTE];
    const plan = {
        before,
        desired,
        faults,
        fields: names,
        isWhole: view === 'file',
        withCan: withCan && canDiffers,
    };
    const isPlan = names.length > 0 || plan.withCan;

    return {
        calibration,
        canDiffers,
        cannot: isPlan ? null : 'noChanges',
        otherVersion: differs(before, desired, [
            'hardwareVersion',
            'softwareVersion',
        ]),
        plan: isPlan ? plan : null,
        unknownStays: hasOtherUnknown(before, desired),
    };
};

export interface PreparedBlindWrite {
    // The last that is known. Null when nothing was read before.
    before: Settings | null;
    cannot: CannotWrite | null;
    otherVersion: boolean;
    settings: Settings | null;
    // Data without a known meaning is different too, and isn't written.
    unknownStays: boolean;
}

// Without reading, only everything can be written: a file, or the last known
// settings, with the changes of the user. "isOwn" is when they were in this
// controller, or should be.
export const prepareBlindWrite = (
    { controller, last, viewed }: SettingsState,
    isOwn: boolean
): PreparedBlindWrite => {
    const before = (controller ?? last)?.original ?? null;
    const nothing = (cannot: CannotWrite): PreparedBlindWrite => ({
        before,
        cannot,
        otherVersion: false,
        settings: null,
        unknownStays: false,
    });

    if (!viewed) {
        return nothing('noSettings');
    }

    if (Object.keys(viewed.entries).length) {
        return nothing('unused');
    }

    if (before && differs(before, viewed.current, ['model'])) {
        return nothing('otherModel');
    }

    return {
        before,
        cannot: null,
        otherVersion:
            !!before &&
            differs(before, viewed.current, [
                'hardwareVersion',
                'softwareVersion',
            ]),
        settings: blindSettings(viewed.current, { before, isOwn }),
        unknownStays:
            !!before && !isOwn && hasOtherUnknown(before, viewed.current),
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
