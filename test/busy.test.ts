import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BusyService } from '../src/pwa/busy.service';

// A small Web Locks implementation. Every BusyService that shares one acts as
// a tab of the same browser. As in a browser, requests are granted in order and
// an exclusive one that waits also holds up the shared ones after it.
class FakeLocks {
    private _held: { mode: string }[] = [];
    private _queue: { mode: string; start: () => Promise<void> }[] = [];

    request(_name: string, ...args: any[]): Promise<any> {
        const callback = args.pop();
        const mode = args[0]?.mode ?? 'exclusive';

        return new Promise((resolve, reject) => {
            const start = async () => {
                try {
                    resolve(await callback());
                } catch (error) {
                    reject(error);
                }
            };
            this._queue.push({ mode, start });
            queueMicrotask(() => this._grant());
        });
    }

    private _grant() {
        while (this._queue.length) {
            const { mode, start } = this._queue[0];

            if (
                this._held.some(
                    (held) => held.mode === 'exclusive' || mode === 'exclusive'
                )
            ) {
                return;
            }

            const held = { mode };
            this._queue.shift();
            this._held.push(held);
            start().then(() => {
                this._held.splice(this._held.indexOf(held), 1);
                this._grant();
            });
        }
    }
}

const tick = () => new Promise((resolve) => setImmediate(resolve));

function tabs() {
    const locks = new FakeLocks() as unknown as LockManager;

    return [new BusyService(locks), new BusyService(locks)];
}

function watch(tab: BusyService) {
    const result = { reloads: 0 };
    tab.whenIdle(() => (result.reloads += 1));

    return result;
}

test('reloads right away when no tab is busy', async () => {
    const watched = tabs().map(watch);
    await tick();
    assert.deepEqual(watched, [{ reloads: 1 }, { reloads: 1 }]);
});

test('one busy tab holds up the reload of every tab', async () => {
    const [writing, other] = tabs();
    const done = writing.begin();
    const watched = [writing, other].map(watch);
    await tick();
    assert.deepEqual(watched, [{ reloads: 0 }, { reloads: 0 }]);

    done();
    await tick();
    assert.deepEqual(watched, [{ reloads: 1 }, { reloads: 1 }]);
});

test('waits for every tab and every nested task', async () => {
    const [first, second] = tabs();
    const doneOuter = first.begin();
    const doneInner = first.begin();
    const doneSecond = second.begin();
    const watched = [first, second].map(watch);

    doneInner();
    // Again, which must not end the outer task.
    doneInner();
    await tick();
    assert.deepEqual(watched, [{ reloads: 0 }, { reloads: 0 }]);

    doneOuter();
    await tick();
    assert.deepEqual(watched, [{ reloads: 0 }, { reloads: 0 }]);

    doneSecond();
    await tick();
    assert.deepEqual(watched, [{ reloads: 1 }, { reloads: 1 }]);
});

test('a tab that becomes busy while its own reload waits is not reloaded', async () => {
    const [first, second] = tabs();
    const doneFirst = first.begin();
    const watched = watch(second);
    await tick();

    // The lock for this one is queued behind the waiting reload.
    const doneSecond = second.begin();
    doneFirst();
    await tick();
    assert.equal(watched.reloads, 0);

    doneSecond();
    await tick();
    assert.equal(watched.reloads, 1);
});

test('a tab is protected in the same moment it becomes busy', async () => {
    const [tab] = tabs();
    const watched = watch(tab);
    const done = tab.begin();
    await tick();
    assert.equal(watched.reloads, 0);
    done();
    await tick();
    assert.equal(watched.reloads, 1);
});

test('protects its own tab when Web Locks are refused', async () => {
    const request = () => Promise.reject(new Error('SecurityError'));
    const tab = new BusyService({ request } as unknown as LockManager);
    const done = tab.begin();
    const watched = watch(tab);
    await tick();
    assert.equal(watched.reloads, 0);
    done();
    await tick();
    assert.equal(watched.reloads, 1);
});

test('an action that fails is reported and not repeated', async () => {
    const [tab] = tabs();
    let calls = 0;
    await assert.rejects(
        tab.whenIdle(() => {
            calls += 1;
            throw new Error('failed');
        }),
        /failed/
    );
    assert.equal(calls, 1);
});
