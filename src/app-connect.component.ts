import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { ConnectService, ConnectWay } from './services/connect.service';
import {
    ControllerService,
    ControllerState,
    isConnected,
    isFree,
} from './services/controller.service';
import { RestartService } from './services/restart.service';
import { SerialMethod, SerialService } from './services/serial.service';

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
    `,
    template: html`
        <page-title id="connect.title"></page-title>
        <page-notices page="connect"></page-notices>
        <div *if="state === 'notConnected'">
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
            <p *if="bluetoothApps">{{text('connect.iphone')}}</p>
            <div *if="otherCable">
                <button @click="connect(otherCable)">
                    {{text('connect.otherCable')}}
                </button>
            </div>
            <adapter-link></adapter-link>
            <a class="button" href="/adapter">{{text('install.title')}}</a>
        </div>
        <div *if="state !== 'notConnected'">
            <p class="state">{{text('state.' + state)}}</p>
            <p *if="waiting">{{text('connect.choose')}}</p>
            <div class="buttons">
                <a *if="connected" class="button" href="/controller"
                    >{{text('connect.show')}}</a
                >
                <button .disabled="isBusy" @click="cancel()">
                    {{text(connected ? 'action.disconnect' : 'action.cancel')}}
                </button>
                <button
                    *if="hasRestart"
                    .disabled="!canRestart"
                    @click="restartAdapter()"
                >
                    {{text('action.restartAdapter')}}
                </button>
            </div>
        </div>
        <docs-link page="guides/connecting"></docs-link>
    `,
})
export class AppConnectComponent extends BaseComponent {
    bluetoothApps: boolean;
    bluetoothSupported: boolean;
    cable: SerialMethod | null;
    canRestart = false;
    connected = false;
    // The adapter can be restarted.
    hasRestart = false;
    // The connection must not end now.
    isBusy = false;
    otherCable: SerialMethod | null = null;
    state: ControllerState = 'notConnected';
    waiting = false;
    private readonly _connectService = di(ConnectService);
    private readonly _restartService = di(RestartService);

    constructor() {
        super();
        this.bluetoothApps = this._connectService.bluetoothApps;
        this.bluetoothSupported = this._connectService.bluetoothSupported;
        this.cable = di(SerialService).methods()[0] ?? null;
        this._watch(di(ControllerService).status(), ({ state }) => {
            this.canRestart = isFree(state);
            this.connected = isConnected(state);
            this.hasRestart = this.connected && this._restartService.hasAdapter;
            this.isBusy = state === 'updating' || state === 'writing';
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

    restartAdapter() {
        this._restartService.restartAdapter();
    }
}
