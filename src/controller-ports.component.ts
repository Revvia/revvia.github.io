import { Component, css, di, html } from 'fudgel';
import { ControllerService } from './services/controller.service';
import { I18nService } from './i18n/i18n.service';
import { portFunctionNames, readPorts } from './controller/ports';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component('controller-ports', {
    style: css`
        :host {
            display: block;
        }

        .ports {
            display: grid;
            gap: 0.5em;
            grid-template-columns: repeat(auto-fill, minmax(17em, 1fr));
        }

        .port {
            border: var(--table-border);
            border-radius: 0.5em;
            padding: 0.5em;
        }

        .unused {
            opacity: 0.65;
        }

        .name {
            font-weight: bold;
        }

        .function {
            font-size: 1.15em;
        }

        .original {
            font-size: 0.9em;
            overflow-wrap: anywhere;
        }
    `,
    template: html`
        <p>{{text('ports.intro')}} {{text('ports.legend')}}</p>
        <div class="ports">
            <div *for="port of ports" class="port {{port.unused ? 'unused' : ''}}">
                <div class="name">{{port.name}}</div>
                <div class="function">{{port.label}}</div>
                <div class="original">{{port.original}}</div>
                <div>
                    {{text('ports.mode')}} {{port.mode}} · {{text('ports.input')}}:
                    {{port.options}}
                </div>
            </div>
        </div>
    `,
})
export class ControllerPortsComponent {
    ports: {
        label: string;
        mode: string;
        name: string;
        options: string;
        original: string;
        unused: boolean;
    }[] = [];
    private readonly _controllerService = di(ControllerService);
    private readonly _i18nService = di(I18nService);
    private readonly _terminationSubject = new Subject<void>();

    constructor() {
        const settings = this._controllerService.settings();
        settings
            .getObservable()
            .pipe(takeUntil(this._terminationSubject))
            .subscribe((state) => {
                this.ports = state
                    ? readPorts((field) => settings.getField(field)).map(
                          (port) => {
                              const number = port.function;
                              const name = portFunctionNames[number];
                              const id = `portFunction.${number}`;
                              const label = this.text(id);
                              const options = [
                                  port.io && 'IO',
                                  port.sw && 'SW',
                                  port.la && 'LA',
                              ].filter(Boolean);

                              return {
                                  label:
                                      label === id
                                          ? name ||
                                            this.text('controller.unknownValue')
                                          : label,
                                  mode: port.mode,
                                  name: port.name,
                                  options:
                                      options.join(', ') ||
                                      this.text('ports.none'),
                                  original: `${number + 1}: ${name || 'empty_func'}`,
                                  unused: number === 0,
                              };
                          }
                      )
                    : [];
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
