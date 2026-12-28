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
            filter: brightness(0.7);
        }

        /* The space for the text is there before the first mark. */
        .news {
            display: grid;
            font-variant-numeric: tabular-nums;
        }

        .news > * {
            grid-area: 1 / 1;
        }

        .size {
            visibility: hidden;
        }
    `,
    template: html`
        <div *if="label" class="bar {{isWarning ? 'warning' : ''}}">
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
    icon = '';
    isWarning = false;
    // What is true now, in a few words. Empty when there is no bar.
    label = '';
    missing = '';
    news = '';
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
            this._recordingService.mark('', eventTime(event));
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

    close() {
        this._recordingService.closedCutOff = this._cutOff.map((x) => x.id);
        // This shows the bar again, or not.
        this._recordingService.clearError();
        // The button is gone.
        focusHeading();
    }

    mark(event: MouseEvent) {
        // The Enter key and the space bar have no pointer.
        this._recordingService.mark(
            '',
            event.detail ? this._pressed : eventTime(event)
        );
    }

    press(event: PointerEvent) {
        this._pressed = eventTime(event);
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
                ? this._markSet(lastSet.mark.mark, lastSet.mark.time)
                : '';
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
                        ? 'capture.announce.empty'
                        : `capture.announce.${result}`
                )
            );
        } else {
            // So that the next one is announced again
            this._announced.clear();
            this.announcement = '';
        }
    };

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
