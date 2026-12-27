import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { SettingsService } from './services/settings.service';
import { ShownPort, showPorts } from './controller/show';

@Component('controller-ports', {
    style: css`
        :host {
            display: block;
        }

        .ports {
            display: grid;
            gap: 0.5rem;
            grid-template-columns: repeat(
                auto-fill,
                minmax(min(17rem, 100%), 1fr)
            );
        }

        .port {
            border: var(--table-border);
            border-radius: 0.5rem;
            padding: 0.5rem;
        }

        .function {
            font-weight: bold;
        }

        .original {
            font-size: 0.9em;
            overflow-wrap: anywhere;
        }

        .unused .function {
            color: var(--muted);
            font-weight: normal;
        }

        p {
            margin: 0 0 0.5rem;
        }
    `,
    template: html`
        <p class="note">{{text('ports.intro')}}</p>
        <div class="ports">
            <div
                *for="port of ports track port.name"
                class="port {{port.used ? '' : 'unused'}}"
            >
                <div class="function">{{port.name}}: {{port.label}}</div>
                <div>{{port.options}}</div>
                <div class="note original">
                    {{text('controller.original')}} {{port.original}}
                </div>
            </div>
        </div>
    `,
})
export class ControllerPortsComponent extends BaseComponent {
    ports: ShownPort[] = [];

    constructor() {
        super();
        this._watch(di(SettingsService).state(), ({ viewed }) => {
            this.ports = viewed ? showPorts(viewed.current, this._text) : [];
        });
    }
}
