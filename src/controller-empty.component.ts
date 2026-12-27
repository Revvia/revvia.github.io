import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { ConnectService } from './services/connect.service';
import { ControllerService } from './services/controller.service';
import { emptyText } from './controller/notices';
import { FileService } from './services/file.service';

// What a tab shows as long as there is nothing else, and what to do about it.
@Component('controller-empty', {
    style: css`
        :host {
            display: block;
        }

        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
    `,
    template: html`
        <p>{{text(message)}}</p>
        <div class="buttons">
            <a *if="offline && supported" class="button primary" href="/connect"
                >{{text('action.connect')}}</a
            >
            <button @click="open()">{{text('file.open')}}</button>
        </div>
    `,
})
export class ControllerEmptyComponent extends BaseComponent {
    message = '';
    offline = false;
    supported = di(ConnectService).supported;
    private readonly _fileService = di(FileService);

    constructor() {
        super();
        this._watch(di(ControllerService).status(), ({ state }) => {
            this.offline = state === 'notConnected';
            this.message = this.supported
                ? emptyText(state)
                : 'empty.unsupported';
        });
    }

    open() {
        this._fileService.openSettings();
    }
}
