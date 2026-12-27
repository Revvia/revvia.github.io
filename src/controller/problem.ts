import { GetText, TextValues } from '../i18n/fill-text';

// Something that went wrong and that the user should know about. The language
// file has "problem.<id>" in plain language. The message is for captures, and
// starts with a code that is also shown, to find the place in the program.
export class Problem extends Error {
    constructor(
        readonly id: string,
        message: string,
        // For {name} in the text
        readonly values: TextValues = {}
    ) {
        super(message);
    }
}

// Next to a field, where the user can see what it is about, without the code
export const problemHint = (error: unknown, get: GetText) =>
    error instanceof Problem
        ? get(`problem.${error.id}`, error.values)
        : problemText(error, get);

export const problemText = (error: unknown, get: GetText) => {
    const message = error instanceof Error ? error.message : String(error);

    if (!(error instanceof Problem)) {
        return `${get('problem.unknown')} ${message}`;
    }

    const text = get(`problem.${error.id}`, error.values);
    const code = /^REV_\d+/.exec(message);

    return code ? `${text} (${code[0]})` : text;
};

// Browsers use names to tell what went wrong, and their messages differ.
export const errorName = (error: unknown) =>
    (error as { name?: string } | null)?.name;
