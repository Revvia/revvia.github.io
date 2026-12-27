import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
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
            border-radius: 0.5rem;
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
        <p>{{text('dangerous.intro')}}</p>
        <section>
            <h2>{{text('dangerous.canId')}}</h2>
            <div class="value">{{canId}}</div>
            <div>{{text('dangerous.canIdHelp')}}</div>
        </section>
        <section>
            <h2>{{text('dangerous.remote')}}</h2>
            <div class="value">{{text('dangerous.unavailable')}}</div>
            <div>{{text('dangerous.remoteHelp')}}</div>
        </section>
        <section>
            <h2>{{text('dangerous.firmware')}}</h2>
            <div class="value">{{text('dangerous.unavailable')}}</div>
            <div>{{text('dangerous.firmwareHelp')}}</div>
        </section>
    `,
})
export class ControllerDangerousComponent extends BaseComponent {
    canId = '';

    constructor() {
        super();
        this._watch(di(SettingsService).state(), ({ viewed }) => {
            this.canId = viewed ? showCanId(viewed.current, this._text) : '';
        });
    }
}
