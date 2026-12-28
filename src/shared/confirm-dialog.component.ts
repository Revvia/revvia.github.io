import { BaseComponent } from './base-component';
import { Component, css, emit, html } from 'fudgel';
import type { Answer, Question } from '../services/confirm.service';

// Nobody can read a question faster than this. It is long enough for the rest
// of a double tap, and for what was typed before the question was seen.
const MIN_READING_TIME = 700;

// Keys that somebody uses who thinks that this is still the form. The Tab and
// Enter keys and the space bar are for the buttons.
const isTyping = ({ altKey, ctrlKey, key, metaKey }: KeyboardEvent) =>
    !altKey &&
    !ctrlKey &&
    !metaKey &&
    ((key.length === 1 && key !== ' ') ||
        /^(Arrow|Backspace|Delete|Page|Home|End|Process|Unidentified)/.test(
            key
        ));

// A question that is open as soon as this is on the page. Sends an "answer"
// event with an Answer. Use ConfirmService to ask something.
@Component('confirm-dialog', {
    prop: ['question'],
    style: css`
        dialog {
            background-color: var(--surface);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
            box-sizing: border-box;
            color: var(--fg-color);
            max-width: min(30rem, calc(100vw - 1rem));
            overflow-wrap: anywhere;
            padding: 1rem;
        }

        dialog::backdrop {
            background-color: #000000a0;
        }

        h2 {
            font-size: 1.1em;
            margin: 0 0 0.5rem;
        }

        /* It would look like something to type in. */
        h2:focus-visible {
            outline: none;
        }

        p {
            margin: 0 0 1rem;
        }

        .warning {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            padding: 0.25rem 0.5rem;
        }

        .question {
            white-space: pre-line;
        }

        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            justify-content: flex-end;
        }
    `,
    template: html`
        <dialog
            #ref="dialog"
            aria-labelledby="confirm-title"
            aria-describedby="confirm-warning confirm-details confirm-question confirm-note confirm-wait"
            @cancel.prevent="cancel()"
            @close="cancel()"
            @keydown="key($event)"
        >
            <h2 #ref="heading" id="confirm-title" tabindex="-1" autofocus>
                {{question.title}}
            </h2>
            <p *if="question.warning" id="confirm-warning" class="warning">
                {{question.warning}}
            </p>
            <p *if="question.details" id="confirm-details">
                <b>{{question.details}}</b>
            </p>
            <p id="confirm-question" class="question">{{question.question}}</p>
            <p *if="question.note" id="confirm-note">{{question.note}}</p>
            <p *if="question.link">
                <a
                    href="{{question.link.url}}"
                    rel="noopener noreferrer"
                    target="_blank"
                    >{{question.link.text}}</a
                >
            </p>
            <div *if="question.wait">
                <p id="confirm-wait" class="visually-hidden">
                    {{text('confirm.wait', {count: question.wait})}}
                </p>
                <!-- It changes every second, so it isn't read out. -->
                <p aria-hidden="true">
                    {{text(left ? 'confirm.left' : 'confirm.ready', {count:
                    left})}}
                </p>
                <div class="visually-hidden" role="status">
                    {{left ? '' : text('confirm.ready')}}
                </div>
            </div>
            <div class="buttons">
                <button #ref="keep" @click="cancel()">
                    {{question.cancel || text('action.keep')}}
                </button>
                <button *if="question.other" @click="confirm('other')">
                    {{question.other}}
                </button>
                <button class="danger" .disabled="left > 0" @click="confirm()">
                    {{question.action}}
                </button>
            </div>
        </dialog>
    `,
})
export class ConfirmDialogComponent extends BaseComponent {
    dialog: HTMLDialogElement | null = null;
    heading: HTMLElement | null = null;
    keep: HTMLElement | null = null;
    // Seconds until the button can be used
    left = 0;
    question: Question = { action: '', question: '', title: '' };
    private _isAnswered = false;
    private _shownAt = 0;
    private _timer: ReturnType<typeof setInterval> | undefined;

    // The title gets the focus, where the Enter key does nothing. So somebody
    // who types on without looking doesn't answer anything.
    onViewInit() {
        this._shownAt = performance.now();
        this._count();
        this.dialog?.showModal();

        if (this.left) {
            this._timer = setInterval(() => this._count(), 200);
            // The text above stays in view on a small screen.
            this.keep?.focus({ preventScroll: true });
        }
    }

    override onDestroy() {
        clearInterval(this._timer);
        super.onDestroy();
    }

    // Also the Escape key and the back button of a phone. The event "close" of
    // the browser is only for what is left, because it can come much later: it
    // waits until the page is drawn.
    cancel() {
        this._finish(false);
    }

    confirm(answer: Answer = true) {
        this._count();

        if (
            !this.left &&
            performance.now() - this._shownAt >= MIN_READING_TIME
        ) {
            this._finish(answer);
        }
    }

    // The Tab key may have moved to a button already.
    key(event: KeyboardEvent) {
        if (isTyping(event)) {
            // Arrow keys still scroll a long question.
            this.heading?.focus({ preventScroll: true });
        }
    }

    private _count() {
        const passed = (performance.now() - this._shownAt) / 1000;
        this.left = Math.max(0, Math.ceil((this.question.wait ?? 0) - passed));

        if (!this.left) {
            clearInterval(this._timer);
        }
    }

    private _finish(answer: Answer) {
        if (!this._isAnswered) {
            this._isAnswered = true;
            clearInterval(this._timer);
            // This gives back the focus.
            this.dialog?.close();
            emit(this as any, 'answer', answer);
        }
    }
}
