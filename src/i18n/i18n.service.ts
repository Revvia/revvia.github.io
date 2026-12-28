import { chooseLanguage } from './choose-language';
import { ConfirmService } from '../services/confirm.service';
import { DEFAULT_LANGUAGE, Language, LANGUAGES } from './languages';
import { enUS } from '../lang/en-us';
import { fillText, TextValues } from './fill-text';
import { di } from 'fudgel';
import { LocalStorageService } from '../services/local-storage.service';
import { pluralId } from './plural';
import { regionalLocale, setFormat } from './format';
import { Subject } from 'rxjs';
import { usableTerms } from './terms';

// In ms. The app must start, even when the file of a language never arrives.
const LOAD_TIME = 8000;

const ENGLISH: Language = { strings: enUS };

// The language that the user chose. Nothing means the same as the browser.
const storage = () =>
    LocalStorageService.list('language', Object.keys(LANGUAGES));

const loadInTime = (tag: string) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const tooLate = new Promise<never>((_resolve, reject) => {
        timer = setTimeout(
            () => reject(new Error('REV_7101 The language did not load')),
            LOAD_TIME
        );
    });

    return Promise.race([LANGUAGES[tag].load(), tooLate]).finally(() =>
        clearTimeout(timer)
    );
};

export class I18nService {
    // What is shown, which is English when the wanted one could not load
    language = DEFAULT_LANGUAGE;
    private _changed = new Subject<void>();
    // Also kept here, for when it can't be saved
    private _chosen: string | null = null;
    private _count = 0;
    private _data = ENGLISH;
    private _preferences: readonly string[] = [];
    private _rules = new Intl.PluralRules(DEFAULT_LANGUAGE);

    // What "the same as the browser" means
    browserLanguage() {
        return (
            chooseLanguage(this._preferences, Object.keys(LANGUAGES)) ||
            DEFAULT_LANGUAGE
        );
    }

    // Forgets a choice that is still loading. Everything is made again when it is
    // there, so that must not happen while the user does something else: a field
    // that goes away uses what was typed so far.
    cancel() {
        this._start();
    }

    // Everything that is shown has to be made again.
    changed() {
        return this._changed.asObservable();
    }

    // Shows another language, or the one of the browser with null. Returns false
    // when it could not be loaded. Then nothing changes.
    async choose(language: string | null) {
        const isLatest = this._start();
        const tag = language ?? this.browserLanguage();
        let data: Language;

        try {
            data = await loadInTime(tag);
            // An open question would stay in the old language.
            await di(ConfirmService).closed();
        } catch (_ignore) {
            // An older choice has nothing to say any more.
            return !isLatest();
        }

        if (isLatest()) {
            this._chosen = language;

            if (language) {
                storage().setItem(language);
            } else {
                storage().reset();
            }

            this._show(tag, data);
            this._changed.next();
        }

        return true;
    }

    chosen() {
        return this._chosen;
    }

    // False when the wanted language could not be loaded, so this is English
    isLoaded() {
        return this.language === (this._chosen ?? this.browserLanguage());
    }

    // For files and everything else that the author has to read
    english(id: string, values: TextValues = {}) {
        return fillText(enUS[id] || id, values, (x) => x);
    }

    get(id: string, values?: TextValues) {
        if (!values) {
            return this._find(id);
        }

        const { strings } = this._data;
        const shown = pluralId(id, values, this._rules, (x) => !!strings[x]);

        return fillText(this._find(shown), values);
    }

    // Starts with the language that the user chose, or with the first one of the
    // browser that there is.
    async init(preferences: readonly string[]) {
        const isLatest = this._start();
        this._preferences = preferences;
        this._chosen = storage().getItem();
        const tag = this._chosen ?? this.browserLanguage();
        const data = await loadInTime(tag).catch(() => null);

        if (isLatest()) {
            this._show(data ? tag : DEFAULT_LANGUAGE, data ?? ENGLISH);
        }
    }

    // The language of this text, which is English when it isn't translated
    languageOf(id: string) {
        return this._data.strings[id] ? this.language : DEFAULT_LANGUAGE;
    }

    // The translated terms of use. Null when only the English ones can be shown.
    terms() {
        return usableTerms(this._data.terms);
    }

    private _find(id: string) {
        return this._data.strings[id] || enUS[id] || id;
    }

    // Loading takes time, and only the last choice counts.
    private _start() {
        const count = (this._count += 1);

        return () => count === this._count;
    }

    private _show(tag: string, data: Language) {
        const { dir } = LANGUAGES[tag];
        const locale = regionalLocale(tag, this._preferences);
        // Nobody chose English when there is no translation. The user is more
        // used to the dates and times of the browser then.
        const isFallback = !this._chosen && locale === DEFAULT_LANGUAGE;
        this._data = data;
        this._rules = new Intl.PluralRules(tag);
        this.language = tag;
        setFormat(
            locale,
            (isFallback && this._preferences[0]) || locale,
            dir === 'rtl'
        );
        // What is really shown, for screen readers and the layout
        const html = document.getElementsByTagName('html')[0];
        html?.setAttribute('lang', tag);
        html?.setAttribute('dir', dir);
        const title = document.getElementsByTagName('title')[0];

        if (title) {
            title.textContent = this.get('app.title');
        }
    }
}
