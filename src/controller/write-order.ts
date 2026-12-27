import { changedFields, copyField, fieldBits, Settings } from './field-values';
import { faultBits } from './faults';
import { FieldName, fields } from '../fields';
import { LiveData, PAGE_BYTES, PAGES, programPayload } from './protocol';
import { Problem } from './problem';

// Decides what may be written to a controller. Everything here is a pure
// function, except that a WriteOrder can only be used once.
//
// What is known about writing, and what is only assumed, is in docs/writing.md.

const COUNT = PAGES * PAGE_BYTES;
// The last bytes of pages 5, 6 and 7. The controller has no settings there, and
// sends leftovers from its memory, which are different each time.
const LEFTOVERS = [84, 101, 112, 113, 114, 115, 116, 117, 118];
// The controller has a problem with itself, the motor turned when it should not,
// or its memory or chip failed. Others can be the reason for writing, such as a
// wrong limit for the voltage.
const FORBIDDEN_FAULTS = [5, 8, 9, 23];

export const MEMORY_FAULT = 9;

// What the user has seen and confirmed
export interface WritePlan {
    // What the controller had then
    before: Settings;
    // Where the new values are from
    desired: Settings;
    fields: readonly FieldName[];
}

// What was found out right before sending
export interface WriteEvidence {
    live: LiveData | null;
    reads: readonly (Settings | null)[];
}

// The bytes with something else in them. Not only settings: some bits belong to
// no field, and nobody knows what they do.
export const differentBytes = (a: Settings, b: Settings) =>
    a.flatMap((x, i) => (x === b[i] || LEFTOVERS.includes(i) ? [] : [i]));

export const isSameSettings = (a: Settings, b: Settings) =>
    a.length === b.length && !differentBytes(a, b).length;

const isSettings = (x: Settings) =>
    x.length === COUNT &&
    x.every((y) => Number.isInteger(y) && y >= 0 && y <= 255);

// Fails unless the bits of these fields are the only ones that change.
export const assertOnly = (
    from: Settings,
    to: Settings,
    names: readonly FieldName[]
) => {
    const allowed = fieldBits(names, COUNT);
    const isExact =
        isSettings(from) &&
        isSettings(to) &&
        from.every((x, i) => !((x ^ to[i]) & ~allowed[i])) &&
        changedFields(from, to).join() === [...names].join();

    if (!isExact) {
        throw new Error('REV_4701 The bytes are not what was confirmed');
    }
};

// The bytes to send, or a Problem that says why not. This starts with the bytes
// that were just read, so everything that isn't in the plan stays.
export const checkWrite = (
    { before, desired, fields: names }: WritePlan,
    { live, reads: [first, second] }: WriteEvidence
): Settings => {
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

    const fault = faultBits(live.faults).find((x) =>
        FORBIDDEN_FAULTS.includes(x)
    );

    if (fault !== undefined) {
        throw new Problem('writeFault', `REV_4707 Fault ${fault}`);
    }

    if (names.some((x) => fields[x].readOnly) || !names.length) {
        throw new Error('REV_4708 Nothing that can be written');
    }

    const bytes = names.reduce(
        (result, name) => copyField(desired, result, fields[name]),
        second
    );
    assertOnly(second, bytes, names);

    return bytes;
};

const KEY = Symbol('approved');

// The permission to send exactly these settings, once. Only the two functions
// below make one, and MessageService sends nothing else that changes anything.
export class WriteOrder {
    readonly #settings: Settings;
    #page = 1;

    constructor(key: symbol, settings: Settings) {
        if (key !== KEY || !isSettings(settings)) {
            throw new Error('REV_4709 Not approved');
        }

        this.#settings = Object.freeze([...settings]);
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

        return programPayload(order.#settings, order.#page - 1);
    }
}

// "backup" and "bytes" are what is stored on this device by now.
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

    return new WriteOrder(KEY, bytes);
};

// Nothing is known about the controller, and the user wants it anyway.
export const approveBlindWrite = (settings: Settings) =>
    new WriteOrder(KEY, settings);

export interface WriteResult {
    // Fields that don't have what was sent
    missing: FieldName[];
    // Bytes without a field that are different
    otherBytes: number[];
    // Fields that are different and weren't to be changed
    unexpected: FieldName[];
}

// Compares what was sent with what the controller has now. "names" are the fields
// that were to be changed, or null when that was everything.
export const compareWrite = (
    sent: Settings,
    now: Settings,
    names: readonly FieldName[] | null
): WriteResult => {
    const different = changedFields(sent, now);
    const used = fieldBits(Object.keys(fields) as FieldName[], COUNT);

    return {
        missing: different.filter((x) => !names || names.includes(x)),
        otherBytes: differentBytes(sent, now).filter(
            (i) => (sent[i] ^ now[i]) & ~used[i]
        ),
        unexpected: different.filter((x) => !!names && !names.includes(x)),
    };
};
