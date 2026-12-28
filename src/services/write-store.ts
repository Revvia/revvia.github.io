import { FieldName, fieldNames } from '../fields';
import { isSettings, Settings } from '../controller/field-values';
import { Problem } from '../controller/problem';
import { ControllerRecord, isOpen, LastWrite } from '../controller/write-state';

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
    // The ID of its record. That may be deleted already.
    controller: number;
    // What was to be changed. Null when that was everything.
    fields: readonly FieldName[] | null;
    id: number;
    sent: Settings;
    time: number;
}

// With each change, it gets a higher number than all others.
type Stored = ControllerRecord & { revision: number };

const isNames = (x: any): x is FieldName[] =>
    Array.isArray(x) && x.every((y) => fieldNames.includes(y));

const isNumbers = (x: any): x is number[] =>
    Array.isArray(x) && x.every(Number.isFinite);

const isFlag = (x: any) => typeof x === 'boolean';

const isDifferences = (x: any) =>
    !!x && isNames(x.fields) && isNumbers(x.bytes);

const isWrite = (x: any): x is LastWrite =>
    !!x &&
    isFlag(x.arrived) &&
    isFlag(x.confirmed) &&
    isFlag(x.isBack) &&
    isDifferences(x.left) &&
    isNames(x.repeated) &&
    (x.fields === null || isNames(x.fields)) &&
    isNumbers([x.pages, x.time]);

const isStored = (x: any): x is Stored =>
    !!x &&
    isNumbers([x.id, x.readTime, x.revision]) &&
    [x.faultStays, x.isClosed, x.isRestarted, x.isUnread].every(isFlag) &&
    [x.isByHand, x.isUnproven].every((y) => y === undefined || isFlag(y)) &&
    [true, false, null].includes(x.fault) &&
    (x.base === null || isSettings(x.base)) &&
    (x.now === null || isSettings(x.now)) &&
    isSettings(x.wanted) &&
    isNames(x.learned) &&
    isDifferences(x.accepted) &&
    // Only what is known can be accepted.
    (x.now !== null || !(x.accepted.bytes.length + x.accepted.fields.length)) &&
    !!x.portsBefore &&
    isNames(Object.keys(x.portsBefore)) &&
    isNumbers(Object.values(x.portsBefore)) &&
    isWrite(x.write);

const isBackup = (x: any): x is Backup =>
    !!x &&
    (x.before === null || isSettings(x.before)) &&
    (x.fields === null || isNames(x.fields)) &&
    isNumbers([x.controller, x.id, x.time]) &&
    isSettings(x.sent);

interface Loaded<T> {
    items: T[];
    // Entries that this version can't read. They are kept as they are.
    others: unknown[];
    // Nothing of it can be read, such as when it is from a newer version. So
    // nothing may be stored over it.
    text: string | null;
}

const load = <T>(key: string, isValid: (x: any) => x is T): Loaded<T> => {
    let text: string | null = null;

    try {
        text = localStorage.getItem(key);

        if (text === null) {
            return { items: [], others: [], text };
        }

        const [version, items] = JSON.parse(text);

        if (version === VERSION && Array.isArray(items)) {
            return {
                items: items.filter(isValid),
                others: items.filter((x) => !isValid(x)),
                text: null,
            };
        }
    } catch (_ignore) {
        // Not available, or not JSON
    }

    return { items: [], others: [], text };
};

const setItem = (key: string, text: string) => {
    try {
        localStorage.setItem(key, text);

        return localStorage.getItem(key) === text;
    } catch (_ignore) {
        // Not available or full
        return false;
    }
};

const pack = (items: unknown[], others: unknown[]) =>
    JSON.stringify([VERSION, [...items, ...others]]);

// Any number that no other tab or damaged entry has
const newId = () => Math.floor(Math.random() * Number.MAX_SAFE_INTEGER) + 1;

// Keeps what is known about the controllers, and the backups, on this device. So
// a crash or an empty battery doesn't lose them. In localStorage, because that is
// done as soon as it returns, and other tabs see it.
export class WriteStore {
    // The last change could be stored. Otherwise only this tab knows it.
    isStored = true;
    // What this tab has changed, or could not store
    private _own = new Map<number, Stored>();

    // Something is stored that this version can't read. With "all", nothing can be
    // stored until it was put aside.
    get unreadable(): 'all' | 'some' | null {
        const both = [load(BACKUPS_KEY, isBackup), load(STATE_KEY, isStored)];

        return both.some((x) => x.text !== null)
            ? 'all'
            : both.some((x) => x.others.length)
              ? 'some'
              : null;
    }

    backups() {
        return load(BACKUPS_KEY, isBackup).items;
    }

    // Stores the state and a backup before anything is sent. Returns the backup
    // that is on the device by then, or throws a Problem.
    begin(record: ControllerRecord, backup: Omit<Backup, 'id'>): Backup {
        if (this.unreadable === 'all') {
            throw new Problem(
                'writeUnreadable',
                'REV_4727 Unknown stored data'
            );
        }

        const id = newId();
        this._saveBackups([{ ...backup, id }, ...this.backups()]);
        const stored = this.backups().find((x) => x.id === id);

        // Without the backup, there is nothing to take back.
        if (stored) {
            this.put(record);
        }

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
        return newId();
    }

    put(record: ControllerRecord) {
        this._own.set(record.id, {
            ...record,
            revision: Math.max(0, ...this._all().map((x) => x.revision)) + 1,
        });
        this._save();
    }

    // Moves what can't be read to another place, so that this version can store
    // something again. Nothing is deleted. Returns false when it didn't fit.
    putAside() {
        const isDone = [
            { key: BACKUPS_KEY, ...load(BACKUPS_KEY, isBackup) },
            { key: STATE_KEY, ...load(STATE_KEY, isStored) },
        ]
            .filter((x) => x.text !== null || x.others.length)
            .every(({ items, key, others, text }) => {
                const aside = `${key}.${newId()}`;

                return (
                    setItem(aside, text ?? JSON.stringify(others)) &&
                    setItem(key, pack(items, []))
                );
            });

        // What this tab could not store until now
        if (this._own.size) {
            this._save();
        }

        return isDone;
    }

    // The last one that was written is the first.
    records(): ControllerRecord[] {
        return this._all();
    }

    // For when nothing was sent after all. "last" is what was known before.
    undo(id: number, last: ControllerRecord | null, backups: Backup[]) {
        this._saveBackups(backups);

        if (last) {
            this.put(last);
        } else {
            this._own.delete(id);
            this._save(id);
        }
    }

    private _all() {
        const result = new Map(
            load(STATE_KEY, isStored).items.map((x) => [x.id, x] as const)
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
        const old = load(STATE_KEY, isStored);
        const records = this._all().filter(
            (x, i) => x.id !== removed && (i < MAX_RECORDS || isOpen(x))
        );
        this.isStored =
            old.text === null && setItem(STATE_KEY, pack(records, old.others));

        if (this.isStored) {
            return;
        }

        // Only this tab knows them now, whatever other tabs do.
        records.forEach((x) => this._own.set(x.id, x));

        // An old state could say that all is well, so it must not stay when the
        // new one doesn't fit. A problem stays, because that is never too good.
        const rest = old.items.filter(
            (x) =>
                x.id !== removed &&
                (isOpen(x) || this._own.get(x.id)?.revision === x.revision)
        );

        if (old.text === null && rest.length < old.items.length) {
            const text = pack(rest, old.others);

            if (!setItem(STATE_KEY, text)) {
                try {
                    // Without the old one, there is more space.
                    localStorage.removeItem(STATE_KEY);
                } catch (_ignore) {
                    // Not available
                }

                setItem(STATE_KEY, text);
            }
        }
    }

    private _saveBackups(backups: Backup[]) {
        const { others, text } = load(BACKUPS_KEY, isBackup);

        if (text === null) {
            setItem(BACKUPS_KEY, pack(backups.slice(0, MAX_BACKUPS), others));
        }
    }
}
