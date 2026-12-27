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
import { forbiddenFaults } from './controller/write-order';
import { HistoryService } from './services/history.service';
import { PAGES } from './controller/protocol';
import { PreferenceService } from './services/preference.service';
import { Settings } from './controller/field-values';
import { SettingsService, SettingsState } from './services/settings.service';
import { shortTime } from './controller/time-text';
import { showTop } from './shared/focus-heading';
import {
    showBackups,
    ShownBackup,
    writeForm,
    WriteForm,
    writeOutcome,
    WriteOutcome,
} from './controller/show-write';
import { TabLockService } from './services/tab-lock.service';
import {
    WriteFailure,
    WritePhase,
    WriteService,
    WriteState,
} from './services/write.service';
import { writeTask } from './controller/write-verdict';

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

        .untested {
            border: 2px solid var(--warning);
            padding: 0.25rem 0.5rem;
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
        <p class="warning untested">{{text('write.untested')}}</p>
        <page-notices page="write"></page-notices>
        <section *if="phase !== 'idle'" class="warning">
            <div role="status">
                <h2>{{text('write.phase.' + phase)}}</h2>
                <p class="body">{{text('write.keepOpen')}}</p>
            </div>
            <p *if="progress" class="body">{{progress}}</p>
        </section>
        <div role="alert">
            <section
                *if="failure && failure.id !== 'interrupted'"
                class="problem"
            >
                <h2>{{text('write.failed.' + failure.id)}}</h2>
                <div class="body">
                    <p>{{failure.text}}</p>
                    <p *if="failure.id === 'compare'">
                        {{text('write.notCompared')}}
                    </p>
                </div>
            </section>
            <section *if="outcome" class="{{outcome.level}}">
                <h2>{{outcome.title}}</h2>
                <div class="body">
                    <p *if="isEarlierOpen">
                        <b>{{text('write.earlierOpen')}}</b>
                    </p>
                    <p *for="detail of outcome.details">{{detail}}</p>
                    <ol *if="!isFolded">
                        <li *for="step of outcome.steps">{{step}}</li>
                    </ol>
                    <button *if="isFolded" @click="unfold()">
                        {{text('write.showSteps')}}
                    </button>
                </div>
            </section>
        </div>
        <div *if="outcome" class="buttons">
            <button .disabled="!connected" @click="check()">
                {{text('write.compare')}}
            </button>
            <button *if="outcome.canAccept" @click="accept()">
                {{text('write.accept')}}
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
            <p *if="form.source">
                {{text('write.source', {source: form.source})}}
            </p>
            <p *if="form.work && !blind">{{text('write.help')}}</p>
            <label *if="form.calibration" class="check"
                ><input
                    type="checkbox"
                    .checked="withCalibration"
                    @change="setCalibration($event.target.checked)"
                />{{text('write.calibration', {fields:
                form.calibration})}}</label
            >
            <label *if="form.can" class="check"
                ><input
                    type="checkbox"
                    .checked="withCan"
                    @change="setCan($event.target.checked)"
                />{{text('write.can', {can: form.can})}}</label
            >
            <div *if="isPaused" class="warning body">
                <p>{{text('write.paused')}}</p>
                <button @click="startLive()">
                    {{text('dashboard.start')}}
                </button>
            </div>
            <p *if="form.cannot && !isPaused">
                {{text('write.cannot.' + form.cannot)}}
            </p>
            <p *if="summary">
                <b>{{summary}}</b>
            </p>
            <section *for="tab of form.tabs track tab.id">
                <h2>{{tab.label}}</h2>
                <div *for="row of tab.rows track row.id" class="row">
                    <div>{{row.label}}</div>
                    <div>
                        <span *if="row.from"
                            >{{row.from}} <span aria-hidden="true">→</span
                            ><span class="visually-hidden"
                                >{{text('changes.to')}}</span
                            ></span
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
                    <p *if="isTickedAgain" class="warning">
                        {{text('write.tickedAgain')}}
                    </p>
                    <label
                        *for="check of form.checks track check.id"
                        class="check"
                        ><input
                            type="checkbox"
                            class="tick"
                            .checked="ticked.includes('check:' + check.id)"
                            @change="tick('check:' + check.id, $event.target.checked)"
                        />{{check.text}}</label
                    >
                    <p>{{text('write.tabs')}}</p>
                    <p *if="!hasLocks" class="warning">
                        {{text('write.noLocks')}}
                    </p>
                    <p *if="!blind">{{text('write.backupHelp')}}</p>
                    <div *if="missing" class="buttons">
                        <span class="check">{{missing}}</span>
                        <button @click="showMissing()">
                            {{text('write.showMissing')}}
                        </button>
                    </div>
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
        <section *if="backups.length && phase === 'idle'">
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
    failure: WriteFailure | null = null;
    form: WriteForm;
    hasBackup = false;
    readonly hasLocks = di(TabLockService).isSupported;
    // An earlier write has a problem, and this is about a later one.
    isEarlierOpen = false;
    // There is something new to write, so that is more important.
    isFolded = false;
    isPaused = false;
    isReady = false;
    // The settings were read again, and are the same.
    isTickedAgain = false;
    // How many boxes are left
    missing = '';
    outcome: WriteOutcome | null = null;
    phase: WritePhase = 'idle';
    progress = '';
    summary = '';
    ticked: string[] = [];
    withCalibration = false;
    withCan = false;
    [metadata]!: ControllerMetadata;
    private readonly _confirmService = di(ConfirmService);
    private readonly _controllerService = di(ControllerService);
    private _faults: number[] = [];
    private readonly _fileService = di(FileService);
    // What the boxes were ticked for
    private _key = '';
    private readonly _settingsService = di(SettingsService);
    private readonly _temperatureUnit = di(PreferenceService).temperatureUnit();
    private _unfolded = 0;
    private readonly _writeService = di(WriteService);

    constructor() {
        super();
        this.form = this._makeForm(this._settingsService.snapshot());
        this._watch(
            combineLatest([
                this._controllerService.status(),
                di(HistoryService).activeFaults(),
                this._settingsService.state(),
                this._writeService.state(),
            ]),
            ([{ state }, faults, settings, write]) => {
                this._faults = forbiddenFaults(faults);
                this._show(state, settings, write);
            }
        );
    }

    accept() {
        this._writeService.accept();
        showTop();
    }

    check() {
        this._writeService.check();
    }

    // The offer to write without reading also ends with this.
    close() {
        this.blind = false;
        this._writeService.close();
        showTop();
    }

    open(id: number) {
        const record = this._record(id);

        if (record?.before) {
            this._openSettings(
                record.before,
                record.time,
                this.backups.find((x) => x.id === id)!.label
            );
        }
    }

    openBackup() {
        this.open(this._writeService.snapshot().record!.id);
    }

    openSent() {
        const { record } = this._writeService.snapshot();

        if (record) {
            this._openSettings(
                record.sent,
                record.time,
                this.text('write.sentName', {
                    time: this._time(new Date(record.time)),
                })
            );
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

    setCan(withCan: boolean) {
        this.withCan = withCan;
        this._refresh();
    }

    // Goes to the first box that isn't ticked.
    showMissing() {
        const box = [
            ...this[metadata].host.querySelectorAll<HTMLInputElement>('.tick'),
        ].find((x) => !x.checked);
        box?.focus();
        box?.scrollIntoView({ block: 'center' });
    }

    startLive() {
        this._controllerService.startLive();
    }

    tick(id: string, isTicked: boolean) {
        const others = this.ticked.filter((x) => x !== id);
        this.ticked = isTicked ? [...others, id] : others;
        this._updateReady();
    }

    unfold() {
        this._unfolded = this._writeService.snapshot().record?.id ?? 0;
        this._refresh();
    }

    async write() {
        const { count, key, work } = this.form;

        if (!work || !this.isReady) {
            return;
        }

        const isSame = () => this.isReady && this.form.key === key;
        const isLearning = this.form.checks.some((x) => x.id === 'learning');
        const isSure = await this._confirmService.ask(
            {
                action: this.text('write.start'),
                details: this.blind ? this.text('write.everything') : count,
                question: this.text('write.question'),
                title: this.text('write.questionTitle'),
                warning: isLearning ? this.text('write.learningNote') : '',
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
            {
                blind: this.blind,
                faults: this._faults,
                withCalibration: this.withCalibration,
                withCan: this.withCan,
            },
            this._temperatureUnit,
            this._text
        );
    }

    private _openSettings(bytes: Settings, time: number, name: string) {
        this._settingsService.load(bytes, { file: name, time: new Date(time) });
        showTop();
    }

    private _progress({ attempt, page, phase }: WriteState) {
        if (phase === 'sending') {
            return this.text('write.pages', { count: page, total: PAGES });
        }

        return phase === 'verifying' && attempt > 1
            ? this.text('write.attempt', {
                  count: attempt,
                  total: this._writeService.timing.reads,
              })
            : '';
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
        const { failure, phase, record, records, task } = write;
        this.connected = isConnected(state);
        this.canBeBlind = state === 'noAnswer';
        this.blind = this.blind && this.canBeBlind;
        this.failure = failure;
        this.phase = phase;
        this.progress = this._progress(write);
        this.hasBackup = !!record?.before;
        this.outcome =
            phase === 'idle'
                ? writeOutcome(write, this._temperatureUnit, this._text)
                : null;
        this.isEarlierOpen =
            task === 'problem' && !!record && writeTask(record) !== 'problem';
        this.backups = showBackups(records, this._text);
        const form = this._makeForm(settings);

        // Without a change, the page keeps the focus.
        if (JSON.stringify(form) !== JSON.stringify(this.form)) {
            this._updateTicks(form.key);
            this.form = form;
        }

        // Everything has to be confirmed again after every write.
        if (phase !== 'idle') {
            this.ticked = [];
            this.isTickedAgain = false;
        }

        this.isFolded =
            this.outcome?.level === 'ok' &&
            !!form.work &&
            this._unfolded !== record?.id;
        this.isPaused = state === 'paused' && form.cannot === 'noController';
        this._updateReady();
    }

    private _time(date: Date) {
        return `${date.toLocaleDateString()} ${shortTime(date)}`;
    }

    private _updateReady() {
        const { ticks, work } = this.form;
        const missing = ticks.filter((x) => !this.ticked.includes(x)).length;
        this.isReady =
            this.connected && this.phase === 'idle' && !!work && !missing;
        this.missing = missing
            ? this.text(
                  missing === 1 ? 'write.missingOne' : 'write.missingMany',
                  { count: missing }
              )
            : '';
        const needed = ticks.filter((x) => x.startsWith('field:')).length;
        this.summary =
            work && needed
                ? this.text('write.summary', { count: this.form.count, needed })
                : this.form.count;
    }

    // The boxes are only for these settings. When the controller was silent for a
    // moment, the list is gone until it was read again. If it is the same then,
    // only what is about the vehicle has to be confirmed again.
    private _updateTicks(key: string) {
        if (key && key === this._key) {
            const kept = this.ticked.filter((x) => x.startsWith('field:'));
            this.isTickedAgain = kept.length < this.ticked.length;
            this.ticked = kept;
        } else if (key) {
            this.isTickedAgain = false;
            this.ticked = [];
        }

        this._key = key || this._key;
    }
}
