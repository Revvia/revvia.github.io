import { Component, di, html } from 'fudgel';
import { I18nService } from './i18n.service';

@Component('i18n-label', {
    attr: ['id'],
    template: html`{{value}}`,
})
export class I18nLabelComponent {
    private _i18nService = di(I18nService);
    id: string = '';
    value: string = '';

    onChange() {
        this.value = this._i18nService.get(this.id);
    }
}
