import { BaseComponent } from './base-component';
import { Component, css, emit, html } from 'fudgel';
import type { Question } from '../services/confirm.service';

// A question that is open as soon as this is on the page. Sends an "answer"
// event with true or false. Use ConfirmService to ask something.
@Component('confirm-dialog', {
    prop: ['question'],
    style: css`
        dialog {
            background-color: var(--surface);
            border: 1px solid var(--button-border);
            border-radius: 0.5rem;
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

        p {
            margin: 0 0 1rem;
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
            aria-describedby="confirm-details confirm-question"
            @cancel.prevent="cancel()"
            @close="cancel()"
        >
            <h2 id="confirm-title">{{question.title}}</h2>
            <p *if="question.details" id="confirm-details">
                <b>{{question.details}}</b>
            </p>
            <p id="confirm-question">{{question.question}}</p>
            <div class="buttons">
                <button autofocus @click="cancel()">
                    {{text('action.keep')}}
                </button>
                <button class="danger" @click="confirm()">
                    {{question.action}}
                </button>
            </div>
        </dialog>
    `,
})
export class ConfirmDialogComponent extends BaseComponent {
    dialog: HTMLDialogElement | null = null;
    question: Question = { action: '', question: '', title: '' };
    private _isAnswered = false;

    onViewInit() {
        this.dialog?.showModal();
    }

    // Also the Escape key and the back button of a phone. The event "close" of
    // the browser is only for what is left, because it can come much later: it
    // waits until the page is drawn.
    cancel() {
        this._finish(false);
    }

    confirm() {
        this._finish(true);
    }

    private _finish(answer: boolean) {
        if (!this._isAnswered) {
            this._isAnswered = true;
            // This gives back the focus.
            this.dialog?.close();
            emit(this as any, 'answer', answer);
        }
    }
}
