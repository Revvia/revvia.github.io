import { di } from 'fudgel';
import { ToastService } from './toast.service';

// Keeps the screen on for as long as something needs it. A phone that goes to
// sleep stops recording. The users have names, so that one that is done doesn't
// turn it off for another one.
export class WakeLockService {
    private _currentLock: WakeLockSentinel | null = null;
    private _pending: Promise<void> | null = null;
    private _toastService = di(ToastService);
    private _users = new Set<string>();

    constructor() {
        // The browser takes it back when the page is hidden.
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
                this._update();
            }
        });
    }

    release(user: string) {
        this._users.delete(user);

        if (this._currentLock && !this._users.size) {
            this._currentLock.release().catch(() => {});
            this._currentLock = null;
            this._toastService.popI18n('service.wakeLock.released');
        }
    }

    request(user: string) {
        this._users.add(user);
        this._update();
    }

    private async _obtain() {
        const lock = await window.navigator.wakeLock
            .request()
            .catch(() => null);

        if (!lock) {
            return;
        }

        // It took a moment. By now it may not be needed any more.
        if (!this._users.size) {
            lock.release().catch(() => {});

            return;
        }

        this._currentLock = lock;
        // The browser also releases it, such as when switching apps.
        lock.addEventListener('release', () => {
            if (this._currentLock === lock) {
                this._currentLock = null;
            }
        });
        this._toastService.popI18n('service.wakeLock.obtained');
    }

    private _update() {
        if (
            this._users.size &&
            window.navigator.wakeLock &&
            !this._currentLock
        ) {
            this._pending ??= this._obtain().finally(
                () => (this._pending = null)
            );
        }
    }
}
