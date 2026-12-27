import assert from 'node:assert/strict';
import { test } from 'node:test';
import { di } from 'fudgel';
import { setImmediate as settle } from 'node:timers/promises';
import { ToastService } from '../src/services/toast.service';
import { WakeLockService } from '../src/services/wake-lock.service';

const toasts: string[] = [];
di(ToastService).popI18n = (id) => void toasts.push(id);

class Lock extends EventTarget {
    held = true;

    async release() {
        this.held = false;
        this.dispatchEvent(new Event('release'));
    }
}

const setup = () => {
    const locks: Lock[] = [];
    const waiting: (() => void)[] = [];
    Object.defineProperty(globalThis, 'navigator', {
        configurable: true,
        value: {
            wakeLock: {
                request: () =>
                    new Promise((resolve) =>
                        waiting.push(() => {
                            locks.push(new Lock());
                            resolve(locks.at(-1));
                        })
                    ),
            },
        },
    });
    const grant = async () => {
        waiting.splice(0).forEach((x) => x());
        await settle();
    };
    toasts.length = 0;

    return { grant, locks, service: new WakeLockService(), waiting };
};
const held = (locks: Lock[]) => locks.filter((x) => x.held).length;

test('keeps the screen on until released', async () => {
    const { grant, locks, service } = setup();
    service.request('a');
    await grant();
    assert.equal(held(locks), 1);
    service.release('a');
    assert.equal(held(locks), 0);
    assert.deepEqual(toasts, [
        'service.wakeLock.obtained',
        'service.wakeLock.released',
    ]);
});

test('a lock that arrives too late is given back', async () => {
    const { grant, locks, service } = setup();
    service.request('a');
    service.release('a');
    await grant();
    assert.equal(locks.length, 1);
    assert.equal(held(locks), 0);
    assert.deepEqual(toasts, []);
    // Wanted again while waiting
    service.request('a');
    service.release('a');
    service.request('a');
    await grant();
    assert.equal(held(locks), 1);
});

test('asking twice gets one lock', async () => {
    const { grant, locks, service, waiting } = setup();
    service.request('a');
    service.request('a');
    assert.equal(waiting.length, 1);
    await grant();
    service.request('a');
    assert.equal(waiting.length, 0);
    service.release('a');
    assert.equal(held(locks), 0);
});

test('gets another lock after the browser released it', async () => {
    const { grant, locks, service } = setup();
    service.request('a');
    await grant();
    await locks[0].release();
    service.request('a');
    await grant();
    assert.equal(held(locks), 1);
});

test('one user that is done does not turn it off for another', async () => {
    const { grant, locks, service } = setup();
    service.request('a');
    service.request('b');
    await grant();
    service.release('a');
    service.release('a');
    assert.equal(held(locks), 1);
    service.release('b');
    assert.equal(held(locks), 0);
});

test('comes back with the page, but only when it is needed', async () => {
    const { grant, locks, service, waiting } = setup();
    const show = (visibilityState: string) => {
        (document as any).visibilityState = visibilityState;
        document.dispatchEvent(new Event('visibilitychange'));
    };

    try {
        show('visible');
        assert.equal(waiting.length, 0);
        service.request('a');
        await grant();
        // The browser turns it off when another app is used.
        show('hidden');
        await locks[0].release();
        assert.equal(waiting.length, 0);
        show('visible');
        await grant();
        assert.equal(held(locks), 1);
        service.release('a');
        show('visible');
        assert.equal(waiting.length, 0);
    } finally {
        (document as any).visibilityState = 'visible';
    }
});
