import { BaseComponent } from './shared/base-component';
import { Choice } from './shared/choice-buttons.component';
import { combineLatest } from 'rxjs';
import { Component, ControllerMetadata, css, di, html, metadata } from 'fudgel';
import { ConfirmService } from './services/confirm.service';
import { ConnectService } from './services/connect.service';
import { ControllerService, isConnected } from './services/controller.service';
import { FileService } from './services/file.service';
import { guidedSteps } from './recording/steps';
import { passedTime } from './controller/time-text';
import { isUsb, Mark, RecordingInfo, SourceKind } from './recording/recording';
import { distinctUntilChanged, map } from 'rxjs/operators';
import {
    isActive,
    RecordingList,
    RecordingPhase,
    RecordingService,
    RecordingState,
} from './services/recording.service';
import {
    deleteAllDetails,
    deleteDetails,
    missingText,
    recordingTime,
    resultTitle,
    ShownMark,
    ShownRecording,
    showMarks,
    showRecording,
    spaceText,
    warningTexts,
} from './recording/show-recording';
import { problemText } from './controller/problem';
import { Count, longTime } from './i18n/format';
import { focusHeading, showTop } from './shared/focus-heading';
import { steadyNow } from './controller/clock';

const SOURCES: SourceKind[] = ['bluetooth', 'usbSerial', 'usb'];
const BIT_RATES = [125, 250, 500, 1000];
// How long a new letter of a note waits until it is stored
const NOTE_DELAY = 500;

interface ShownStep {
    // It is running.
    active: boolean;
    canStart: boolean;
    help: string;
    id: string;
    left: string;
    marks: Choice[];
    // The controller has to be connected first.
    needsConnection: boolean;
    // The controller has to be disconnected first.
    needsQuiet: boolean;
    title: string;
}

// Records the CAN bus. Everything happens in RecordingService, so it continues
// on other pages. The big button for marks is in recording-bar.
@Component('app-capture', {
    style: css`
        :host {
            box-sizing: border-box;
            display: block;
            max-width: 45rem;
            overflow-wrap: anywhere;
            padding: 0.5rem;
        }

        h2 {
            font-size: 1.2em;
            margin: 1.25rem 0 0.25rem;
        }

        h3 {
            font-size: 1em;
            margin: 0;
        }

        p {
            margin: 0.25rem 0 0.5rem;
        }

        .notice {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            margin: 0.5rem 0;
            padding: 0.25rem 0.5rem;
        }

        .error {
            background-color: var(--danger-bg);
            border-inline-start-color: var(--danger);
        }

        .main {
            font-size: min(1.2em, 9vw);
            margin: 0.5rem 0;
            min-height: 60px;
        }

        .numbers {
            display: grid;
            gap: 0.25rem 0.75rem;
            grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr));
            margin: 0.5rem 0;
        }

        dt {
            color: var(--muted);
        }

        dd {
            font-size: 1.3em;
            font-variant-numeric: tabular-nums;
            font-weight: bold;
            margin: 0;
        }

        .row {
            border-top: var(--table-border);
            padding: 0.5rem 0;
        }

        .active {
            background-color: var(--info-bg);
            padding: 0.5rem;
        }

        .result {
            background-color: var(--ok-bg);
            margin: 0.5rem 0;
            padding: 0.25rem 0.5rem;
        }

        .empty {
            background-color: var(--warning-bg);
        }

        .result h2 {
            margin-top: 0.25rem;
        }

        /* Where the button to start was. A second tap must do nothing. */
        .running {
            align-content: center;
            min-height: 44px;
            min-width: 5rem;
        }

        .buttons {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem 0.5rem;
        }

        .note {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
            box-sizing: border-box;
            color: var(--fg-color);
            flex: 1 1 10rem;
            font: inherit;
            min-height: 44px;
            min-width: 0;
            padding: 0 0.4rem;
        }

        .note::placeholder {
            color: var(--muted);
        }

        .agree {
            align-items: center;
            display: flex;
            gap: 0.5rem;
            min-height: 48px;
        }

        .quick {
            /* For mark-label */
            position: relative;
            touch-action: manipulation;
        }

        .quick:active {
            filter: brightness(0.7);
        }

        .newest {
            margin-bottom: 0.5rem;
        }

        .undone {
            text-decoration: line-through;
        }
    `,
    template: html`
        <page-title id="capture.title"></page-title>
        <div *if="error" class="notice error">
            <span role="alert">{{error}}</span>
            <div>
                <button @click="clearError()">{{text('action.close')}}</button>
            </div>
        </div>
        <div *for="cut of unfinished track cut.id" class="notice">
            <p>{{cut.text}}</p>
            <p *if="cut.isUsb">⚠ {{text('capture.unfinishedUsb')}}</p>
            <div class="buttons">
                <button @click="keep(cut.id)">{{text('capture.keep')}}</button>
                <confirm-button
                    label="capture.delete"
                    question="capture.deleteQuestion"
                    action="capture.delete"
                    .details="cut.deleteDetails"
                    @confirm="remove(cut.id, true)"
                ></confirm-button>
            </div>
        </div>
        <div *if="result" class="result {{result.isEmpty ? 'empty' : ''}}">
            <h2>{{result.title}}</h2>
            <p *for="warning of result.warnings track warning">⚠ {{warning}}</p>
            <p *if="result.isEmpty">{{text(result.emptyHelp)}}</p>
            <p *if="!result.isEmpty && marks.length">
                {{text('capture.notesFirst')}}
            </p>
            <div *if="!result.isEmpty" class="buttons">
                <button
                    class="primary main"
                    .disabled="saving || isDeleting"
                    @click="save(result.id)"
                >
                    {{text('capture.save')}}
                </button>
                <span *if="saving === result.id">{{progress}}</span>
            </div>
            <p *if="saveError" class="notice error" role="alert">
                {{saveError}}
            </p>
            <p *if="!result.isEmpty">{{text('capture.share')}}</p>
            <p *if="!result.isEmpty">{{text('capture.private')}}</p>
        </div>
        <div
            *if="question"
            #ref="questionBox"
            class="notice"
            role="alertdialog"
            aria-labelledby="question-title"
            aria-describedby="question-text"
            tabindex="-1"
        >
            <h2 id="question-title">⚠ {{text('capture.question')}}</h2>
            <div id="question-text">
                <i18n-html id="capture.questionHtml"></i18n-html>
                <docs-link page="capturing"></docs-link>
            </div>
            <label class="agree"
                ><input
                    type="checkbox"
                    .checked="isParked"
                    @change="setParked($event.target.checked)"
                />
                {{text('capture.questionParked')}}</label
            >
            <label class="agree"
                ><input
                    type="checkbox"
                    .checked="isSpeedRight"
                    @change="setSpeedRight($event.target.checked)"
                />
                {{text('capture.questionSpeed', {count:
                question.bitRate})}}</label
            >
            <div class="buttons">
                <button class="primary main" @click="stop()">
                    {{text('action.cancel')}}
                </button>
                <button .disabled="!isParked || !isSpeedRight" @click="agree()">
                    {{text('capture.questionAgree')}}
                </button>
            </div>
        </div>
        <div *if="phase === 'connecting' && !question">
            <p role="status">{{text('capture.connecting')}}</p>
            <p>{{text('capture.connectingHelp')}}</p>
            <button @click="stop()">{{text('action.cancel')}}</button>
        </div>
        <p *if="phase === 'stopping'" role="status">
            {{text('capture.stopping')}}
        </p>
        <div *if="phase === 'recording'">
            <dl class="numbers">
                <div *for="number of numbers track number.id">
                    <dt>{{text('capture.' + number.id)}}</dt>
                    <dd>{{number.value}}</dd>
                </div>
            </dl>
            <p *for="problem of problems track problem" class="notice">
                ⚠ {{problem}}
            </p>
            <button class="main" @click="stop()">
                {{text('capture.stop')}}
            </button>
            <h2>{{text('capture.steps')}}</h2>
            <div
                *for="step of steps track step.id"
                class="row {{step.active ? 'active' : ''}}"
                role="group"
                aria-label="{{step.title}}"
            >
                <h3>{{step.title}}</h3>
                <p>{{step.help}}</p>
                <p *if="step.needsQuiet">⚠ {{text('capture.notQuiet')}}</p>
                <div class="buttons">
                    <a *if="step.needsConnection" class="button" href="/connect"
                        >{{text('capture.stepConnect')}}</a
                    >
                    <a *if="step.needsQuiet" class="button" href="/connect"
                        >{{text('capture.stepDisconnect')}}</a
                    >
                    <button *if="step.canStart" @click="toggleStep(step)">
                        {{text('capture.stepStartButton')}}
                    </button>
                    <span *if="step.active" class="running">{{step.left}}</span>
                    <button
                        *for="quick of step.marks track quick.id"
                        class="primary quick"
                        @click="mark(quick.id)"
                    >
                        <mark-label
                            .label="quick.label"
                            .quick="quick.id"
                        ></mark-label>
                    </button>
                    <button *if="step.active" @click="toggleStep(step)">
                        {{text('capture.stepEndButton')}}
                    </button>
                </div>
            </div>
        </div>
        <div *if="marksTitle">
            <h2 #ref="marksHeading" tabindex="-1">{{marksTitle}}</h2>
            <p *if="phase === 'recording'">{{text('capture.marksHelp')}}</p>
            <button *if="marks.length" class="newest" @click="showNewest()">
                {{text('capture.markNote', {mark: marks[marks.length - 1].id})}}
                <span aria-hidden="true">&nbsp;↓</span>
            </button>
            <div
                *for="mark of marks track mark.id"
                class="row"
                role="group"
                aria-label="{{text('capture.markTitle', {mark: mark.id})}}"
            >
                <div class="{{mark.undone ? 'undone' : ''}}">
                    <b>{{text('capture.markTitle', {mark: mark.id})}}</b>
                    {{mark.time}}
                </div>
                <div class="buttons">
                    <span *if="mark.undone">{{text('capture.undone')}}</span>
                    <input
                        id="note-{{mark.id}}"
                        class="note"
                        type="text"
                        maxlength="500"
                        autocomplete="off"
                        aria-label="{{text('capture.markNote', {mark: mark.id})}}"
                        placeholder="{{text('capture.notePlaceholder')}}"
                        .value="mark.note"
                        @input="type(mark.id, $event.target.value)"
                        @change="storeNote()"
                        @blur="leaveNote()"
                    />
                    <button
                        aria-label="{{text(mark.undone ? 'capture.restoreMark' : 'capture.undoMark', {mark: mark.id})}}"
                        @click="setUndone(mark.id, !mark.undone)"
                    >
                        {{text(mark.undone ? 'capture.restore' :
                        'capture.undo')}}
                    </button>
                </div>
            </div>
        </div>
        <div *if="phase === 'idle'">
            <h2 *if="marksTitle">{{text('capture.another')}}</h2>
            <h2>{{text('capture.adapter')}}</h2>
            <choice-buttons
                label="{{text('capture.adapter')}}"
                .choices="sources"
                .selected="source"
                @choose="chooseSource($event.detail)"
            ></choice-buttons>
            <p *if="!supported" class="notice">
                {{text('capture.unsupported.' + source)}}
            </p>
            <div *if="bluetoothApps && source === 'bluetooth'">
                {{text('connect.iphone')}}
                <docs-link page="connecting"></docs-link>
            </div>
            <h2>{{text('capture.bitRate')}}</h2>
            <choice-buttons
                label="{{text('capture.bitRate')}}"
                .choices="bitRates"
                .selected="bitRate"
                @choose="chooseBitRate($event.detail)"
            ></choice-buttons>
            <p>{{text('capture.bitRateHelp')}}</p>
            <div class="notice">
                <i18n-html id="capture.safetyHtml"></i18n-html>
            </div>
            <button
                class="primary main"
                .disabled="!supported"
                @click="start()"
            >
                {{text('capture.start')}}
            </button>
            <docs-link page="capturing"></docs-link>
        </div>
        <h2 #ref="listHeading" tabindex="-1">{{text('capture.recordings')}}</h2>
        <p *if="listError" class="notice error" role="alert">{{listError}}</p>
        <p *if="saveError && !result" class="notice error" role="alert">
            {{saveError}}
        </p>
        <p *if="isEmpty">{{text('capture.noRecordings')}}</p>
        <p *if="space">{{space}}</p>
        <div *if="recordings.length && !isShareShown" class="notice">
            <p>{{text('capture.share')}}</p>
            <p>{{text('capture.private')}}</p>
        </div>
        <button
            *if="deletable.length"
            .disabled="saving || isDeleting"
            @click="removeAll()"
        >
            {{text('capture.deleteAll')}}
        </button>
        <p role="status">{{isDeleting ? text('capture.deletingAll') : ''}}</p>
        <div
            *for="item of recordings track item.id"
            class="row"
            role="group"
            aria-label="{{item.title}}"
        >
            <h3>{{item.title}}</h3>
            <div>{{item.details}}</div>
            <div *for="warning of item.warnings track warning">
                ⚠ {{warning}}
            </div>
            <div *if="item.inOtherTab">{{text('capture.inOtherTab')}}</div>
            <div *if="!item.inOtherTab" class="buttons">
                <button .disabled="saving || isDeleting" @click="save(item.id)">
                    {{text('capture.save')}}
                </button>
                <button
                    *if="phase === 'idle'"
                    .disabled="isDeleting"
                    @click="open(item.id)"
                >
                    {{text('capture.showMarks')}}
                </button>
                <confirm-button
                    label="capture.delete"
                    question="capture.deleteQuestion"
                    action="capture.delete"
                    .details="item.deleteDetails"
                    .disabled="saving || isDeleting"
                    @confirm="remove(item.id)"
                ></confirm-button>
                <span *if="saving === item.id">{{progress}}</span>
            </div>
        </div>
    `,
})
export class AppCaptureComponent extends BaseComponent {
    bitRate = '250';
    bitRates: Choice[] = BIT_RATES.map((count) => ({
        id: `${count}`,
        label: this.text('capture.kbit', { count }),
    }));
    // All that are stored, without those that are still being made
    deletable: RecordingInfo[] = [];
    error = '';
    // All of them are being deleted.
    isDeleting = false;
    isEmpty = false;
    // What the user confirms for an adapter that can't only listen
    isParked = false;
    // With the result, so the list doesn't need to say it again
    isShareShown = false;
    isSpeedRight = false;
    listError = '';
    marks: ShownMark[] = [];
    // Set by the template
    listHeading?: HTMLElement;
    marksHeading?: HTMLElement;
    // Empty when no recording is shown
    marksTitle = '';
    numbers: { id: string; value: string }[] = [];
    phase: RecordingPhase = 'idle';
    problems: string[] = [];
    progress = '';
    question: { bitRate: number } | null = null;
    questionBox?: HTMLElement;
    recordings: ShownRecording[] = [];
    // The recording that just ended
    result: {
        emptyHelp: string;
        id: number;
        isEmpty: boolean;
        title: string;
        warnings: string[];
    } | null = null;
    saveError = '';
    // The recording that is being made into a file
    saving = 0;
    source: SourceKind = 'bluetooth';
    sources: Choice[] = SOURCES.map((id) => ({
        id,
        label: this.text(`capture.source.${id}`),
    }));
    space = '';
    steps: ShownStep[] = [];
    bluetoothApps = di(ConnectService).bluetoothApps;
    supported = false;
    unfinished: {
        deleteDetails: string;
        id: number;
        isUsb: boolean;
        text: string;
    }[] = [];
    [metadata]!: ControllerMetadata;
    // The note that is being written. The field keeps it, whatever else happens.
    private _draft: { mark: number; text: string } | null = null;
    private _draftTimer: ReturnType<typeof setTimeout> | undefined;
    private readonly _confirmService = di(ConfirmService);
    private readonly _fileService = di(FileService);
    // False until the first state is shown. That one isn't news.
    private _isReady = false;
    // The draft is with the recording.
    private _isStored = false;
    private readonly _recordingService = di(RecordingService);
    private _shownMarks: Mark[] | null = null;
    // Also when the page is closed while the user writes
    private readonly _closing: () => void;

    constructor() {
        super();
        const { info } = this._recordingService.snapshot();

        // The same as last time, if there was one
        if (info) {
            this.bitRate = `${info.bitRate}`;
            this.chooseSource(info.sourceKind);
        } else {
            this.chooseSource(
                SOURCES.find((x) => this._recordingService.supported(x)) ??
                    'bluetooth'
            );
        }

        this._watch(
            combineLatest([
                this._recordingService.state(),
                di(ControllerService).status(),
            ]),
            ([state, { state: connection }]) =>
                this._show(state, isConnected(connection))
        );
        this._watch(
            combineLatest([
                this._recordingService.list(),
                // Not for every new number
                this._recordingService.state().pipe(
                    map((x) => (isActive(x) ? (x.info?.id ?? null) : null)),
                    distinctUntilChanged()
                ),
            ]),
            ([list, current]) => this._showList(list, current)
        );
        this._recordingService.refresh();
        this._isReady = true;
        this._closing = this._recordingService.onClosing(() =>
            this.storeNote()
        );
    }

    override onDestroy() {
        this.storeNote();
        super.onDestroy();
        this._closing();
    }

    // For the speed that the question names
    agree() {
        if (this.question && this.isParked && this.isSpeedRight) {
            this._recordingService.agree(this.question.bitRate);
        }
    }

    chooseBitRate(bitRate: string) {
        this.bitRate = bitRate;
    }

    chooseSource(source: SourceKind) {
        this.source = source;
        this.supported = this._recordingService.supported(source);
    }

    clearError() {
        this._recordingService.clearError();
        // The button is gone.
        focusHeading();
    }

    async keep(id: number) {
        await this._recordingService.keep(id);
        this._focusList();
    }

    leaveNote() {
        this.storeNote();
        this._draft = null;
    }

    // The note goes into the file, so it is in English.
    mark(id: string) {
        this._recordingService.markQuick(id);
    }

    async open(id: number) {
        await this._recordingService.open(id);
        // It is above the list.
        this.marksHeading?.focus();
    }

    async remove(id: number, onlyCutOff = false) {
        await this._recordingService.remove(id, onlyCutOff);
        this._focusList();
    }

    // Only what the question counted. A recording can end while it is open.
    async removeAll() {
        const recordings = this.deletable;
        const isPossible = () => !this.saving && !this.isDeleting;
        const isSure = await this._confirmService.ask(
            {
                action: this.text('capture.deleteAll'),
                details: deleteAllDetails(recordings, this._text),
                question: this.text('capture.deleteAllQuestion'),
                title: this.text('capture.deleteAll'),
            },
            isPossible
        );

        if (!isSure || !isPossible()) {
            return;
        }

        const { error, phase } = this;
        this.isDeleting = true;
        await this._recordingService.removeAll(recordings.map((x) => x.id));
        this.isDeleting = false;

        // It can take a while. Not away from a note, a new recording or an error.
        if (!this._draft && this.error === error && this.phase === phase) {
            this._focusList();
        }
    }

    async save(id: number) {
        if (this.saving || this.isDeleting) {
            return;
        }

        // It belongs into the file.
        this.storeNote();

        this.saving = id;
        this.saveError = '';
        const show = (part: number) => {
            this.progress = this.text('capture.saving', {
                percent: Math.min(100, Math.floor(part * 100)),
            });
        };
        show(0);

        try {
            if (!(await this._fileService.saveRecording(id, show))) {
                this.saveError = this.text('capture.saveIncomplete');
            }

            await this._recordingService.markExported(id);
        } catch (error) {
            this.saveError = `${this.text('capture.saveFailed')} ${problemText(error, this._text)}`;
        }

        this.saving = 0;
    }

    setParked(isParked: boolean) {
        this.isParked = isParked;
    }

    setSpeedRight(isSpeedRight: boolean) {
        this.isSpeedRight = isSpeedRight;
    }

    setUndone(mark: number, undone: boolean) {
        this._recordingService.setUndone(mark, undone);
    }

    start() {
        this._recordingService.start(this.source, +this.bitRate);
    }

    stop() {
        this._recordingService.stop();
    }

    // Stores a note that was changed. Not for each letter, but never later than
    // when the field is left.
    storeNote() {
        clearTimeout(this._draftTimer);
        this._draftTimer = undefined;

        if (this._draft && !this._isStored) {
            this._isStored = true;
            const { mark, text } = this._draft;
            this._recordingService.setNote(mark, text.trim());
        }
    }

    toggleStep({ active, id }: ShownStep) {
        if (active) {
            this._recordingService.endStep();
        } else {
            this._recordingService.startStep(id);
        }
    }

    type(mark: number, text: string) {
        this._draft = { mark, text };
        this._isStored = false;
        this._draftTimer ??= setTimeout(() => this.storeNote(), NOTE_DELAY);
    }

    // It is at the end of the list. The button for it is there from the first
    // mark on, so that a new mark never moves a note that is being written.
    showNewest() {
        const id = this.marks[this.marks.length - 1]?.id;
        const note = document.querySelector<HTMLElement>(`#note-${id}`);
        note?.scrollIntoView({ block: 'center' });
        note?.focus({ preventScroll: true });
    }

    // The button that was used is gone.
    private _focusList() {
        this.listHeading?.focus();
    }

    private _show(state: RecordingState, connected: boolean) {
        const { info, marks, phase, question, result, step } = state;
        const error = state.error ?? '';
        const isNews =
            phase !== this.phase ||
            (!!error && error !== this.error) ||
            (!!question && question !== this.question);

        // Each question starts without any answers.
        if (question !== this.question) {
            this.isParked = false;
            this.isSpeedRight = false;
            this.question = question;
        }

        this.error = error;
        this.phase = phase;
        this.result =
            info && result
                ? {
                      emptyHelp: info.confirmsFrames
                          ? 'capture.emptyHelpSpeed'
                          : 'capture.emptyHelp',
                      id: info.id,
                      isEmpty: !info.frames,
                      title: resultTitle(info, result, this._text),
                      warnings: warningTexts(info, this._text),
                  }
                : null;
        this.isShareShown = !!this.result && !this.result.isEmpty;

        if (isNews && this._isReady) {
            // It isn't there yet.
            setTimeout(() => {
                showTop();

                if (this.question) {
                    this.questionBox?.focus({ preventScroll: true });
                }
            });
        }

        this.marksTitle = info
            ? `${this.text('capture.marks')}: ${this.text('capture.recordingFrom', recordingTime(info.started))}`
            : '';

        // Not each time, because the user may be writing a note.
        if (marks !== this._shownMarks) {
            this._shownMarks = marks;
            const draft = this._draft;
            this.marks = (
                info ? showMarks(marks, info.started, this._text) : []
            ).map((x) =>
                x.id === draft?.mark ? { ...x, note: draft.text } : x
            );
        }

        if (!info || phase !== 'recording') {
            return;
        }

        this.numbers = [
            { id: 'time', value: passedTime(steadyNow() - info.started) },
            { id: 'frames', value: `${new Count(info.frames)}` },
            { id: 'rate', value: `${new Count(state.rate)}` },
            { id: 'missing', value: missingText(info, this._text) },
        ];
        this.problems = this._problems(state);
        this.steps = guidedSteps.map((x) => {
            const active = step?.id === x.id;
            const needs = {
                needsConnection: !!x.needsController && !connected && !active,
                needsQuiet: !!x.needsQuiet && connected && !active,
            };
            const count =
                active && step.ends
                    ? Math.max(0, Math.ceil((step.ends - steadyNow()) / 1000))
                    : null;

            return {
                active,
                help: this.text(`capture.stepHelp.${x.id}`),
                id: x.id,
                left:
                    count === null
                        ? this.text('capture.stepRunning')
                        : this.text('capture.stepLeft', { count }),
                marks: active
                    ? x.marks.map((id) => ({
                          id,
                          label: this.text(`capture.quickMark.${id}`),
                      }))
                    : [],
                ...needs,
                canStart:
                    !active && !needs.needsConnection && !needs.needsQuiet,
                title: this.text(`capture.step.${x.id}`),
            };
        });
    }

    // What is wrong now, and then what stays wrong with this recording
    private _problems(state: RecordingState) {
        const info = state.info!;
        const problems = warningTexts(
            // While it lasts, there is another text for it.
            state.interrupted ? { ...info, interrupted: 0 } : info,
            this._text
        );

        if (state.lowSpace) {
            problems.unshift(this.text('capture.lowSpace'));
        }

        if (state.interrupted) {
            problems.unshift(this.text('capture.interrupted'));
        } else if (state.busErrors) {
            problems.unshift(this.text('capture.busErrors'));
        } else if (state.quiet) {
            problems.unshift(
                this.text(
                    info.frames
                        ? 'capture.nothingNow'
                        : info.confirmsFrames
                          ? 'capture.neverReceivedSpeed'
                          : 'capture.neverReceived'
                )
            );
        }

        return problems;
    }

    private _showList(list: RecordingList, current: number | null) {
        const all = (list.all ?? []).filter((x) => x.id !== current);
        const unfinished = list.unfinished.filter((x) => x.id !== current);
        const cutOff = unfinished.map((x) => x.id);
        this.deletable = all.filter((x) => !list.held.includes(x.id));
        this.listError = list.error ?? '';
        this.isEmpty = !!list.all && !all.length;
        this.recordings = all
            .filter((x) => !cutOff.includes(x.id))
            .map((x) => showRecording(x, list.held.includes(x.id), this._text));
        this.space = list.all?.length
            ? spaceText(list.all, list.space, this._text)
            : '';
        this.unfinished = unfinished.map((x) => ({
            deleteDetails: deleteDetails(x, this._text),
            id: x.id,
            isUsb: isUsb(x),
            text: this.text('capture.unfinished', {
                ...recordingTime(x.started),
                end: longTime(x.saved),
            }),
        }));
    }
}
