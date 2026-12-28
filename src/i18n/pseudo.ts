import { enUS } from '../lang/en-us';
import { ENGLISH_ONLY, LanguageInfo } from './languages';
import { TERMS_ID } from './terms';

// A language that nobody speaks, to test the layout from right to left and with
// long texts before there is a real one. It is only in the development server and
// in tests. English letters are replaced by Arabic ones, so a text that is still
// readable is not translated, and every text gets longer by a third.

const LETTERS = 'ابتثجحخدذرزسشصضطظعغفقكلمنه';

// These have to stay: tags, entities, placeholders, and code.
const KEEP = /<code[^]*?<\/code\s*>|<[^>]*>|&\w+;|\{\w+\}/g;

const change = (text: string) => {
    const letters = text.replace(
        /[a-z]/gi,
        (x) => LETTERS[x.toLowerCase().charCodeAt(0) - 97]
    );
    const extra = Math.ceil(text.trim().length / 15);

    return text.trim() ? `${letters.trimEnd()}${' طويل'.repeat(extra)} ` : text;
};

export const pseudoText = (text: string) => {
    let result = '';
    let end = 0;

    for (const match of text.matchAll(KEEP)) {
        result += change(text.slice(end, match.index)) + match[0];
        end = match.index + match[0].length;
    }

    return (result + change(text.slice(end))).trimEnd();
};

export const PSEUDO_LANGUAGE = 'ar-XB';

export const pseudoLanguage: LanguageInfo = {
    dir: 'rtl',
    load: async () => ({
        strings: Object.fromEntries(
            Object.entries(enUS)
                .filter(([id]) => ![TERMS_ID, ...ENGLISH_ONLY].includes(id))
                .map(([id, text]) => [id, pseudoText(text)])
        ),
    }),
    name: 'Pseudo (right to left)',
};
