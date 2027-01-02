import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import {
    ControllerService,
    isConnected,
    isFree,
} from './services/controller.service';
import { RestartService } from './services/restart.service';
import { SettingsService } from './services/settings.service';
import { showCanId } from './controller/show';

@Component('controller-dangerous', {
    style: css`
        :host {
            display: block;
            max-width: 40rem;
        }

        section {
            border: 2px solid var(--danger);
            border-radius: var(--radius);
            margin-bottom: 1rem;
            padding: 0.5rem;
        }

        h2 {
            font-size: 1.1em;
            margin: 0;
        }

        .value {
            font-weight: bold;
        }
    `,
    template: html`
        <p>⚠ {{text('dangerous.intro')}}</p>
        <section>
            <h2>{{text('dangerous.canId')}}</h2>
            <div class="value">{{canId}}</div>
            <div>{{text('dangerous.canIdHelp')}}</div>
        </section>
        <section *if="connected">
            <h2>{{text('dangerous.restart')}}</h2>
            <div>{{text('dangerous.restartHelp')}}</div>
            <button .disabled="!canRestart" @click="restart()">
                {{text('write.button.restart')}}
            </button>
        </section>
        <section>
            <h2>{{text('dangerous.remote')}}</h2>
            <a class="button" href="/remote">{{text('remote.open')}}</a>
        </section>
        <section>
            <h2>{{text('dangerous.firmware')}}</h2>
            <a class="button" href="/firmware">{{text('firmware.open')}}</a>
        </section>
    `,
})
export class ControllerDangerousComponent extends BaseComponent {
    canId = '';
    canRestart = false;
    connected = false;
    private readonly _restartService = di(RestartService);

    constructor() {
        super();
        this._watch(di(ControllerService).status(), ({ state }) => {
            this.canRestart = isFree(state);
            this.connected = isConnected(state);
        });
        this._watch(di(SettingsService).state(), ({ viewed }) => {
            this.canId = viewed ? showCanId(viewed.current, this._text) : '';
        });
    }

    restart() {
        this._restartService.restartController();
    }
}
