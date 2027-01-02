import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdirSync } from 'node:fs';
import { describe, test } from 'node:test';
import {
    ALL_LANGUAGES,
    DEFAULT_LANGUAGE,
    LanguageData,
    LANGUAGES,
} from '../src/i18n/languages';
import { enUS } from '../src/lang/en-us';
import { pseudoLanguage, PSEUDO_LANGUAGE } from '../src/i18n/pseudo';
import { TERMS_ID, usableTerms } from '../src/i18n/terms';
import { TERMS_VERSION } from '../src/services/terms.service';
import {
    compareMarks,
    currentMarks,
    readMarks,
    TERMS_MARK,
    updateMarks,
} from './translated';
import { VARIANT } from '../src/i18n/plural';

const matches = (text: string, pattern: RegExp) =>
    (text.match(pattern) ?? []).sort();
const placeholders = (text: string) =>
    // Not the ones in code, such as ATTRS{idVendor}
    matches(text.replace(/<code[^]*?<\/code\s*>/g, ''), /\{\w+\}/g);
const allTags = (text: string) =>
    text.toLowerCase().match(/<\/?[a-z]\w*/g) ?? [];
const tags = (text: string) => allTags(text).sort();
// Words can change places in a sentence, and their tags with them. Paragraphs and
// lists can't.
const INLINE = /^<\/?(a|b|br|code)$/;
const blocks = (text: string) => allTags(text).filter((x) => !INLINE.test(x));
// Tags that were not closed, or closed before they were opened
const wrongTags = (text: string) => {
    const open: string[] = [];

    for (const tag of allTags(text).filter((x) => x !== '<br')) {
        if (!tag.startsWith('</')) {
            open.push(tag.slice(1));
        } else if (open.pop() !== tag.slice(2)) {
            return [tag];
        }
    }

    return open;
};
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
    /^(safety|risk|faultHelp|portFunctionHelp|dangerous|firmware|remote|throttle|unlock|write|notice\.write)\./.test(
        id
    ) ||
    /^problem\.(firmware|install|unlock|write)/.test(id) ||
    [
        'capture.bar.cutOffUsb',
        'capture.bar.wrongSpeed',
        'capture.emptyHelpSpeed',
        'capture.neverReceivedSpeed',
        'capture.question',
        'capture.positionsHelp',
        'capture.unfinishedUsb',
        'edit.onlyFits',
        'edit.riskNote',
        'edit.unlimited',
        'install.after.light',
        'install.board',
        'install.keepConnected',
        'install.replaces',
        'install.step.plug',
        'install.step.unplug',
        'install.warning',
        'ports.outputRisk',
        'problem.serialNotSilent',
        'problem.usbLost',
        'problem.usbNotSilent',
    ].includes(id);

// Words that say "not", to notice when one is lost in a warning. This only counts
// them, so it can't find everything. Those of each language are in its check.ts.
const ENGLISH_NOT = /\b(not|never|no|nothing|nobody|cannot|without)\b|n't\b/gi;

// More than this can't be the same in two languages by chance.
const LONG = 40;
// The part of the texts that a language needs before people can choose it. Finished
// ones have all, but new English texts must not take a language away from them.
const ENOUGH = 0.75;

// Texts that name a button, a tab or something else on the screen
const NAMED: [string, string[]][] = [
    ['capture.marksHelp', ['capture.mark']],
    ['capture.scriptHelp', ['capture.mark']],
    [
        'dangerous.canIdHelp',
        ['tab.ports', 'portFunction.120', 'portFunction.127'],
    ],
    ['dashboard.historyNote', ['menu.ride', 'tab.file']],
    ['faultHelp.unknown', ['tab.file']],
    ['unlock.what', ['option.brand.0']],
    ['unlock.limitRisk', ['field.sportCurrentLimit', 'field.busCurrentLimit']],
    [
        'unlock.others',
        ['field.overvoltage', 'field.phaseCurrentMax', 'field.fluxWeakening'],
    ],
    ['write.step.anyway', ['write.button.anyway']],
    ['write.step.restartButton', ['write.button.restart']],
    ['problem.bridgeForSettings', ['menu.connect']],
    ['problem.bridgeRecords', ['menu.capture']],
    ['write.after.note', ['write.after.restart', 'write.after.check']],
    ['write.step.writeAgain', ['write.button.wanted']],
    ['problem.adapterUnsupported', ['tab.file']],
    ['problem.cableIsCanAdapter', ['menu.capture']],
    [
        'install.after.pair',
        ['capture.title', 'capture.source.bluetooth', 'capture.start'],
    ],
    [
        'install.after.use',
        [
            'capture.title',
            'connect.bluetooth',
            'connect.cable',
            'connect.title',
        ],
    ],
    ['install.step.choose', ['install.start']],
    ['problem.installForSettings', ['menu.connect']],
    ['problem.installInUse', ['info.start']],
    ['problem.serialAccess', ['info.start']],
    ['problem.serialNotSilent', ['info.start']],
    ['problem.usbAccess', ['info.start']],
    ['problem.usbBusy', ['info.start']],
    ...[
        'fieldHelp.maxRpmGear1',
        'fieldHelp.maxRpmGear2',
        'fieldHelp.maxRpmGear3',
    ].map((id): [string, string[]] => [id, ['field.hillDescentControlSpeed']]),
    ['fieldHelp.busCurrentLimit', ['field.sportModeTimeLimit']],
    ['fieldHelp.lowBrake', ['field.weakFluxCalibration']],
    ['ports.outputRisk', ['option.output']],
    [
        'portFunctionHelp.18',
        ['portPart.Sw', 'portPart.La', 'field.regenerativeBrakingEBS'],
    ],
    ['portFunctionHelp.43', ['portFunction.5']],
    ['portFunctionHelp.6', ['portFunction.25']],
    ['portFunctionHelp.70', ['portFunction.25']],
    ...['checkAgain', 'checkMemory', 'checkOld', 'compareAfter'].map(
        (id): [string, string[]] => [
            `write.step.${id}`,
            ['write.isSameOff', 'write.button.restarted'],
        ]
    ),
    ['write.step.keepOther', ['write.button.accept']],
    ['write.step.maybeLearned', ['write.button.accept', 'write.button.wanted']],
    ['write.step.restore', ['write.button.base']],
    ['write.step.tryAgain', ['write.button.wanted']],
    ['write.step.wrongOne', ['write.isAnother']],
    ['write.whichHelp', ['write.isSame']],
    ['risk.currentTimeOff', ['field.busCurrentLimit']],
    ['ride.nothing', ['tab.speedometer']],
    ['ride.onlyController', ['tab.speedometer']],
];

const languages = Object.keys(ALL_LANGUAGES).filter(
    (x) => x !== DEFAULT_LANGUAGE
);
const loaded = new Map(
    await Promise.all(
        [...languages, PSEUDO_LANGUAGE].map(
            async (tag) =>
                [
                    tag,
                    await (ALL_LANGUAGES[tag] ?? pseudoLanguage).load(),
                ] as const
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

test('people can only choose languages that are finished', () => {
    for (const [tag, info] of Object.entries(ALL_LANGUAGES)) {
        assert.equal(tag in LANGUAGES, !info.isUnfinished, tag);
        assert.equal(Intl.getCanonicalLocales(tag)[0], tag);
    }
});

test('every language has its name, direction and state', () => {
    assert.deepEqual(
        Object.entries(ALL_LANGUAGES).map(([tag, info]) => [
            tag,
            info.name,
            info.dir,
            !info.isUnfinished,
        ]),
        [
            ['en-US', 'English', 'ltr', true],
            ['ar', 'العربية', 'rtl', true],
            ['de', 'Deutsch', 'ltr', true],
            ['es', 'Español', 'ltr', true],
            ['fr', 'Français', 'ltr', true],
            ['id', 'Bahasa Indonesia', 'ltr', true],
            ['ja', '日本語', 'ltr', true],
            ['pt', 'Português', 'ltr', true],
            ['ru', 'Русский', 'ltr', true],
            ['tr', 'Türkçe', 'ltr', true],
            ['vi', 'Tiếng Việt', 'ltr', true],
            ['zh', '简体中文', 'ltr', true],
        ]
    );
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
                assert.deepEqual(blocks(text), blocks(english), id);
                assert.deepEqual(wrongTags(text), wrongTags(english), id);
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
    const { not, same }: { not: RegExp; same: string[] } = await import(
        `../src/lang/${tag}/check`
    );
    const missing = Object.keys(enUS).filter(
        (id) => id !== TERMS_ID && !strings[id]
    );

    describe(`${tag}, made by people`, () => {
        test('missing texts', (t) => {
            const all = Object.keys(enUS).length;
            const names = missing.length < all / 2 ? missing : [];
            // Not a mistake: these are shown in English.
            t.diagnostic(
                `${tag}: ${missing.length} missing${names.map((x) => `\n  ${x}`).join('')}`
            );
            assert.ok(
                ALL_LANGUAGES[tag].isUnfinished ||
                    missing.length <= all * (1 - ENOUGH),
                'not enough texts, so it needs isUnfinished in info.ts'
            );
        });

        test('has the same numbers', () => {
            for (const id of Object.keys(enUS)) {
                assert.deepEqual(
                    quotedNumbers(find(strings, id)),
                    quotedNumbers(enUS[id]),
                    id
                );
            }
        });

        test('warnings have at least as many words for "not"', () => {
            const count = (text: string, pattern: RegExp) =>
                (text.match(pattern) ?? []).length;

            for (const [id, text] of Object.entries(strings)) {
                const base = VARIANT.exec(id)?.[1] ?? id;
                const expected = count(enUS[base] ?? '', ENGLISH_NOT);
                assert.ok(
                    !isSafety(base) || count(text, not) >= expected,
                    `${id} has ${expected} in English`
                );
            }
        });

        test('no warning and no long text is still English', () => {
            // Without words, such as "{field}: {value}"
            const hasWords = (text: string) =>
                /\p{L}/u.test(text.replace(/\{\w+\}/g, ''));

            for (const [id, text] of Object.entries(strings)) {
                assert.ok(
                    same.includes(id) ||
                        !hasWords(text) ||
                        (!isSafety(id) && text.length <= LONG) ||
                        text !== enUS[id],
                    id
                );
            }
        });

        test('nothing is from another language', async () => {
            for (const other of languages.filter((x) => x !== tag)) {
                const { strings: others, terms: otherTerms } =
                    loaded.get(other)!;
                assert.deepEqual(
                    Object.keys(strings).filter(
                        (id) =>
                            strings[id].length > LONG &&
                            strings[id] === others[id]
                    ),
                    [],
                    `the same as ${other}`
                );
                assert.ok(!terms || terms.html !== otherTerms?.html);
            }

            assert.notEqual(terms?.html, enUS[TERMS_ID]);
        });

        // What to do is in src/lang/README.md, "When a text changes".
        test('every translation belongs to the present English text', () => {
            const known = readMarks(tag);
            const current = currentMarks({ strings, terms });

            // Outdated terms aren't shown. They get their mark together with
            // their new version, after a second translator checked them.
            if (terms && terms.version < TERMS_VERSION) {
                delete known[TERMS_MARK];
                delete current[TERMS_MARK];
            }

            const marks = compareMarks(known, current);
            const redo = `look at them, then: npm run translated -- ${tag}`;
            assert.deepEqual(
                marks.outdated,
                [],
                `The English changed. Translate these again, or delete them to show English. Then ${redo} <IDs>`
            );
            assert.deepEqual(marks.changed, [], `Changed, ${redo} <IDs>`);
            assert.deepEqual(marks.unmarked, [], `New, ${redo} new`);
            assert.deepEqual(marks.gone, [], `Deleted, ${redo} <IDs>`);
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

test('marks find what changed, and are only updated for what was named', () => {
    const language = (texts: LanguageData) => ({ strings: texts });
    const marks = updateMarks(
        {},
        currentMarks(language({ 'option.off': 'x', 'option.on': 'y' })),
        ['new']
    );
    const now = currentMarks(
        language({ 'option.on': 'z', 'tab.file': 'new', 'tab.ports': 'p' })
    );
    const old = {
        ...marks,
        'tab.ports': `00000000 ${now['tab.ports'].slice(9)}`,
    };
    assert.deepEqual(compareMarks(old, now), {
        changed: ['option.on'],
        gone: ['option.off'],
        outdated: ['tab.ports'],
        unmarked: ['tab.file'],
    });
    // "new" never hides what is outdated.
    const next = updateMarks(old, now, ['new']);
    assert.deepEqual(compareMarks(next, now), {
        changed: ['option.on'],
        gone: [],
        outdated: ['tab.ports'],
        unmarked: [],
    });
    assert.deepEqual(updateMarks(old, now, Object.keys(now)), now);
    assert.throws(() => updateMarks(old, now, []), /which/);
    assert.throws(() => updateMarks(old, now, ['nothing']), /nothing/);
    // Moving a text to other lines changes nothing.
    assert.deepEqual(
        currentMarks(language({ 'option.on': 'a\n   b' })),
        currentMarks(language({ 'option.on': 'a b' }))
    );
});
