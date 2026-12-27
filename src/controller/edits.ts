import { FieldName, fieldNames, fields } from '../fields';
import { changedFields, Settings, writeText } from './field-values';

// What the user typed or chose, for fields where that isn't in the settings:
// while typing, while a question about it is open, and when it can't be used.
export type Entries = Readonly<Partial<Record<FieldName, string>>>;

export interface Edited {
    // As read or opened, to compare with and to go back to
    original: Settings;
    // With the changes of the user
    current: Settings;
    entries: Entries;
}

export const withoutEntry = (entries: Entries, field: FieldName): Entries => {
    const { [field]: _removed, ...others } = entries;

    return others;
};

// Everything that would be lost without the changes of the user
export const editedFields = (edited: Edited | null): FieldName[] => {
    if (!edited) {
        return [];
    }

    const { current, entries, original } = edited;
    const changed = new Set(changedFields(original, current));

    return fieldNames.filter((x) => changed.has(x) || entries[x] !== undefined);
};

// The settings with this text in a field. Throws a Problem if that can't be.
export const enterText = (
    { current, original }: Edited,
    field: FieldName,
    text: string
) => writeText(current, fields[field], text, original);

// Why the text that was entered can't be used, or null
export const entryProblem = (edited: Edited, field: FieldName): unknown => {
    const text = edited.entries[field];

    if (text === undefined) {
        return null;
    }

    try {
        enterText(edited, field, text);

        return null;
    } catch (error) {
        return error;
    }
};

// The fields with a text that isn't in the settings. Either it can't be used,
// or the user didn't finish it.
export const unusedFields = (edited: Edited) => {
    const names = editedFields(edited).filter(
        (x) => edited.entries[x] !== undefined
    );

    return {
        unfinished: names.filter((x) => !entryProblem(edited, x)),
        unusable: names.filter((x) => entryProblem(edited, x)),
    };
};
