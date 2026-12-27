export type TextValues = Record<string, string | number>;

// Gets text from the language file, with {name} replaced by a value.
export type GetText = (id: string, values?: TextValues) => string;

export const fillText = (text: string, values: TextValues) =>
    text.replace(/\{(\w+)\}/g, (_all, name) => String(values[name] ?? ''));
