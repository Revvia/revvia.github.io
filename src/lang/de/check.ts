// Only the tests read this. See src/lang/README.md.

// Words that say "not", to notice when one is lost in a warning. It may find too
// many in a text, but never too few in a right one.
export const not =
    /(?<!\p{L})(?:nicht|nichts|nie|niemals|niemand\p{L}*|kein\p{L}*|ohne|nirgends)(?!\p{L})/giu;

// Longer texts and warnings that are the same as in English on purpose
export const same: string[] = [];
