// Only the tests read this. See src/lang/README.md.

// Words that say "not", to notice when one is lost in a warning. It may find too
// many in a text, but never too few in a right one.
export const not =
    /(?<!\p{L})(?:no|ni|nunca|jamás|nada|nadie|ningún|ningun[oa]s?|sin|tampoco|desconocid[oa]s?)(?!\p{L})/giu;

// Longer texts and warnings that are the same as in English on purpose
export const same: string[] = [];
