import { BaseComponent } from './shared/base-component';
import { combineLatest } from 'rxjs';
import { Component, css, di, html } from 'fudgel';
import { ControllerService, isConnected } from './services/controller.service';
import { fileChangesText } from './controller/show-fields';
import { FileService } from './services/file.service';
import { HistoryService } from './services/history.service';
import { matchText } from './controller/show-saved';
import { ReportService } from './services/report.service';
import { SavedSettingsService } from './services/saved-settings.service';
import { SettingsService } from './services/settings.service';
import { sourceText } from './controller/show';
import { ToastService } from './services/toast.service';

// Everything about files and what is kept, because it isn't needed often.
@Component('controller-file', {
    style: css`
        :host {
            display: block;
            max-width: 40rem;
        }

        h2 {
            font-size: 1.1em;
            margin: 0;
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

        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
    `,
    template: html`
        <section>
            <h2>{{text('file.settings')}}</h2>
            <p>{{source}}</p>
            <p *if="changes">{{changes}}</p>
            <p *if="match">{{match}}</p>
            <div class="buttons">
                <button @click="open()">{{text('file.open')}}</button>
                <button .disabled="!hasSettings" @click="saveSettings()">
                    {{text('file.saveSettings')}}
                </button>
                <button *if="connected" .disabled="reading" @click="read()">
                    {{text('file.read')}}
                </button>
                <button *if="canShowFile" @click="showFile()">
                    {{text('file.showFile')}}
                </button>
                <a class="button" href="/saved">{{text('saved.link')}}</a>
            </div>
        </section>
        <section>
            <h2>{{text('file.writing')}}</h2>
            <a class="button" href="/write">{{text('file.backups')}}</a>
        </section>
        <section>
            <h2>{{text('file.live')}}</h2>
            <p>{{text('file.liveHelp')}}</p>
            <div class="buttons">
                <button .disabled="!hasData" @click="saveHistory()">
                    {{text('file.saveLive')}}
                </button>
                <confirm-button
                    label="file.clearLive"
                    question="file.clearLiveQuestion"
                    action="file.clearLive"
                    .disabled="!hasData"
                    @confirm="clearHistory()"
                ></confirm-button>
            </div>
        </section>
        <section>
            <h2>{{text('file.report')}}</h2>
            <p>{{text('file.reportHelp')}}</p>
            <div class="buttons">
                <button @click="saveReport()">
                    {{text('file.saveReport')}}
                </button>
                <confirm-button
                    label="file.eraseReport"
                    question="file.eraseReportQuestion"
                    action="file.eraseReport"
                    @confirm="eraseReport()"
                ></confirm-button>
            </div>
        </section>
    `,
})
export class ControllerFileComponent extends BaseComponent {
    canShowFile = false;
    changes = '';
    connected = false;
    hasData = false;
    hasSettings = false;
    // Which saved settings the controller has
    match = '';
    reading = false;
    source = '';
    private readonly _reportService = di(ReportService);
    private readonly _controllerService = di(ControllerService);
    private readonly _fileService = di(FileService);
    private readonly _historyService = di(HistoryService);
    private readonly _settingsService = di(SettingsService);
    private readonly _toastService = di(ToastService);

    constructor() {
        super();
        this.hasData = !!this._historyService.latest;
        this._watch(this._controllerService.live(), () => {
            this.hasData = true;
        });
        this._watch(this._controllerService.status(), ({ state }) => {
            this.connected = isConnected(state);
            this.reading = state === 'reading' || state === 'searching';
        });
        this._watch(this._settingsService.state(), (state) => {
            this.canShowFile = !!state.file && state.view !== 'file';
            this.hasSettings = !!state.viewed;
            this.changes = state.viewed
                ? fileChangesText(state.viewed, this._text)
                : '';
            this.source = sourceText(state, this._text);
        });
        this._watch(
            combineLatest([
                this._settingsService.state(),
                di(SavedSettingsService).list(),
            ]),
            ([state, saved]) => {
                this.match = matchText(state, saved, this._text);
            }
        );
    }

    clearHistory() {
        this._historyService.clear();
        this.hasData = false;
        this._toastService.popI18n('file.liveCleared');
    }

    eraseReport() {
        this._reportService.clear();
        this._toastService.popI18n('file.reportErased');
    }

    open() {
        this._fileService.openSettings();
    }

    read() {
        this._controllerService.read();
    }

    saveHistory() {
        this._fileService.saveHistory();
    }

    saveReport() {
        this._fileService.saveReport();
    }

    saveSettings() {
        this._fileService.saveSettings();
    }

    showFile() {
        this._settingsService.show('file');
    }
}
