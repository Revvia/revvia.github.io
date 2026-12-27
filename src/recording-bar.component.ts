import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { longTime, passedTime } from './controller/time-text';
import { RecordingService } from './services/recording.service';
import { recordingWarnings } from './recording/recording';
import { steadyNow } from './controller/clock';

// When it happened, also when the browser was too busy to tell this right away
const eventTime = ({ timeStamp }: Event) =>
    steadyNow() - Math.max(0, Math.round(performance.now() - timeStamp));

// Below every page while recording, so that a mark can always be set.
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
            gap: 0.5rem;
            padding: 0.25rem 0.5rem;
        }

        .text {
            flex: 1;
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

        .mark {
            flex: 0 1 50%;
            flex-direction: column;
            font-size: 1.3em;
            line-height: 1.2;
            min-height: 72px;
            /* A second tap isn't for zooming. */
            touch-action: manipulation;
        }

        .key {
            display: none;
            font-size: 0.7em;
            font-weight: normal;
        }

        @media (hover: hover) {
            .key {
                display: block;
            }
        }
    `,
    template: html`
        <div *if="active" class="bar">
            <div class="text">
                <a class="state" href="/capture"
                    ><span
                        ><span class="dot" aria-hidden="true">●</span>
                        {{text('capture.recording')}}</span
                    ><span>{{time}}</span
                    ><span *if="missing">⚠ {{text('capture.missing')}}</span></a
                >
                <div role="status">{{news}}</div>
            </div>
            <button
                class="primary mark"
                aria-keyshortcuts="Alt+M"
                @pointerdown="press($event)"
                @click="mark($event)"
            >
                {{text('capture.mark')}}
                <span class="key" aria-hidden="true"
                    >{{text('capture.markKey')}}</span
                >
            </button>
        </div>
    `,
})
export class RecordingBarComponent extends BaseComponent {
    active = false;
    missing = false;
    news = '';
    time = '';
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
            this._recordingService.state(),
            ({ info, marks, phase }) => {
                this.active = phase === 'recording';
                this.missing = !!info && recordingWarnings(info).length > 0;
                this.time = info ? passedTime(steadyNow() - info.started) : '';
                const last = marks[marks.length - 1];
                this.news = last
                    ? this.text('capture.markSet', {
                          mark: last.mark,
                          time: longTime(last.time),
                      })
                    : '';
            }
        );
        document.addEventListener('keydown', this._keyListener);
    }

    override onDestroy() {
        super.onDestroy();
        document.removeEventListener('keydown', this._keyListener);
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
}
