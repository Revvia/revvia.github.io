import { BehaviorSubject } from 'rxjs';
import {
    changedFields,
    copyField,
    describeField,
    isSettings,
    readField,
    Settings,
} from '../controller/field-values';
import { di } from 'fudgel';
import {
    Edited,
    editedFields,
    enterText,
    withoutEntry,
} from '../controller/edits';
import { FieldName, fields } from '../fields';
import { GetText } from '../i18n/fill-text';
import { I18nService } from '../i18n/i18n.service';
import { LogService } from './log.service';
import { PAGE_BYTES, PAGES } from '../controller/protocol';
import { parseIni, toIni } from '../controller/ini';
import { Problem, problemText } from '../controller/problem';

export interface SettingsSource {
    // The name of a file, or null when read from the controller
    file: string | null;
    time: Date;
}

// Settings with changes that the user can't see now, because others are shown
export const hiddenEdits = (state: SettingsState): SettingsView | null =>
    (['controller', 'file', 'last'] as const).find(
        (x) => x !== state.view && editedFields(state[x]).length > 0
    ) ?? null;

// Nothing in here is ever changed. Changes make a new one.
export interface LoadedSettings extends Edited {
    source: SettingsSource;
    // The changes are from another connection, so this may be another controller.
    // Until there are no changes left, or the user closes the message about it.
    kept?: boolean;
}

export type SettingsView = 'controller' | 'file' | 'last';

// Something that happened to the changes of the user, and wasn't asked for
export interface EditsNews {
    fields: FieldName[];
    // "discarded" is because the settings in the controller are different, and
    // "fileDiscarded" because a file was closed or replaced.
    id: 'discarded' | 'fileDiscarded';
}

export interface SettingsState {
    // Read during this connection. That alone doesn't mean that they are of
    // the controller that would get the next message, see "current".
    controller: LoadedSettings | null;
    // The controller above still answers. After any silence it may be another
    // one, and this is false until the settings are read again. Never write
    // while it's false. See settingsAreCurrent() of ControllerService, which
    // also knows how long ago the last answer was.
    current: boolean;
    // Until the user closes the message about it
    editsNews: EditsNews | null;
    file: LoadedSettings | null;
    // Why the last file could not be opened
    fileError: string | null;
    // From the controller that was connected before, until the next one is
    // read. The next controller may be another one, so these are only sent when
    // the user wants to write without reading first. Changes of the user are used
    // again if it has the same settings.
    last: LoadedSettings | null;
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

// There are changes that would be lost when the app ends, shown or not.
export const hasEdits = ({ controller, file, last }: SettingsState) =>
    [controller, file, last].some((x) => editedFields(x).length > 0);

// Keeps the settings that were read from the controller and the ones from a
// file. This only changes them in memory, and never sends anything.
// Where the user looks at the changes. When it is known what the controller has,
// the page for writing shows the same, and there is no need for two of them.
export const reviewPage = ({ current, view }: SettingsState) =>
    current && view === 'controller' ? '/write' : '/changes';

export class SettingsService {
    private _i18nService = di(I18nService);
    // Fields that may have been written, without knowing if they were
    private _written: readonly FieldName[] = [];
    private _logService = di(LogService);
    private _state = new BehaviorSubject<SettingsState>({
        controller: null,
        current: false,
        editsNews: null,
        file: null,
        fileError: null,
        last: null,
        view: null,
        viewed: null,
    });

    // What is different from the original, for the settings that are shown. Text
    // that isn't used isn't in here, see "entries" of the state. The original of
    // a file is that file, so this isn't what is different from the controller.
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

    clearEditsNews() {
        this._update({ editsNews: null });
    }

    // Forgets what was entered in a field, and shows its value again.
    clearEntry(field: FieldName) {
        const { current, entries } = this._viewed();
        this._change(current, withoutEntry(entries, field));
    }

    clearFileError() {
        this._update({ fileError: null });
    }

    clearKeptEdits() {
        const { controller, last } = this.snapshot();
        this._update({
            controller: controller && { ...controller, kept: false },
            last: last && { ...last, kept: false },
        });
    }

    // "isWritten" is when the controller has everything of it.
    closeFile(isWritten = false) {
        this._update({
            editsNews: isWritten ? this.snapshot().editsNews : this._fileNews(),
            file: null,
            view: this._vehicleView(),
        });
    }

    // For when the connection ends. Another controller may be next. The
    // settings stay visible as the last ones that were read.
    dropController() {
        const { controller, view } = this.snapshot();

        if (controller) {
            this._update({
                controller: null,
                current: false,
                last: controller,
                view: view === 'controller' ? 'last' : view,
            });
        }
    }

    // For when the controller was silent. The settings and changes stay.
    expire() {
        if (this.snapshot().current) {
            this._update({ current: false });
        }
    }

    // For when something is written. These fields can be different the next time,
    // and the changes that aren't in the controller by then stay.
    expectWritten(names: readonly FieldName[]) {
        this._written = names;
    }

    // Settings from the controller are not shown while a file is. When they are
    // the same as before, the changes of the user stay. That could also be
    // another vehicle after a new connection, so then the user is told. They
    // also stay when this is what was read back after writing.
    load(
        settings: Settings,
        source: SettingsSource,
        sameConnection = true,
        isWritten = false
    ) {
        if (!isSettings(settings)) {
            throw new Error(`REV_1793 Expected ${COUNT} bytes`);
        }

        const original = Object.freeze([...settings]);
        const loaded = { original, current: original, entries: {}, source };
        const { controller, editsNews, last, view } = this.snapshot();

        if (source.file !== null) {
            this._update({
                editsNews: this._fileNews(),
                file: loaded,
                fileError: null,
                view: 'file',
            });

            return;
        }

        const before = controller ?? last;
        const edited = editedFields(before);
        const isSame =
            !!before &&
            (isWritten ||
                changedFields(before.original, original).every((x) =>
                    this._written.includes(x)
                ));

        // From now on, it is known what the controller has.
        this._written = [];
        const kept = isSame && {
            ...loaded,
            current: this._copyChanges(before, original),
            entries: before.entries,
        };

        this._update({
            controller: kept
                ? {
                      ...kept,
                      // Some of them may have been written.
                      kept:
                          editedFields(kept).length > 0 &&
                          (!sameConnection || before.kept),
                  }
                : loaded,
            current: true,
            editsNews:
                edited.length && !isSame
                    ? { fields: edited, id: 'discarded' }
                    : editsNews,
            last: null,
            view: view === 'file' ? 'file' : 'controller',
        });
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
            this._logService.event(`Opening a file failed: ${error}`);
            const get: GetText = (id, values) =>
                this._i18nService.get(id, values);
            this._update({
                fileError: `${file.name}: ${problemText(error, get)} ${get('problem.fileUnchanged')}`,
            });
        }
    }

    // Undoes the changes of one field, or all of them.
    revert(field?: FieldName) {
        const { current, entries, original } = this._viewed();

        if (field) {
            this._change(
                copyField(original, current, fields[field]),
                withoutEntry(entries, field)
            );
        } else {
            this._change(original, {});
        }
    }

    // Remembers what the user typed or chose, without using it yet. Nothing is
    // remembered when that is what the field shows anyway.
    setEntry(field: FieldName, text: string) {
        const { current, entries } = this._viewed();
        const definition = fields[field];
        const shown = describeField(definition, readField(current, definition));
        const others = withoutEntry(entries, field);
        this._change(
            current,
            text === shown.text ? others : { ...others, [field]: text }
        );
    }

    // Uses a text that the user typed. Throws a Problem when it can't be used,
    // and then changes nothing. Text that isn't different from what was shown
    // keeps the value, also when the text doesn't have all of it.
    setText(field: FieldName, text: string) {
        const viewed = this._viewed();
        this._change(
            enterText(viewed, field, text),
            withoutEntry(viewed.entries, field)
        );
    }

    show(view: SettingsView) {
        if (this.snapshot()[view]) {
            this._update({ view });
        }
    }

    // Goes back from a file, to the settings of the controller or the last ones.
    showVehicle() {
        const view = this._vehicleView();

        if (view) {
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

    private _change(current: Settings, entries: Edited['entries']) {
        const view = this.snapshot().view!;
        const changed = { ...this._viewed(), current, entries };
        this._update({
            [view]: {
                ...changed,
                kept: changed.kept && editedFields(changed).length > 0,
            },
        });
    }

    // Bytes without a field are always from the controller.
    private _copyChanges(from: LoadedSettings, to: Settings) {
        return editedFields(from).reduce(
            (result, name) => copyField(from.current, result, fields[name]),
            to
        );
    }

    private _fileNews(): EditsNews | null {
        const { editsNews, file } = this.snapshot();
        const edited = editedFields(file);

        return edited.length
            ? { fields: edited, id: 'fileDiscarded' }
            : editsNews;
    }

    private _update(changes: Partial<Omit<SettingsState, 'viewed'>>) {
        const state = { ...this.snapshot(), ...changes };
        this._state.next({
            ...state,
            viewed: state.view && state[state.view],
        });
    }

    private _vehicleView(): SettingsView | null {
        const { controller, last } = this.snapshot();

        return controller ? 'controller' : last && 'last';
    }

    private _viewed() {
        const { viewed } = this.snapshot();

        if (!viewed) {
            throw new Error('REV_4641 No loaded settings');
        }

        return viewed;
    }
}
