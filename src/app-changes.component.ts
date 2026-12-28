import { arrow } from './i18n/format';
import { BaseComponent } from './shared/base-component';
import { Component, ControllerMetadata, css, di, html, metadata } from 'fudgel';
import { EditService } from './services/edit.service';
import { FieldName } from './fields';
import { FileService } from './services/file.service';
import { PreferenceService } from './services/preference.service';
import { SettingsService } from './services/settings.service';
import {
    missingText,
    showChanges,
    ShownChanges,
} from './controller/show-fields';
import { sourceText } from './controller/show';

// Everything that the user changed. The page for writing it to the controller is
// the next step.
@Component('app-changes', {
    style: css`
        :host {
            box-sizing: border-box;
            display: block;
            max-width: 45rem;
            padding: 0.5rem;
        }

        h2 {
            background-color: var(--active-background-color);
            font-size: 1.1em;
            margin: 0;
            padding: 0.25rem 0.5rem;
        }

        p {
            margin: 0.25rem 0 0.5rem;
            overflow-wrap: anywhere;
        }

        section {
            border: var(--table-border);
            margin-bottom: 1rem;
        }

        .save {
            margin-bottom: 0.5rem;
        }

        .row {
            align-items: center;
            border-top: var(--table-border);
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            padding: 0.25rem 0.5rem;
        }

        .text {
            /* With large text, the button goes below instead of cutting words. */
            flex: 1 1 11rem;
            min-width: 0;
            overflow-wrap: anywhere;
        }

        .risk {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            padding-inline-start: 0.4rem;
        }

        .reasons {
            white-space: pre-line;
        }

        .problem {
            background-color: var(--danger-bg);
            border-inline-start: 6px solid var(--danger);
            padding-inline-start: 0.4rem;
        }
    `,
    template: html`
        <page-title id="changes.title"></page-title>
        <p *if="!tabs.length">{{text('changes.none')}}</p>
        <div *if="tabs.length">
            <p>{{source}}</p>
            <p>{{text('changes.notWritten')}}</p>
            <p *if="missing">{{missing}}</p>
            <a class="button primary save" href="/write"
                >{{text('changes.write')}}</a
            >
            <button class="save" @click="save()">
                {{text('file.saveSettings')}}
            </button>
        </div>
        <section *for="tab of tabs track tab.id">
            <h2>{{tab.label}}</h2>
            <div *for="row of tab.rows track row.id" class="row">
                <div class="text">
                    <div>{{row.label}}</div>
                    <div>
                        <bdi>{{row.from}}</bdi>
                        <span aria-hidden="true">{{arrow}}</span
                        ><span class="visually-hidden"
                            >{{text('changes.to')}}</span
                        >
                        <b><bdi>{{row.to}}</bdi></b>
                    </div>
                    <div *if="row.problem" class="problem">{{row.problem}}</div>
                    <div *if="row.risk" class="risk">
                        <b>⚠ {{text('changes.dangerous')}}</b>
                        <span class="reasons">{{row.risk}}</span>
                    </div>
                </div>
                <button
                    class="undo"
                    aria-label="{{text('edit.undoField', {field: row.label})}}"
                    @click="undo(row.id)"
                >
                    {{text('edit.undo')}}
                </button>
            </div>
        </section>
        <a class="button" href="/controller">{{text('changes.back')}}</a>
    `,
})
export class AppChangesComponent extends BaseComponent {
    arrow = arrow();
    // The settings that would not be in a saved file
    missing = '';
    source = '';
    tabs: ShownChanges[] = [];
    [metadata]!: ControllerMetadata;
    private readonly _editService = di(EditService);
    private readonly _fileService = di(FileService);
    private readonly _temperatureUnit = di(PreferenceService).temperatureUnit();

    constructor() {
        super();
        this._watch(di(SettingsService).state(), (state) => {
            this.missing = state.viewed
                ? missingText(state.viewed, this._text)
                : '';
            this.source = sourceText(state, this._text);
            this.tabs = state.viewed
                ? showChanges(state.viewed, this._temperatureUnit, this._text)
                : [];
        });
    }

    save() {
        this._fileService.saveSettings();
    }

    // The button goes away with its row, so the focus goes to the next one.
    undo(field: FieldName) {
        const { host } = this[metadata];
        const index = this.tabs
            .flatMap((x) => x.rows)
            .findIndex((x) => x.id === field);
        this._editService.undo(field);
        const buttons = host.querySelectorAll<HTMLElement>('.undo');
        const next =
            buttons[Math.min(index, buttons.length - 1)] ??
            host.querySelector<HTMLElement>('.button');
        next?.focus();
    }
}
