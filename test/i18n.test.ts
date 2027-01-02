import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { chooseLanguage } from '../src/i18n/choose-language';
import { Count, setFormat, showDecimal } from '../src/i18n/format';
import * as format from '../src/i18n/format';
import { enUS } from '../src/lang/en-us';
import { fillText } from '../src/i18n/fill-text';
import { fields } from '../src/fields';
import { I18nService } from '../src/i18n/i18n.service';
import { inUnit, SpeedUnit, units } from '../src/ride/units';
import { ALL_LANGUAGES, LANGUAGES, Language } from '../src/i18n/languages';
import { parseField, parseTyped } from '../src/controller/field-values';
import { History, toSample } from '../src/controller/history';
import { ShowKind } from '../src/controller/protocol';
import { megabytes } from '../src/recording/show-recording';
import { optionText, showValue } from '../src/controller/show-fields';
import { TemperatureUnit } from '../src/controller/temperature';
import { zeros } from './helpers';
import { pseudoLanguage } from '../src/i18n/pseudo';
import { di, metadata } from 'fudgel';
import { I18nHtmlComponent } from '../src/i18n/i18n-html.component';
import { TERMS_ID } from '../src/i18n/terms';
import { TERMS_VERSION } from '../src/services/terms.service';

const globals = globalThis as any;
const { getElementsByTagName } = document;
let saved: Record<string, string> = {};
let shown: Record<string, string> = {};

beforeEach(() => {
    saved = {};
    shown = {};
    globals.localStorage = {
        getItem: (key: string) => saved[key] ?? null,
        removeItem: (key: string) => void delete saved[key],
        setItem: (key: string, value: string) => void (saved[key] = value),
    };
    document.getElementsByTagName = ((name: string) =>
        name === 'html'
            ? [
                  {
                      setAttribute: (key: string, value: string) =>
                          void (shown[key] = value),
                  },
              ]
            : []) as any;
});

afterEach(() => {
    delete LANGUAGES.sw;
    delete LANGUAGES['ar-XB'];
    document.getElementsByTagName = getElementsByTagName;
    setFormat('en-US', 'en-US', false);
});

const add = (
    load: () => Promise<Language>,
    dir: 'ltr' | 'rtl' = 'ltr',
    tag = 'sw'
) => {
    LANGUAGES[tag] = { dir, load, name: 'Test' };
};

test('the browser chooses, in the order of the user', () => {
    const available = ['en-US', 'tr', 'pt-BR'];
    assert.equal(chooseLanguage(['tr-TR'], available), 'tr');
    assert.equal(chooseLanguage(['PT-br'], available), 'pt-BR');
    assert.equal(chooseLanguage(['pt-PT'], available), 'pt-BR');
    assert.equal(chooseLanguage(['en-GB', 'tr'], available), 'en-US');
    assert.equal(chooseLanguage(['de', 'tr'], available), 'tr');
    assert.equal(chooseLanguage(['', 'ja'], available), '');
    assert.equal(chooseLanguage([], available), '');
    const offered = Object.keys(ALL_LANGUAGES);
    assert.equal(chooseLanguage(['in-ID', 'en'], offered), 'id');
    assert.equal(chooseLanguage(['in'], offered), 'id');
    assert.equal(chooseLanguage(['inh', 'tr'], offered), 'tr');
    assert.equal(chooseLanguage(['zh-Hant-TW', 'en'], offered), 'zh');
});

test('a chosen language stays, until it is the one of the browser again', async () => {
    const service = new I18nService();
    let changes = 0;
    service.changed().subscribe(() => (changes += 1));
    await service.init(['tr-TR', 'en']);
    assert.deepEqual(
        [service.language, shown.lang, shown.dir],
        ['tr', 'tr', 'ltr']
    );
    assert.equal(service.get('option.on'), 'Açık');
    assert.equal(await service.choose('en-US'), true);
    assert.equal(service.get('option.on'), 'On');
    assert.equal(shown.lang, 'en-US');
    assert.equal(changes, 1);

    const next = new I18nService();
    await next.init(['tr-TR']);
    assert.equal(next.language, 'en-US');
    assert.equal(next.chosen(), 'en-US');
    await next.choose(null);
    assert.equal(next.language, 'tr');
    assert.deepEqual(saved, {});
});

test('an unknown stored language is the same as none', async () => {
    saved.language = '[1,"xx"]';
    const service = new I18nService();
    await service.init(['tr']);
    assert.deepEqual([service.language, service.chosen()], ['tr', null]);
});

test('without the file of the language, nothing changes', async () => {
    add(() => Promise.reject(new Error('offline')));
    const service = new I18nService();
    await service.init(['tr']);
    assert.equal(await service.choose('sw'), false);
    assert.deepEqual([service.language, service.chosen()], ['tr', null]);
    assert.deepEqual(saved, {});

    // The app starts in English, and says so to screen readers.
    saved.language = '[1,"sw"]';
    const next = new I18nService();
    await next.init(['tr']);
    assert.deepEqual([next.language, shown.lang], ['en-US', 'en-US']);
    assert.equal(next.get('option.on'), 'On');
    assert.equal(next.chosen(), 'sw', 'the next start tries it again');
});

test('the app starts when the file of a language never arrives', async (t) => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    add(() => new Promise(() => {}));
    const service = new I18nService();
    const started = service.init(['sw']);
    t.mock.timers.tick(8000);
    await started;
    assert.equal(service.language, 'en-US');
});

test('only the last of two choices counts', async () => {
    let finish = (_language: Language) => {};
    add(() => new Promise((resolve) => (finish = resolve)));
    const service = new I18nService();
    await service.init(['en']);
    const slow = service.choose('sw');
    await service.choose('tr');
    finish({ strings: { 'option.on': 'late' } });
    assert.equal(await slow, true, 'nothing to complain about');
    assert.equal(service.language, 'tr');
    assert.equal(saved.language, '[1,"tr"]');
});

test('missing and empty texts are shown in English', async () => {
    add(async () => ({ strings: { 'option.on': '', 'option.off': 'x' } }));
    const service = new I18nService();
    await service.init(['sw']);
    assert.equal(service.get('option.off'), 'x');
    assert.equal(service.get('option.on'), 'On');
    assert.equal(service.get('safety.wiring'), enUS['safety.wiring']);
    assert.equal(service.languageOf('safety.wiring'), 'en-US');
    assert.equal(service.terms(), null);
});

test('terms are translated, and nobody has to agree again', async () => {
    saved.termsAccepted = '[1,1]';
    const html = enUS[TERMS_ID].replace('software', 'xyz');
    add(async () => ({
        strings: {},
        terms: { english: '', html, version: TERMS_VERSION },
    }));
    const service = new I18nService();
    await service.init(['sw']);
    assert.equal(service.terms(), html);
    assert.equal(service.get(TERMS_ID), enUS[TERMS_ID]);
    await service.choose('en-US');
    assert.equal(service.terms(), null);
    assert.equal(saved.termsAccepted, '[1,1]');
});

test('a text that falls back to English says so to screen readers', async () => {
    add(async () => ({ strings: { 'about.html': 'x' } }), 'rtl');
    const service = di(I18nService);
    await service.init(['sw']);
    const show = (id: string) => {
        const component = new I18nHtmlComponent();
        const host: Record<string, string> = {};
        const root = { innerHTML: '' };
        component.id = id;
        (component as any)[metadata] = {
            host: {
                setAttribute: (key: string, value: string) =>
                    void (host[key] = value),
            },
            root,
        };
        component.onViewInit();

        return [root.innerHTML, host];
    };
    assert.deepEqual(show('about.html'), ['x', {}]);
    assert.deepEqual(show('gps.explainHtml'), [
        enUS['gps.explainHtml'],
        { dir: 'ltr', lang: 'en-US' },
    ]);
    await service.init(['en']);
});

test('files get English, whatever is shown', async () => {
    const service = new I18nService();
    await service.init(['tr']);
    assert.equal(service.get('capture.title'), 'CAN Kaydı');
    assert.equal(service.english('capture.title'), 'Capture');
    assert.equal(service.english('capture.kbit', { count: 5 }), '5 kbit/s');
});

test('a language can have its own text for some numbers', async () => {
    add(async () => ({
        strings: {
            'capture.recordingDetails': 'other {duration} {frames} {size}',
            'capture.recordingDetails#frames.one':
                'one {duration} {frames} {size}',
            'changes.many': 'other {count}',
            'changes.many#count.one': 'one {count}',
        },
    }));
    const service = new I18nService();
    await service.init(['sw']);
    assert.equal(service.get('changes.many', { count: 1 }), 'one 1');
    assert.equal(service.get('changes.many', { count: 5 }), 'other 5');
    const details = (frames: number) =>
        service.get('capture.recordingDetails', {
            duration: '1:00',
            frames: new Count(frames),
            size: '',
        });
    assert.equal(details(1), 'one 1:00 1 ');
    assert.equal(details(1234), 'other 1:00 1,234 ');
});

test('numbers look like in the language, with digits that fields take', () => {
    assert.equal(showDecimal(84.25, 1), (84.25).toFixed(1));
    assert.equal(`${new Count(1234567)}`, '1,234,567');
    assert.equal(inUnit(1234.5, units[SpeedUnit.KMH].height, 1), '1234.5 m');
    setFormat('tr', 'tr', false);
    assert.equal(showDecimal(-1234.5, 1), '-1234,5', 'never 1.234,5');
    assert.equal(format.showRounded(5.04, 1), '5');
    assert.equal(format.showRounded(5.25, 1), '5,3');
    assert.equal(`${new Count(1234567)}`, '1.234.567');
    assert.equal(format.showDate(new Date(2026, 4, 6)), '6 May 2026');
    assert.equal(format.shortTime(new Date(2026, 4, 6, 18, 5)), '18:05');
    // These have other digits by default.
    setFormat('ar-EG', 'ar-EG', true);
    assert.match(`${new Count(5)}${showDecimal(1.5, 1)}`, /^5\d*1\D5$/);
    assert.match(format.longTime(0), /\d/);
    // Browsers can say anything.
    setFormat('not a language', '', false);
    assert.equal(showDecimal(1.5, 1), '1.5');
});

test('the region comes from the browser when the language is the same', () => {
    const { regionalLocale } = format;
    assert.equal(regionalLocale('en-US', ['de', 'en-GB']), 'en-GB');
    assert.equal(regionalLocale('tr', ['en-US']), 'tr');
});

test('without a translation, dates stay as the browser has them', async () => {
    const service = new I18nService();
    await service.init(['nl-NL']);
    assert.equal(service.language, 'en-US');
    assert.equal(format.shortTime(new Date(2026, 4, 6, 18, 5)), '18:05');
    assert.equal(showDecimal(1.5, 1), '1.5');
    await service.choose('en-US');
    assert.match(format.shortTime(new Date(2026, 4, 6, 18, 5)), /6:05\sPM/);
});

test('from right to left, values are marked as something of their own', async () => {
    LANGUAGES['ar-XB'] = pseudoLanguage;
    const service = new I18nService();
    await service.init(['en']);
    await service.choose('ar-XB');
    assert.deepEqual([shown.lang, shown.dir], ['ar-XB', 'rtl']);
    assert.equal(format.withUnit('-5', 'A'), '\u2066-5 A\u2069');
    assert.equal(format.arrow(), '←');
    assert.match(service.get('changes.many', { count: 5 }), /\u20685\u2069/);
    assert.equal(service.english('changes.many', { count: 5 }), '5 changes');
    // The arrow points to the left, so the old value has to be on the right.
    const change = `${format.isolate('1 A')} ← ${format.isolate('2 A')}`;
    assert.equal(format.isolate(change), `\u2067${change}\u2069`);
    assert.equal(
        format.isolate(format.isolate(change)),
        `\u2067\u2067${change}\u2069\u2069`
    );
    // The first letter decides here.
    assert.match(format.isolate(`now ${change}`), /^\u2068/);
    setFormat('en-US', 'en-US', false);
    assert.equal(format.withUnit('-5', 'A'), '-5 A');
    assert.equal(fillText('{a}', { a: 1 }), '1');
});

test('options and sizes keep their order in Arabic', async () => {
    const service = new I18nService();
    await service.init(['ar']);
    assert.equal(service.language, 'ar');
    const text = service.get.bind(service);
    assert.equal(optionText('voltage', 2, text), '\u206872 V\u2069');
    // A number in front doesn't change the direction of a name.
    assert.match(
        optionText('portPd0Program', 14, text),
        /^\u206815: \p{Script=Arabic}[^]*\u2069$/u
    );
    assert.match(megabytes(5e5, text), /^\u2068[^]*0\.5[^]* MB\u2069$/);
    await service.choose('en-US');
    assert.equal(optionText('voltage', 2, text), '72 V');
    assert.equal(megabytes(5e5, text), '0.5 MB');
});

// A setting that is ten or a thousand times too high can destroy a controller.
test('what is typed is never read ten or a thousand times too high or low', async () => {
    const problem = (text: string, decimals: number) => {
        try {
            return parseTyped(text, decimals);
        } catch (error) {
            return (error as { id: string }).id;
        }
    };

    for (const language of ['en-US', 'tr']) {
        const service = new I18nService();
        await service.init([]);
        await service.choose(language);

        for (const text of ['1.5', '1,5', ' 1,5 ', '01.5']) {
            assert.equal(problem(text, 1), 1.5, text);
            assert.equal(problem(text, 0), 'notWhole', text);
        }

        for (const text of ['1.000', '1,000', '1.500', '12,345', '1.50']) {
            assert.equal(problem(text, 1), 'tooManyDecimals', text);
            assert.equal(problem(text, 0), 'notWhole', text);
        }

        assert.equal(problem('1,000', 2), 'tooManyDecimals');

        for (const text of [
            '1.234,5',
            '1,234.5',
            '1 000',
            '1\u00a0000',
            '1\u202f000',
            "1'000",
            '1..5',
            '1٫5',
            '١٥',
            '１５',
            '−5',
            '1e3',
            '0x10',
            '',
            '-',
            ',',
        ]) {
            assert.equal(problem(text, 1), 'notANumber', JSON.stringify(text));
        }
    }

    // Copied from the app in a language from right to left
    assert.equal(problem('\u2066-1.5\u2069\u200f', 1), -1.5);

    // No field takes three digits after the point, because those can be thousands.
    for (const [name, field] of Object.entries(fields)) {
        if (field.type === 'number' && !field.readOnly) {
            assert.throws(() => parseField(field, '1,000'), name);
            assert.throws(() => parseField(field, '1.000'), name);
        }
    }
});

test('settings have a point in every language, and live data does not', async () => {
    const service = new I18nService();
    await service.init(['tr']);
    const settings = zeros();
    settings[0] = 5;
    const shown = showValue(
        settings,
        'overvoltage',
        TemperatureUnit.CELSIUS,
        (id, values) => service.get(id, values)
    );
    assert.match(shown, /^\d+\.\d V$/);
    assert.equal(showDecimal(80.5, 1), '80,5');
});

test('files with live data are the same in every language', () => {
    const history = new History();
    history.add(
        toSample(
            {
                controllerTemp: 37,
                faults: 0,
                first: 80.5,
                flags: 0,
                gear: 0,
                kind: ShowKind.BATTERY,
                motorTemp: 20,
                rpm: 1234,
                second: -1.5,
                status: 0,
            },
            0,
            1
        )
    );
    const english = history.toCsv(TemperatureUnit.FAHRENHEIT);
    assert.match(english, /,80\.5,-1\.5,/);
    setFormat('tr', 'tr', false);
    assert.equal(history.toCsv(TemperatureUnit.FAHRENHEIT), english);
    setFormat('ar-EG', 'ar-EG', true);
    assert.equal(history.toCsv(TemperatureUnit.FAHRENHEIT), english);
});
