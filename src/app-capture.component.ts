import { BaseComponent } from './shared/base-component';
import { Choice } from './shared/choice-buttons.component';
import { combineLatest } from 'rxjs';
import { Component, ControllerMetadata, css, di, html, metadata } from 'fudgel';
import { ControllerService, isConnected } from './services/controller.service';
import { FileService } from './services/file.service';
import { guidedSteps } from './recording/steps';
import { longTime, passedTime } from './controller/time-text';
import { Mark, SourceKind } from './recording/recording';
import { distinctUntilChanged, map } from 'rxjs/operators';
import {
    isActive,
    RecordingList,
    RecordingPhase,
    RecordingService,
    RecordingState,
} from './services/recording.service';
import {
    missingText,
    recordingTime,
    ShownMark,
    ShownRecording,
    showMarks,
    showRecording,
    spaceText,
    warningTexts,
} from './recording/show-recording';
import { problemText } from './controller/problem';
import { steadyNow } from './controller/clock';

const SOURCES: SourceKind[] = ['bluetooth', 'usb'];
const BIT_RATES = [125, 250, 500, 1000];

interface ShownStep {
    // It is running.
    active: boolean;
    help: string;
    id: string;
    left: string;
    marks: Choice[];
    // The controller has to be connected first.
    needsConnection: boolean;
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
            border-left: 6px solid var(--warning);
            margin: 0.5rem 0;
            padding: 0.25rem 0.5rem;
        }

        .error {
            background-color: var(--danger-bg);
            border-left-color: var(--danger);
        }

        .main {
            font-size: 1.2em;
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

        .buttons {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem 0.5rem;
        }

        .note {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: 0.4rem;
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

        .undone {
            text-decoration: line-through;
        }

        summary {
            align-items: center;
            display: flex;
            font-weight: bold;
            gap: 0.5rem;
            min-height: 48px;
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
            <div class="buttons">
                <button @click="keep(cut.id)">{{text('capture.keep')}}</button>
                <confirm-button
                    label="capture.delete"
                    question="capture.deleteQuestion"
                    action="capture.delete"
                    @confirm="remove(cut.id)"
                ></confirm-button>
            </div>
        </div>
        <div *if="phase === 'idle'">
            <p>{{text('capture.intro')}}</p>
            <p>{{text('capture.notReport')}}</p>
            <h2>{{text('capture.adapter')}}</h2>
            <choice-buttons
                label="{{text('capture.adapter')}}"
                .choices="sources"
                .selected="source"
                @choose="chooseSource($event.detail)"
            ></choice-buttons>
            <p>{{text('capture.sourceHelp.' + source)}}</p>
            <p *if="!supported" class="notice">
                {{text('capture.unsupported.' + source)}}
            </p>
            <h2>{{text('capture.bitRate')}}</h2>
            <choice-buttons
                label="{{text('capture.bitRate')}}"
                .choices="bitRates"
                .selected="bitRate"
                @choose="chooseBitRate($event.detail)"
            ></choice-buttons>
            <p>{{text('capture.bitRateHelp')}}</p>
            <div class="notice">
                <h2>⚠ {{text('capture.safety')}}</h2>
                <i18n-html id="capture.safetyHtml"></i18n-html>
            </div>
            <button
                class="primary main"
                .disabled="!supported"
                @click="start()"
            >
                {{text('capture.start')}}
            </button>
        </div>
        <div *if="phase === 'connecting'">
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
            <p
                *for="problem of problems track problem"
                class="notice"
                role="alert"
            >
                ⚠ {{problem}}
            </p>
            <button class="main" @click="stop()">
                {{text('capture.stop')}}
            </button>
            <h2>{{text('capture.steps')}}</h2>
            <p>{{text('capture.stepsHelp')}}</p>
            <div
                *for="step of steps track step.id"
                class="row {{step.active ? 'active' : ''}}"
                role="group"
                aria-label="{{step.title}}"
            >
                <h3>{{step.title}}</h3>
                <p>{{step.help}}</p>
                <div class="buttons">
                    <a *if="step.needsConnection" class="button" href="/connect"
                        >{{text('capture.stepConnect')}}</a
                    >
                    <button
                        *if="!step.needsConnection"
                        @click="toggleStep(step)"
                    >
                        {{text(step.active ? 'capture.stepEndButton' :
                        'capture.stepStartButton')}}
                    </button>
                    <span>{{step.left}}</span>
                    <button
                        *for="quick of step.marks track quick.id"
                        class="primary"
                        @click="mark(quick.label)"
                    >
                        {{quick.label}}
                    </button>
                </div>
            </div>
        </div>
        <div *if="marksTitle">
            <h2 #ref="marksHeading" tabindex="-1">{{marksTitle}}</h2>
            <p *if="phase === 'recording'">{{text('capture.marksHelp')}}</p>
            <p *if="!marks.length">{{text('capture.noMarks')}}</p>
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
                        class="note"
                        type="text"
                        maxlength="500"
                        autocomplete="off"
                        aria-label="{{text('capture.markNote', {mark: mark.id})}}"
                        placeholder="{{text('capture.notePlaceholder')}}"
                        .value="mark.note"
                        @change="note(mark.id, $event.target.value)"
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
        <h2>{{text('capture.recordings')}}</h2>
        <p *if="listError" class="notice error" role="alert">{{listError}}</p>
        <p *if="saveError" class="notice error" role="alert">{{saveError}}</p>
        <p *if="isEmpty">{{text('capture.noRecordings')}}</p>
        <p *if="space">{{space}}</p>
        <p *if="recordings.length" class="notice">
            {{text('capture.private')}}
        </p>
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
                <button .disabled="saving" @click="save(item.id)">
                    {{text('capture.save')}}
                </button>
                <button *if="phase === 'idle'" @click="open(item.id)">
                    {{text('capture.showMarks')}}
                </button>
                <confirm-button
                    label="capture.delete"
                    question="capture.deleteQuestion"
                    action="capture.delete"
                    .disabled="saving"
                    @confirm="remove(item.id)"
                ></confirm-button>
                <span *if="saving === item.id">{{progress}}</span>
            </div>
        </div>
        <details>
            <summary>{{text('capture.how')}}</summary>
            <i18n-html id="capture.howHtml"></i18n-html>
        </details>
        <details>
            <summary>{{text('capture.linux')}}</summary>
            <i18n-html id="capture.linuxHtml"></i18n-html>
        </details>
    `,
})
export class AppCaptureComponent extends BaseComponent {
    bitRate = '250';
    bitRates: Choice[] = BIT_RATES.map((count) => ({
        id: `${count}`,
        label: this.text('capture.kbit', { count }),
    }));
    error = '';
    isEmpty = false;
    listError = '';
    marks: ShownMark[] = [];
    // Set by the template
    marksHeading?: HTMLElement;
    // Empty when no recording is shown
    marksTitle = '';
    numbers: { id: string; value: string }[] = [];
    phase: RecordingPhase = 'idle';
    problems: string[] = [];
    progress = '';
    recordings: ShownRecording[] = [];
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
    supported = false;
    unfinished: { id: number; text: string }[] = [];
    [metadata]!: ControllerMetadata;
    private readonly _fileService = di(FileService);
    private readonly _recordingService = di(RecordingService);
    private _shownMarks: Mark[] | null = null;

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
    }

    keep(id: number) {
        this._recordingService.keep(id);
    }

    mark(text: string) {
        this._recordingService.mark(text);
    }

    note(mark: number, text: string) {
        this._recordingService.setNote(mark, text.trim());
    }

    async open(id: number) {
        await this._recordingService.open(id);
        // It is above the list.
        this.marksHeading?.focus();
    }

    remove(id: number) {
        this._recordingService.remove(id);
    }

    async save(id: number) {
        const info = this._recordingService
            .listSnapshot()
            .all?.find((x) => x.id === id);

        if (!info || this.saving) {
            return;
        }

        this.saving = id;
        this.saveError = '';
        const show = (part: number) => {
            this.progress = this.text('capture.saving', {
                percent: Math.min(100, Math.floor(part * 100)),
            });
        };
        show(0);

        try {
            await this._fileService.saveRecording(info, show);
        } catch (error) {
            this.saveError = `${this.text('capture.saveFailed')} ${problemText(error, this._text)}`;
        }

        this.saving = 0;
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

    toggleStep({ active, id }: ShownStep) {
        if (active) {
            this._recordingService.endStep();
        } else {
            this._recordingService.startStep(id);
        }
    }

    private _show(state: RecordingState, connected: boolean) {
        const { info, marks, phase, step } = state;
        this.error = state.error ?? '';
        this.phase = phase;
        this.marksTitle = info
            ? `${this.text('capture.marks')}: ${this.text('capture.recordingFrom', recordingTime(info.started))}`
            : '';

        // Not each time, because the user may be writing a note.
        if (marks !== this._shownMarks) {
            this._shownMarks = marks;
            this.marks = info ? showMarks(marks, info.started, this._text) : [];
        }

        if (!info || phase !== 'recording') {
            return;
        }

        this.numbers = [
            { id: 'time', value: passedTime(steadyNow() - info.started) },
            { id: 'frames', value: info.frames.toLocaleString() },
            { id: 'rate', value: state.rate.toLocaleString() },
            { id: 'missing', value: missingText(info, this._text) },
        ];
        this.problems = this._problems(state);
        this.steps = guidedSteps.map((x) => {
            const active = step?.id === x.id;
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
                        ? ''
                        : this.text('capture.stepLeft', { count }),
                marks: active
                    ? x.marks.map((id) => ({
                          id,
                          label: this.text(`capture.quickMark.${id}`),
                      }))
                    : [],
                needsConnection: !!x.needsController && !connected && !active,
                title: this.text(`capture.step.${x.id}`),
            };
        });
    }

    // What is wrong now, and then what stays wrong with this recording
    private _problems(state: RecordingState) {
        const info = state.info!;
        const problems = warningTexts(info, this._text);

        if (state.lowSpace) {
            problems.unshift(this.text('capture.lowSpace'));
        }

        if (state.interrupted) {
            problems.unshift(this.text('capture.interrupted'));
        } else if (state.busErrors) {
            problems.unshift(this.text('capture.busErrors'));
        } else if (state.quiet) {
            problems.unshift(
                info.frames
                    ? this.text('capture.nothingNow')
                    : this.text('capture.neverReceived')
            );
        }

        return problems;
    }

    private _showList(list: RecordingList, current: number | null) {
        const all = (list.all ?? []).filter((x) => x.id !== current);
        const unfinished = list.unfinished.filter((x) => x.id !== current);
        const cutOff = unfinished.map((x) => x.id);
        this.listError = list.error ?? '';
        this.isEmpty = !!list.all && !all.length;
        this.recordings = all
            .filter((x) => !cutOff.includes(x.id))
            .map((x) => showRecording(x, list.held.includes(x.id), this._text));
        this.space = list.all?.length
            ? spaceText(list.all, list.space, this._text)
            : '';
        this.unfinished = unfinished.map((x) => ({
            id: x.id,
            text: this.text('capture.unfinished', {
                ...recordingTime(x.started),
                end: longTime(x.saved),
            }),
        }));
    }
}
