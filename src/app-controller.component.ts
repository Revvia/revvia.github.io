import { CaptureService } from './services/capture.service';
import { Component, css, di, html } from 'fudgel';
import {
    ControllerService,
    ControllerState,
    isConnected,
} from './services/controller.service';
import { downloadFile, fileTime } from './controller/download-file';
import { I18nService } from './i18n/i18n.service';
import { LayoutTab, settingsTabs } from './controller/layout';
import { SettingsService } from './services/settings.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

const TAB_IDS = [
    'dashboard',
    ...settingsTabs.map((x) => x.id),
    'ports',
    'dangerous',
];

// Remembered when going to another page and back
let lastTab = TAB_IDS[0];

@Component('app-controller', {
    style: css`
        :host {
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            height: 100%;
            min-width: 0;
        }

        .top {
            flex: none;
            padding: 0.5em 0.5em 0;
        }

        .status {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0.25em 1em;
        }

        .badge {
            border: 1px solid;
            border-radius: 1em;
            font-weight: bold;
            padding: 0 0.75em;
        }

        .connected {
            background-color: #00800060;
        }

        .bad {
            background-color: #ff000040;
            padding: 0.5em;
        }

        .toolbar {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5em;
            margin: 0.5em 0;
        }

        button {
            font-size: 1em;
            min-height: 2.5em;
            padding: 0.25em 0.75em;
        }

        .tabs {
            border-bottom: var(--table-border);
            display: flex;
            flex-wrap: wrap;
        }

        .tab {
            background: none;
            border: 0;
            border-bottom: 4px solid transparent;
            color: inherit;
            flex: none;
            font-size: 1.1em;
        }

        .tab:hover {
            background-color: var(--hover-background-color);
        }

        .selected {
            border-bottom-color: var(--link-color);
            font-weight: bold;
        }

        .body {
            flex: 1;
            min-height: 0;
            overflow: auto;
            padding: 0.5em;
        }

        .note {
            opacity: 0.75;
        }
    `,
    template: html`
        <div class="top">
            <div class="status">
                <span class="badge {{connected ? 'connected' : ''}}"
                    >{{text('state.' + state)}}</span
                >
                <span>{{sourceText}}</span>
            </div>
            <div class="bad" role="alert" *if="error">
                {{text('controller.problem')}} {{error}}
            </div>
            <div class="bad" role="alert" *if="state === 'noAnswer'">
                {{text('state.noAnswerHelp')}}
            </div>
            <div class="bad" role="alert" *if="fileError">
                {{text('controller.problem')}} {{fileError}}
            </div>
            <div class="toolbar">
                <button *if="state === 'notConnected'" @click="connect()">
                    {{text('controller.connect')}}
                </button>
                <button
                    *if="connected"
                    .disabled="state === 'reading'"
                    @click="read()"
                >
                    {{text(state === 'noAnswer' ? 'controller.tryAgain' :
                    'controller.read')}}
                </button>
                <button *if="state !== 'notConnected'" @click="disconnect()">
                    {{text('controller.disconnect')}}
                </button>
                <button @click="chooseFile()">
                    {{text('controller.open')}}
                </button>
                <button *if="canGoBack" @click="showController()">
                    {{text('controller.backToController')}}
                </button>
                <button .disabled="!hasSettings" @click="save()">
                    {{text('controller.save')}}
                </button>
                <button @click="saveLog()">{{text('controller.log')}}</button>
                <button @click="eraseLog()">{{text(eraseLabel)}}</button>
            </div>
            <div class="tabs" role="tablist">
                <button
                    *for="id of tabIds"
                    class="tab {{id === tab ? 'selected' : ''}}"
                    role="tab"
                    aria-selected="{{id === tab ? 'true' : 'false'}}"
                    @click="select(id)"
                >
                    {{text('tab.' + id)}}
                </button>
            </div>
        </div>
        <div class="body" role="tabpanel">
            <controller-dashboard *if="tab === 'dashboard'"></controller-dashboard>
            <div *if="tab !== 'dashboard'">
                <p class="note">{{text('controller.readOnly')}}</p>
                <p *if="!hasSettings && tab !== 'dangerous'">
                    {{text('controller.noSettings')}}
                </p>
            </div>
            <controller-settings
                *if="hasSettings && layout"
                .layout="layout"
            ></controller-settings>
            <controller-ports
                *if="hasSettings && tab === 'ports'"
            ></controller-ports>
            <controller-dangerous
                *if="tab === 'dangerous'"
            ></controller-dangerous>
        </div>
    `,
})
export class AppControllerComponent {
    canGoBack = false;
    connected = false;
    eraseLabel = 'controller.eraseLog';
    error: string | null = null;
    fileError: string | null = null;
    hasSettings = false;
    layout: LayoutTab | null = null;
    sourceText = '';
    state: ControllerState = 'notConnected';
    tab = '';
    tabIds = TAB_IDS;
    private readonly _captureService = di(CaptureService);
    private readonly _controllerService = di(ControllerService);
    private readonly _i18nService = di(I18nService);
    private readonly _settingsService = di(SettingsService);
    private readonly _terminationSubject = new Subject<void>();

    constructor() {
        this.select(lastTab);
        this._controllerService
            .status()
            .pipe(takeUntil(this._terminationSubject))
            .subscribe(({ error, state }) => {
                this.connected = isConnected(state);
                this.error = error;
                this.state = state;
            });
        this._settingsService
            .state()
            .pipe(takeUntil(this._terminationSubject))
            .subscribe(({ controller, fileError, view, viewed }) => {
                const source = viewed?.source;
                this.canGoBack = view === 'file' && !!controller;
                this.fileError = fileError;
                this.hasSettings = !!viewed;
                this.sourceText = !source
                    ? ''
                    : source.file !== null
                      ? `${this.text('controller.fromFile')} ${source.file}`
                      : `${this.text('controller.fromController')} ${source.time.toLocaleTimeString()}`;
            });
    }

    onDestroy() {
        this._terminationSubject.next();
        this._terminationSubject.complete();
    }

    chooseFile() {
        const input = document.createElement('input');
        input.type = 'file';
        input.addEventListener('change', () => {
            const file = input.files?.[0];

            if (file) {
                this._settingsService.openFile(file);
            }
        });
        input.click();
    }

    connect() {
        history.pushState({}, document.title, '/connect');
    }

    disconnect() {
        this._controllerService.disconnect();
    }

    eraseLog() {
        // Ask again, because a problem may be hard to repeat.
        if (this.eraseLabel === 'controller.eraseLog') {
            this.eraseLabel = 'controller.eraseLogConfirm';

            return;
        }

        this._captureService.clear();
        this.eraseLabel = 'controller.eraseLog';
    }

    read() {
        this._controllerService.read();
    }

    save() {
        downloadFile(
            `revvia-settings-${fileTime()}.ini`,
            this._settingsService.toIni(),
            // Android adds ".txt" to the name when this is plain text.
            'application/octet-stream'
        );
    }

    saveLog() {
        downloadFile(
            `revvia-capture-${fileTime()}.txt`,
            this._captureService.text(),
            'text/plain'
        );
    }

    select(id: string) {
        lastTab = id;
        this.tab = id;
        this.layout = settingsTabs.find((x) => x.id === id) || null;
    }

    showController() {
        this._settingsService.show('controller');
    }

    text(id: string) {
        return this._i18nService.get(id);
    }
}
