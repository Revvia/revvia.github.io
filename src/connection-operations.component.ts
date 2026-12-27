import { component, css, di, html } from 'fudgel';
import { ControllerService } from './services/controller.service';
import { I18nService } from './i18n/i18n.service';

component('connection-operations', {
    style: css`
    `,
    template: html`
        <button
            @click="close()"
        >
            {{label}}
        </button>
    `,
}, class {
    label = di(I18nService).get('controller.disconnect');
    private _controllerService = di(ControllerService);

    close() {
        this._controllerService.disconnect();
    }
});
