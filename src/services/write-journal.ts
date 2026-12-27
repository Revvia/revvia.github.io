import { FieldName, fieldNames } from '../fields';
import { PAGE_BYTES, PAGES } from '../controller/protocol';
import { Problem } from '../controller/problem';
import { Settings } from '../controller/field-values';
import { steadyNow } from '../controller/clock';

export const JOURNAL_KEY = 'writes';
const VERSION = 1;
// The ones that aren't finished are always kept.
const MAX_RECORDS = 20;

const STATES = [
    // Bytes may have been sent, and what the controller has isn't known.
    'open',
    // Read back twice, and everything is what was sent
    'stored',
    // Read back twice, but something is different
    'partly',
    // The user closed the message about an open one.
    'closed',
] as const;

// One write to a controller, and at the same time the backup of what it had
export interface WriteRecord {
    // What it had right before. Null when that wasn't read.
    before: Settings | null;
    // What was to be changed. Null when that was everything.
    fields: FieldName[] | null;
    id: number;
    // How many of the 7 pages were sent completely
    pages: number;
    sent: Settings;
    state: (typeof STATES)[number];
    // The controller confirmed it. It can also store something without that.
    confirmed: boolean;
    time: number;
}

const isSettings = (x: unknown) =>
    Array.isArray(x) &&
    x.length === PAGES * PAGE_BYTES &&
    x.every((y) => Number.isInteger(y) && y >= 0 && y <= 255);

const isRecord = (x: any): x is WriteRecord =>
    !!x &&
    (x.before === null || isSettings(x.before)) &&
    (x.fields === null ||
        (Array.isArray(x.fields) &&
            x.fields.every((y: any) => fieldNames.includes(y)))) &&
    [x.id, x.pages, x.time].every(Number.isFinite) &&
    isSettings(x.sent) &&
    STATES.includes(x.state) &&
    typeof x.confirmed === 'boolean';

// Remembers every write on this device, so that a crash or an empty battery
// doesn't lose the settings that were there, or that something went wrong. In
// localStorage, because that is done as soon as it returns.
export class WriteJournal {
    // Stores it before anything is sent. Returns what is on the device by then.
    // Throws a Problem when that isn't possible.
    add(record: Pick<WriteRecord, 'before' | 'fields' | 'sent'>): WriteRecord {
        const others = this.records();
        const id = Math.max(0, ...others.map((x) => x.id)) + 1;
        this._save([
            {
                ...record,
                confirmed: false,
                id,
                pages: 0,
                state: 'open',
                time: steadyNow(),
            },
            ...others,
        ]);
        const stored = this.get(id);

        if (!stored) {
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

    // Newest first. Never throws, and leaves out what it doesn't understand.
    records(): WriteRecord[] {
        try {
            const [version, records] = JSON.parse(
                localStorage.getItem(JOURNAL_KEY) ?? '[]'
            );

            return version === VERSION ? records.filter(isRecord) : [];
        } catch (_ignore) {
            return [];
        }
    }

    // For when nothing was sent after all
    remove(id: number) {
        this._save(this.records().filter((x) => x.id !== id));
    }

    update(
        id: number,
        changes: Partial<Pick<WriteRecord, 'confirmed' | 'pages' | 'state'>>
    ) {
        this._save(
            this.records().map((x) => (x.id === id ? { ...x, ...changes } : x))
        );
    }

    private _save(records: WriteRecord[]) {
        const kept = records.filter(
            (x, i) => i < MAX_RECORDS || x.state === 'open'
        );

        try {
            localStorage.setItem(JOURNAL_KEY, JSON.stringify([VERSION, kept]));
        } catch (_ignore) {
            // Not available or full. add() notices that, and nothing is sent.
        }
    }
}
