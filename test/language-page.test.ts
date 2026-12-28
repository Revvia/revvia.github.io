import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { ConfirmService } from '../src/services/confirm.service';
import { di } from 'fudgel';
import { enUS } from '../src/lang/en-us';
import { I18nService } from '../src/i18n/i18n.service';
import { Language, LANGUAGES } from '../src/i18n/languages';
import { LanguageChoiceComponent } from '../src/i18n/language-choice.component';
import { showApp, showAppAgain } from '../src/show-app';
import { TERMS_ID } from '../src/i18n/terms';
import { TERMS_VERSION } from '../src/services/terms.service';
import { TermsTextComponent } from '../src/i18n/terms-text.component';
import { ToastService } from '../src/services/toast.service';
import { wait } from './helpers';

// What people see of the languages. The pages that have these parts are checked
// in templates.test.ts.

let saved: Record<string, string> = {};
const service = di(I18nService);
const toasts: string[] = [];
di(ToastService).popI18n = (id: string) => void toasts.push(id);
const components: { onDestroy(): void }[] = [];
const makeChoice = () => {
    const component = new LanguageChoiceComponent();
    components.push(component);

    return component;
};
const makeTerms = () => {
    const component = new TermsTextComponent();
    components.push(component);
    component.terms = { innerHTML: '' } as HTMLElement;
    component.onViewInit();

    return component;
};
const select = (value: string) => ({ value }) as HTMLSelectElement;
// A language that arrives when the test wants it
const slow = () => {
    let arrive = () => {};
    let fail = () => {};
    LANGUAGES.sw = {
        dir: 'ltr',
        load: () =>
            new Promise<Language>((resolve, reject) => {
                arrive = () => resolve({ strings: { 'option.on': 'slow' } });
                fail = () => reject(new Error('offline'));
            }),
        name: 'Slow',
    };

    return { arrive: () => arrive(), fail: () => fail() };
};

beforeEach(async () => {
    saved = {};
    globalThis.localStorage = {
        getItem: (key: string) => saved[key] ?? null,
        removeItem: (key: string) => void delete saved[key],
        setItem: (key: string, value: string) => void (saved[key] = value),
    } as any;
    toasts.length = 0;
    await service.init(['en']);
});
afterEach(() => {
    components.splice(0).forEach((x) => x.onDestroy());
    delete LANGUAGES.sw;
});

test('the list says what is chosen', async () => {
    const choice = makeChoice();
    assert.equal(choice.selected, 'auto');
    assert.equal(choice.isForeign, false);
    assert.equal(choice.items[0].name, 'Same as the browser (English)');
    assert.deepEqual(
        choice.items.slice(1).map((x) => [x.id, x.lang, x.name]),
        Object.entries(LANGUAGES).map(([id, { name }]) => [id, id, name])
    );
    await choice.choose(select('tr'));
    assert.equal(service.language, 'tr');
    const next = makeChoice();
    assert.deepEqual([next.selected, next.isForeign], ['tr', true]);
    await next.choose(select('auto'));
    assert.deepEqual([service.language, service.chosen()], ['en-US', null]);
    assert.deepEqual(toasts, []);
});

test('a language that does not load changes nothing, and says so', async () => {
    const { fail } = slow();
    const choice = makeChoice();
    const list = select('sw');
    const done = choice.choose(list);
    fail();
    await done;
    assert.equal(list.value, 'auto');
    assert.deepEqual(toasts, ['language.failed']);
    assert.deepEqual([service.language, saved], ['en-US', {}]);
});

// Everything is made again for a language. A field that goes away uses what was
// typed so far, so "2" of "24" would be a setting.
test('leaving the page while a language loads keeps the present one', async () => {
    const { arrive } = slow();
    let changes = 0;
    const watch = service.changed().subscribe(() => (changes += 1));
    const choice = makeChoice();
    const done = choice.choose(select('sw'));
    await wait(350);
    assert.equal(choice.isLoading, true);
    choice.onDestroy();
    arrive();
    await done;
    await wait(5);
    watch.unsubscribe();
    assert.equal(changes, 0);
    assert.deepEqual([service.language, service.chosen()], ['en-US', null]);
    assert.deepEqual(saved, {});
    assert.deepEqual(toasts, []);
});

test('an open question is answered before the language changes', async () => {
    const confirm = di(ConfirmService) as any;
    let answer = (_yes: boolean) => {};
    confirm._show = () => new Promise((resolve) => (answer = resolve));
    const asked = confirm.ask({ action: '', question: '', title: '' });
    await wait(5);
    const chosen = service.choose('tr');
    await wait(5);
    assert.equal(service.language, 'en-US');
    answer(true);
    assert.equal(await asked, true);
    await chosen;
    assert.equal(service.language, 'tr');
    delete confirm._show;
});

test('a language that failed at the start can be tried again', async () => {
    const { arrive, fail } = slow();
    saved.language = '[1,"sw"]';
    const started = service.init(['en']);
    fail();
    await started;
    const choice = makeChoice();
    assert.deepEqual([choice.selected, choice.isMissing], ['sw', true]);
    const again = choice.retry();
    arrive();
    await again;
    assert.equal(service.language, 'sw');
    assert.equal(makeChoice().isMissing, false);
});

test('the terms say which text applies, and the English one is a tap away', async () => {
    assert.equal(makeTerms().terms!.innerHTML, enUS[TERMS_ID]);
    assert.equal(makeTerms().isForeign, false);

    // No translation
    const { arrive } = slow();
    const chosen = service.choose('sw');
    arrive();
    await chosen;
    const missing = makeTerms();
    assert.deepEqual(
        [missing.isForeign, missing.hasTranslation, missing.note],
        [true, false, 'welcome.termsEnglish']
    );
    assert.equal(missing.terms!.innerHTML, enUS[TERMS_ID]);
    assert.equal(missing.language, 'en-US');

    LANGUAGES.sw.dir = 'rtl';
    const html = enUS[TERMS_ID].replace('software', 'xyz');
    LANGUAGES.sw.load = async () => ({
        strings: {},
        terms: { english: '', html, version: TERMS_VERSION },
    });
    await service.choose('sw');
    const terms = makeTerms();
    const shown = () => [
        terms.note,
        terms.terms!.innerHTML === html,
        terms.language,
        terms.direction,
    ];
    const translated = ['welcome.termsTranslated', true, 'sw', 'rtl'];
    assert.deepEqual(shown(), translated);
    terms.toggle();
    assert.deepEqual(shown(), ['welcome.termsOriginal', false, 'en-US', 'ltr']);
    assert.equal(terms.terms!.innerHTML, enUS[TERMS_ID]);
    terms.toggle();
    assert.deepEqual(shown(), translated);
});

test('another language makes the page again, with the focus on the list', async () => {
    const page = document as any;
    const { querySelector } = page;
    const append = page.body.append;
    const calls: string[] = [];
    let hasList = true;
    page.querySelector = (selector: string) =>
        selector === 'app-root'
            ? { remove: () => calls.push('remove') }
            : selector === 'language-choice select'
              ? hasList && { focus: () => calls.push('list') }
              : { focus: () => calls.push('title'), setAttribute: () => {} };
    page.body.append = () => calls.push('append');

    try {
        showApp();
        assert.deepEqual(calls.splice(0), ['remove', 'append']);
        showAppAgain();
        await wait(5);
        assert.deepEqual(calls.splice(0), ['remove', 'append', 'list']);
        hasList = false;
        showAppAgain();
        await wait(5);
        assert.deepEqual(calls.splice(0), ['remove', 'append', 'title']);
    } finally {
        page.querySelector = querySelector;
        page.body.append = append;
    }
});
