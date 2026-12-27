import 'fake-indexeddb/auto';
import assert from 'node:assert/strict';
import { IDBFactory } from 'fake-indexeddb';
import { beforeEach, test } from 'node:test';
import { Problem } from '../src/controller/problem';
import type { RecordingEvent, RecordingInfo } from '../src/recording/recording';
import { RecordingStore } from '../src/services/recording-store';
import { until, wait } from './helpers';

// The real class, with a database in memory that follows the same standard

let store: RecordingStore;
beforeEach(() => {
    globalThis.indexedDB = new IDBFactory();
    store = new RecordingStore();
});

const info = (changes: Partial<RecordingInfo> = {}): RecordingInfo => ({
    app: 'x',
    background: 0,
    bitRate: 250,
    damaged: 0,
    ended: null,
    frames: 0,
    id: 1,
    interrupted: 0,
    lost: 0,
    lostUnknown: 0,
    saved: 1,
    segments: [],
    source: 'Test',
    sourceKind: 'usb',
    started: 1,
    ...changes,
});
const create = () => {
    const { id: _id, ...rest } = info();

    return store.create(rest);
};
const event = (n: number, text: string): RecordingEvent => ({
    kind: 'source',
    n,
    text,
    time: n,
});
const chunks = async (id: number) => {
    const all: number[][] = [];
    await store.forEachChunk(id, (x) => all.push([...x]));

    return all;
};
const append = (id: number, frames: number, ...bytes: number[]) =>
    store.append({
        events: [event(frames, `e${frames}`)],
        frames: bytes.length ? Uint8Array.from(bytes) : null,
        info: info({ frames, id }),
    });

test('keeps the parts of several recordings apart and in order', async () => {
    const first = await create();
    const second = await create();
    assert.notEqual(first, second);

    // More than 9, because their order must not be the one of texts.
    for (let i = 1; i <= 12; i += 1) {
        await append(first, i, i, 100);
        await append(second, i * 1000, i, 200);
    }

    // Without frames there is no part.
    await append(first, 12);
    assert.deepEqual(
        await chunks(first),
        Array.from({ length: 12 }, (_unused, i) => [i + 1, 100])
    );
    assert.deepEqual(
        (await chunks(second)).map((x) => x[1]),
        Array(12).fill(200)
    );
    assert.deepEqual(
        (await store.events(first)).map((x) => x.text),
        Array.from({ length: 12 }, (_unused, i) => `e${i + 1}`)
    );
    assert.equal((await store.get(first))!.frames, 12);
    assert.deepEqual(
        (await store.list()).map((x) => x.id),
        [second, first]
    );

    await store.remove(first);
    assert.equal(await store.get(first), null);
    assert.deepEqual(await chunks(first), []);
    assert.deepEqual(await store.events(first), []);
    assert.equal((await chunks(second)).length, 12);
    assert.equal((await store.events(second)).length, 12);
});

test('a part does not wait for anything, because the page may close', async () => {
    const id = await create();
    const { commit } = IDBTransaction.prototype;
    let count = 0;
    IDBTransaction.prototype.commit = function () {
        count += 1;
        commit.call(this);
    };

    try {
        await append(id, 1, 1);
    } finally {
        IDBTransaction.prototype.commit = commit;
    }

    assert.equal(count, 1);
    assert.deepEqual(await chunks(id), [[1]]);
});

test('replaces an event that was changed', async () => {
    const id = await create();
    await append(id, 1, 5);
    await store.append({
        events: [event(1, 'changed'), event(2, 'new')],
        frames: null,
        info: info({ frames: 1, id }),
    });
    assert.deepEqual(
        (await store.events(id)).map((x) => x.text),
        ['changed', 'new']
    );
});

test('changes and deletes what is stored now, or nothing', async () => {
    const id = await create();
    // It ended meanwhile.
    await store.append({
        events: [],
        frames: Uint8Array.of(1),
        info: info({ ended: 5, frames: 7, id }),
    });
    const onlyCutOff = (x: RecordingInfo) => x.ended === null;
    await store.remove(id, onlyCutOff);
    assert.equal((await chunks(id)).length, 1);
    assert.equal(
        await store.update(id, (x) => (onlyCutOff(x) ? x : null), [
            event(1, 'x'),
        ]),
        null
    );
    assert.deepEqual(await store.events(id), []);
    const changed = await store.update(id, (x) => ({ ...x, exported: true }), [
        event(1, 'y'),
    ]);
    assert.deepEqual([changed!.frames, changed!.exported], [7, true]);
    assert.deepEqual(await store.get(id), changed);
    assert.equal((await store.events(id)).length, 1);

    // One that was deleted doesn't come back.
    await store.remove(id);
    assert.equal(await store.update(id, (x) => x, [event(1, 'z')]), null);
    assert.deepEqual(await store.list(), []);
    assert.deepEqual(await store.events(id), []);
});

test('stores all of a part or nothing, and says why', async () => {
    const id = await create();
    await append(id, 1, 1);
    const { put } = IDBObjectStore.prototype;
    const attempt = async (name: string, expected: string) => {
        IDBObjectStore.prototype.put = function (...values) {
            // Like a browser without space: the transaction ends.
            const request = put.apply(this, values);

            if (this.name === 'events') {
                const { transaction } = this;
                transaction.commit = () => {};
                request.onsuccess = () => {
                    transaction.abort();
                    Object.defineProperty(transaction, 'error', {
                        value: new DOMException('test', name),
                    });
                };
            }

            return request;
        };

        try {
            await assert.rejects(
                append(id, 2, 2),
                (x) => x instanceof Problem && x.id === expected
            );
        } finally {
            IDBObjectStore.prototype.put = put;
        }
    };
    await attempt('QuotaExceededError', 'storageFull');
    await attempt('UnknownError', 'storageFailed');
    assert.equal((await store.get(id))!.frames, 1);
    assert.deepEqual(await chunks(id), [[1]]);
    // It works again.
    await append(id, 2, 2);
    assert.deepEqual(await chunks(id), [[1], [2]]);
});

test('says that it can not open the database, and tries again', async () => {
    const good = globalThis.indexedDB;
    (globalThis as any).indexedDB = {
        open: () => {
            throw new DOMException('no', 'SecurityError');
        },
    };
    await assert.rejects(
        store.list(),
        (x) => x instanceof Problem && x.id === 'storageFailed'
    );
    globalThis.indexedDB = good;
    assert.deepEqual(await store.list(), []);
});

test('only one tab can use an adapter, and recordings are held', async () => {
    const other = new RecordingStore();
    const release = (await store.claim('bluetooth'))!;
    assert.equal(await other.claim('bluetooth'), null);
    const usb = await other.claim('usb');
    assert.ok(usb);
    usb();
    release();
    // Right away
    const again = await other.claim('bluetooth');
    assert.ok(again);

    const let7go = store.hold(7);
    const becomes = async (ids: string) => {
        const end = performance.now() + 4000;

        while (`${await other.held()}` !== ids) {
            assert.ok(performance.now() < end, `held: ${ids}`);
            await wait(1);
        }
    };
    await becomes('7');
    let7go();
    await becomes('');
    again();
});

test('a later version of the app can change the database', async () => {
    await create();
    // Without closing this one, it would wait until all tabs are closed.
    const request = indexedDB.open('revvia-recordings', 2);
    let isOpen = false;
    request.onsuccess = () => {
        isOpen = true;
        request.result.close();
    };
    await until('it is open', () => isOpen);
});
