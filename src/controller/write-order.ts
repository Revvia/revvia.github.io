import {
    CAN_BYTE,
    hasVersions,
    isFromCan,
    isKnownByte,
    withVersionsOf,
} from './can-setting';
import {
    changedFields,
    copyField,
    fieldBits,
    isSettings,
    readField,
    Settings,
    unequalFields,
} from './field-values';
import { faultBits } from './faults';
import { FieldName, fieldNames, fields } from '../fields';
import { LiveData, PAGE_BYTES, PAGES, programPayload } from './protocol';
import { Problem } from './problem';
import { toWriteLayout, WRITTEN_WEAK_FLUX_BYTE } from './write-layout';

// Decides what may be written to a controller. Everything here is a pure
// function, except that a WriteOrder can only be used once.
//
// What is known about writing, and what is only assumed, is in /docs/en/revvia/writing/.

const COUNT = PAGES * PAGE_BYTES;
// These don't count when settings are compared. The last bytes of page 7 are
// leftovers from the memory of the controller, which are different each time.
// The other one is never sent as it was read, see write-layout.ts, and nobody
// knows what the controller has there after a write.
export const NOT_COMPARED = [
    WRITTEN_WEAK_FLUX_BYTE,
    ...[112, 113, 114, 115, 116, 117, 118],
];
// The controller has a problem with itself, the motor turned when it should not,
// or its memory or chip failed. Others can be the reason for writing, such as a
// wrong limit for the voltage. The original software writes with any fault. This
// is Revvia's own choice, and the user can accept them one by one.
const FORBIDDEN_FAULTS = [5, 8, 9, 23];

export const forbiddenFaults = (faults: readonly number[]) =>
    faults.filter((x) => FORBIDDEN_FAULTS.includes(x));

// Writing to the memory. After a write, that may only mean that the controller has
// to be restarted, see /docs/en/revvia/writing/.
export const MEMORY_FAULT = 9;

// This brand is none, but the factory mode of the firmware. Then a write stores no
// settings, only the model and hidden upper limits, and after a restart the old
// ones are back. A controller that keeps this brand does that with every write that
// has it. See /docs/en/revvia/writing/.
export const isLocked = (settings: Settings) =>
    readField(settings, fields.brand) === 15;

// In version 94, an undervoltage of 2.1 V does the same, but isn't kept. Version 30
// uses it as the real limit.
export const MAGIC_UNDERVOLTAGE = 2.1;

export const hasMagicUndervoltage = (settings: Settings) =>
    readField(settings, fields.underVoltage) === MAGIC_UNDERVOLTAGE;

export const isFactoryWrite = (settings: Settings) =>
    isLocked(settings) || hasMagicUndervoltage(settings);

// Other controllers may use them as normal values. So they can be sent, but only
// after the user confirmed exactly these settings.
const checkFactory = (settings: Settings, confirmed?: Settings) => {
    if (
        isFactoryWrite(settings) &&
        !(confirmed && isSameSettings(confirmed, settings))
    ) {
        throw new Problem('writeFactory', 'REV_4732 Factory mode');
    }
};

// The bits that belong to a field
const USED = fieldBits(fieldNames, COUNT);

// What the user has seen and confirmed
export interface WritePlan {
    // What the controller had then
    before: Settings;
    // Where the new values are from
    desired: Settings;
    // The faults that the user wants to write with
    faults: readonly number[];
    // Bytes that are written too, although no field has all of them: the CAN bus
    // settings, and data without a known meaning that this controller had before
    bytes: readonly number[];
    // The result, when that may start the factory mode and the user confirmed it
    factory?: Settings;
    fields: readonly FieldName[];
    // The user wants everything of it, because it is from a file or a backup. So
    // what the controller has already is wanted, too.
    isWhole: boolean;
}

// What was found out right before sending
export interface WriteEvidence {
    live: LiveData | null;
    reads: readonly (Settings | null)[];
}

// The bytes with something else in them. Not only settings: some bits belong to
// no field, and nobody knows what they do.
export const differentBytes = (a: Settings, b: Settings) =>
    a.flatMap((x, i) =>
        x === b[i] || NOT_COMPARED.includes(i) || !isKnownByte(a, b, i)
            ? []
            : [i]
    );

export const isSameSettings = (a: Settings, b: Settings) =>
    a.length === b.length && !differentBytes(a, b).length;

// What the controller will have, without the bytes that it changes by itself. This
// starts with "from", so everything that isn't in the plan stays.
export const applyPlan = (
    from: Settings,
    {
        bytes,
        desired,
        fields: names,
    }: Pick<WritePlan, keyof Differences | 'desired'>
): Settings => copyDifferences(desired, from, { bytes, fields: names });

// Fails unless the bits of these fields, and the ones without a field in these
// bytes, are the only ones that change.
export const assertOnly = (
    from: Settings,
    to: Settings,
    { bytes, fields: names }: Differences
) => {
    const allowed = fieldBits(names, COUNT);
    bytes.forEach((i) => (allowed[i] |= ~USED[i] & 0xff));
    const isExact =
        isSettings(from) &&
        isSettings(to) &&
        from.every((x, i) => !((x ^ to[i]) & ~allowed[i])) &&
        bytes.every((i) => (from[i] ^ to[i]) & ~USED[i]) &&
        // Not changedFields(), which ignores what looks like a blue adapter's, and a mix
        // of two settings can do that by accident.
        unequalFields(from, to).join() === [...names].join();

    if (!isExact) {
        throw new Error('REV_4701 The bytes are not what was confirmed');
    }
};

// The settings to write, or a Problem that says why not
export const checkWrite = (
    plan: WritePlan,
    { live, reads: [first, second] }: WriteEvidence
): Settings => {
    const { before, bytes: others, faults, fields: names } = plan;

    if (!first || !second) {
        throw new Problem('writeNoRead', 'REV_4702 No settings before writing');
    }

    if (!isSameSettings(first, second)) {
        throw new Problem('writeReadsDiffer', 'REV_4703 Two reads differ');
    }

    if (!isSameSettings(before, second)) {
        throw new Problem('writeChanged', 'REV_4704 Not the settings shown');
    }

    if (!live) {
        throw new Problem('writeNoLive', 'REV_4705 No live data');
    }

    if (live.rpm !== 0) {
        throw new Problem('writeMotor', `REV_4706 Motor at ${live.rpm} RPM`);
    }

    const fault = forbiddenFaults(faultBits(live.faults)).find(
        (x) => !faults.includes(x)
    );

    if (fault !== undefined) {
        throw new Problem('writeFault', `REV_4707 Fault ${fault}`);
    }

    if (names.includes('model') || !(names.length || others.length)) {
        throw new Error('REV_4708 Nothing that can be written');
    }

    const bytes = applyPlan(second, plan);
    assertOnly(second, bytes, plan);
    checkFactory(bytes, plan.factory);

    return bytes;
};

const KEY = Symbol('approved');

// The permission to send exactly these settings, once. Only the two functions
// below make one, and MessageService sends nothing else that changes anything.
export class WriteOrder {
    // In the layout for writing. Nothing else converts settings to it.
    readonly #bytes: readonly number[];
    #page = 1;

    // "before" is what the controller has, or null when nobody knows.
    constructor(key: symbol, settings: Settings, before: Settings | null) {
        if (key !== KEY || !isSettings(settings)) {
            throw new Error('REV_4709 Not approved');
        }

        this.#bytes = Object.freeze(toWriteLayout(settings, before));
    }

    // A part of the first page may have been sent.
    get isStarted() {
        return this.#page > 1;
    }

    // Takes the next page. There is no way back, so nothing is sent twice.
    static take(order: WriteOrder) {
        if (order.#page > PAGES) {
            throw new Error('REV_4710 Everything was sent');
        }

        order.#page += 1;

        return programPayload(order.#bytes, order.#page - 1);
    }
}

// "before" and "sent" are what is stored on this device by now.
export const approveWrite = (
    plan: WritePlan,
    evidence: WriteEvidence,
    { before, sent }: { before: Settings | null; sent: Settings }
) => {
    const bytes = checkWrite(plan, evidence);

    if (
        before?.join() !== evidence.reads[1]!.join() ||
        sent.join() !== bytes.join()
    ) {
        throw new Problem('writeNoBackup', 'REV_4711 The backup is not right');
    }

    return new WriteOrder(KEY, bytes, before);
};

// What was found out when nothing could be read
export interface SilenceEvidence {
    // The number of messages of the controller, whatever they were
    answers: number;
    // The number of bytes that arrived, also damaged ones
    bytes: number;
    live: LiveData | null;
}

// If one of these had the same data without a known meaning. The CAN bus settings
// are something else.
export const hasUnknownOf = (settings: Settings, sets: readonly Settings[]) =>
    sets.some(
        (x) => !differences(settings, x).bytes.some((i) => i !== CAN_BYTE)
    );

// What may be written without reading. "had" is what this controller had at some
// time, the last one first. Data without a known meaning that it never had stays
// out, like after reading, as long as anything is known.
export const blindSettings = (
    settings: Settings,
    had: readonly Settings[]
): Settings => {
    if (!had.length) {
        return settings;
    }

    // What a blue adapter made up is worth less than what these settings have, or what
    // was ever read from the controller. Nothing is known about what isn't on the CAN bus.
    const real = [settings, ...had].find(hasVersions);
    const from =
        real && !isFromCan(had[0]) && !hasVersions(had[0])
            ? withVersionsOf(real, had[0])
            : had[0];
    const { bytes, fields: names } = differences(settings, from);
    const isKnown = hasUnknownOf(settings, had);

    return copyDifferences(settings, from, {
        bytes: bytes.filter((i) => isKnown || i === CAN_BYTE),
        fields: names,
    });
};

// Without a backup, and without knowing what is there. Only for a controller that
// doesn't say anything, because everything else can be written after reading.
export const approveBlindWrite = (
    settings: Settings,
    had: readonly Settings[],
    { answers, bytes, live }: SilenceEvidence,
    // The same as in a plan
    factory?: Settings
) => {
    if (live && live.rpm !== 0) {
        throw new Problem('writeMotor', `REV_4713 Motor at ${live.rpm} RPM`);
    }

    if (live || answers) {
        throw new Problem('writeAnswers', `REV_4714 ${answers} answers`);
    }

    // Either the connection is bad, or the adapter repeats what is sent. Nobody
    // knows then if the controller is silent.
    if (bytes) {
        throw new Problem('writeNoise', `REV_4715 ${bytes} bytes, no answer`);
    }

    checkFactory(settings, factory);

    if (isFromCan(settings)) {
        throw new Error('REV_4739 The CAN bus does not have everything');
    }

    if (blindSettings(settings, had).join() !== settings.join()) {
        throw new Error(
            'REV_4716 Unknown data that is not from this controller'
        );
    }

    return new WriteOrder(KEY, settings, null);
};

export interface Differences {
    // Bytes without a field, also the CAN bus settings
    bytes: readonly number[];
    fields: readonly FieldName[];
}

// Everything that is different and that counts
export const differences = (a: Settings, b: Settings): Differences => ({
    bytes: differentBytes(a, b).filter((i) => (a[i] ^ b[i]) & ~USED[i]),
    fields: changedFields(a, b),
});

// Copies only these
export const copyDifferences = (
    from: Settings,
    to: Settings,
    { bytes, fields: names }: Differences
): Settings =>
    names
        .reduce((result, x) => copyField(from, result, fields[x]), to)
        .map((x, i) =>
            bytes.includes(i) ? (x & USED[i]) | (from[i] & ~USED[i]) : x
        );
