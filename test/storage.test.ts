import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LightDarkMode } from '../src/datatypes/light-dark-mode';
import { PreferenceService } from '../src/services/preference.service';
import { SessionStorageService } from '../src/services/session-storage.service';

const globals = globalThis as any;
const fail = () => {
    throw new Error('SecurityError');
};

test('the app starts when storage is blocked', () => {
    const blocked = {
        clear: fail,
        getItem: fail,
        removeItem: fail,
        setItem: fail,
    };
    globals.localStorage = blocked;
    globals.sessionStorage = blocked;
    const { lightDarkMode } = new PreferenceService();
    assert.equal(lightDarkMode.getItem(), null);
    lightDarkMode.setItem(LightDarkMode.DARK);
    lightDarkMode.reset();
    const service = new SessionStorageService();
    const seen: unknown[] = [];
    service.observe('x').subscribe((value) => seen.push(value));
    service.set('x', true);
    assert.deepEqual(seen, [null, true]);
});

test('full storage keeps what is there', () => {
    const removed: string[] = [];
    let full = false;
    const saved: Record<string, string> = { controllerCapture: 'evidence' };
    globals.localStorage = {
        clear: () => assert.fail('never clear everything'),
        getItem: (key: string) => saved[key] ?? null,
        removeItem: (key: string) => void removed.push(key),
        setItem: (key: string, value: string) => {
            if (full) {
                throw new Error('QuotaExceededError');
            }

            saved[key] = value;
        },
    };
    const { lightDarkMode } = new PreferenceService();
    lightDarkMode.setItem(LightDarkMode.DARK);
    assert.equal(lightDarkMode.getItem(), LightDarkMode.DARK);
    full = true;
    lightDarkMode.setItem(LightDarkMode.LIGHT);
    assert.equal(saved.controllerCapture, 'evidence');
    assert.ok(!removed.includes('controllerCapture'));
});

test('values from another version or program are ignored', () => {
    for (const value of ['', 'null', '5', '{', '[2,"dark"]', '[1,"pink"]']) {
        globals.localStorage = { getItem: () => value, setItem: () => {} };
        assert.equal(new PreferenceService().lightDarkMode.getItem(), null);
    }
});
