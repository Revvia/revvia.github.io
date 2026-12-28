import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { enUS } from '../src/lang/en-us';
import { test } from 'node:test';
import { LightDarkMode } from '../src/datatypes/light-dark-mode';
import { PreferenceService } from '../src/services/preference.service';
import { TemperatureUnit } from '../src/controller/temperature';
import { TERMS_VERSION, TermsService } from '../src/services/terms.service';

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
    const { lightDarkMode } = new PreferenceService();
    assert.equal(lightDarkMode.getItem(), null);
    lightDarkMode.setItem(LightDarkMode.DARK);
    lightDarkMode.reset();
    const preferences = new PreferenceService('de');
    preferences.setTemperatureUnit(TemperatureUnit.FAHRENHEIT);
    assert.equal(preferences.temperatureUnit(), TemperatureUnit.FAHRENHEIT);
    const service = new TermsService();
    const seen: boolean[] = [];
    service.accepted().subscribe((value) => seen.push(value));
    service.accept();
    assert.deepEqual(seen, [false, true]);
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

test('the terms are only asked again when they changed', () => {
    const saved: Record<string, string> = {};
    globals.localStorage = {
        getItem: (key: string) => saved[key] ?? null,
        setItem: (key: string, value: string) => void (saved[key] = value),
    };
    const accepted = () => {
        let result = false;
        new TermsService().accepted().subscribe((x) => (result = x));

        return result;
    };
    assert.equal(accepted(), false);
    new TermsService().accept();
    assert.equal(accepted(), true);
    saved.termsAccepted = saved.termsAccepted.replace(
        `${TERMS_VERSION}]`,
        `${TERMS_VERSION - 1}]`
    );
    assert.equal(accepted(), false, 'another version');
});

test('new terms are asked once, and nothing that is stored gets lost', () => {
    const before = {
        lightDarkMode: '[1,"dark"]',
        other: 'x',
        termsAccepted: '[1,1]',
    };
    const saved: Record<string, string> = { ...before };
    globals.localStorage = {
        clear: () => assert.fail('never clear everything'),
        getItem: (key: string) => saved[key] ?? null,
        removeItem: (key: string) => assert.fail(`removed ${key}`),
        setItem: (key: string, value: string) => void (saved[key] = value),
    };
    const seen: boolean[] = [];
    const service = new TermsService();
    service.accepted().subscribe((x) => seen.push(x));
    assert.deepEqual(saved, before, 'asking changes nothing');
    service.accept();
    assert.deepEqual(seen, [false, true]);
    assert.deepEqual(saved, {
        ...before,
        termsAccepted: `[1,${TERMS_VERSION}]`,
    });
    new TermsService().accepted().subscribe((x) => seen.push(x));
    assert.equal(seen[2], true);
});

test('a change of the terms needs a new version', () => {
    // If this fails, increase TERMS_VERSION and put the new hash here.
    const words = enUS['welcome.termsOfUseHtml'].replace(/\s+/g, ' ').trim();
    const hash = createHash('sha256').update(words).digest('hex').slice(0, 16);
    assert.deepEqual([TERMS_VERSION, hash], [2, '55cb23de79381e6a']);
});

test('the unit for temperatures comes from the country, until it is chosen', () => {
    const saved: Record<string, string> = {};
    globals.localStorage = {
        getItem: (key: string) => saved[key] ?? null,
        setItem: (key: string, value: string) => void (saved[key] = value),
    };
    const unit = (language: string) =>
        new PreferenceService(language).temperatureUnit();
    assert.equal(unit('en-US'), 'F');
    assert.equal(unit('es-us'), 'F');
    assert.equal(unit('en-GB'), 'C');
    assert.equal(unit('de'), 'C');
    assert.equal(unit(''), 'C');
    new PreferenceService('en-US').setTemperatureUnit(TemperatureUnit.CELSIUS);
    assert.equal(unit('en-US'), 'C');
});
