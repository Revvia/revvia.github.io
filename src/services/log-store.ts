import { errorName, Problem } from '../controller/problem';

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

// Everything that belongs to one log
const range = (id: number) => IDBKeyRange.bound([id, 0], [id, Infinity]);

// How many are read at once. Each has the data of some seconds.
const READ_CHUNKS = 50;

// What is stored at once
export interface LogPart<Info, Event, Chunk> {
    chunk: Chunk | null;
    // How much there is with this chunk. It is the number of the chunk, so it has
    // to grow with every one.
    count: number;
    events: Event[];
    info: Info;
}

// Keeps logs in the browser's database, in small parts, so that a crash loses at
// most the last seconds. Each kind of log has a database of its own, so a change
// for one can't lose anything of the others.
//
// info: one Info for each log, by "id"
// events: by [id, n]
// The one with the name in the constructor: chunks, by [id, count]
export abstract class LogStore<
    Info extends { id: number },
    Event extends { n: number },
    Chunk,
> {
    private _database: Promise<IDBDatabase> | null = null;

    constructor(
        private _databaseName: string,
        private _chunksName: string,
        // With the ID. While this is held, some tab is still making the log.
        private _lockName: string
    ) {}

    // Returns the ID.
    async create(info: Omit<Info, 'id'>) {
        let id = 0;
        await this._change((stores) => {
            const request = stores.info.add(info);
            request.onsuccess = () => (id = request.result as number);
        });

        return id;
    }

    async events(id: number): Promise<Event[]> {
        const stores = await this._stores('readonly');

        return result(stores.events.getAll(range(id)));
    }

    // Gives the chunks in order, and waits for the action each time, so that they are
    // never all in memory. Reading each one alone takes several times as long.
    async forEachChunk(id: number, action: (chunk: Chunk) => unknown) {
        let last = 0;

        for (;;) {
            const stores = await this._stores('readonly');
            const store = stores[this._chunksName];
            const wanted = IDBKeyRange.bound([id, last], [id, Infinity], true);
            const [keys, chunks] = await Promise.all([
                result(store.getAllKeys(wanted, READ_CHUNKS)),
                result<Chunk[]>(store.getAll(wanted, READ_CHUNKS)),
            ]);

            for (const chunk of chunks) {
                await action(chunk);
            }

            if (keys.length < READ_CHUNKS) {
                return;
            }

            [, last] = keys[keys.length - 1] as [number, number];
        }
    }

    // Null when it was deleted.
    async get(id: number): Promise<Info | null> {
        const stores = await this._stores('readonly');

        return (await result(stores.info.get(id))) ?? null;
    }

    // Marks a log as being made, until the returned function is called or the tab
    // is closed.
    hold(id: number) {
        let release = () => {};
        const released = new Promise<void>((resolve) => (release = resolve));
        navigator.locks
            ?.request(`${this._lockName}${id}`, () => released)
            .catch(() => {});

        return release;
    }

    // The logs that some tab is making now
    async held() {
        const { held = [] } = (await navigator.locks?.query()) ?? {};

        return held
            .filter(({ name }) => name?.startsWith(this._lockName))
            .map(({ name }) => +name!.slice(this._lockName.length));
    }

    // The newest first
    async list(): Promise<Info[]> {
        const stores = await this._stores('readonly');
        const list = await result(stores.info.getAll());

        return list.reverse();
    }

    // Only when the condition is true for what is stored now.
    async remove(id: number, condition = (_info: Info) => true) {
        await this._change((stores) => {
            const request = stores.info.get(id);
            request.onsuccess = () => {
                if (request.result && condition(request.result)) {
                    stores.info.delete(id);
                    stores[this._chunksName].delete(range(id));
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

    // Changes a log that is complete. "change" gets what is stored now, because
    // another tab can have changed it, and returns null to leave it. This returns
    // null when nothing was changed, also because it was deleted.
    async update(
        id: number,
        change: (info: Info) => Info | null,
        events: Event[] = []
    ) {
        let changed: Info | null = null;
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

        return changed as Info | null;
    }

    // Stores all of it or nothing. Existing events are replaced. With "mustExist",
    // nothing is stored for a log that was removed. Returns if it was stored.
    protected async _append(
        { chunk, count, events, info }: LogPart<Info, Event, Chunk>,
        mustExist = false
    ) {
        let isStored = true;
        const store = (stores: Record<string, IDBObjectStore>) => {
            stores.info.put(info);

            if (chunk) {
                stores[this._chunksName].put(chunk, [info.id, count]);
            }

            for (const event of events) {
                stores.events.put(event, [info.id, event.n]);
            }

            // Without this, nothing arrives when the page is closing.
            stores.info.transaction.commit();
        };
        await this._change((stores) => {
            if (!mustExist) {
                store(stores);

                return;
            }

            const request = stores.info.getKey(info.id);
            request.onsuccess = () => {
                isStored = request.result !== undefined;

                if (isStored) {
                    store(stores);
                }
            };
        });

        return isStored;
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
        const request = indexedDB.open(this._databaseName, 1);
        request.onupgradeneeded = () => {
            const database = request.result;
            database.createObjectStore('info', {
                autoIncrement: true,
                keyPath: 'id',
            });
            database.createObjectStore(this._chunksName);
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
            const names = ['events', this._chunksName, 'info'];
            const transaction = (await this._database).transaction(names, mode);

            return Object.fromEntries(
                names.map((name) => [name, transaction.objectStore(name)])
            );
        } catch (error) {
            this._database = null;
            throw storageProblem(error);
        }
    }
}
