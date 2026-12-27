import { CAN_BYTE } from './can-setting';
import {
    changedFields,
    copyField,
    fieldBits,
    isSettings,
    Settings,
} from './field-values';
import { faultBits } from './faults';
import { FieldName, fieldNames, fields } from '../fields';
import { LiveData, PAGE_BYTES, PAGES, programPayload } from './protocol';
import { Problem } from './problem';
import { toWriteLayout, WRITTEN_WEAK_FLUX_BYTE } from './write-layout';

// Decides what may be written to a controller. Everything here is a pure
// function, except that a WriteOrder can only be used once.
//
// What is known about writing, and what is only assumed, is in docs/writing.md.

const COUNT = PAGES * PAGE_BYTES;
// These don't count when settings are compared. The last bytes of page 7 are
// leftovers from the memory of the controller, which are different each time.
// The other one is never sent as it was read, see write-layout.ts, and nobody
// knows what the controller has there after a write.
const NOT_COMPARED = [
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

export const MEMORY_FAULT = 9;

// What the user has seen and confirmed
export interface WritePlan {
    // What the controller had then
    before: Settings;
    // Where the new values are from
    desired: Settings;
    // The faults that the user wants to write with
    faults: readonly number[];
    fields: readonly FieldName[];
    // The user wants everything of it, because it is from a file or a backup. So
    // what the controller has already is wanted, too.
    isWhole: boolean;
    // Also write the CAN bus settings
    withCan: boolean;
}

// What was found out right before sending
export interface WriteEvidence {
    live: LiveData | null;
    reads: readonly (Settings | null)[];
}

// The bytes with something else in them. Not only settings: some bits belong to
// no field, and nobody knows what they do.
export const differentBytes = (a: Settings, b: Settings) =>
    a.flatMap((x, i) => (x === b[i] || NOT_COMPARED.includes(i) ? [] : [i]));

export const isSameSettings = (a: Settings, b: Settings) =>
    a.length === b.length && !differentBytes(a, b).length;

// What the controller will have, without the bytes that it changes by itself. This
// starts with "from", so everything that isn't in the plan stays.
export const applyPlan = (
    from: Settings,
    {
        desired,
        fields: names,
        withCan,
    }: Pick<WritePlan, 'desired' | 'fields' | 'withCan'>
): Settings => {
    const result = names.reduce<Settings>(
        (bytes, name) => copyField(desired, bytes, fields[name]),
        from
    );

    return withCan
        ? result.map((x, i) => (i === CAN_BYTE ? desired[i] : x))
        : result;
};

// Fails unless the bits of these fields are the only ones that change.
export const assertOnly = (
    from: Settings,
    to: Settings,
    names: readonly FieldName[],
    withCan = false
) => {
    const allowed = fieldBits(names, COUNT);
    allowed[CAN_BYTE] = withCan ? 0xff : 0;
    const isExact =
        isSettings(from) &&
        isSettings(to) &&
        from.every((x, i) => !((x ^ to[i]) & ~allowed[i])) &&
        (from[CAN_BYTE] !== to[CAN_BYTE]) === withCan &&
        changedFields(from, to).join() === [...names].join();

    if (!isExact) {
        throw new Error('REV_4701 The bytes are not what was confirmed');
    }
};

// The settings to write, or a Problem that says why not
export const checkWrite = (
    plan: WritePlan,
    { live, reads: [first, second] }: WriteEvidence
): Settings => {
    const { before, faults, fields: names, withCan } = plan;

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

    if (names.some((x) => fields[x].readOnly) || !(names.length || withCan)) {
        throw new Error('REV_4708 Nothing that can be written');
    }

    const bytes = applyPlan(second, plan);
    assertOnly(second, bytes, names, withCan);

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

// Where the settings for a write without reading are from
export interface BlindSource {
    // The last that is known. Null when nothing was read before.
    before: Settings | null;
    // They were in this controller, or should be. Then all of them are wanted.
    isOwn: boolean;
}

// What may be written without reading. The data without a known meaning in a file
// from somebody else stays out, like after reading, as long as the own is known.
export const blindSettings = (
    settings: Settings,
    { before, isOwn }: BlindSource
): Settings =>
    before && !isOwn
        ? copyDifferences(settings, before, {
              bytes: [CAN_BYTE],
              fields: changedFields(before, settings),
          })
        : settings;

// Without a backup, and without knowing what is there. Only for a controller that
// doesn't say anything, because everything else can be written after reading.
export const approveBlindWrite = (
    settings: Settings,
    source: BlindSource,
    { answers, bytes, live }: SilenceEvidence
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

    if (blindSettings(settings, source).join() !== settings.join()) {
        throw new Error(
            'REV_4716 Unknown data that is not from this controller'
        );
    }

    return new WriteOrder(KEY, settings, null);
};

export interface Differences {
    // Bytes without a field, also the CAN bus settings
    bytes: number[];
    fields: FieldName[];
}

const USED = fieldBits(fieldNames, COUNT);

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
