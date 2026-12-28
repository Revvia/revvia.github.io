// Only the tests read this. See src/lang/README.md.

// Words that say "not", to notice when one is lost in a warning. It may find too
// many in a text, but never too few in a right one.
export const not =
    /\p{L}*(?:ma|me)(?:y(?:[ae]bil|[ıi]n|[ae]c|[ae]n|[ıi]p)|z|d[ıi]|m[ıi]ş|m[ae]|d[ae]n)\p{L}*|\p{L}+m[ıiuü]yor\p{L}*|(?<!\p{L})(?:değil|başarısız|yapma|yok|olmadan|onsuz|asla|hiç)\p{L}*/giu;

// Longer texts and warnings that are the same as in English on purpose
export const same: string[] = [];
