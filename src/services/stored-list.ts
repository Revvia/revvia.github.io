// Lists in localStorage, with a version. That is done as soon as it returns, and
// other tabs see it.

const VERSION = 1;

export interface Loaded<T> {
    items: T[];
    // Entries that this version can't read. They are kept as they are.
    others: unknown[];
    // Nothing of it can be read, such as when it is from a newer version. So
    // nothing may be stored over it.
    text: string | null;
}

export const load = <T>(
    key: string,
    isValid: (x: any) => x is T
): Loaded<T> => {
    let text: string | null = null;

    try {
        text = localStorage.getItem(key);

        if (text === null) {
            return { items: [], others: [], text };
        }

        const [version, items] = JSON.parse(text);

        if (version === VERSION && Array.isArray(items)) {
            return {
                items: items.filter(isValid),
                others: items.filter((x) => !isValid(x)),
                text: null,
            };
        }
    } catch (_ignore) {
        // Not available, or not JSON
    }

    return { items: [], others: [], text };
};

export const setItem = (key: string, text: string) => {
    try {
        localStorage.setItem(key, text);

        return localStorage.getItem(key) === text;
    } catch (_ignore) {
        // Not available or full
        return false;
    }
};

export const pack = (items: unknown[], others: unknown[]) =>
    JSON.stringify([VERSION, [...items, ...others]]);

// Any number that no other tab or damaged entry has
export const newId = () =>
    Math.floor(Math.random() * Number.MAX_SAFE_INTEGER) + 1;
