import assert from 'node:assert/strict';
import { afterEach, beforeEach, mock, test } from 'node:test';
import {
    scheduleUpdateChecks,
    UPDATE_CHECK_INTERVAL_MS,
    UPDATE_CHECK_MINIMUM_GAP_MS,
} from '../src/pwa/update-check';

const MINUTE = 60 * 1000;

function fakes() {
    const registration = {
        installing: null as unknown,
        updates: 0,
        update() {
            this.updates += 1;

            return Promise.resolve();
        },
    };
    const doc = Object.assign(new EventTarget(), {
        visibilityState: 'visible' as DocumentVisibilityState,
    });
    const show = (state: DocumentVisibilityState) => {
        doc.visibilityState = state;
        doc.dispatchEvent(new Event('visibilitychange'));
    };

    return { doc, registration, show };
}

beforeEach(() => mock.timers.enable({ apis: ['setInterval', 'Date'] }));
afterEach(() => mock.timers.reset());

test('checks for an update every hour while open', () => {
    const { doc, registration } = fakes();
    const stop = scheduleUpdateChecks(registration, { document: doc });
    assert.equal(UPDATE_CHECK_INTERVAL_MS, 60 * MINUTE);

    mock.timers.tick(59 * MINUTE);
    assert.equal(registration.updates, 0);
    mock.timers.tick(MINUTE);
    assert.equal(registration.updates, 1);
    mock.timers.tick(2 * 60 * MINUTE);
    assert.equal(registration.updates, 3);

    stop();
    mock.timers.tick(5 * 60 * MINUTE);
    assert.equal(registration.updates, 3);
});

test('checks when the app comes back into view, at most every 15 minutes', () => {
    const { doc, registration, show } = fakes();
    const stop = scheduleUpdateChecks(registration, { document: doc });
    assert.equal(UPDATE_CHECK_MINIMUM_GAP_MS, 15 * MINUTE);

    // The browser checked when the app opened.
    show('hidden');
    show('visible');
    assert.equal(registration.updates, 0);

    mock.timers.tick(15 * MINUTE);
    show('hidden');
    assert.equal(registration.updates, 0);
    show('visible');
    assert.equal(registration.updates, 1);

    mock.timers.tick(5 * MINUTE);
    show('hidden');
    show('visible');
    assert.equal(registration.updates, 1);

    stop();
    mock.timers.tick(60 * MINUTE);
    show('visible');
    assert.equal(registration.updates, 1);
});

test('skips the check while a new version is already downloading', () => {
    const { doc, registration } = fakes();
    registration.installing = {};
    const stop = scheduleUpdateChecks(registration, { document: doc });
    mock.timers.tick(60 * MINUTE);
    assert.equal(registration.updates, 0);
    stop();
});

test('a failed check is ignored and retried later', async () => {
    const { doc, registration } = fakes();
    let calls = 0;
    registration.update = () => {
        calls += 1;

        return Promise.reject(new Error('offline'));
    };
    const stop = scheduleUpdateChecks(registration, { document: doc });
    mock.timers.tick(60 * MINUTE);
    // Let the rejection settle; an unhandled one would fail the test.
    await new Promise((resolve) => setImmediate(resolve));
    mock.timers.tick(60 * MINUTE);
    assert.equal(calls, 2);
    stop();
});
