import { changedFields, checkField, readField, Settings } from './field-values';
import { FieldName, fieldNames, fields } from '../fields';
import { SettingsState } from '../services/settings.service';
import { CAN_BYTE } from './can-setting';
import { WritePlan } from './write-order';

// Works out what a write would change: everything that is different between the
// settings that were read from the controller and the ones on the screen, which
// can be from a file.

// The language file has "write.cannot.<id>".
export type CannotWrite =
    'noChanges' | 'noController' | 'noSettings' | 'otherModel' | 'unused';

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
}

// These belong to one controller, not to a kind of vehicle.
const CALIBRATION: FieldName[] = [
    'voltageCalibration',
    'currentCalibration',
    'weakFluxCalibration',
];
const SELF_LEARNING = 21;
const CAN_ID = 120;

const differs = (a: Settings, b: Settings, names: FieldName[]) =>
    names.some((x) => readField(a, fields[x]) !== readField(b, fields[x]));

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
    };
};

export interface PreparedBlindWrite {
    // The last that is known. Null when nothing was read before.
    before: Settings | null;
    cannot: CannotWrite | null;
    otherVersion: boolean;
    settings: Settings | null;
}

// Without reading, only everything can be written: a file, or the last known
// settings, with the changes of the user.
export const prepareBlindWrite = ({
    controller,
    last,
    viewed,
}: SettingsState): PreparedBlindWrite => {
    const before = (controller ?? last)?.original ?? null;
    const nothing = (cannot: CannotWrite): PreparedBlindWrite => ({
        before,
        cannot,
        otherVersion: false,
        settings: null,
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
        settings: viewed.current,
    };
};

// Values that can't be chosen in this app, but files can have them.
export const unusualFields = (desired: Settings) =>
    fieldNames.filter((name) => {
        try {
            checkField(fields[name], readField(desired, fields[name]));

            return false;
        } catch (_ignore) {
            return true;
        }
    });

const hasFunction = (settings: Settings, matches: (x: number) => boolean) =>
    fieldNames.some(
        (x) => x.endsWith('Program') && matches(readField(settings, fields[x]))
    );

// The motor may turn by itself after the next start.
export const startsLearning = (settings: Settings) =>
    hasFunction(settings, (x) => x === SELF_LEARNING);

export const learningPorts = (settings: Settings) =>
    fieldNames.filter(
        (x) =>
            x.endsWith('Program') &&
            readField(settings, fields[x]) === SELF_LEARNING
    );

// The controller may listen to another CAN ID than the adapter uses.
export const selectsCanId = (settings: Settings) =>
    hasFunction(settings, (x) => x >= CAN_ID);
