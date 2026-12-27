import 'fake-indexeddb/auto';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { di } from 'fudgel';
import { text, until } from './helpers';

// This is alone in a file, because the page has to start with these: the user
// turned the GPS on during an earlier visit, and the permission ended with it.
Object.assign(globalThis, {
    __BUILD_DATE__: '2026-12-26',
    __REVVIA_VERSION__: 'test',
});
let asked = 0;
const watched: unknown[] = [];
Object.defineProperty(globalThis.navigator, 'permissions', {
    value: {
        query: async () => {
            asked += 1;

            return { state: 'prompt' };
        },
    },
});
Object.defineProperty(globalThis.navigator, 'geolocation', {
    value: { watchPosition: (x: unknown) => watched.push(x) },
});
const { PreferenceService } =
    await import('../src/services/preference.service');
di(PreferenceService).setGps(true);
const { RideControlsComponent } =
    await import('../src/ride-controls.component');

test('the controls say that the GPS is off before a ride starts', async () => {
    const page = new RideControlsComponent();

    try {
        // Nobody knows yet.
        assert.equal(page.hint, '');
        await until('it is known', () => !!page.hint);
        assert.equal(page.hint, text('ride.nothing'));
        assert.equal(page.isNotice, true);
        assert.equal(asked, 1);
        // The browser must not ask the user yet.
        assert.equal(watched.length, 0);
    } finally {
        page.onDestroy();
    }
});
