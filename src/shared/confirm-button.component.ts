import { BaseComponent } from './base-component';
import { Component, css, emit, html } from 'fudgel';

// A button for something that can't be undone. It asks first, and sends a
// "confirm" event after that. The attributes are IDs in the language file.
@Component('confirm-button', {
    attr: ['label', 'question', 'action'],
    prop: ['disabled'],
    style: css`
        :host {
            display: inline-block;
        }

        dialog {
            background-color: var(--surface);
            border: 1px solid var(--button-border);
            border-radius: 0.5rem;
            box-sizing: border-box;
            color: var(--fg-color);
            max-width: min(30rem, calc(100vw - 1rem));
            padding: 1rem;
        }

        dialog::backdrop {
            background-color: #000000a0;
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
        <button .disabled="disabled" @click="ask()">{{text(label)}}</button>
        <dialog #ref="dialog" aria-label="{{text(label)}}">
            <p>{{text(question)}}</p>
            <div class="buttons">
                <button autofocus @click="close()">
                    {{text('action.keep')}}
                </button>
                <button class="danger" @click="confirm()">
                    {{text(action)}}
                </button>
            </div>
        </dialog>
    `,
})
export class ConfirmButtonComponent extends BaseComponent {
    action = '';
    dialog: HTMLDialogElement | null = null;
    disabled = false;
    label = '';
    question = '';

    ask() {
        this.dialog?.showModal();
    }

    close() {
        this.dialog?.close();
    }

    confirm() {
        this.close();
        emit(this as any, 'confirm');
    }
}
