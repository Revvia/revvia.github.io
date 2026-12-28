// Only the tests read this. See src/lang/README.md.

// Words that say "not", to notice when one is lost in a warning. It may find too
// many in a text, but never too few in a right one.
export const not =
    /(?<!\p{L})[وف]?(?:لا|لم|لن|ليس\p{L}*|غير|بدون\p{L}*|دون|[بل]?عدم|بلا|ألا|ليست|لست)(?!\p{L})/gu;

// Longer texts and warnings that are the same as in English on purpose
export const same: string[] = [];
