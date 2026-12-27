import { BaseComponent } from './base-component';
import { Component, css, di, emit, html } from 'fudgel';
import { ConfirmService } from '../services/confirm.service';

// A button for something that can't be undone. It asks first, and sends a
// "confirm" event after that. The attributes are IDs in the language file.
@Component('confirm-button', {
    attr: ['label', 'question', 'action'],
    prop: ['disabled'],
    style: css`
        :host {
            display: inline-block;
        }
    `,
    template: html`
        <button .disabled="disabled" @click="ask()">{{text(label)}}</button>
    `,
})
export class ConfirmButtonComponent extends BaseComponent {
    action = '';
    disabled = false;
    label = '';
    question = '';
    private readonly _confirmService = di(ConfirmService);

    async ask() {
        const isSure = await this._confirmService.ask({
            action: this.text(this.action),
            question: this.text(this.question),
            title: this.text(this.label),
        });

        if (isSure) {
            emit(this as any, 'confirm');
        }
    }
}
