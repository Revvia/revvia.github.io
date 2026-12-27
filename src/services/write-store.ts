import { FieldName, fieldNames } from '../fields';
import { isSettings, Settings } from '../controller/field-values';
import { isSameSettings } from '../controller/write-order';
import { Problem } from '../controller/problem';
import {
    ControllerRecord,
    LastWrite,
    writeTask,
} from '../controller/write-state';

export const STATE_KEY = 'writeState';
export const BACKUPS_KEY = 'writeBackups';
const VERSION = 1;
const MAX_BACKUPS = 20;
// The ones with a problem that isn't solved are always kept.
const MAX_RECORDS = 10;

// What was there and what was sent, for one write. This is only a list for the
// user, and nothing is decided from it. All settings are in the layout of what is
// read.
export interface Backup {
    // Null when that wasn't read
    before: Settings | null;
    // What was to be changed. Null when that was everything.
    fields: readonly FieldName[] | null;
    id: number;
    sent: Settings;
    time: number;
}

// If this device knows these settings from a controller that it wrote to. They were
// in it, or should be.
export const isOwn = (
    backups: readonly Backup[],
    records: readonly ControllerRecord[],
    settings: Settings
) =>
    [
        ...backups.flatMap((x) => [x.before, x.sent]),
        ...records.flatMap((x) => [x.base, x.wanted]),
    ].some((x) => x && isSameSettings(x, settings));

// With each change, it gets a higher number than all others.
type Stored = ControllerRecord & { revision: number };

const isNames = (x: any): x is FieldName[] =>
    Array.isArray(x) && x.every((y) => fieldNames.includes(y));

const isNumbers = (x: any): x is number[] =>
    Array.isArray(x) && x.every(Number.isFinite);

const isFlag = (x: any) => typeof x === 'boolean';

const isWrite = (x: any): x is LastWrite =>
    !!x &&
    isFlag(x.confirmed) &&
    (x.fields === null || isNames(x.fields)) &&
    isNumbers([x.pages, x.time]);

const isStored = (x: any): x is Stored =>
    !!x &&
    isNumbers([x.id, x.readTime, x.revision]) &&
    [x.isClosed, x.isRestarted, x.isStranger, x.isUnread].every(isFlag) &&
    [true, false, null].includes(x.fault) &&
    (x.base === null || isSettings(x.base)) &&
    (x.now === null || isSettings(x.now)) &&
    isSettings(x.wanted) &&
    isNames(x.learned) &&
    !!x.accepted &&
    isNames(x.accepted.fields) &&
    isNumbers(x.accepted.bytes) &&
    !!x.portsBefore &&
    isNames(Object.keys(x.portsBefore)) &&
    isNumbers(Object.values(x.portsBefore)) &&
    isWrite(x.write);

const isBackup = (x: any): x is Backup =>
    !!x &&
    (x.before === null || isSettings(x.before)) &&
    (x.fields === null || isNames(x.fields)) &&
    isNumbers([x.id, x.time]) &&
    isSettings(x.sent);

// Leaves out what it doesn't understand.
const load = <T>(key: string, isValid: (x: any) => x is T): T[] => {
    try {
        const [version, items] = JSON.parse(localStorage.getItem(key) ?? '[]');

        return version === VERSION ? items.filter(isValid) : [];
    } catch (_ignore) {
        return [];
    }
};

const save = (key: string, items: unknown[]) => {
    const text = JSON.stringify([VERSION, items]);

    // An old state could say that all is well, so it must not stay when the new
    // one doesn't fit. Without the old one, there is also more space.
    for (const prepare of [
        () => {},
        () => key === STATE_KEY && localStorage.removeItem(key),
    ]) {
        try {
            prepare();
            localStorage.setItem(key, text);

            if (localStorage.getItem(key) === text) {
                return true;
            }
        } catch (_ignore) {
            // Not available or full
        }
    }

    return false;
};

// Keeps what is known about the controllers, and the backups, on this device. So
// a crash or an empty battery doesn't lose them. In localStorage, because that is
// done as soon as it returns, and other tabs see it.
export class WriteStore {
    // The last change could be stored. Otherwise only this tab knows it.
    isStored = true;
    // What this tab has changed, or could not store
    private _own = new Map<number, Stored>();

    backups() {
        return load(BACKUPS_KEY, isBackup);
    }

    // Stores the state and a backup before anything is sent. Returns the backup
    // that is on the device by then, or throws a Problem.
    begin(record: ControllerRecord, backup: Omit<Backup, 'id'>): Backup {
        const others = this.backups();
        const id = Math.max(0, ...others.map((x) => x.id)) + 1;
        save(BACKUPS_KEY, [{ ...backup, id }, ...others].slice(0, MAX_BACKUPS));
        this.put(record);
        const stored = this.backups().find((x) => x.id === id);

        if (!stored || !this.isStored) {
            throw new Problem(
                'writeNoBackup',
                'REV_4712 The backup could not be stored'
            );
        }

        return stored;
    }

    get(id: number) {
        return this.records().find((x) => x.id === id) ?? null;
    }

    // If this is still what is known. It was read from here.
    has(record: ControllerRecord) {
        const { revision } = record as Stored;

        return this._all().some(
            (x) => x.id === record.id && x.revision === revision
        );
    }

    nextId() {
        return Math.max(0, ...this._all().map((x) => x.id)) + 1;
    }

    put(record: ControllerRecord) {
        const others = this._all();
        const revision = Math.max(0, ...others.map((x) => x.revision)) + 1;
        this._own.set(record.id, { ...record, revision });
        this._save();
    }

    // The last one that was written is the first.
    records(): ControllerRecord[] {
        return this._all();
    }

    // For when nothing was sent after all. "last" is what was known before.
    undo(id: number, last: ControllerRecord | null, backups: Backup[]) {
        save(BACKUPS_KEY, backups);

        if (last) {
            this.put(last);
        } else {
            this._own.delete(id);
            this._save(id);
        }
    }

    private _all() {
        const result = new Map(
            load(STATE_KEY, isStored).map((x) => [x.id, x] as const)
        );

        for (const [id, own] of this._own) {
            // Another tab may know something newer.
            if ((result.get(id)?.revision ?? 0) <= own.revision) {
                result.set(id, own);
            }
        }

        return [...result.values()].sort((a, b) => b.revision - a.revision);
    }

    private _save(removed?: number) {
        const records = this._all().filter(
            (x, i) =>
                x.id !== removed &&
                (i < MAX_RECORDS || writeTask(x) === 'problem')
        );
        this.isStored = save(STATE_KEY, records);

        if (!this.isStored) {
            // The ones from other tabs may be gone from the device now.
            records.forEach((x) => this._own.set(x.id, x));
        }
    }
}
