import { BehaviorSubject } from 'rxjs';
import {
    changedFields,
    copyField,
    readField,
    Settings,
    writeField,
} from '../controller/field-values';
import { di } from 'fudgel';
import { FieldName, fieldNames, fields } from '../fields';
import { I18nService } from '../i18n/i18n.service';
import { PAGE_BYTES, PAGES } from '../controller/protocol';
import { parseIni, toIni } from '../controller/ini';
import { Problem, problemText } from '../controller/problem';

export interface SettingsSource {
    // The name of a file, or null when read from the controller
    file: string | null;
    time: Date;
}

// Nothing in here is ever changed. Changes make a new one.
export interface LoadedSettings {
    // As read or opened, to compare with and to go back to
    original: Settings;
    // With the changes of the user
    current: Settings;
    source: SettingsSource;
}

export type SettingsView = 'controller' | 'file';

export interface SettingsState {
    // From the controller that is connected now
    controller: LoadedSettings | null;
    file: LoadedSettings | null;
    // Why the last file could not be opened
    fileError: string | null;
    // Which one is shown, and the only one that can be changed
    view: SettingsView | null;
    viewed: LoadedSettings | null;
}

export interface FieldChange {
    field: FieldName;
    from: number;
    to: number;
}

const COUNT = PAGES * PAGE_BYTES;
// Files have 119 short lines. This leaves room for other line endings.
const MAX_FILE_SIZE = 4096;

const isEdited = (loaded: LoadedSettings) =>
    changedFields(loaded.original, loaded.current).length > 0;

// Keeps the settings that were read from the controller and the ones from a
// file. This only changes them in memory, and never sends anything.
export class SettingsService {
    private _i18nService = di(I18nService);
    private _state = new BehaviorSubject<SettingsState>({
        controller: null,
        file: null,
        fileError: null,
        view: null,
        viewed: null,
    });

    // What is different from the original, for the settings that are shown
    changes(): FieldChange[] {
        const { viewed } = this.snapshot();

        if (!viewed) {
            return [];
        }

        const { current, original } = viewed;

        return changedFields(original, current).map((field) => ({
            field,
            from: readField(original, fields[field]),
            to: readField(current, fields[field]),
        }));
    }

    clearFileError() {
        this._update({ fileError: null });
    }

    closeFile() {
        this._update({
            file: null,
            view: this.snapshot().controller ? 'controller' : null,
        });
    }

    // For when the connection ends. Another controller may be next. A file is
    // not shown instead without being asked, because its values are different.
    dropController() {
        const { controller, view } = this.snapshot();

        if (controller) {
            this._update({
                controller: null,
                view: view === 'controller' ? null : view,
            });
        }
    }

    getField(field: FieldName) {
        return readField(this._viewed().current, fields[field]);
    }

    // Settings from the controller are not shown while a file is.
    load(settings: Settings, source: SettingsSource) {
        if (
            settings.length !== COUNT ||
            settings.some((x) => !Number.isInteger(x) || x < 0 || x > 255)
        ) {
            throw new Error(`REV_1793 Expected ${COUNT} bytes`);
        }

        const original = Object.freeze([...settings]);
        const loaded = { original, current: original, source };
        const { controller, view } = this.snapshot();

        if (source.file !== null) {
            this._update({ file: loaded, fileError: null, view: 'file' });
        } else {
            this._update({
                controller: this._keepChanges(controller, loaded),
                view: view ?? 'controller',
            });
        }
    }

    // Doesn't throw. Problems are in the state.
    async openFile(file: Pick<File, 'name' | 'size' | 'text'>) {
        try {
            if (file.size > MAX_FILE_SIZE) {
                throw new Problem(
                    'fileSize',
                    `REV_4031 The file has ${file.size} bytes`
                );
            }

            const contents = await file.text().catch(() => {
                throw new Problem('fileRead', 'REV_4032 Reading failed');
            });
            this.load(parseIni(contents), {
                file: file.name,
                time: new Date(),
            });
        } catch (error) {
            this._update({
                fileError: problemText(error, (id) =>
                    this._i18nService.get(id)
                ),
            });
        }
    }

    // Undoes the changes of one field, or all of them.
    revert(field?: FieldName) {
        const { current, original } = this._viewed();
        this._change(
            field ? copyField(original, current, fields[field]) : original
        );
    }

    // Throws a Problem when the value can't be used, and then changes nothing.
    setField(field: FieldName, value: number) {
        this._change(writeField(this._viewed().current, fields[field], value));
    }

    show(view: SettingsView) {
        if (this.snapshot()[view]) {
            this._update({ view });
        }
    }

    snapshot() {
        return this._state.getValue();
    }

    state() {
        return this._state.asObservable();
    }

    // The contents of a settings file, with the changes
    toIni() {
        return toIni(this._viewed().current);
    }

    private _change(current: Settings) {
        const view = this.snapshot().view!;
        this._update({ [view]: { ...this._viewed(), current } });
    }

    // The settings are read again after the controller was silent. When that
    // finds the same settings, the user can continue with the changes.
    private _keepChanges(
        before: LoadedSettings | null,
        loaded: LoadedSettings
    ): LoadedSettings {
        if (
            !before ||
            !isEdited(before) ||
            changedFields(before.original, loaded.original).length
        ) {
            return loaded;
        }

        return {
            ...loaded,
            current: fieldNames.reduce(
                (result, name) =>
                    copyField(before.current, result, fields[name]),
                loaded.original
            ),
        };
    }

    private _update(changes: Partial<Omit<SettingsState, 'viewed'>>) {
        const state = { ...this.snapshot(), ...changes };
        this._state.next({
            ...state,
            viewed: state.view && state[state.view],
        });
    }

    private _viewed() {
        const { viewed } = this.snapshot();

        if (!viewed) {
            throw new Error('REV_4641 No loaded settings');
        }

        return viewed;
    }
}
