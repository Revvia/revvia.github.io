import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { ConnectService, ConnectWay } from './services/connect.service';
import {
    ControllerService,
    ControllerState,
    isConnected,
} from './services/controller.service';
import { SerialMethod, SerialService } from './services/serial.service';

// The language file has "adapter.<id>" and "adapter.<id>Html" for each.
const ADAPTERS = [
    { id: 'bluetooth', image: '/votol-bluetooth-serial.png' },
    { id: 'can', image: '/votol-usb-serial-can.png' },
    { id: 'blue', image: '/votol-usb-serial-blue.png' },
    { id: 'black', image: '/votol-usb-serial-black.png' },
];

// Other sites open in another tab, because the live data is gone when this page
// is left.
const GUIDES = [
    {
        href: 'https://metacyclopedia.github.io/connect-through-usb-port/',
        label: 'connect.wiringCable',
    },
    {
        href: 'https://metacyclopedia.github.io/connect-via-bluetooth/',
        label: 'connect.wiringBluetooth',
    },
];

@Component('app-connect', {
    style: css`
        :host {
            display: block;
            padding: 0.5rem;
        }

        .ways {
            display: grid;
            gap: 0.5rem;
            grid-template-columns: repeat(
                auto-fit,
                minmax(min(16rem, 100%), 1fr)
            );
            margin: 0.75rem 0;
        }

        .ways button {
            font-size: 1.2em;
            min-height: 60px;
            width: 100%;
        }

        .state {
            font-size: 1.3em;
            font-weight: bold;
            margin: 1rem 0 0;
        }

        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin: 0.5rem 0;
        }

        summary {
            align-items: center;
            display: flex;
            font-weight: bold;
            gap: 0.5rem;
            min-height: 48px;
        }

        .adapter {
            align-items: flex-start;
            border-top: var(--table-border);
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem 1em;
            /* Some languages have very long words. */
            overflow-wrap: anywhere;
            padding: 0.5rem 0;
        }

        .adapter img {
            flex: none;
            max-width: 25%;
            object-fit: contain;
            width: 8em;
        }

        /* Below the picture with large text */
        .adapter > div {
            flex: 1 1 12rem;
            min-width: 0;
        }

        .safety {
            background-color: var(--danger-bg);
            border-inline-start: 6px solid var(--danger);
            padding: 0.25rem 0.5rem;
        }

        .guide {
            align-items: center;
            display: inline-flex;
            min-height: 44px;
        }

        h2 {
            font-size: 1em;
            margin: 0;
        }
    `,
    template: html`
        <page-title id="connect.title"></page-title>
        <page-notices page="connect"></page-notices>
        <div *if="state === 'notConnected'">
            <p>{{text('connect.general')}}</p>
            <div class="ways">
                <div>
                    <button
                        class="primary"
                        .disabled="!bluetoothSupported"
                        @click="connect('bluetooth')"
                    >
                        {{text('connect.bluetooth')}}
                    </button>
                    <div *if="!bluetoothSupported">
                        {{text('connect.bluetoothUnsupported')}}
                    </div>
                </div>
                <div>
                    <button
                        class="primary"
                        .disabled="!cable"
                        @click="connect(cable)"
                    >
                        {{text('connect.cable')}}
                    </button>
                    <div *if="!cable">{{text('connect.cableUnsupported')}}</div>
                </div>
            </div>
            <i18n-html *if="bluetoothApps" id="connect.iphoneHtml"></i18n-html>
            <p>{{text('connect.metacycle')}}</p>
            <div *if="otherCable">
                <p>{{text('connect.otherCableHelp')}}</p>
                <button @click="connect(otherCable)">
                    {{text('connect.otherCable')}}
                </button>
            </div>
        </div>
        <div *if="state !== 'notConnected'">
            <p class="state">{{text('state.' + state)}}</p>
            <p *if="waiting">{{text('connect.choose')}}</p>
            <div class="buttons">
                <a *if="connected" class="button" href="/controller"
                    >{{text('connect.show')}}</a
                >
                <button .disabled="state === 'writing'" @click="cancel()">
                    {{text(connected ? 'action.disconnect' : 'action.cancel')}}
                </button>
            </div>
        </div>
        <details>
            <summary>{{text('connect.wiring')}}</summary>
            <p>{{text('connect.wiringHelp')}}</p>
            <p class="safety">⚠ {{text('connect.wiringSafety')}}</p>
            <h2>{{text('connect.wiringTitle')}}</h2>
            <p>{{text('connect.wiringMetacycle')}}</p>
            <ul>
                <li *for="guide of guides">
                    <a
                        class="guide"
                        href="{{guide.href}}"
                        rel="noopener noreferrer"
                        target="_blank"
                        >{{text(guide.label)}}</a
                    >
                </li>
            </ul>
            <p>{{text('connect.wiringGuides')}}</p>
            <p>{{text('connect.wiringPort')}}</p>
        </details>
        <details>
            <summary>{{text('connect.which')}}</summary>
            <div *for="adapter of adapters" class="adapter">
                <img
                    src="{{adapter.image}}"
                    alt="{{text('adapter.' + adapter.id + 'Alt')}}"
                />
                <div>
                    <h2>{{text('adapter.' + adapter.id)}}</h2>
                    <i18n-html id="adapter.{{adapter.id}}Html"></i18n-html>
                </div>
            </div>
        </details>
    `,
})
export class AppConnectComponent extends BaseComponent {
    adapters = ADAPTERS;
    bluetoothApps: boolean;
    bluetoothSupported: boolean;
    cable: SerialMethod | null;
    connected = false;
    guides = GUIDES;
    otherCable: SerialMethod | null = null;
    state: ControllerState = 'notConnected';
    waiting = false;
    private readonly _connectService = di(ConnectService);

    constructor() {
        super();
        this.bluetoothApps = this._connectService.bluetoothApps;
        this.bluetoothSupported = this._connectService.bluetoothSupported;
        this.cable = di(SerialService).methods()[0] ?? null;
        this._watch(di(ControllerService).status(), ({ state }) => {
            this.connected = isConnected(state);
            this.state = state;
            this.waiting = state === 'connecting';
        });
        this._watch(this._connectService.state(), () => {
            this.otherCable = this._connectService.otherSerialMethod();
        });
    }

    cancel() {
        this._connectService.cancel();
    }

    async connect(way: ConnectWay) {
        const connected = await this._connectService.connect(way);

        // The user may have gone to another page in the meantime.
        if (connected && location.pathname === '/connect') {
            history.pushState({}, '', '/controller');
        }
    }
}
