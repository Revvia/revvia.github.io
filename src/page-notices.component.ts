import { BaseComponent } from './shared/base-component';
import { combineLatest } from 'rxjs';
import { Component, css, di, html } from 'fudgel';
import { ConnectService } from './services/connect.service';
import { ControllerService } from './services/controller.service';
import { faultName } from './controller/show';
import { HistoryService } from './services/history.service';
import { Notice, NoticeAction, NoticeId, notices } from './controller/notices';
import { SettingsService } from './services/settings.service';
import { TabService } from './services/tab.service';

// Shows what must not be missed, whichever tab is open. See notices.ts.
@Component('page-notices', {
    attr: ['page'],
    style: css`
        :host {
            display: block;
        }

        .notice {
            align-items: center;
            border-inline-start: 6px solid var(--muted);
            display: flex;
            flex-wrap: wrap;
            gap: 0 0.5rem;
            padding: 0.125rem 0.25rem 0.125rem 0.5rem;
        }

        .info {
            background-color: var(--info-bg);
        }

        .warning {
            background-color: var(--warning-bg);
            border-inline-start-color: var(--warning);
        }

        .error {
            background-color: var(--danger-bg);
            border-inline-start-color: var(--danger);
        }

        .text {
            flex: 1 1 10rem;
            min-width: 0;
            overflow-wrap: anywhere;
            padding: 0.25rem 0;
        }

        .close {
            background: none;
            border-color: transparent;
            padding: 0;
        }
    `,
    template: html`
        <div
            *for="notice of notices track notice.id"
            class="notice {{notice.level}}"
            role="{{notice.level === 'info' ? 'status' : 'alert'}}"
        >
            <span class="text">{{notice.text}}</span>
            <button *if="notice.action" @click="act(notice.action)">
                {{text('action.' + notice.action)}}
            </button>
            <button
                *if="notice.closable"
                class="close"
                aria-label="{{text('action.close')}}"
                @click="close(notice.id)"
            >
                ✕
            </button>
        </div>
    `,
})
export class PageNoticesComponent extends BaseComponent {
    notices: Notice[] = [];
    // "connect" is the page for connecting, which shows no settings.
    page = '';
    private readonly _connectService = di(ConnectService);
    private readonly _controllerService = di(ControllerService);
    private readonly _settingsService = di(SettingsService);
    private readonly _tabService = di(TabService);

    onInit() {
        this._watch(
            combineLatest([
                this._connectService.state(),
                di(HistoryService).activeFaults(),
                this._settingsService.state(),
                this._controllerService.status(),
                this._tabService.selected(),
            ]),
            ([
                { cancelled, error, waiting, way },
                faults,
                settings,
                status,
                tab,
            ]) => {
                this.notices = notices(
                    {
                        bluetooth: way === 'bluetooth',
                        canReconnect: !!way,
                        cancelled,
                        closing: waiting,
                        connectError: error,
                        faults: faults.map((bit) => faultName(bit, this._text)),
                        settings,
                        showsSettings: this.page !== 'connect',
                        status,
                        tab,
                    },
                    this._text
                );
            }
        );
    }

    act(action: NoticeAction) {
        const actions: Record<NoticeAction, () => void> = {
            cancel: () => this._connectService.cancel(),
            closeFile: () => this._settingsService.closeFile(),
            connect: () => history.pushState({}, '', '/connect'),
            reconnect: () => this._connectService.reconnect(),
            showFaults: () => this._tabService.select('dashboard'),
            showVehicle: () => this._settingsService.showVehicle(),
            tryAgain: () => this._controllerService.read(),
        };
        actions[action]();
    }

    close(id: NoticeId) {
        if (id === 'error') {
            this._controllerService.clearError();
        } else if (id === 'edits') {
            this._settingsService.clearEditsNews();
        } else if (id === 'keptEdits') {
            this._settingsService.clearKeptEdits();
        } else if (id === 'fileError') {
            this._settingsService.clearFileError();
        } else {
            this._connectService.clear();
        }
    }
}
