import { enUS } from '../lang/en-us';
import { info as ar } from '../lang/ar/info';
import { info as de } from '../lang/de/info';
import { info as es } from '../lang/es/info';
import { info as fr } from '../lang/fr/info';
import { info as id } from '../lang/id/info';
import { info as ja } from '../lang/ja/info';
import { info as pt } from '../lang/pt/info';
import { info as ru } from '../lang/ru/info';
import { info as tr } from '../lang/tr/info';
import { info as vi } from '../lang/vi/info';
import { info as zh } from '../lang/zh/info';
import type { TranslatedTerms } from './terms';

export interface LanguageData {
    [key: string]: string;
}

export interface Language {
    strings: LanguageData;
    // The English ones are shown when these are missing or outdated.
    terms?: TranslatedTerms;
}

export interface LanguageInfo {
    dir: 'ltr' | 'rtl';
    // Only the development server offers it, for its translators.
    isUnfinished?: true;
    // Loads on demand, so everybody only waits for one. The service worker still
    // keeps all of them, so changing the language works offline.
    load: () => Promise<Language>;
    // In the language itself, so people can find their own
    name: string;
}

export const DEFAULT_LANGUAGE = 'en-US';

// Also the unfinished ones. How to translate is in src/lang/README.md.
export const ALL_LANGUAGES: { [tag: string]: LanguageInfo } = {
    'en-US': {
        dir: 'ltr',
        load: async () => ({ strings: enUS }),
        name: 'English',
    },
    ar,
    de,
    es,
    fr,
    id,
    ja,
    pt,
    ru,
    tr,
    vi,
    zh,
};

// What people can choose, and what their browser can choose for them. Texts that
// are missing in one are shown in English.
export const LANGUAGES = Object.fromEntries(
    Object.entries(ALL_LANGUAGES).filter(([, x]) => !x.isUnfinished)
);

// These are never translated. The notes for steps are stored and go into files,
// which the author has to read.
export const ENGLISH_ONLY = ['capture.stepEnd', 'capture.stepStart'];
