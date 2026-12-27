import { Component, css, di, html } from 'fudgel';
import { ControllerService } from './services/controller.service';
import { I18nService } from './i18n/i18n.service';
import { readPorts } from './controller/ports';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component('controller-dangerous', {
    style: css`
        :host {
            display: block;
        }

        section {
            border: 2px solid #dc3c3d;
            border-radius: 0.5em;
            margin-bottom: 1em;
            max-width: 40em;
            padding: 0.5em;
        }

        h3 {
            margin: 0;
        }

        .value {
            font-weight: bold;
        }
    `,
    template: html`
        <p>{{text('dangerous.intro')}}</p>
        <section>
            <h3>{{text('dangerous.canId')}}</h3>
            <div class="value">{{canId}}</div>
            <div>{{text('dangerous.canIdHelp')}}</div>
        </section>
        <section>
            <h3>{{text('dangerous.remote')}}</h3>
            <div class="value">{{text('dangerous.unavailable')}}</div>
            <div>{{text('dangerous.remoteHelp')}}</div>
        </section>
        <section>
            <h3>{{text('dangerous.firmware')}}</h3>
            <div class="value">{{text('dangerous.unavailable')}}</div>
            <div>{{text('dangerous.firmwareHelp')}}</div>
        </section>
    `,
})
export class ControllerDangerousComponent {
    canId = '';
    private readonly _controllerService = di(ControllerService);
    private readonly _i18nService = di(I18nService);
    private readonly _terminationSubject = new Subject<void>();

    constructor() {
        const settings = this._controllerService.settings();
        settings
            .getObservable()
            .pipe(takeUntil(this._terminationSubject))
            .subscribe((state) => {
                const selecting = state
                    ? readPorts((field) => settings.getField(field)).filter(
                          (port) => port.channel
                      )
                    : [];
                this.canId = !state
                    ? ''
                    : selecting
                          .map(
                              (port) =>
                                  `${port.channel}: ${this.text('dangerous.canIdPort')} ${port.name}`
                          )
                          .join(', ') || this.text('dangerous.canIdNone');
            });
    }

    onDestroy() {
        this._terminationSubject.next();
        this._terminationSubject.complete();
    }

    text(id: string) {
        return this._i18nService.get(id);
    }
}
