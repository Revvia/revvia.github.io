import { errorName, Problem } from '../controller/problem';
import type { RecordingEvent, RecordingInfo } from '../recording/recording';

// What is stored at once
export interface RecordingPart {
    events: RecordingEvent[];
    frames: Uint8Array | null;
    info: RecordingInfo;
}

const DATABASE = 'revvia-recordings';
const VERSION = 1;
const ALL = ['events', 'frames', 'info'];
const CLAIM_TIME = 300;
// With the ID. While this is held, some tab is still recording.
const LOCK_NAME = 'revvia-recording-';
// With the kind of adapter, while some tab uses it
const SOURCE_LOCK_NAME = 'revvia-source-';

const storageProblem = (error: unknown) => {
    if (error instanceof Problem) {
        return error;
    }

    return errorName(error) === 'QuotaExceededError'
        ? new Problem('storageFull', `REV_6401 ${error}`)
        : new Problem('storageFailed', `REV_6402 ${error}`);
};

const result = <T>(request: IDBRequest<T>) =>
    new Promise<T>((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });

const finished = (transaction: IDBTransaction) =>
    new Promise<void>((resolve, reject) => {
        transaction.oncomplete = () => resolve();
        // Without space, this is the one that comes.
        transaction.onabort = () => reject(transaction.error);
    });

// Everything that belongs to one recording
const range = (id: number) => IDBKeyRange.bound([id, 0], [id, Infinity]);

// Keeps recordings in the browser's database, in small parts, so that a crash
// loses at most the last seconds.
//
// info: one RecordingInfo for each recording, by "id"
// frames: chunks of FrameBuffer, by [id, number]
// events: RecordingEvents, by [id, n]
export class RecordingStore {
    private _database: Promise<IDBDatabase> | null = null;

    // Stores all of it or nothing. Existing events are replaced.
    async append({ events, frames, info }: RecordingPart) {
        await this._change((stores) => {
            stores.info.put(info);

            if (frames?.length) {
                // The number of the chunk is how many frames there are with it.
                stores.frames.put(frames, [info.id, info.frames]);
            }

            for (const event of events) {
                stores.events.put(event, [info.id, event.n]);
            }

            // Without this, nothing arrives when the page is closing.
            stores.info.transaction.commit();
        });
    }

    // Makes sure that only one tab uses this kind of adapter. Returns a function to
    // give it back, or null when another tab has it. Waits a moment, because one
    // that was given back isn't free right away.
    claim(kind: string) {
        const abort = new AbortController();
        const timer = setTimeout(() => abort.abort(), CLAIM_TIME);

        return new Promise<(() => void) | null>((resolve) => {
            if (!navigator.locks) {
                resolve(() => {});

                return;
            }

            navigator.locks
                .request(
                    `${SOURCE_LOCK_NAME}${kind}`,
                    { signal: abort.signal },
                    () => new Promise<void>((release) => resolve(release))
                )
                .catch(() => resolve(null));
        }).finally(() => clearTimeout(timer));
    }

    // Returns the ID.
    async create(info: Omit<RecordingInfo, 'id'>) {
        let id = 0;
        await this._change((stores) => {
            const request = stores.info.add(info);
            request.onsuccess = () => (id = request.result as number);
        });

        return id;
    }

    async events(id: number): Promise<RecordingEvent[]> {
        const stores = await this._stores('readonly');

        return result(stores.events.getAll(range(id)));
    }

    // Gives the frames in chunks, so that they are never all in memory.
    async forEachChunk(id: number, action: (chunk: Uint8Array) => void) {
        let last = 0;

        for (;;) {
            const stores = await this._stores('readonly');
            const keys = IDBKeyRange.bound([id, last], [id, Infinity], true);
            const request = stores.frames.openCursor(keys);
            const cursor = await result(request);

            if (!cursor) {
                return;
            }

            [, last] = cursor.key as [number, number];
            action(cursor.value);
        }
    }

    // Null when it was deleted.
    async get(id: number): Promise<RecordingInfo | null> {
        const stores = await this._stores('readonly');

        return (await result(stores.info.get(id))) ?? null;
    }

    // Marks a recording as being made, until the returned function is called or
    // the tab is closed.
    hold(id: number) {
        let release = () => {};
        const released = new Promise<void>((resolve) => (release = resolve));
        navigator.locks
            ?.request(`${LOCK_NAME}${id}`, () => released)
            .catch(() => {});

        return release;
    }

    // The recordings that some tab is making now
    async held() {
        const { held = [] } = (await navigator.locks?.query()) ?? {};

        return held
            .filter(({ name }) => name?.startsWith(LOCK_NAME))
            .map(({ name }) => +name!.slice(LOCK_NAME.length));
    }

    // The newest first
    async list(): Promise<RecordingInfo[]> {
        const stores = await this._stores('readonly');
        const list = await result(stores.info.getAll());

        return list.reverse();
    }

    // Only when the condition is true for what is stored now.
    async remove(id: number, condition = (_info: RecordingInfo) => true) {
        await this._change((stores) => {
            const request = stores.info.get(id);
            request.onsuccess = () => {
                if (request.result && condition(request.result)) {
                    stores.info.delete(id);
                    stores.frames.delete(range(id));
                    stores.events.delete(range(id));
                }
            };
        });
    }

    // Asks the browser not to delete this when space gets low.
    async protect() {
        await navigator.storage?.persist?.().catch(() => false);
    }

    // Bytes that are left for this app. Null when the browser doesn't say.
    async space() {
        const { quota, usage } =
            (await navigator.storage?.estimate?.().catch(() => null)) ?? {};

        return quota === undefined || usage === undefined
            ? null
            : Math.max(0, quota - usage);
    }

    // Changes a recording that is complete. "change" gets what is stored now,
    // because another tab can have changed it, and returns null to leave it. This
    // returns null when nothing was changed, also because it was deleted.
    async update(
        id: number,
        change: (info: RecordingInfo) => RecordingInfo | null,
        events: RecordingEvent[] = []
    ) {
        let changed: RecordingInfo | null = null;
        await this._change((stores) => {
            const request = stores.info.get(id);
            request.onsuccess = () => {
                changed = request.result ? change(request.result) : null;

                if (changed) {
                    stores.info.put(changed);
                    events.forEach((x) => stores.events.put(x, [id, x.n]));
                }
            };
        });

        return changed as RecordingInfo | null;
    }

    private async _change(
        action: (stores: Record<string, IDBObjectStore>) => void
    ) {
        try {
            const stores = await this._stores('readwrite');
            const done = finished(stores.info.transaction);
            // When the action fails, this has the same reason.
            done.catch(() => {});
            action(stores);
            await done;
        } catch (error) {
            throw storageProblem(error);
        }
    }

    private _open() {
        const request = indexedDB.open(DATABASE, VERSION);
        request.onupgradeneeded = () => {
            const database = request.result;
            database.createObjectStore('info', {
                autoIncrement: true,
                keyPath: 'id',
            });
            database.createObjectStore('frames');
            database.createObjectStore('events');
        };

        return result(request).then((database) => {
            // The browser can close it, and a later version of the app changes it.
            const forget = () => {
                database.close();
                this._database = null;
            };
            database.onclose = forget;
            database.onversionchange = forget;

            return database;
        });
    }

    private async _stores(mode: IDBTransactionMode) {
        try {
            this._database ??= this._open();
            const transaction = (await this._database).transaction(ALL, mode);

            return Object.fromEntries(
                ALL.map((name) => [name, transaction.objectStore(name)])
            );
        } catch (error) {
            this._database = null;
            throw storageProblem(error);
        }
    }
}
