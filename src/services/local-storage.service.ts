export interface LocalStorageInterface<T> {
    getItem: () => T | null;
    reset: () => void;
    setItem: (value: T) => void;
}

// Browsers can block all access or be out of space. Then nothing is saved, and
// everything else keeps working.
export class LocalStorageService {
    static enum<T>(
        key: string,
        enumObject: { [key: string]: T },
        version = 1
    ): LocalStorageInterface<T> {
        return this.list(key, [...Object.values(enumObject)], version);
    }

    static list<T>(
        key: string,
        allowedValues: T[],
        version = 1
    ): LocalStorageInterface<T> {
        return {
            getItem: () => {
                const value = this._get<T>(key, version, (value) =>
                    allowedValues.includes(value)
                );

                return allowedValues.includes(value as T) ? (value as T) : null;
            },
            reset: () => this._remove(key),
            setItem: (value: T) =>
                allowedValues.includes(value)
                    ? this._set(key, value, version)
                    : this._remove(key),
        };
    }

    static number(key: string, version = 1): LocalStorageInterface<number> {
        return {
            getItem: () =>
                this._get(key, version, (value) => typeof value === 'number'),
            reset: () => this._remove(key),
            setItem: (value: number) => this._set(key, value, version),
        };
    }

    static string(key: string, version = 1): LocalStorageInterface<string> {
        return {
            getItem: () =>
                this._get(key, version, (value) => typeof value === 'string'),
            reset: () => this._remove(key),
            setItem: (value: string) => this._set(key, value, version),
        };
    }

    private static _get<T>(
        key: string,
        version: number,
        validator: (value: T) => boolean
    ): T | null {
        try {
            const parsed = JSON.parse(localStorage.getItem(key) ?? 'null');

            if (parsed?.[0] === version && validator(parsed[1])) {
                return parsed[1];
            }
        } catch (_ignore) {
            // Not available, or not saved by this program.
        }

        return null;
    }

    private static _remove(key: string) {
        try {
            localStorage.removeItem(key);
        } catch (_ignore) {
            // Not available, so there is nothing to remove.
        }
    }

    private static _set(key: string, value: any, version: number) {
        try {
            localStorage.setItem(key, JSON.stringify([version, value]));
        } catch (_ignore) {
            // Not available or full. It only applies until the app is closed.
            // Never make room, because the problem report is also in here.
        }
    }
}
