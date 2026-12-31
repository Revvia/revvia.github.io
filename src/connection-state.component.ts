import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import {
    ControllerService,
    ControllerState,
} from './services/controller.service';
import { HistoryService } from './services/history.service';
import { TabService } from './services/tab.service';

// Not only a color, for people who can't see the difference
const ICONS: Record<ControllerState, string> = {
    comparing: '…',
    connecting: '…',
    live: '●',
    noAnswer: '?',
    notConnected: '○',
    paused: '‖',
    reading: '…',
    reconnecting: '…',
    remote: '…',
    updating: '…',
    writing: '…',
};

// In the header of every page: if there is a fault, and what the connection
// does. It opens the page for connecting.
@Component('connection-state', {
    style: css`
        :host {
            display: flex;
            flex: none;
            max-width: 65%;
        }

        a {
            align-items: center;
            color: var(--fg-color);
            display: flex;
            gap: 0 0.35em;
            justify-content: center;
            min-height: 44px;
            min-width: 44px;
            text-decoration: none;
        }

        a:focus-visible {
            outline-offset: -3px;
        }

        .fault {
            background-color: var(--danger-strong);
            color: white;
            font-size: 1.3em;
        }

        .state {
            flex-wrap: wrap;
            /* Large text still fits, also a long word such as "Reconnecting". */
            font-size: min(1em, 6.5vw);
            font-weight: bold;
            line-height: 1.1;
            padding: 0 0.6em;
        }

        .live {
            background-color: var(--ok-bg);
        }

        .noAnswer {
            background-color: var(--warning-bg);
        }

        .connect {
            text-decoration: underline;
        }

        [role='status'] {
            display: flex;
        }
    `,
    template: html`
        <a *if="fault" class="fault" href="/controller" @click="showFaults()"
            ><span aria-hidden="true">⚠</span
            ><span class="visually-hidden">{{text('header.fault')}}</span></a
        >
        <div role="status">
            <a href="/connect" class="state {{state}}"
                ><span aria-hidden="true">{{icon}}</span
                ><span class="visually-hidden"
                    >{{text('header.connection')}}</span
                ><span>{{text('state.' + state)}}</span
                ><span *if="offline" class="connect"
                    >{{text('action.connect')}}</span
                ></a
            >
        </div>
    `,
})
export class ConnectionStateComponent extends BaseComponent {
    fault = false;
    icon = '';
    offline = true;
    state: ControllerState = 'notConnected';
    private readonly _tabService = di(TabService);

    constructor() {
        super();
        this._watch(di(ControllerService).status(), ({ state }) => {
            this.icon = ICONS[state];
            this.offline = state === 'notConnected';
            this.state = state;
        });
        this._watch(di(HistoryService).activeFaults(), (faults) => {
            this.fault = faults.length > 0;
        });
    }

    // The link does the rest.
    showFaults() {
        this._tabService.select('dashboard');
    }
}
