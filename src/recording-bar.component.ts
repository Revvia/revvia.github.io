import { longTime } from './i18n/format';
import { BaseComponent } from './shared/base-component';
import { combineLatest } from 'rxjs';
import { Component, css, di, html } from 'fudgel';
import { focusHeading } from './shared/focus-heading';
import { WIDE_MARK, WIDE_TIME } from './mark-label.component';
import { passedTime } from './controller/time-text';
import {
    isActive,
    RecordingService,
    RecordingState,
    ScriptState,
} from './services/recording.service';
import { isUsb, RecordingInfo, recordingWarnings } from './recording/recording';
import { steadyNow } from './controller/clock';

// When it happened, also when the browser was too busy to tell this right away
const eventTime = ({ timeStamp }: Event) =>
    steadyNow() - Math.max(0, Math.round(performance.now() - timeStamp));

const CAPTURE_PATH = '/capture';
// Before the same thing is announced again
const REPEAT_TIME = 60000;

// Below every page while recording, so that a mark can always be set. It also
// says what is wrong, and stays after a recording ended because of a problem.
@Component('recording-bar', {
    style: css`
        :host {
            display: block;
            flex: none;
        }

        .bar {
            align-items: center;
            background-color: var(--info-bg);
            border-top: 2px solid var(--link-color);
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem 0.5rem;
            padding: 0.25rem 0.5rem;
        }

        .text {
            /* With large text, the button goes below instead of cutting words. */
            flex: 999 1 8.5rem;
            line-height: 1.25;
            min-width: 0;
            overflow-wrap: anywhere;
        }

        .state {
            align-items: center;
            color: var(--fg-color);
            display: flex;
            flex-wrap: wrap;
            font-weight: bold;
            gap: 0 0.5rem;
            min-height: 44px;
        }

        .dot {
            color: var(--danger);
        }

        .warning {
            background-color: var(--warning-bg);
            border-top-color: var(--warning);
        }

        .warning .dot {
            color: var(--fg-color);
        }

        .show {
            text-decoration: underline;
        }

        .mark {
            flex: 1 1 50%;
            font-size: 1.3em;
            line-height: 1.2;
            min-height: 72px;
            /* For mark-label */
            position: relative;
            /* A second tap isn't for zooming. */
            touch-action: manipulation;
        }

        .mark:active {
            /* No filter: the edge in mark-label would only be as large as this. */
            background-color: color-mix(in srgb, var(--primary-bg), black 30%);
        }

        /* The space for the text is there before the first mark. */
        .news {
            display: grid;
            font-variant-numeric: tabular-nums;
        }

        /* What to do next. It is read from a distance. */
        .line {
            flex: 1 1 100%;
            font-size: min(1.6em, 9vw);
            font-weight: bold;
            line-height: 1.2;
            /* A very long one scrolls, so that the button stays in view. */
            max-height: 30vh;
            overflow-wrap: anywhere;
            overflow-y: auto;
        }

        .place {
            color: var(--muted);
            font-size: 0.6em;
            font-variant-numeric: tabular-nums;
        }

        .steps {
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem;
        }

        .news > * {
            grid-area: 1 / 1;
        }

        .size {
            visibility: hidden;
        }

        /* A phone on its side */
        @media (max-height: 500px) and (orientation: landscape) {
            .line {
                font-size: 1.3em;
            }

            .text {
                align-items: center;
                display: flex;
                flex-wrap: wrap;
                gap: 0 0.75rem;
            }

            /* Next to the buttons there is no space for it. */
            .news {
                order: 1;
            }
        }
    `,
    template: html`
        <div *if="label" class="bar {{isWarning ? 'warning' : ''}}">
            <div *if="hasScript" class="line" role="status">
                <span class="place">{{place}}</span> {{line}}
            </div>
            <div class="text">
                <a class="state" href="/capture"
                    ><span
                        ><span class="dot" aria-hidden="true">{{icon}}</span>
                        {{label}}</span
                    ><span *if="time">{{time}}</span
                    ><span *if="missing">⚠ {{missing}}</span
                    ><span *if="canClose" class="show"
                        >{{text('capture.bar.show')}}</span
                    ></a
                >
                <div class="news">
                    <span *if="active" class="size" aria-hidden="true"
                        >{{wideNews}}</span
                    >
                    <div role="status">{{news}}</div>
                </div>
                <div *if="hasScript" class="steps">
                    <button .disabled="!canGoBack" @click="back()">
                        {{text('capture.back')}}
                    </button>
                    <button *if="canSkip" @click="skip()">
                        {{text('capture.skip')}}
                    </button>
                    <button *if="!canSkip" @click="restart()">
                        {{text('capture.scriptAgain')}}
                    </button>
                </div>
            </div>
            <button
                *if="active"
                class="primary mark"
                aria-keyshortcuts="Alt+M"
                @pointerdown="press($event)"
                @click="mark($event)"
            >
                <mark-label
                    .label="text('capture.mark')"
                    .hint="text('capture.markKey')"
                ></mark-label>
            </button>
            <button *if="canClose" @click="close()">
                {{text('action.close')}}
            </button>
        </div>
        <div class="visually-hidden" role="status">{{announcement}}</div>
    `,
})
export class RecordingBarComponent extends BaseComponent {
    // Marks can be set.
    active = false;
    // For screen readers. Not everything that the bar shows, because that can
    // change every few seconds.
    announcement = '';
    canClose = false;
    canGoBack = false;
    canSkip = false;
    hasScript = false;
    icon = '';
    isWarning = false;
    // What is true now, in a few words. Empty when there is no bar.
    label = '';
    // What to do for the next mark
    line = '';
    missing = '';
    news = '';
    // Such as "3 / 12"
    place = '';
    time = '';
    // As wide as "news" gets
    wideNews = this._markSet(WIDE_MARK, WIDE_TIME);
    // When each text was announced
    private _announced = new Map<string, number>();
    private _cutOff: RecordingInfo[] = [];
    private readonly _keyListener = (event: KeyboardEvent) => {
        if (
            this.active &&
            event.altKey &&
            !event.ctrlKey &&
            !event.metaKey &&
            event.code === 'KeyM' &&
            !event.repeat
        ) {
            event.preventDefault();
            this._recordingService.markNext(eventTime(event));
        }
    };
    // When the finger or mouse button went down. The click comes when it goes up.
    private _pressed = 0;
    private readonly _recordingService = di(RecordingService);

    constructor() {
        super();
        this._watch(
            combineLatest([
                this._recordingService.state(),
                this._recordingService.list(),
            ]),
            ([state, { unfinished }]) => {
                // Not while recording: the list can be older than its start.
                this._cutOff = isActive(state) ? [] : unfinished;
                this._show();
            }
        );
        // One can be left from before the page was closed or crashed.
        this._recordingService.refresh();
        document.addEventListener('keydown', this._keyListener);
        document.body.addEventListener('routeChange', this._show);
    }

    override onDestroy() {
        super.onDestroy();
        document.removeEventListener('keydown', this._keyListener);
        document.body.removeEventListener('routeChange', this._show);
    }

    back() {
        this._recordingService.scriptBack();
    }

    close() {
        this._recordingService.closedCutOff = this._cutOff.map((x) => x.id);
        // This shows the bar again, or not.
        this._recordingService.clearError();
        // The button is gone.
        focusHeading();
    }

    mark(event: MouseEvent) {
        // The Enter key and the space bar have no pointer.
        this._recordingService.markNext(
            event.detail ? this._pressed : eventTime(event)
        );
    }

    press(event: PointerEvent) {
        this._pressed = eventTime(event);
    }

    // The same script
    restart() {
        const { id } = this._recordingService.snapshot().script;
        this._recordingService.chooseScript(id);
    }

    skip() {
        this._recordingService.scriptSkip();
    }

    // Says it once, and again after a while. A bus with a message now and then
    // would make it talk all the time otherwise.
    // What isn't true any more goes away in silence.
    private _announce(text: string) {
        const time = steadyNow();
        const last = this._announced.get(text) ?? -Infinity;
        // Each time that the adapter is gone counts, and whoever heard that wants to
        // know that it is back.
        const isConnection = [text, this.announcement].includes(
            this.text('capture.bar.disconnected')
        );

        if (text === this.announcement) {
            return;
        }

        if (isConnection || time - last >= REPEAT_TIME) {
            this._announced.set(text, time);
            this.announcement = text;
        } else {
            this.announcement = '';
        }
    }

    // What is wrong right now
    private _problem(state: RecordingState) {
        if (state.interrupted) {
            return 'disconnected';
        }

        if (state.busErrors) {
            return 'errors';
        }

        if (state.quiet) {
            // Then the adapter can disturb the bus.
            return state.info?.confirmsFrames && !state.info.frames
                ? 'wrongSpeed'
                : 'quiet';
        }

        return state.lowSpace ? 'space' : null;
    }

    private readonly _show = () => {
        const state = this._recordingService.snapshot();
        const { failed, info, lastSet, phase, result } = state;
        this.active = phase === 'recording';
        this.news =
            this.active && lastSet
                ? this._markSet(lastSet.mark, lastSet.time)
                : '';
        this._showScript(state.script);
        const problem = this.active ? this._problem(state) : null;
        const isRunning = this.active || (phase === 'stopping' && !!info);
        this.time =
            isRunning && info ? passedTime(steadyNow() - info.started) : '';
        this.missing = isRunning && info && !problem ? this._missing(info) : '';
        const { closedCutOff } = this._recordingService;
        const cutOff = this._cutOff.filter((x) => !closedCutOff.includes(x.id));
        let id = '';

        if (this.active) {
            id = problem ?? 'recording';
        } else if (isRunning) {
            id = 'stopping';
        } else if (phase === 'idle' && location.pathname !== CAPTURE_PATH) {
            // The page itself says more about these.
            if (failed) {
                id = failed === 'start' ? 'notStarted' : 'ended';
            } else if (cutOff.length) {
                id = cutOff.some(isUsb) ? 'cutOffUsb' : 'cutOff';
            }
        }

        this.canClose = !!id && !isRunning;
        this.isWarning = !!id && !['recording', 'stopping'].includes(id);
        this.icon = this.isWarning ? '⚠' : '●';
        this.label = id && this.text(`capture.bar.${id}`);

        if (this.label) {
            this._announce(
                this.missing ? `${this.label}. ${this.missing}` : this.label
            );
        } else if (phase === 'idle' && result) {
            const isEmpty = result === 'stored' && !info?.frames;
            this._announce(
                this.text(
                    isEmpty
                        ? 'capture.result.empty'
                        : `capture.announce.${result}`
                )
            );
        } else {
            // So that the next one is announced again
            this._announced.clear();
            this.announcement = '';
        }
    };

    private _showScript({ lines, marks, next }: ScriptState) {
        const line = lines[next];
        this.canGoBack = marks.length > 0;
        this.canSkip = !!line;
        this.hasScript = this.active && lines.length > 0;
        this.place = line ? `${next + 1} / ${lines.length}` : '';
        this.line = !line
            ? this.text('capture.scriptDone')
            : 'text' in line
              ? line.text
              : this.text(`capture.line.${line.id}`);
    }

    private _markSet(mark: number, time: Date | number) {
        return this.text('capture.markSet', { mark, time: longTime(time) });
    }

    private _missing(info: RecordingInfo) {
        const isCertain = info.lost > 0 || info.lostUnknown > 0;

        if (!recordingWarnings(info).length) {
            return '';
        }

        return this.text(isCertain ? 'capture.bar.lost' : 'capture.bar.maybe');
    }
}
