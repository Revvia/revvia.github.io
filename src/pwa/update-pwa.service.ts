import { BusyService } from './busy.service';
import { di } from 'fudgel';
import { registerSW } from 'virtual:pwa-register';
import { scheduleUpdateChecks } from './update-check';

export class UpdatePwaService {
    private _busyService = di(BusyService);
    private _updateSW: ReturnType<typeof registerSW> | null = null;

    listenForEvents() {
        // Allow for local development without the "reload" drawer opening.
        // If you want to see the drawer, comment out this code.  This is
        // always hosted at a secure site, so "http:" only works during
        // development.
        if (
            window.location.hostname === 'localhost' ||
            window.location.protocol === 'http:'
        ) {
            return;
        }

        this._updateSW = registerSW({
            onNeedRefresh: () => {
                this._showCustomUi();
            },
            // The new version is active, possibly because of another tab.
            onNeedReload: () => {
                this._busyService.whenIdle(() => window.location.reload());
            },
            onRegisteredSW: (_url, registration) => {
                if (registration) {
                    scheduleUpdateChecks(registration);
                }
            },
        });
    }

    // Activates the new version, which reloads every tab. Waits until no tab is
    // busy.
    performUpdate() {
        const updateSW = this._updateSW;

        if (updateSW) {
            this._busyService.whenIdle(() => void updateSW());
        }
    }

    private _showCustomUi() {
        document.body.appendChild(document.createElement('update-pwa'));
    }
}
