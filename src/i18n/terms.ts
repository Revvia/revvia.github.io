import { enUS } from '../lang/en-us';
import { TERMS_VERSION } from '../services/terms.service';

// The terms of use in another language. They aren't with the other texts of the
// language, because they are shown completely or not at all.
export interface TranslatedTerms {
    // The hash of the English terms that this is a translation of. The test for
    // languages says what to do when it is wrong.
    english: string;
    html: string;
    // The TERMS_VERSION of those
    version: number;
}

export const TERMS_ID = 'welcome.termsOfUseHtml';

const tags = (html: string) =>
    (html.match(/<\/?\w+/g) ?? []).join().toLowerCase();

// Null when the English terms have to be shown: there is no translation, it
// belongs to other terms, or a part of it is missing.
export const usableTerms = (terms: TranslatedTerms | undefined) =>
    terms?.version === TERMS_VERSION &&
    tags(terms.html) === tags(enUS[TERMS_ID])
        ? terms.html
        : null;
