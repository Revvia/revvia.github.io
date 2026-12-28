import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { PortId } from './controller/port-functions';
import { portOrder, ShownPort, showPorts } from './controller/show-fields';
import { SettingsService } from './services/settings.service';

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
                minmax(min(22.5rem, 100%), 1fr)
            );
        }

        .port {
            background-color: var(--surface);
            border: var(--table-border);
            border-radius: var(--radius);
            min-width: 0;
        }

        .unused {
            border-style: dashed;
        }

        summary {
            align-items: center;
            border-top: var(--table-border);
            display: flex;
            gap: 0.5rem;
            justify-content: space-between;
            min-height: 44px;
            padding: 0 0.5rem;
        }

        summary:hover {
            background-color: var(--hover-background-color);
        }

        p {
            margin: 0 0 0.5rem;
        }
    `,
    template: html`
        <p>⚠ {{text('ports.outputRisk')}}</p>
        <div class="ports">
            <div
                *for="port of ports track port.id"
                class="port {{port.used ? '' : 'unused'}}"
                role="group"
                aria-label="{{port.name}}"
            >
                <setting-field .field="port.function"></setting-field>
                <details
                    .open="open[port.id]"
                    @toggle="toggled(port.id, $event.target.open)"
                >
                    <summary>
                        <span
                            >{{port.changed ? '✎ ' : ''}}{{port.options}}</span
                        >
                    </summary>
                    <setting-field
                        *for="field of port.details track field.id"
                        .field="field"
                    ></setting-field>
                </details>
            </div>
        </div>
    `,
})
export class ControllerPortsComponent extends BaseComponent {
    // Changes stay in view, also when coming back to this tab.
    open: Partial<Record<PortId, boolean>> = {};
    ports: ShownPort[] = [];
    private _order: PortId[] | null = null;

    constructor() {
        super();
        this._watch(di(SettingsService).state(), ({ viewed }) => {
            if (!viewed) {
                this.ports = [];

                return;
            }

            const isFirst = !this._order;
            this._order ??= portOrder(viewed.original);
            const ports = showPorts(viewed, this._order, this._text);

            if (isFirst) {
                this.open = Object.fromEntries(
                    ports.map((x) => [x.id, x.changed])
                );
            }

            this.ports = ports;
        });
    }

    // Remembered, because showing the ports again would close it otherwise
    toggled(id: PortId, isOpen: boolean) {
        this.open = { ...this.open, [id]: isOpen };
    }
}
