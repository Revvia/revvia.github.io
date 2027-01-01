import { DOCS } from './shared/docs-link.component';
import { AfterWriting } from './datatypes/after-writing';
import { BaseComponent } from './shared/base-component';
import { combineLatest } from 'rxjs';
import { Component, ControllerMetadata, css, di, html, metadata } from 'fudgel';
import { ConfirmService } from './services/confirm.service';
import {
    ControllerService,
    ControllerState,
    isConnected,
} from './services/controller.service';
import { editedFields } from './controller/edits';
import { EditService } from './services/edit.service';
import { FieldName } from './fields';
import { FileService } from './services/file.service';
import { forbiddenFaults, isSameSettings } from './controller/write-order';
import { HistoryService } from './services/history.service';
import { mayRestart } from './controller/write-plan';
import { PAGES } from './controller/protocol';
import { PreferenceService } from './services/preference.service';
import { Settings } from './controller/field-values';
import { SettingsService, SettingsState } from './services/settings.service';
import { arrow } from './i18n/format';
import { dayTime } from './controller/time-text';
import { focusNew, showTop } from './shared/focus-heading';
import {
    showBackups,
    ShownBackup,
    showQuestion,
    writeForm,
    WriteForm,
} from './controller/show-write';
import {
    WriteButton,
    writeOutcome,
    WriteOutcome,
} from './controller/show-outcome';
import { TabLockService } from './services/tab-lock.service';
import {
    WriteFailure,
    WritePhase,
    WriteService,
    WriteState,
} from './services/write.service';
import {
    askAbout,
    ControllerRecord,
    isAnother,
    isOutdated,
    writeTask,
} from './controller/write-state';

// Why a controller keeps no settings, and what the repair does
const REPAIR_PAGE = `${DOCS}read-only-settings.md`;
// Before a write that may start the factory mode, in seconds
const FACTORY_WAIT = 15;

const isUnsolved = (record: ControllerRecord) =>
    ['memory', 'otherData', 'problem'].includes(writeTask(record) ?? '');

const editedOrFile = ({ view, viewed }: SettingsState) =>
    view === 'file' || (!!viewed && editedFields(viewed).length > 0);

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
            background-color: var(--heading-bg);
            font-size: 1.1em;
            margin: 0;
            padding: 0.25rem 0.5rem;
        }

        p,
        ol,
        ul {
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

        .line {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }

        .text {
            /* With large text, the button goes below instead of cutting words. */
            flex: 1 1 11rem;
            min-width: 0;
        }

        .risk {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            padding-inline-start: 0.4rem;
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
        <section *if="phase !== 'idle'" class="warning">
            <div role="status">
                <h2>{{text('write.phase.' + phase)}}</h2>
                <p class="body">
                    {{text(phase === 'comparing' ? 'write.phaseCompare' :
                    'write.keepOpen')}}
                </p>
                <p *if="phase === 'restarting'" class="body">
                    {{text('write.keepStill')}}
                </p>
            </div>
            <p *if="progress" class="body">{{progress}}</p>
        </section>
        <section *if="unreadable" class="problem">
            <h2>{{text('write.unreadable.title')}}</h2>
            <div class="body">
                <p>{{text('write.unreadable.' + unreadable)}}</p>
                <button @click="putAside()">
                    {{text('write.unreadable.action')}}
                </button>
            </div>
        </section>
        <section *if="question" class="warning">
            <h2 class="question">{{text('write.whichTitle')}}</h2>
            <div class="body">
                <p>{{question}}</p>
                <p>{{text('write.whichHelp')}}</p>
                <p *if="asksOff">{{text('write.whichOff')}}</p>
                <div class="buttons">
                    <button *if="asksOff" @click="answer(true, true)">
                        {{text('write.isSameOff')}}
                    </button>
                    <button *if="asksOff" @click="answer(true, false)">
                        {{text('write.isSameOn')}}
                    </button>
                    <button *if="!asksOff" @click="answerSame()">
                        {{text('write.isSame')}}
                    </button>
                    <button @click="answer(false)">
                        {{text('write.isAnother')}}
                    </button>
                </div>
            </div>
        </section>
        <div role="alert">
            <section *if="failure" class="problem">
                <h2 class="failure">{{text('write.failed.' + failure.id)}}</h2>
                <div class="body">
                    <p>{{failure.text}}</p>
                    <p *if="failure.id === 'compare'">
                        {{text('write.notCompared')}}
                    </p>
                </div>
            </section>
        </div>
        <section *if="showsOutcome" class="{{outcome.level}}">
            <h2 class="outcome">{{outcome.title}}</h2>
            <div class="body">
                <p *if="isAnother">{{text('write.notConnected')}}</p>
                <p *for="detail of outcome.details">{{detail}}</p>
                <ol>
                    <li *for="step of outcome.steps">{{step}}</li>
                </ol>
                <div *if="outcome.others.length">
                    <p>{{text('write.others')}}</p>
                    <ul>
                        <li *for="other of outcome.others">{{other}}</li>
                    </ul>
                </div>
                <p *if="outcome.isFactory">
                    <a
                        href="{{repairPage}}"
                        rel="noopener noreferrer"
                        target="_blank"
                        >{{text('write.repairLink')}}</a
                    >
                </p>
            </div>
        </section>
        <div *if="showsOutcome" class="buttons">
            <button
                *for="button of buttons track button.id"
                class="{{button.isPrimary ? 'primary' : ''}}"
                @click="press(button.id)"
            >
                {{button.label}}
            </button>
        </div>
        <div *if="failure && !outcome && phase === 'idle'" class="buttons">
            <button @click="close()">{{text('write.button.close')}}</button>
        </div>
        <section *if="isOtherOpen" class="problem">
            <h2>{{text('write.otherOpenTitle')}}</h2>
            <div class="body">
                <p>{{text('write.otherOpen')}}</p>
                <button @click="showOther()">
                    {{text('write.showOther')}}
                </button>
            </div>
        </section>
        <section *if="canBeBlind && !blind" class="warning">
            <h2 class="silent">{{text('write.silentTitle')}}</h2>
            <div class="body">
                <p>
                    {{text(isRestartNext ? 'write.silentRestart' :
                    'write.silent')}}
                </p>
                <button @click="setBlind(true)">{{text('write.blind')}}</button>
            </div>
        </section>
        <button *if="isFormFolded" @click="unfoldForm()">
            {{text('write.showForm')}}
        </button>
        <div *if="phase === 'idle' && !isFormFolded">
            <p *if="!connected" class="warning">{{text('write.offline')}}</p>
            <h2 *if="hasForm" class="form">
                {{text(blind ? 'write.blindTitle' : 'write.formTitle')}}
            </h2>
            <div *if="blind">
                <p class="risk">{{text('write.blindHelp')}}</p>
                <p>{{text('write.blindOpen')}}</p>
                <p *if="form.work">{{text('write.blindList')}}</p>
                <div class="buttons">
                    <button @click="openFile()">{{text('file.open')}}</button>
                    <button @click="setBlind(false)">
                        {{text('write.notBlind')}}
                    </button>
                </div>
            </div>
            <p *if="form.origin">{{form.origin}}</p>
            <p *if="form.source">
                {{text('write.source', {source: form.source})}}
            </p>
            <label *if="form.calibration" class="check"
                ><input
                    type="checkbox"
                    .checked="form.withCalibration"
                    @change="setCalibration($event.target.checked)"
                />{{form.calibration}}</label
            >
            <label *if="form.can" class="check"
                ><input
                    type="checkbox"
                    .checked="form.withCan"
                    @change="setCan($event.target.checked)"
                />{{form.can}}</label
            >
            <div *if="isPaused" class="warning body">
                <p>{{text('write.paused')}}</p>
                <button @click="startLive()">
                    {{text('dashboard.start')}}
                </button>
            </div>
            <p *if="form.unknownStays">
                {{text(blind ? 'write.unknownBlind' : 'write.unknownStays')}}
            </p>
            <p *if="cannot">{{cannot}}</p>
            <p *if="summary" class="changes">
                <b>{{summary}}</b>
            </p>
            <button *if="isListFolded" @click="showAllRows()">
                {{text('write.showRows')}}
            </button>
            <section *for="tab of tabs track tab.id">
                <h2>{{tab.label}}</h2>
                <div *for="row of tab.rows track row.id" class="row">
                    <div class="line">
                        <div class="text">
                            <div>{{row.label}}</div>
                            <div>
                                <span *if="row.from"
                                    >{{row.from}}
                                    <span aria-hidden="true">{{arrow}}</span
                                    ><span class="visually-hidden"
                                        >{{text('changes.to')}}</span
                                    ></span
                                >
                                <b>{{row.to}}</b>
                            </div>
                        </div>
                        <button
                            *if="canUndo"
                            class="undo"
                            aria-label="{{text('edit.undoField', {field: row.label})}}"
                            @click="undo(row.id)"
                        >
                            {{text('edit.undo')}}
                        </button>
                    </div>
                    <div *if="row.edited">{{row.edited}}</div>
                    <div *if="row.needsTick || row.risk" class="risk">
                        <div *if="row.risk">
                            <b>⚠ {{text('changes.dangerous')}}</b>
                            <span class="reasons">{{row.risk}}</span>
                        </div>
                        <div *if="row.unusual">⚠ {{text('write.unusual')}}</div>
                        <label *if="row.needsTick" class="check"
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
                    <p *if="!hasLocks" class="warning">
                        {{text('write.noLocks')}} {{text('write.tabs')}}
                    </p>
                    <p>{{text('write.prepare')}}</p>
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
        <section *if="shownBackups.length && phase === 'idle'">
            <h2>{{text('write.backups')}}</h2>
            <div class="body">
                <p>{{text('write.backupsHelp')}}</p>
                <div
                    *for="backup of shownBackups track backup.id"
                    class="buttons"
                >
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
                <div class="buttons">
                    <button @click="openFile()">{{text('file.open')}}</button>
                    <button
                        *if="shownBackups.length < backups.length"
                        @click="showAllBackups()"
                    >
                        {{text('write.showAll')}}
                    </button>
                </div>
            </div>
        </section>
        <a class="button" href="/controller">{{text('changes.back')}}</a>
    `,
})
export class AppWriteComponent extends BaseComponent {
    // The question is also about a restart. Only for those who want a proof.
    asksOff = false;
    backups: ShownBackup[] = [];
    // Without reading first
    blind = false;
    buttons: {
        id: WriteButton;
        isPrimary: boolean;
        label: string;
    }[] = [];
    canBeBlind = false;
    // All rows are changes that the user made here.
    canUndo = false;
    // Why there is nothing to write, unless something above says it already
    cannot = '';
    connected = false;
    failure: WriteFailure | null = null;
    form: WriteForm;
    // Something below is about writing.
    hasForm = false;
    readonly hasLocks = di(TabLockService).isSupported;
    // The controller that is shown isn't the one that is connected.
    isAnother = false;
    // A problem is more important than other changes.
    isFormFolded = false;
    // Nobody checks more than a hundred settings of an own backup.
    arrow = arrow();
    isListFolded = false;
    // Another controller has a problem.
    isOtherOpen = false;
    isPaused = false;
    isReady = false;
    // The user was told to turn it off and on, so silence is no surprise.
    isRestartNext = false;
    // The settings were read again, and are the same.
    isTickedAgain = false;
    // In milliseconds
    minReadingTime = 700;
    // How many boxes are left
    missing = '';
    needsProof = true;
    outcome: WriteOutcome | null = null;
    phase: WritePhase = 'idle';
    progress = '';
    // Which controller it is
    question = '';
    readonly repairPage = REPAIR_PAGE;
    // The write that is shown ends with a restart.
    restarts = false;
    shownBackups: ShownBackup[] = [];
    // Not next to something new to write
    showsOutcome = false;
    summary = '';
    tabs: WriteForm['tabs'] = [];
    ticked: string[] = [];
    unreadable: WriteState['unreadable'] = null;
    [metadata]!: ControllerMetadata;
    private readonly _confirmService = di(ConfirmService);
    private readonly _controllerService = di(ControllerService);
    private _areAllBackups = false;
    private _areAllRows = false;
    private _isGone = false;
    // The ID of the record that the question is about
    private _asked = 0;
    private _faults: number[] = [];
    private readonly _editService = di(EditService);
    private readonly _fileService = di(FileService);
    private readonly _openedAt = performance.now();
    // What the boxes were ticked for
    private _key = '';
    private readonly _settingsService = di(SettingsService);
    private readonly _preferenceService = di(PreferenceService);
    private readonly _temperatureUnit =
        this._preferenceService.temperatureUnit();
    // The problem that the user wants to write something else next to
    private _unfoldedForm = 0;
    // Null is what is usual for these settings.
    private _withCalibration: boolean | null = null;
    private _withCan: boolean | null = null;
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

    // The dialog may still be open.
    override onDestroy() {
        super.onDestroy();

        if (!this._isGone) {
            this._writeService.leave(!!this.outcome?.isDone);
        }

        this.isReady = false;
        this._isGone = true;
    }

    async accept() {
        const { record } = this._writeService.snapshot();
        const isSame = () => this._writeService.snapshot().record === record;
        const isSure = await this._confirmService.ask(
            {
                action: this.text('write.button.accept'),
                details: this.outcome?.values.join(' '),
                question: this.text('write.acceptQuestion'),
                title: this.text('write.acceptTitle'),
            },
            isSame
        );

        if (isSure && isSame()) {
            this._writeService.accept();
            showTop();
        }
    }

    async answer(isSame: boolean, wasOff: boolean | null = null) {
        const done = this._writeService.answer(this._asked, isSame, wasOff);
        showTop();
        await done;
        this._focus(
            this.blind
                ? ['.question', '.form']
                : ['.question', '.failure', '.outcome', '.form']
        );
    }

    // It was silent, or its settings changed. So what is different now is taken as
    // what it has after a restart. When nothing is, there is nothing to claim.
    async answerSame() {
        const { records } = this._writeService.snapshot();
        const { controller } = this._settingsService.snapshot();
        const record = records.find((x) => x.id === this._asked);

        await this.answer(
            true,
            this.blind || !record || !controller
                ? null
                : !isSameSettings(record.wanted, controller.original)
        );
    }

    // Compares without a proof of a restart
    async checkAnyway() {
        const done = this._writeService.checkAnyway();
        showTop();
        await done;
        this._focus(['.question', '.failure', '.outcome']);
    }

    async check(wasOff = false) {
        const done = this._writeService.check(wasOff);
        showTop();
        await done;
        this._focus(['.question', '.failure', '.outcome']);
    }

    // The offer to write without reading also ends with this.
    async close() {
        const { record } = this._writeService.snapshot();
        const isSame = () => this._writeService.snapshot().record === record;

        if (record && isUnsolved(record)) {
            const isSure = await this._confirmService.ask(
                {
                    action: this.text('write.closeAction'),
                    question: this.text('write.closeQuestion'),
                    title: this.text('write.closeTitle'),
                },
                isSame
            );

            if (!isSure || !isSame()) {
                return;
            }
        }

        this.blind = false;
        this._writeService.close();
        showTop();
    }

    open(id: number) {
        const record = this._backup(id);

        if (record?.before) {
            this._openSettings(
                record.before,
                record.time,
                this.backups.find((x) => x.id === id)!.label
            );
        }
    }

    async openFile() {
        await this._fileService.openSettings();
        this._showOpened();
    }

    openBase() {
        const { record } = this._writeService.snapshot();

        if (record?.base) {
            this._openNamed(record.base, record.write.time, 'write.beforeName');
        }
    }

    openWanted() {
        const { record } = this._writeService.snapshot();

        if (record) {
            this._openNamed(record.wanted, record.write.time, 'write.sentName');
        }
    }

    // What the buttons of the outcome do
    press(id: WriteButton) {
        const { record } = this._writeService.snapshot();
        const actions: Record<WriteButton, () => void> = {
            accept: () => this.accept(),
            anyway: () => this.checkAnyway(),
            base: () => this.openBase(),
            close: () => this.close(),
            compare: () => this.check(),
            connect: () => history.pushState({}, '', '/connect'),
            isSame: () => this._writeService.askAgain(record!.id),
            report: () => this._fileService.saveReport(),
            restart: () => this.restart(),
            restarted: () => this.check(true),
            wanted: () => this.openWanted(),
        };
        actions[id]();
    }

    async putAside() {
        const isSure = await this._confirmService.ask({
            action: this.text('write.unreadable.action'),
            question: this.text('write.unreadable.question'),
            title: this.text('write.unreadable.title'),
        });

        if (isSure) {
            this._writeService.putAside();
            showTop();
        }
    }

    async restart() {
        const isSure = await this._confirmService.ask({
            action: this.text('write.after.restart'),
            question: this.text('write.restart.note'),
            title: this.text('write.restart.title'),
        });

        if (isSure) {
            showTop();
            await this._writeService.restart();
        }
    }

    save(id: number) {
        const record = this._backup(id);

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
        this._focus(blind ? ['.question', '.form'] : ['.silent']);
    }

    setCalibration(withCalibration: boolean) {
        this._withCalibration = withCalibration;
        this._refresh();
    }

    setCan(withCan: boolean) {
        this._withCan = withCan;
        this._refresh();
    }

    showAllBackups() {
        this._areAllBackups = true;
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

    showOther() {
        const { records } = this._writeService.snapshot();
        const other = records.find((x) => this._isOtherProblem(x));

        if (other) {
            this._writeService.show(other.id);
            this._focus(['.outcome']);
        }
    }

    showAllRows() {
        this._areAllRows = true;
        this._refresh();
    }

    startLive() {
        this._controllerService.startLive();
    }

    tick(id: string, isTicked: boolean) {
        const others = this.ticked.filter((x) => x !== id);
        this.ticked = isTicked ? [...others, id] : others;
        this._updateReady();
    }

    // The button goes away with its row, so the focus goes to the next one.
    undo(field: FieldName) {
        const { host } = this[metadata];
        const buttons = () => [...host.querySelectorAll<HTMLElement>('.undo')];
        const index = this.tabs
            .flatMap((x) => x.rows)
            .findIndex((x) => x.id === field);
        this._editService.undo(field);
        const left = buttons();
        const next = left[Math.min(index, left.length - 1)];
        next ? next.focus() : showTop();
    }

    unfoldForm() {
        this._unfoldedForm =
            this._writeService.snapshot().record?.write.time ?? 0;
        this._refresh();
        this._focus(['.form']);
    }

    // The list of changes above the button is the only question about a write. Just
    // the factory mode has one more.
    async write() {
        const { count, factory, key, work } = this.form;

        // The second tap of a double one that opened this page is no answer.
        if (
            !work ||
            !this.isReady ||
            performance.now() - this._openedAt < this.minReadingTime
        ) {
            return;
        }

        const isAsking = !this.restarts && this._mayRestart();
        const { restarts } = this;

        if (factory) {
            const isSame = () => this.isReady && this.form.key === key;
            const isLearning = this.form.checks.some(
                (x) => x.id === 'learning'
            );
            const isSure = await this._confirmService.ask(
                {
                    action: this.text('write.factory.action'),
                    details: `${count} (${factory.values})`,
                    link: {
                        text: this.text('write.repairLink'),
                        url: REPAIR_PAGE,
                    },
                    question: this.text('write.factory.question'),
                    title: this.text('write.factory.title'),
                    wait: FACTORY_WAIT,
                    warning: isLearning ? this.text('write.learningNote') : '',
                },
                isSame
            );

            // The controller may have been read again, with something else in it.
            if (!isSure || !isSame()) {
                return;
            }
        }

        showTop();

        if (work.kind === 'plan') {
            const plan = factory
                ? { ...work.plan, factory: factory.settings }
                : work.plan;
            await this._writeService.write(plan, work.left, restarts);

            // When it was not sent, there is a second chance.
            if (
                isAsking ||
                this._writeService.snapshot().failure?.id === 'notRestarted'
            ) {
                await this._askAfterWriting();
            }
        } else {
            await this._writeService.writeBlind(
                work.settings,
                factory?.settings
            );
        }

        this._focus(['.question', '.failure', '.outcome']);
    }

    // Until the user is done, or there is something else to do first
    private async _askAfterWriting() {
        const { record: first } = this._writeService.snapshot();
        const isOpen = () => {
            const { contact, failure, phase, record } =
                this._writeService.snapshot();

            return (
                !this._isGone &&
                phase === 'idle' &&
                // Without a restart, there is still something to choose.
                (!failure || failure.id === 'notRestarted') &&
                !!record &&
                record.id === first?.id &&
                contact.id === record.id &&
                !record.isClosed &&
                !record.isRestarted &&
                !record.isUnread
            );
        };

        while (isOpen()) {
            const answer = await this._confirmService.choose(
                {
                    action: this.text('write.after.restart'),
                    cancel: this.text('write.after.done'),
                    details: this.outcome?.title,
                    other: this.text('write.after.check'),
                    question: this.text('write.after.note'),
                    title: this.text('write.after.title'),
                    warning: this._writeService.snapshot().failure?.text,
                },
                isOpen
            );

            if (!answer || !isOpen()) {
                return;
            }

            showTop();

            if (answer === true) {
                await this._writeService.restart();

                // It was sent, and is never sent again.
                if (!this._writeService.snapshot().failure) {
                    return;
                }
            } else {
                await this._writeService.check();
            }
        }
    }

    private _backup(id: number) {
        return this._writeService.snapshot().backups.find((x) => x.id === id);
    }

    // Goes to the first of these that is there.
    private _focus(names: string[]) {
        if (!this._isGone) {
            names.some((x) => focusNew(this[metadata]?.host, x));
        }
    }

    private _mayRestart() {
        const { work } = this.form;

        return (
            work?.kind === 'plan' &&
            mayRestart(work.plan, this._writeService.source().known)
        );
    }

    private _isOtherProblem(record: ControllerRecord) {
        const { record: shown } = this._writeService.snapshot();

        return record.id !== shown?.id && isUnsolved(record);
    }

    private _makeForm(state: SettingsState) {
        return writeForm(
            state,
            {
                blind: this.blind,
                faults: this._faults,
                isConfirmed: (from, to, name) =>
                    this._editService.isConfirmed(from, to, name),
                isWhich: !!this.question,
                source: this._writeService.source(),
                withCalibration: this._withCalibration,
                withCan: this._withCan,
            },
            this._temperatureUnit,
            this._text
        );
    }

    private _openNamed(bytes: Settings, time: number, id: string) {
        this._openSettings(bytes, time, this.text(id, { time: dayTime(time) }));
    }

    private _openSettings(bytes: Settings, time: number, name: string) {
        this._settingsService.load(bytes, { file: name, time: new Date(time) });
        this._showOpened();
    }

    private _cannotText({ calibration, can, cannot }: WriteForm) {
        if (
            !cannot ||
            this.isPaused ||
            // The section about silence says it.
            (cannot === 'noController' && this.canBeBlind)
        ) {
            return '';
        }

        if (cannot === 'noChanges') {
            return calibration || can
                ? this.text('write.onlyLeftOut')
                : this.outcome
                  ? ''
                  : this.text('write.cannot.noChanges');
        }

        return this.text(`write.cannot.${cannot}`);
    }

    private _progress({ attempt, attempts, page, phase }: WriteState) {
        if (phase === 'sending') {
            return this.text('write.pages', { count: page, total: PAGES });
        }

        return phase === 'verifying' && attempt > 1
            ? this.text('write.attempt', {
                  count: attempt,
                  total: attempts,
              })
            : '';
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
        const { backups, contact, failure, phase, record, records } = write;
        this.connected = isConnected(state);
        this.canBeBlind =
            state === 'noAnswer' &&
            phase === 'idle' &&
            !this._controllerService.isBridge;
        this.blind = this.blind && state === 'noAnswer';
        this.phase = phase;
        this.needsProof = this._preferenceService.needsProof();
        this.progress = this._progress(write);
        this.unreadable = phase === 'idle' ? write.unreadable : null;
        // Something is about to be written, or it can be compared. A paused one
        // answered before.
        const isWriting = this.blind || !!editedOrFile(settings);
        const now = settings.current ? settings.controller!.original : null;
        const asked =
            phase === 'idle' &&
            (this.blind ||
                settings.current ||
                (settings.controller && state === 'paused'))
                ? askAbout(contact, records, isWriting, now)
                : null;
        const isNewQuestion = !!asked && asked.id !== this._asked;
        this._asked = asked?.id ?? 0;
        // A mix is different too, but only a restart ends it.
        const mayBeMixed = records.some(
            (x) => x.id === this._asked && x.mayBeMixed
        );
        this.asksOff = (this.needsProof || mayBeMixed) && !this.blind;
        this.question = asked
            ? showQuestion(asked, !this.asksOff, now, this._text)
            : '';
        this.isAnother = !!record && isAnother(contact, record);
        this.outcome =
            phase === 'idle'
                ? writeOutcome(
                      {
                          ...write,
                          isAsked: !!asked && asked.id === record?.id,
                          isConnected: this.connected,
                          needsProof: this.needsProof,
                          isOutdated:
                              !!record &&
                              !this.isAnother &&
                              isOutdated(
                                  record,
                                  settings.controller ?? settings.last
                              ),
                      },
                      this._temperatureUnit,
                      this._text
                  )
                : null;
        // The outcome has this one.
        this.failure =
            failure?.id === 'interrupted' && this.outcome ? null : failure;
        this.buttons = (this.outcome?.buttons ?? []).map((id) => ({
            id,
            isPrimary: !asked && id === this.outcome!.primary,
            label: this.text(`write.button.${id}`),
        }));
        this.isOtherOpen =
            phase === 'idle' && records.some((x) => this._isOtherProblem(x));
        this.isRestartNext =
            !!record && !['problem', null].includes(writeTask(record));
        this.backups = showBackups(backups, this._temperatureUnit, this._text);
        this.shownBackups = this._areAllBackups
            ? this.backups
            : this.backups.slice(0, 3);
        const form = this._makeForm(settings);

        // Without a change, the page keeps the focus.
        if (JSON.stringify(form) !== JSON.stringify(this.form)) {
            this._updateTicks(form.key);
            this.form = form;
        }

        this.restarts =
            this._preferenceService.afterWriting() === AfterWriting.RESTART &&
            this._mayRestart();

        // Everything has to be confirmed again after every write.
        if (phase !== 'idle') {
            this.ticked = [];
            this.isTickedAgain = false;
        }

        const time = record?.write.time ?? 0;
        this.isFormFolded =
            this.outcome?.level === 'problem' &&
            !!form.work &&
            !this.blind &&
            settings.view !== 'file' &&
            this._unfoldedForm !== time;
        // Either what happened to the last write, or the next one
        this.showsOutcome = !!this.outcome && (!form.work || this.isFormFolded);
        this.isPaused = state === 'paused' && form.cannot === 'noController';
        this.cannot = this._cannotText(form);
        this.hasForm = this.blind || !!form.work || !!this.cannot;
        this.canUndo = !this.blind && settings.view === 'controller';
        this.isListFolded = form.isLong && !this._areAllRows;
        this.tabs = this.isListFolded
            ? form.tabs
                  .map((x) => ({
                      ...x,
                      rows: x.rows.filter((row) => row.needsTick || row.edited),
                  }))
                  .filter((x) => x.rows.length)
            : form.tabs;
        this._updateReady();

        // It is above what the user looks at, such as after a restart.
        if (isNewQuestion) {
            this._focus(['.question']);
        }
    }

    // After something was opened
    private _showOpened() {
        this._withCalibration = null;
        this._withCan = null;
        this._refresh();
        // Without an answer, the way on is another one.
        this._focus(
            this.canBeBlind && !this.blind
                ? ['.silent']
                : ['.question', '.form']
        );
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
