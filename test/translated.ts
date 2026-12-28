import { createHash } from 'node:crypto';
import { enUS } from '../src/lang/en-us';
import { Language } from '../src/i18n/languages';
import { readFileSync } from 'node:fs';
import { TERMS_ID } from '../src/i18n/terms';
import { VARIANT } from '../src/i18n/plural';

// src/lang/<tag>/english.json says for each translated text which English text it
// was made from, and what the translation was then. So nobody can change one of
// the two and forget the other. Only the tests read it. See src/lang/README.md.

export type Marks = Record<string, string>;

// The terms of use have no ID in a translation.
export const TERMS_MARK = 'terms';

export const marksFile = (tag: string) =>
    new URL(`../src/lang/${tag}/english.json`, import.meta.url);

export const readMarks = (tag: string): Marks => {
    try {
        return JSON.parse(readFileSync(marksFile(tag), 'utf8'));
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
            return {};
        }

        throw error;
    }
};

// Line breaks and indents don't matter.
const hash = (text: string) =>
    createHash('sha256')
        .update(text.replace(/\s+/g, ' ').trim())
        .digest('hex')
        .slice(0, 8);

// What the marks have to be: "<hash of the English text> <hash of the translation>"
export const currentMarks = ({ strings, terms }: Language): Marks => {
    const texts = Object.entries(strings).map(([id, text]) => [
        id,
        enUS[VARIANT.exec(id)?.[1] ?? id] ?? '',
        text,
    ]);

    if (terms) {
        texts.push([TERMS_MARK, enUS[TERMS_ID], terms.html]);
    }

    return Object.fromEntries(
        texts.map(([id, english, text]) => [
            id,
            `${hash(english)} ${hash(text)}`,
        ])
    );
};

export const compareMarks = (marks: Marks, current: Marks) => {
    const ids = Object.keys(current);
    const part = (id: string, i: number) => marks[id].split(' ')[i];
    const known = ids.filter((id) => marks[id]);

    return {
        // The English text changed. The translation can be wrong now.
        outdated: known.filter(
            (id) => part(id, 0) !== current[id].split(' ')[0]
        ),
        // The translation changed, maybe by accident.
        changed: known.filter(
            (id) => part(id, 1) !== current[id].split(' ')[1]
        ),
        gone: Object.keys(marks).filter((id) => !current[id]),
        unmarked: ids.filter((id) => !marks[id]),
    };
};

// After translating these. "new" is for all that have no mark yet, never for
// those that are outdated.
export const updateMarks = (marks: Marks, current: Marks, ids: string[]) => {
    const { gone, unmarked } = compareMarks(marks, current);
    const chosen = ids.flatMap((id) => (id === 'new' ? unmarked : [id]));
    const unknown = chosen.filter((id) => !current[id] && !marks[id]);

    if (!ids.length || unknown.length) {
        throw new Error(
            ids.length
                ? `Not translated: ${unknown.join(', ')}`
                : 'Say which IDs, or "new"'
        );
    }

    const next = { ...marks };
    gone.forEach((id) => delete next[id]);
    chosen
        .filter((id) => current[id])
        .forEach((id) => (next[id] = current[id]));

    // Sorted, so that two branches can be merged.
    return Object.fromEntries(
        Object.entries(next).sort(([a], [b]) => (a < b ? -1 : 1))
    );
};
