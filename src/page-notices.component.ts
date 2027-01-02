import { BaseComponent } from './shared/base-component';
import { BluetoothService } from './services/bluetooth.service';
import { combineLatest } from 'rxjs';
import { Component, css, di, html } from 'fudgel';
import { ConnectService } from './services/connect.service';
import { ControllerService } from './services/controller.service';
import { EditService } from './services/edit.service';
import { faultName } from './controller/show';
import { HistoryService } from './services/history.service';
import { Notice, NoticeAction, NoticeId, notices } from './controller/notices';
import { RestartService } from './services/restart.service';
import { SettingsService } from './services/settings.service';
import { TabService } from './services/tab.service';
import { WriteService } from './services/write.service';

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
            <button *if="notice.other" @click="act(notice.other)">
                {{text('action.' + notice.other)}}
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
    // "connect" is the page for connecting, which shows no settings. "ride" only
    // has what makes riding dangerous. "write" says by itself what happened to a
    // write. "remote" is the page for remote control, which says by itself what is
    // wrong, and so do "firmware" and "unlock".
    page = '';
    private readonly _bluetoothService = di(BluetoothService);
    private readonly _connectService = di(ConnectService);
    private readonly _controllerService = di(ControllerService);
    private readonly _editService = di(EditService);
    private readonly _restartService = di(RestartService);
    private readonly _settingsService = di(SettingsService);
    private readonly _tabService = di(TabService);
    private readonly _writeService = di(WriteService);

    onInit() {
        this._watch(
            combineLatest([
                this._connectService.state(),
                di(HistoryService).activeFaults(),
                this._settingsService.state(),
                this._controllerService.status(),
                this._tabService.selected(),
                this._writeService.state(),
                this._bluetoothService.hint(),
                this._restartService.error(),
            ]),
            ([
                { cancelled, error, waiting, way },
                faults,
                settings,
                status,
                tab,
                { phase, task, unreadable },
                bridge,
                restartError,
            ]) => {
                const all = notices(
                    {
                        bluetooth:
                            way === 'bluetooth' &&
                            !this._bluetoothService.isBridge,
                        bridge,
                        isBridge: this._bluetoothService.isBridge,
                        canReconnect: !!way,
                        canRestartAdapter:
                            this.page !== 'connect' &&
                            this._restartService.hasAdapter,
                        cancelled,
                        closing: waiting,
                        connectError: error,
                        faults: faults.map((bit) => faultName(bit, this._text)),
                        restartError,
                        settings,
                        showsLocked:
                            this.page === 'write' ||
                            (this.page === '' && tab !== 'dashboard'),
                        showsSettings: this.page === '',
                        status,
                        tab,
                        write:
                            this.page === 'write'
                                ? null
                                : phase === 'idle' || phase === 'comparing'
                                  ? // A known problem is more urgent.
                                    task === 'problem' || !unreadable
                                      ? task
                                      : 'unreadable'
                                  : 'running',
                    },
                    this._text
                );
                const isDangerous =
                    !!task && ['learning', 'memory', 'problem'].includes(task);
                const isUrgent = ({ id }: Notice) =>
                    id !== 'faults' && (id !== 'write' || isDangerous);
                const isShown = (notice: Notice) => {
                    switch (this.page) {
                        case 'ride':
                            return (
                                notice.id === 'bridge' ||
                                (notice.id === 'write' && isDangerous)
                            );
                        case 'remote':
                        case 'unlock':
                            return isUrgent(notice);
                        // These two say more about silence.
                        case 'firmware':
                            return notice.id !== 'noAnswer' && isUrgent(notice);
                        // This one also says why it didn't restart.
                        case 'write':
                            return !['noAnswer', 'restart'].includes(notice.id);
                        default:
                            return true;
                    }
                };
                this.notices = all.filter(isShown);
            }
        );
    }

    act(action: NoticeAction) {
        const actions: Record<NoticeAction, () => void> = {
            cancel: () => this._connectService.cancel(),
            closeFile: () => this._settingsService.closeFile(),
            connect: () => history.pushState({}, '', '/connect'),
            moveChannel: () => {
                this._editService.selectUsualChannel(
                    this._writeService.source().had
                );
                history.pushState({}, '', '/write');
            },
            reconnect: () => this._connectService.reconnect(),
            restartAdapter: () => this._restartService.restartAdapter(),
            showFaults: () => this._tabService.select('dashboard'),
            showUnlock: () => history.pushState({}, '', '/unlock'),
            showWrite: () => history.pushState({}, '', '/write'),
            showVehicle: () => this._settingsService.showVehicle(),
            tryAgain: () => this._controllerService.search(),
        };
        actions[action]();
    }

    close(id: NoticeId) {
        if (id === 'error') {
            this._controllerService.clearError();
        } else if (id === 'restart') {
            this._restartService.clearError();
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
