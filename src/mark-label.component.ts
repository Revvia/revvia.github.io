import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { longTime } from './i18n/format';
import { RecordingService } from './services/recording.service';

// Long enough for somebody who looks at the vehicle and then at the screen
const SHOWN_TIME = 2500;
// Few marks have a higher number, and few times are wider than this.
export const WIDE_MARK = 88;
export const WIDE_TIME = new Date(2026, 11, 28, 22, 58, 58);

// What is on a button for marks. After a press, it shows which mark was set,
// over the whole button. The button must have "position: relative". It always
// has the size for both, so that nothing moves under the finger.
@Component('mark-label', {
    prop: ['hint', 'label'],
    style: css`
        :host {
            display: grid;
            line-height: 1.2;
            min-width: 0;
            overflow-wrap: anywhere;
            /* The press belongs to the button. There is no click when it starts
               on something that is gone before the finger goes up. */
            pointer-events: none;
        }

        .label,
        .size,
        .set {
            align-content: center;
            display: grid;
            grid-area: 1 / 1;
            justify-items: center;
            text-align: center;
        }

        .size {
            visibility: hidden;
        }

        /* Also over the border of the button */
        .set {
            background-color: var(--ok-bg);
            border: 3px solid var(--fg-color);
            border-radius: 0.5rem;
            color: var(--fg-color);
            inset: -1px;
            position: absolute;
        }

        /* Around the whole page, to see it from a distance. It doesn't blink. */
        .edge {
            border: 10px solid light-dark(#1b8a2a, #4cd964);
            inset: 0;
            position: fixed;
            z-index: 30;
        }

        .time {
            font-size: 0.8em;
            font-variant-numeric: tabular-nums;
        }

        .key {
            display: none;
            font-size: 0.7em;
            font-weight: normal;
        }

        /* A phone on its side has no space for it. */
        @media (hover: hover) and (min-height: 501px) {
            .key {
                display: block;
            }
        }

        /* Each mark has a new element, so this starts again. */
        @media (prefers-reduced-motion: no-preference) {
            .set {
                animation: markSet 500ms ease-out;
            }
        }

        @keyframes markSet {
            from {
                background-color: var(--bg-color);
                transform: scale(0.9);
            }
        }
    `,
    template: html`
        <span class="label"
            ><span>{{label}}</span
            ><span *if="hint" class="key" aria-hidden="true"
                >{{hint}}</span
            ></span
        >
        <span class="size" aria-hidden="true"
            ><span>✓ {{text('capture.markTitle', {mark: wideMark})}}</span
            ><span class="time">{{wideTime}}</span></span
        >
        <span *for="mark of shown track mark.id" class="set" aria-hidden="true"
            ><span>✓ {{text('capture.markTitle', {mark: mark.id})}}</span
            ><span class="time">{{mark.time}}</span></span
        >
        <span *if="shown.length" class="edge" aria-hidden="true"></span>
    `,
})
export class MarkLabelComponent extends BaseComponent {
    hint = '';
    label = '';
    // The new mark, or nothing. The recording bar tells screen readers.
    shown: { id: number; time: string }[] = [];
    wideMark = WIDE_MARK;
    wideTime = longTime(WIDE_TIME);
    private readonly _recordingService = di(RecordingService);
    // An older one isn't shown again, such as after changing the language.
    private _last = this._recordingService.snapshot().lastSet;
    private _timer: ReturnType<typeof setTimeout> | undefined;

    constructor() {
        super();
        this._watch(this._recordingService.state(), ({ lastSet }) => {
            if (lastSet === this._last) {
                return;
            }

            this._last = lastSet;
            clearTimeout(this._timer);
            this.shown = [];

            if (lastSet) {
                const { mark, time } = lastSet;
                this.shown = [{ id: mark, time: longTime(time) }];
                this._timer = setTimeout(() => (this.shown = []), SHOWN_TIME);
            }
        });
    }

    override onDestroy() {
        super.onDestroy();
        clearTimeout(this._timer);
    }
}
