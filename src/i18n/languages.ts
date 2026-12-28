import { enUS } from '../lang/en-us';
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
    // Loads on demand, so everybody only waits for one. The service worker still
    // keeps all of them, so changing the language works offline.
    load: () => Promise<Language>;
    // In the language itself, so people can find their own
    name: string;
}

export const DEFAULT_LANGUAGE = 'en-US';

// Texts that are missing in a language are shown in English. How to add one is in
// src/lang/README.md.
export const LANGUAGES: { [tag: string]: LanguageInfo } = {
    'en-US': {
        dir: 'ltr',
        load: async () => ({ strings: enUS }),
        name: 'English',
    },
    tr: { dir: 'ltr', load: () => import('../lang/tr'), name: 'Türkçe' },
};

// These are never translated. The notes for steps are stored and go into files,
// which the author has to read.
export const ENGLISH_ONLY = ['capture.stepEnd', 'capture.stepStart'];
