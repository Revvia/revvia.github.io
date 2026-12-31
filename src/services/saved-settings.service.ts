import { BehaviorSubject } from 'rxjs';
import { isSettings, Settings } from '../controller/field-values';
import { load, newId, pack, setItem } from './stored-list';

export const SAVED_KEY = 'savedSettings';
export const MAX_NAME = 60;
export const MAX_NOTE = 500;

export interface SavedSettings {
    id: number;
    name: string;
    note: string;
    settings: Settings;
    // When they were saved
    time: number;
}

// Why something wasn't stored. The language file has "saved.<problem>".
export type SaveProblem =
    'failed' | 'gone' | 'nameTaken' | 'noName' | 'unreadable';

const isSaved = (x: any): x is SavedSettings =>
    !!x &&
    [x.id, x.time].every(Number.isFinite) &&
    [x.name, x.note].every((y) => typeof y === 'string') &&
    isSettings(x.settings);

// Settings that the user saved under a name, in this browser. The last one that
// was saved is the first.
export class SavedSettingsService {
    private _list = new BehaviorSubject(this._load().items);

    constructor() {
        // Another tab changed them.
        window.addEventListener('storage', ({ key }) => {
            // Null is when everything was deleted.
            if (key === SAVED_KEY || key === null) {
                this._refresh();
            }
        });
    }

    // What is stored is from a newer version or damaged. It stays as it is.
    get isUnreadable() {
        return this._load().text !== null;
    }

    add(name: string, note: string, settings: Settings): SaveProblem | null {
        return this._change(null, name, (texts, items) => [
            {
                id: newId(),
                ...texts(note),
                settings: [...settings],
                time: Date.now(),
            },
            ...items,
        ]);
    }

    list() {
        return this._list.asObservable();
    }

    // Returns false when it is still there.
    remove(id: number) {
        return this._store((items) => items.filter((x) => x.id !== id));
    }

    rename(id: number, name: string, note: string): SaveProblem | null {
        return this._change(id, name, (texts, items) =>
            items.map((x) => (x.id === id ? { ...x, ...texts(note) } : x))
        );
    }

    snapshot() {
        return this._list.getValue();
    }

    private _change(
        id: number | null,
        name: string,
        change: (
            texts: (note: string) => Pick<SavedSettings, 'name' | 'note'>,
            items: SavedSettings[]
        ) => SavedSettings[]
    ): SaveProblem | null {
        const wanted = name.trim().slice(0, MAX_NAME);
        const { items } = this._load();

        if (!wanted) {
            return 'noName';
        }

        if (this.isUnreadable) {
            return 'unreadable';
        }

        // Otherwise nobody could tell them apart.
        if (items.some((x) => x.id !== id && x.name === wanted)) {
            return 'nameTaken';
        }

        // Another tab deleted it.
        if (id !== null && !items.some((x) => x.id === id)) {
            this._refresh();

            return 'gone';
        }

        const texts = (note: string) => ({
            name: wanted,
            note: note.trim().slice(0, MAX_NOTE),
        });

        return this._store((x) => change(texts, x)) ? null : 'failed';
    }

    private _load() {
        return load(SAVED_KEY, isSaved);
    }

    private _refresh() {
        this._list.next(this._load().items);
    }

    // Always starts with what is stored now, because of other tabs.
    private _store(change: (items: SavedSettings[]) => SavedSettings[]) {
        const { items, others, text } = this._load();
        const isStored =
            text === null && setItem(SAVED_KEY, pack(change(items), others));
        this._refresh();

        return isStored;
    }
}
