import { Count, isolate } from './format';

export type TextValues = Record<string, string | number | Count>;

// Gets text from the language file, with {name} replaced by a value.
export type GetText = (id: string, values?: TextValues) => string;

export const fillText = (text: string, values: TextValues, wrap = isolate) =>
    text.replace(/\{(\w+)\}/g, (_all, name) =>
        wrap(String(values[name] ?? ''))
    );
