import { BaseComponent } from './shared/base-component';
import { combineLatest } from 'rxjs';
import { Component, ControllerMetadata, css, di, html, metadata } from 'fudgel';
import { ConfirmService } from './services/confirm.service';
import {
    ControllerService,
    ControllerState,
    isConnected,
} from './services/controller.service';
import { FileService } from './services/file.service';
import { PAGES } from './controller/protocol';
import { PreferenceService } from './services/preference.service';
import { Settings } from './controller/field-values';
import { SettingsService, SettingsState } from './services/settings.service';
import { shortTime } from './controller/time-text';
import { showTop } from './shared/focus-heading';
import {
    writeForm,
    WriteForm,
    writeOutcome,
    WriteOutcome,
} from './controller/show-write';
import { WritePhase, WriteService, WriteState } from './services/write.service';

interface ShownBackup {
    id: number;
    label: string;
}

// The last step before settings are written to the controller, and what happened
// to them. It shows every setting that changes. WriteService does the rest.
@Component('app-write', {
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

        p,
        ol {
            margin: 0.25rem 0 0.5rem;
            overflow-wrap: anywhere;
        }

        page-notices {
            margin-bottom: 0.5rem;
        }

        section {
            border: var(--table-border);
            margin-bottom: 1rem;
        }

        .body,
        .row {
            padding: 0.25rem 0.5rem;
        }

        .row {
            border-top: var(--table-border);
            overflow-wrap: anywhere;
        }

        .risk {
            background-color: var(--warning-bg);
            border-left: 6px solid var(--warning);
            padding-left: 0.4rem;
        }

        .reasons {
            white-space: pre-line;
        }

        .ok {
            background-color: var(--ok-bg);
        }

        .warning {
            background-color: var(--warning-bg);
        }

        .problem {
            background-color: var(--danger-bg);
        }

        .check {
            align-items: center;
            display: flex;
            gap: 0.5rem;
            min-height: 44px;
        }

        .check input {
            flex: none;
            height: 1.4rem;
            width: 1.4rem;
        }

        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin: 0.5rem 0;
        }
    `,
    template: html`
        <page-title id="write.title"></page-title>
        <page-notices page="write"></page-notices>
        <div role="status">
            <section *if="phase !== 'idle'" class="warning">
                <h2>{{text('write.phase.' + phase)}}</h2>
                <div class="body">
                    <p *if="phase === 'sending'">{{progress}}</p>
                    <p>{{text('write.keepOpen')}}</p>
                </div>
            </section>
        </div>
        <div role="alert">
            <section *if="error" class="problem">
                <h2>
                    {{text(isSent ? 'write.interrupted' : 'write.nothing')}}
                </h2>
                <p class="body">{{error}}</p>
            </section>
            <section *if="outcome" class="{{outcome.level}}">
                <h2>{{outcome.title}}</h2>
                <div class="body">
                    <p *for="detail of outcome.details">{{detail}}</p>
                    <ol>
                        <li *for="step of outcome.steps">{{step}}</li>
                    </ol>
                </div>
            </section>
        </div>
        <div *if="outcome && phase === 'idle'" class="buttons">
            <button .disabled="!connected" @click="check()">
                {{text('write.compare')}}
            </button>
            <button *if="hasBackup" @click="openBackup()">
                {{text('write.openBackup')}}
            </button>
            <button *if="outcome.level !== 'ok'" @click="openSent()">
                {{text('write.openSent')}}
            </button>
            <button @click="close()">{{text('write.close')}}</button>
        </div>
        <div *if="phase === 'idle'">
            <p *if="!connected" class="warning">{{text('write.offline')}}</p>
            <label *if="canBeBlind" class="check"
                ><input
                    type="checkbox"
                    .checked="blind"
                    @change="setBlind($event.target.checked)"
                />{{text('write.blind')}}</label
            >
            <p *if="blind" class="risk">{{text('write.blindHelp')}}</p>
            <p *if="form.work && !blind">{{text('write.help')}}</p>
            <label *if="form.calibration" class="check"
                ><input
                    type="checkbox"
                    .checked="withCalibration"
                    @change="setCalibration($event.target.checked)"
                />{{text('write.calibration', {fields:
                form.calibration})}}</label
            >
            <p *if="form.cannot">{{text('write.cannot.' + form.cannot)}}</p>
            <section *for="tab of form.tabs track tab.id">
                <h2>{{tab.label}}</h2>
                <div *for="row of tab.rows track row.id" class="row">
                    <div>{{row.label}}</div>
                    <div>
                        {{row.from}} <span aria-hidden="true">→</span
                        ><span class="visually-hidden"
                            >{{text('changes.to')}}</span
                        >
                        <b>{{row.to}}</b>
                    </div>
                    <div *if="row.needsTick" class="risk">
                        <div *if="row.risk">
                            <b>⚠ {{text('changes.dangerous')}}</b>
                            <span class="reasons">{{row.risk}}</span>
                        </div>
                        <div *if="row.unusual">⚠ {{text('write.unusual')}}</div>
                        <label class="check"
                            ><input
                                type="checkbox"
                                class="tick"
                                aria-label="{{text('write.tickField', {field: row.label})}}"
                                .checked="ticked.includes('field:' + row.id)"
                                @change="tick('field:' + row.id, $event.target.checked)"
                            />{{text('write.tick')}}</label
                        >
                    </div>
                </div>
            </section>
            <section *if="form.work">
                <h2>{{text('write.checks')}}</h2>
                <div class="body">
                    <label *for="id of form.checks track id" class="check"
                        ><input
                            type="checkbox"
                            class="tick"
                            .checked="ticked.includes('check:' + id)"
                            @change="tick('check:' + id, $event.target.checked)"
                        />{{text('write.check.' + id)}}</label
                    >
                    <p *if="!blind">{{text('write.backupHelp')}}</p>
                    <p *if="!isReady">{{text('write.tickAll')}}</p>
                    <div class="buttons">
                        <button
                            class="danger"
                            .disabled="!isReady"
                            @click="write()"
                        >
                            {{text('write.start')}}
                        </button>
                        <button *if="!blind" @click="saveNow()">
                            {{text('write.saveNow')}}
                        </button>
                    </div>
                </div>
            </section>
        </div>
        <section *if="backups.length">
            <h2>{{text('write.backups')}}</h2>
            <div class="body">
                <p>{{text('write.backupsHelp')}}</p>
                <div *for="backup of backups track backup.id" class="buttons">
                    <span class="check">{{backup.label}}</span>
                    <button
                        aria-label="{{text('write.openLabel', {name: backup.label})}}"
                        @click="open(backup.id)"
                    >
                        {{text('write.open')}}
                    </button>
                    <button
                        aria-label="{{text('write.saveLabel', {name: backup.label})}}"
                        @click="save(backup.id)"
                    >
                        {{text('write.save')}}
                    </button>
                </div>
            </div>
        </section>
        <a class="button" href="/controller">{{text('changes.back')}}</a>
    `,
})
export class AppWriteComponent extends BaseComponent {
    backups: ShownBackup[] = [];
    // Without reading first
    blind = false;
    canBeBlind = false;
    connected = false;
    error = '';
    form: WriteForm;
    hasBackup = false;
    isReady = false;
    isSent = false;
    outcome: WriteOutcome | null = null;
    phase: WritePhase = 'idle';
    progress = '';
    ticked: string[] = [];
    withCalibration = false;
    [metadata]!: ControllerMetadata;
    private readonly _confirmService = di(ConfirmService);
    private readonly _controllerService = di(ControllerService);
    private readonly _fileService = di(FileService);
    private readonly _settingsService = di(SettingsService);
    private readonly _temperatureUnit = di(PreferenceService).temperatureUnit();
    private readonly _writeService = di(WriteService);

    constructor() {
        super();
        this.form = this._makeForm(this._settingsService.snapshot());
        this._watch(
            combineLatest([
                this._controllerService.status(),
                this._settingsService.state(),
                this._writeService.state(),
            ]),
            ([{ state }, settings, write]) => this._show(state, settings, write)
        );
    }

    check() {
        this._writeService.check();
    }

    close() {
        this._writeService.close();
        showTop();
    }

    open(id: number) {
        const record = this._record(id);

        if (record?.before) {
            this._openSettings(record.before, record.time, 'write.backupName');
        }
    }

    openBackup() {
        this.open(this._writeService.snapshot().record!.id);
    }

    openSent() {
        const { record } = this._writeService.snapshot();

        if (record) {
            this._openSettings(record.sent, record.time, 'write.sentName');
        }
    }

    save(id: number) {
        const record = this._record(id);

        if (record?.before) {
            this._fileService.saveBackup(record.before, new Date(record.time));
        }
    }

    // What the controller has now, before it is changed
    saveNow() {
        const { controller } = this._settingsService.snapshot();

        if (controller) {
            this._fileService.saveBackup(
                controller.original,
                controller.source.time
            );
        }
    }

    setBlind(blind: boolean) {
        this.blind = blind;
        this._refresh();
    }

    setCalibration(withCalibration: boolean) {
        this.withCalibration = withCalibration;
        this._refresh();
    }

    tick(id: string, isTicked: boolean) {
        const others = this.ticked.filter((x) => x !== id);
        this.ticked = isTicked ? [...others, id] : others;
        this._updateReady();
    }

    async write() {
        const { count, key, work } = this.form;

        if (!work || !this.isReady) {
            return;
        }

        const isSame = () => this.isReady && this.form.key === key;
        const isLearning = this.form.checks.includes('learning');
        const isSure = await this._confirmService.ask(
            {
                action: this.text('write.start'),
                details: this.blind ? this.text('write.everything') : count,
                note: isLearning ? this.text('write.learningNote') : '',
                question: this.text('write.question'),
                title: this.text('write.questionTitle'),
            },
            isSame
        );

        // The controller may have been read again, with something else in it.
        if (!isSure || !isSame()) {
            return;
        }

        showTop();

        if (work.kind === 'plan') {
            await this._writeService.write(work.plan);
        } else {
            await this._writeService.writeBlind(work.settings, work.before);
        }
    }

    private _makeForm(state: SettingsState) {
        return writeForm(
            state,
            { blind: this.blind, withCalibration: this.withCalibration },
            this._temperatureUnit,
            this._text
        );
    }

    private _openSettings(bytes: Settings, time: number, name: string) {
        const date = new Date(time);
        this._settingsService.load(bytes, {
            file: this.text(name, { time: this._time(date) }),
            time: date,
        });
        showTop();
    }

    private _record(id: number) {
        return this._writeService.snapshot().records.find((x) => x.id === id);
    }

    private _refresh() {
        this._show(
            this._controllerService.snapshot().state,
            this._settingsService.snapshot(),
            this._writeService.snapshot()
        );
    }

    private _show(
        state: ControllerState,
        settings: SettingsState,
        write: WriteState
    ) {
        const { error, page, phase, record, records, result } = write;
        this.connected = isConnected(state);
        this.canBeBlind =
            this.connected &&
            (state === 'noAnswer' ||
                write.canBeBlind ||
                !!result?.otherBytes.length);
        this.blind = this.blind && this.canBeBlind;
        this.error = error ?? '';
        this.isSent = write.isSent;
        this.phase = phase;
        this.progress = this.text('write.pages', { count: page, total: PAGES });
        this.hasBackup = !!record?.before;
        this.outcome =
            phase === 'idle' ? writeOutcome(write, this._text) : null;
        this.backups = records
            .filter((x) => x.before)
            .map((x) => ({
                id: x.id,
                label: this.text('write.backupName', {
                    time: this._time(new Date(x.time)),
                }),
            }));
        const { key } = this.form;
        const form = this._makeForm(settings);

        // Everything has to be confirmed again when it is about something else,
        // and after every write. Without a change, the page keeps the focus.
        if (form.key !== key || phase !== 'idle') {
            this.ticked = [];
        }

        if (JSON.stringify(form) !== JSON.stringify(this.form)) {
            this.form = form;
        }

        this._updateReady();
    }

    private _time(date: Date) {
        return `${date.toLocaleDateString()} ${shortTime(date)}`;
    }

    private _updateReady() {
        this.isReady =
            this.connected &&
            this.phase === 'idle' &&
            !!this.form.work &&
            this.form.ticks.every((x) => this.ticked.includes(x));
    }
}
