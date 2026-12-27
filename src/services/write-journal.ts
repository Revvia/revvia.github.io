import { FieldName, fieldNames } from '../fields';
import { Problem } from '../controller/problem';
import { isSettings, Settings } from '../controller/field-values';
import { steadyNow } from '../controller/clock';
import { Comparison, writeTask } from '../controller/write-verdict';

export const JOURNAL_KEY = 'writes';
const VERSION = 1;
// The ones with a problem that isn't solved are always kept.
const MAX_RECORDS = 20;

// One write to a controller, and at the same time the backup of what it had.
// write-verdict.ts says what that means. All settings are in the layout of what
// is read.
export interface WriteRecord {
    // The controller didn't take these, and the user goes on with what it has
    // instead. "sent" has that by then, because it is what is compared.
    accepted: FieldName[];
    // What it had right before. Null when that wasn't read.
    before: Settings | null;
    // The last comparison. Until there is one, bytes may have been sent, and
    // what the controller has isn't known.
    check: Comparison | null;
    // The controller confirmed it. It can also store something without that.
    confirmed: boolean;
    // What was to be changed. Null when that was everything.
    fields: FieldName[] | null;
    id: number;
    // The user closed the message, or a later write solved it.
    isClosed: boolean;
    // How many of the 7 pages were sent completely
    pages: number;
    sent: Settings;
    time: number;
}

type Changes = Partial<
    Pick<
        WriteRecord,
        'accepted' | 'check' | 'confirmed' | 'isClosed' | 'pages' | 'sent'
    >
>;

const isCheck = (x: any): x is Comparison =>
    !!x &&
    [x.isKept, x.isLater].every((y) => typeof y === 'boolean') &&
    [true, false, null].includes(x.memoryFault) &&
    isSettings(x.now) &&
    Number.isFinite(x.time);

const isNames = (x: any): x is FieldName[] =>
    Array.isArray(x) && x.every((y) => fieldNames.includes(y));

const isRecord = (x: any): x is WriteRecord =>
    !!x &&
    isNames(x.accepted) &&
    (x.before === null || isSettings(x.before)) &&
    (x.check === null || isCheck(x.check)) &&
    (x.fields === null || isNames(x.fields)) &&
    [x.id, x.pages, x.time].every(Number.isFinite) &&
    isSettings(x.sent) &&
    [x.confirmed, x.isClosed].every((y) => typeof y === 'boolean');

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
                accepted: [],
                check: null,
                confirmed: false,
                id,
                isClosed: false,
                pages: 0,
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

    update(id: number, changes: Changes) {
        this._save(
            this.records().map((x) => (x.id === id ? { ...x, ...changes } : x))
        );
    }

    private _save(records: WriteRecord[]) {
        const kept = records.filter(
            (x, i) => i < MAX_RECORDS || writeTask(x) === 'problem'
        );

        try {
            localStorage.setItem(JOURNAL_KEY, JSON.stringify([VERSION, kept]));
        } catch (_ignore) {
            // Not available or full. add() notices that, and nothing is sent.
        }
    }
}
