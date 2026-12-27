import { Component, css, di, html } from 'fudgel';
import { InstallPwaService } from './install-pwa.service';

@Component('install-pwa', {
    style: css`
        .icon {
            display: block;
            width: 3em;
            height: 3em;
        }

        .install-text {
            padding: 0 0.3em;
        }

        .space {
            flex-grow: 1;
        }
    `,
    template: html`
        <bottom-drawer #ref="drawer">
            <img class="icon" src="/pwa-64x64.png" alt="" />
            <div class="install-text">
                <i18n-label id="installPwa.message"></i18n-label>
            </div>
            <div class="space"></div>
            <div class="install-button">
                <styled-link @click.stop.prevent="install()"
                    ><i18n-label id="installPwa.action"></i18n-label
                ></styled-link>
            </div>
        </bottom-drawer>
    `,
})
export class InstallPwaComponent {
    private _installPwaService = di(InstallPwaService);
    drawer?: HTMLElement;

    onViewInit() {
        this._callDrawer('show');
    }

    install() {
        this._installPwaService.triggerSavedEvent();
        this._callDrawer('hide');
    }

    private _callDrawer(action: 'show' | 'hide') {
        if (this.drawer) {
            (this.drawer as any)[action]();
        }
    }
}
