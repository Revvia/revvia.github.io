// Only the tests read this. See src/lang/README.md.

// Words that say "not", to notice when one is lost in a warning. It may find too
// many in a text, but never too few in a right one.
export const not = /ない|なく|なか|なけ|なし|ません|せず|ずに|不明|未/gu;

// Longer texts and warnings that are the same as in English on purpose
export const same: string[] = ['dangerous.canId'];
