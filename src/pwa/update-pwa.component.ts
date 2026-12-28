import { Component, css, di, html } from 'fudgel';
import { ToastService } from '../services/toast.service';
import { UnsavedService } from '../services/unsaved.service';
import { UpdatePwaService } from './update-pwa.service';

@Component('update-pwa', {
    style: css`
        .update-text {
            display: flex;
            justify-content: center;
            padding: 0 0.3em;
        }

        /* Long texts and large text go below each other. */
        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            justify-content: space-around;
            margin-top: 0.25rem;
        }

        .drawer {
            width: 100%;
            flex-direction: column;
            align-items: center;
            justify-content: center;
        }
    `,
    template: html`
        <bottom-drawer #ref="drawer">
            <div class="drawer">
                <div class="update-text">
                    <i18n-label id="updatePwa.message"></i18n-label>
                </div>
                <div class="buttons">
                    <button @click="reload()">
                        <i18n-label id="updatePwa.reload"></i18n-label>
                    </button>
                    <button @click="skip()">
                        <i18n-label id="updatePwa.skip"></i18n-label>
                    </button>
                </div>
            </div>
        </bottom-drawer>
    `,
})
export class UpdatePwaComponent {
    private _toastService = di(ToastService);
    private _unsavedService = di(UnsavedService);
    private _updatePwaService = di(UpdatePwaService);
    drawer?: HTMLElement;

    onViewInit() {
        if (this.drawer) {
            (this.drawer as any).show();
        }
    }

    reload() {
        this._updatePwaService.performUpdate();
        this._callDrawer('hide');

        const { reason } = this._unsavedService;

        if (reason) {
            this._toastService.popI18n(`updatePwa.waiting.${reason}`);
        }
    }

    skip() {
        this._callDrawer('hide');
    }

    private _callDrawer(action: 'show' | 'hide') {
        if (this.drawer) {
            (this.drawer as any)[action]();
        }
    }
}
