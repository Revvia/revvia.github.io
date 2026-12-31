import { BaseComponent } from './shared/base-component';
import { combineLatest } from 'rxjs';
import {
    comparable,
    ComparedSettings,
    compareSettings,
    Comparison,
    controllerText,
} from './controller/show-saved';
import { Component, ControllerMetadata, css, di, html, metadata } from 'fudgel';
import { countText, showFieldNames } from './controller/show-fields';
import { changedFields } from './controller/field-values';
import { dayTime } from './controller/time-text';
import { FileService } from './services/file.service';
import { focusHeading, focusNew } from './shared/focus-heading';
import {
    MAX_NAME,
    MAX_NOTE,
    SavedSettingsService,
} from './services/saved-settings.service';
import { PreferenceService } from './services/preference.service';
import { SettingsService } from './services/settings.service';
import { sourceText } from './controller/show';
import { ToastService } from './services/toast.service';
import { unusedFields } from './controller/edits';
import { WriteService } from './services/write.service';

interface ShownSaved {
    // How it is different from the controller
    controller: string;
    details: string;
    id: number;
    name: string;
    note: string;
}

// Settings that the user saved under a name, and what is different between any
// two of them, the controller, a file and the backups. Nothing here writes.
@Component('app-saved', {
    style: css`
        :host {
            box-sizing: border-box;
            display: block;
            max-width: 45rem;
            padding: 0.5rem;
        }

        h2 {
            font-size: 1.1em;
            margin: 0;
        }

        h3 {
            font-size: 1em;
            margin: 0;
            overflow-wrap: anywhere;
        }

        section {
            border: var(--table-border);
            border-radius: var(--radius);
            margin-bottom: 0.75rem;
            padding: 0.5rem;
        }

        p {
            margin: 0.25rem 0 0.5rem;
            overflow-wrap: anywhere;
        }

        .row {
            border-top: var(--table-border);
            overflow-wrap: anywhere;
            padding: 0.5rem 0;
        }

        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem 0.5rem;
            margin-top: 0.25rem;
        }

        .field {
            display: block;
            margin-bottom: 0.5rem;
        }

        .input,
        select {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
            box-sizing: border-box;
            color: var(--fg-color);
            display: block;
            font: inherit;
            min-height: 44px;
            padding: 0.25rem 0.5rem;
            width: 100%;
        }

        .error {
            background-color: var(--danger-bg);
            border-inline-start: 6px solid var(--danger);
            padding: 0.25rem 0.5rem;
        }

        /* Large text on a small phone scrolls instead of cutting words. */
        .table {
            overflow-x: auto;
        }

        table {
            border-collapse: collapse;
            font-variant-numeric: tabular-nums;
            width: 100%;
        }

        td,
        th {
            border-bottom: var(--table-border);
            padding-block: 0.25rem;
            padding-inline: 0 0.4rem;
            text-align: start;
            vertical-align: top;
        }

        tbody th {
            font-weight: normal;
        }

        .tab {
            background-color: var(--heading-bg);
            font-weight: bold;
            padding: 0.25rem 0.5rem;
        }

        td {
            font-weight: bold;
        }
    `,
    template: html`
        <page-title id="saved.title"></page-title>
        <section>
            <h2>{{text('saved.new')}}</h2>
            <p>{{source}}</p>
            <div *if="canSave">
                <p *if="changes">{{changes}}</p>
                <label class="field"
                    >{{text('saved.name')}}
                    <input
                        class="input new-name"
                        type="text"
                        maxlength="${MAX_NAME}"
                        autocomplete="off"
                        .value="name"
                        @input="typeName($event.target.value)"
                    />
                </label>
                <label class="field"
                    >{{text('saved.note')}}
                    <input
                        class="input"
                        type="text"
                        maxlength="${MAX_NOTE}"
                        autocomplete="off"
                        .value="note"
                        @input="typeNote($event.target.value)"
                    />
                </label>
                <p *if="error" class="error" role="alert">{{error}}</p>
                <button class="primary" @click="add()">
                    {{text('saved.save')}}
                </button>
            </div>
        </section>
        <section>
            <h2 class="list" tabindex="-1">{{text('saved.list')}}</h2>
            <p>{{text(listText)}}</p>
            <p *if="listError" class="error" role="alert">{{listError}}</p>
            <div
                *for="item of saved track item.id"
                class="row"
                role="group"
                aria-label="{{item.name}}"
            >
                <div *if="item.id !== edited">
                    <h3>{{item.name}}</h3>
                    <div *if="item.note">{{item.note}}</div>
                    <div>{{item.details}}</div>
                    <div *if="item.controller">{{item.controller}}</div>
                    <div class="buttons">
                        <button
                            aria-label="{{text('write.openLabel', {name: item.name})}}"
                            @click="open(item.id)"
                        >
                            {{text('write.open')}}
                        </button>
                        <button
                            aria-label="{{text('saved.compareLabel', {name: item.name})}}"
                            @click="compare(item.id)"
                        >
                            {{text('saved.compare')}}
                        </button>
                        <button
                            aria-label="{{text('write.saveLabel', {name: item.name})}}"
                            @click="save(item.id)"
                        >
                            {{text('write.save')}}
                        </button>
                        <button
                            id="rename-{{item.id}}"
                            aria-label="{{text('saved.renameLabel', {name: item.name})}}"
                            @click="edit(item.id)"
                        >
                            {{text('saved.rename')}}
                        </button>
                        <confirm-button
                            label="saved.delete"
                            question="saved.deleteQuestion"
                            action="saved.delete"
                            .details="item.name"
                            @confirm="remove(item.id)"
                        ></confirm-button>
                    </div>
                </div>
                <div *if="item.id === edited">
                    <label class="field"
                        >{{text('saved.name')}}
                        <input
                            class="input edited-name"
                            type="text"
                            maxlength="${MAX_NAME}"
                            autocomplete="off"
                            .value="editedName"
                            @input="typeEditedName($event.target.value)"
                        />
                    </label>
                    <label class="field"
                        >{{text('saved.note')}}
                        <input
                            class="input"
                            type="text"
                            maxlength="${MAX_NOTE}"
                            autocomplete="off"
                            .value="editedNote"
                            @input="typeEditedNote($event.target.value)"
                        />
                    </label>
                    <p *if="editError" class="error" role="alert">
                        {{editError}}
                    </p>
                    <div class="buttons">
                        <button class="primary" @click="rename()">
                            {{text('saved.save')}}
                        </button>
                        <button @click="endEdit()">
                            {{text('action.keep')}}
                        </button>
                    </div>
                </div>
            </div>
            <button @click="openFile()">{{text('file.open')}}</button>
        </section>
        <section>
            <h2 class="compare">{{text('saved.compare')}}</h2>
            <p *if="choices.length < 2">{{text('saved.compareHelp')}}</p>
            <div *if="choices.length > 1">
                <label class="field"
                    >{{text('ride.first')}}
                    <select @change="chooseFirst($event.target.value)">
                        <option
                            *for="choice of choices track choice.id"
                            value="{{choice.id}}"
                            .selected="choice.id === first"
                        >
                            {{choice.label}}
                        </option>
                    </select>
                </label>
                <label class="field"
                    >{{text('ride.second')}}
                    <select @change="chooseSecond($event.target.value)">
                        <option
                            *for="choice of choices track choice.id"
                            value="{{choice.id}}"
                            .selected="choice.id === second"
                        >
                            {{choice.label}}
                        </option>
                    </select>
                </label>
                <p role="status"><b>{{result}}</b></p>
                <p *if="ignored">{{ignored}}</p>
                <div *if="tabs.length" class="table">
                    <table>
                        <thead>
                            <tr>
                                <th>{{text('ride.value')}}</th>
                                <th>{{text('ride.first')}}</th>
                                <th>{{text('ride.second')}}</th>
                            </tr>
                        </thead>
                        <tbody *for="tab of tabs track tab.id">
                            <tr>
                                <th class="tab" colspan="3" scope="rowgroup">
                                    {{tab.label}}
                                </th>
                            </tr>
                            <tr *for="row of tab.rows track row.id">
                                <th scope="row">{{row.label}}</th>
                                <td><bdi>{{row.from}}</bdi></td>
                                <td><bdi>{{row.to}}</bdi></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
        <a class="button" href="/controller">{{text('changes.back')}}</a>
    `,
})
export class AppSavedComponent extends BaseComponent {
    canSave = false;
    // What of the user will be saved, and what won't
    changes = '';
    choices: ComparedSettings[] = [];
    // The one that is renamed now
    edited = 0;
    editedName = '';
    editedNote = '';
    editError = '';
    error = '';
    first = '';
    ignored = '';
    listError = '';
    listText = 'saved.none';
    name = '';
    note = '';
    result = '';
    saved: ShownSaved[] = [];
    second = '';
    source = '';
    tabs: Comparison['tabs'] = [];
    [metadata]!: ControllerMetadata;
    private readonly _fileService = di(FileService);
    private readonly _savedService = di(SavedSettingsService);
    private readonly _settingsService = di(SettingsService);
    private readonly _temperatureUnit = di(PreferenceService).temperatureUnit();
    private readonly _toastService = di(ToastService);

    constructor() {
        super();
        this._watch(
            combineLatest([
                this._settingsService.state(),
                this._savedService.list(),
                di(WriteService).state(),
            ]),
            ([state, saved, { backups }]) => {
                this.canSave = !!state.viewed;
                this.source = sourceText(state, this._text);
                this.changes = this._changesText();
                this.saved = saved.map((x) => ({
                    controller: controllerText(state, x, this._text),
                    details: dayTime(x.time),
                    id: x.id,
                    name: x.name,
                    note: x.note,
                }));
                this.listText = this._savedService.isUnreadable
                    ? 'saved.unreadable'
                    : saved.length
                      ? 'saved.help'
                      : 'saved.none';
                this.choices = comparable(
                    state,
                    saved,
                    backups,
                    this._temperatureUnit,
                    this._text
                );
                this._compare();
            }
        );
    }

    add() {
        const problem = this._savedService.add(
            this.name,
            this.note,
            this._settingsService.snapshot().viewed!.current
        );
        this.error = problem ? this.text(`saved.${problem}`) : '';

        if (!problem) {
            this._toastService.pop(
                this.text('saved.done', { name: this.name.trim() })
            );
            this.name = '';
            this.note = '';
        }
    }

    chooseFirst(id: string) {
        this.first = id;
        this._compare();
    }

    chooseSecond(id: string) {
        this.second = id;
        this._compare();
    }

    // With the controller, or else with what was chosen already
    compare(id: number) {
        this.first = `saved-${id}`;

        if (this.choices.some((x) => x.id === 'controller')) {
            this.second = 'controller';
        } else if (this.second === this.first) {
            this.second = '';
        }

        this._compare();
        focusNew(this[metadata]?.host, '.compare');
    }

    edit(id: number) {
        const item = this.saved.find((x) => x.id === id)!;
        this.edited = id;
        this.editedName = item.name;
        this.editedNote = item.note;
        this.editError = '';
        // It isn't there yet.
        setTimeout(() => this._focus('.edited-name'));
    }

    endEdit() {
        const id = this.edited;
        this.edited = 0;
        setTimeout(() => this._focus(`#rename-${id}`));
    }

    open(id: number) {
        const item = this._find(id);

        if (item) {
            this._settingsService.load(item.settings, {
                file: item.name,
                time: new Date(item.time),
            });
            history.pushState({}, '', '/controller');
        }
    }

    async openFile() {
        await this._fileService.openSettings();
        this.listError = this._settingsService.snapshot().fileError ?? '';

        if (!this.listError) {
            // To save it under a name or to compare it
            focusHeading();
        }
    }

    remove(id: number) {
        this.listError = this._savedService.remove(id)
            ? ''
            : this.text('saved.failed');
        // The button is gone.
        this._focus('.list');
    }

    rename() {
        const problem = this._savedService.rename(
            this.edited,
            this.editedName,
            this.editedNote
        );
        const text = problem ? this.text(`saved.${problem}`) : '';
        // Its row isn't there any more.
        this.editError = problem === 'gone' ? '' : text;
        this.listError = problem === 'gone' ? text : '';

        if (!problem || problem === 'gone') {
            this.endEdit();
        }
    }

    save(id: number) {
        const item = this._find(id);

        if (item) {
            this._fileService.saveNamed(item);
        }
    }

    typeEditedName(name: string) {
        this.editedName = name;
    }

    typeEditedNote(note: string) {
        this.editedNote = note;
    }

    typeName(name: string) {
        this.name = name;
    }

    typeNote(note: string) {
        this.note = note;
    }

    private _changesText() {
        const { viewed } = this._settingsService.snapshot();

        if (!viewed) {
            return '';
        }

        const count = changedFields(viewed.original, viewed.current).length;
        const { unfinished, unusable } = unusedFields(viewed);
        const without = [...unfinished, ...unusable];

        return [
            count &&
                this.text('saved.withChanges', {
                    changes: countText(count, this._text),
                }),
            without.length &&
                this.text('saved.without', {
                    fields: showFieldNames(without, this._text),
                }),
        ]
            .filter(Boolean)
            .join(' ');
    }

    // Keeps what was chosen as long as it is there.
    private _compare() {
        const find = (id: string) => this.choices.find((x) => x.id === id);
        const saved = this.choices.find((x) => x.id.startsWith('saved-'));
        const first =
            find(this.first) ??
            (saved?.id === this.second ? undefined : saved) ??
            this.choices.find((x) => x.id !== this.second);
        const second =
            find(this.second) ?? this.choices.find((x) => x !== first);
        this.first = first?.id ?? '';
        this.second = second?.id ?? '';

        if (!first || !second) {
            // One alone wasn't chosen.
            this.first = '';
            this.second = '';
            this.result = '';
            this.ignored = '';
            this.tabs = [];

            return;
        }

        const { count, ignored, tabs } = compareSettings(
            first.settings,
            second.settings,
            this._temperatureUnit,
            this._text
        );
        this.tabs = tabs;
        this.ignored = ignored.length
            ? this.text('saved.ignored', { bytes: ignored.join(', ') })
            : '';
        this.result = count
            ? this.text('saved.count', { count })
            : this.text('saved.noDifference');
    }

    private _find(id: number) {
        return this._savedService.snapshot().find((x) => x.id === id);
    }

    private _focus(selector: string) {
        this[metadata]?.host.querySelector<HTMLElement>(selector)?.focus();
    }
}
