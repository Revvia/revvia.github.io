import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdirSync } from 'node:fs';
import { describe, test } from 'node:test';
import {
    DEFAULT_LANGUAGE,
    ENGLISH_ONLY,
    LanguageData,
    LANGUAGES,
} from '../src/i18n/languages';
import { enUS } from '../src/lang/en-us';
import { pseudoLanguage, PSEUDO_LANGUAGE } from '../src/i18n/pseudo';
import { TERMS_ID, usableTerms } from '../src/i18n/terms';
import { TERMS_VERSION } from '../src/services/terms.service';
import { VARIANT } from '../src/i18n/plural';

const matches = (text: string, pattern: RegExp) =>
    (text.match(pattern) ?? []).sort();
const placeholders = (text: string) =>
    // Not the ones in code, such as ATTRS{idVendor}
    matches(text.replace(/<code[^]*?<\/code\s*>/g, ''), /\{\w+\}/g);
const tags = (text: string) =>
    matches(text.replace(/\s+/g, ' ').toLowerCase(), /<\/?[a-z]\w*/g);
const links = (text: string) => matches(text, /\s(?:href|src)="[^"]*"/g);
const codes = (text: string) =>
    [...text.matchAll(/<code[^>]*>([^]*?)<\/code\s*>/g)]
        .map((x) => x[1].replace(/\s+/g, ' ').trim())
        .sort();
const quotedNumbers = (text: string) =>
    // Decimals can have a comma, and names of models have numbers too.
    matches(text.replace(/(\d),(\d)/g, '$1.$2'), /\d+(?:\.\d+)?/g);

// What can hurt somebody or damage something when it is wrong
const isSafety = (id: string) =>
    /^(safety|risk|faultHelp|dangerous)\./.test(id) ||
    [
        'capture.safetyHtml',
        'connect.wiringMetacycle',
        'connect.wiringPort',
        'connect.wiringSafety',
        'edit.onlyFits',
        'edit.riskNote',
        'edit.unlimited',
        'gps.notice',
    ].includes(id);

// Texts that name a button, a tab or something else on the screen
const NAMED: [string, string[]][] = [
    ['adapter.bluetoothHtml', ['connect.bluetooth']],
    ['adapter.canHtml', ['connect.cable']],
    ['adapter.blueHtml', ['connect.cable']],
    ['adapter.blackHtml', ['connect.cable']],
    ['capture.marksHelp', ['capture.mark']],
    ['capture.notReport', ['tab.file']],
    ['capture.share', ['menu.about']],
    [
        'dangerous.canIdHelp',
        ['tab.ports', 'portFunction.120', 'portFunction.127'],
    ],
    ['dashboard.historyNote', ['menu.ride', 'tab.file']],
    ['faultHelp.unknown', ['tab.file']],
    ['gps.units', ['menu.settings']],
    ['problem.adapterUnsupported', ['tab.file']],
    ['problem.usbAccess', ['capture.linux']],
    ['problem.usbBusy', ['capture.linux']],
    ['ride.nothing', ['tab.speedometer']],
    ['ride.onlyController', ['tab.speedometer']],
    [
        'settings.colorsHelp',
        ['settings.colors.system', 'settings.colors.light'],
    ],
];

const languages = Object.keys(LANGUAGES).filter((x) => x !== DEFAULT_LANGUAGE);
const loaded = new Map(
    await Promise.all(
        [...languages, PSEUDO_LANGUAGE].map(
            async (tag) =>
                [tag, await (LANGUAGES[tag] ?? pseudoLanguage).load()] as const
        )
    )
);
// On the screen, a line break in the file is a space.
const find = (strings: LanguageData, id: string) =>
    (strings[id] ?? enUS[id]).replace(/\s+/g, ' ');

test('every folder with a language is in the list', () => {
    const folders = readdirSync(new URL('../src/lang', import.meta.url), {
        withFileTypes: true,
    })
        .filter((x) => x.isDirectory())
        .map((x) => x.name);
    assert.deepEqual(folders.sort(), [...languages].sort());
    assert.equal(LANGUAGES[PSEUDO_LANGUAGE], undefined, 'only for development');
});

test('English names what is on the screen', () => {
    for (const [id, names] of NAMED) {
        for (const name of names) {
            assert.ok(find({}, id).includes(enUS[name]), `${id} has ${name}`);
        }
    }
});

for (const [tag, { strings }] of loaded) {
    describe(tag, () => {
        const translated = Object.entries(strings).map(([id, text]) => {
            const [, base, name] = VARIANT.exec(id) ?? [null, id, null];

            return { base, id, name, text };
        });

        test('has only IDs that English has', () => {
            assert.deepEqual(
                translated.filter((x) => !enUS[x.base]).map((x) => x.id),
                []
            );
            assert.deepEqual(
                ENGLISH_ONLY.filter((id) => strings[id]),
                [],
                'these stay English'
            );
            assert.equal(strings[TERMS_ID], undefined, 'belongs in terms.ts');
        });

        test('a text for some numbers is about a number that is there', () => {
            for (const { base, id, name } of translated) {
                assert.ok(!name || enUS[base].includes(`{${name}}`), id);
            }
        });

        test('no text is empty', () => {
            for (const { id, text } of translated) {
                assert.ok(text.trim(), id);
            }
        });

        test('has the same placeholders, tags, links and commands', () => {
            for (const { base, id, text } of translated) {
                const english = enUS[base];
                assert.deepEqual(placeholders(text), placeholders(english), id);
                assert.deepEqual(tags(text), tags(english), id);
                assert.deepEqual(links(text), links(english), id);
                assert.deepEqual(codes(text), codes(english), id);
            }
        });

        test('starts with a space where English does', () => {
            // " - Votol ..." begins with a space on purpose.
            for (const { base, id, text } of translated) {
                assert.equal(
                    /^\s/.test(text),
                    /^\s/.test(enUS[base]),
                    `${id} starts like English`
                );
            }
        });
    });
}

for (const tag of languages) {
    const { strings, terms } = loaded.get(tag)!;

    describe(`${tag}, made by people`, () => {
        test('missing texts', (t) => {
            const missing = Object.keys(enUS).filter(
                (id) =>
                    ![...ENGLISH_ONLY, TERMS_ID].includes(id) && !strings[id]
            );
            // Not a mistake: these are shown in English.
            t.diagnostic(
                `${tag}: ${missing.length} missing${missing.map((x) => `\n  ${x}`).join('')}`
            );
        });

        test('warnings have the same numbers', () => {
            for (const id of Object.keys(enUS).filter(isSafety)) {
                assert.deepEqual(
                    quotedNumbers(find(strings, id)),
                    quotedNumbers(enUS[id]),
                    id
                );
            }
        });

        test('names what is on the screen', () => {
            for (const [id, names] of NAMED) {
                for (const name of names) {
                    assert.ok(
                        !strings[id] ||
                            find(strings, id).includes(find(strings, name)),
                        `${id} has "${find(strings, name)}"`
                    );
                }
            }
        });

        // If this fails, the English terms changed and nobody looked at this
        // translation. Increase TERMS_VERSION. That marks it as outdated, and
        // everybody sees the English terms. See src/lang/README.md.
        test('the terms belong to the English ones', () => {
            if (terms && terms.version === TERMS_VERSION) {
                const words = enUS[TERMS_ID].replace(/\s+/g, ' ').trim();
                const hash = createHash('sha256').update(words).digest('hex');
                assert.equal(terms.english, hash.slice(0, 16));
                assert.ok(usableTerms(terms), 'the same parts');
            }

            assert.ok(!terms || terms.version <= TERMS_VERSION);
        });
    });
}

test('terms are shown completely or not at all', () => {
    const html = enUS[TERMS_ID];
    const good = { english: '', html, version: TERMS_VERSION };
    assert.equal(usableTerms(good), html);
    assert.equal(usableTerms(undefined), null);
    assert.equal(usableTerms({ ...good, html: '' }), null);
    assert.equal(usableTerms({ ...good, version: TERMS_VERSION - 1 }), null);
    assert.equal(usableTerms({ ...good, version: TERMS_VERSION + 1 }), null);
    // One of the three sections is missing.
    const part = html.replace(/<li>[^]*?<\/li>/, '');
    assert.notEqual(part, html);
    assert.equal(usableTerms({ ...good, html: part }), null);
});
