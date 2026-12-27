// Something that went wrong and that the user should know about. The language
// file has "problem.<id>" in plain language. The message is for captures, and
// starts with a code that is also shown, to find the place in the program.
export class Problem extends Error {
    constructor(
        readonly id: string,
        message: string,
        // Replaces {name} in the text
        readonly values: Record<string, string | number> = {}
    ) {
        super(message);
    }
}

export const problemText = (error: unknown, get: (id: string) => string) => {
    const message = error instanceof Error ? error.message : String(error);

    if (!(error instanceof Problem)) {
        return `${get('problem.unknown')} ${message}`;
    }

    const text = get(`problem.${error.id}`).replace(/\{(\w+)\}/g, (_all, name) =>
        String(error.values[name] ?? '')
    );
    const code = /^REV_\d+/.exec(message);

    return code ? `${text} (${code[0]})` : text;
};

// Browsers use names to tell what went wrong, and their messages differ.
export const errorName = (error: unknown) =>
    (error as { name?: string } | null)?.name;
