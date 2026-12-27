import { di } from 'fudgel';
import { ToastService } from './toast.service';

export class WakeLockService {
    private _currentLock: WakeLockSentinel | null = null;
    private _pending: Promise<void> | null = null;
    private _toastService = di(ToastService);
    // The browser answers later. By then it may not be needed any more.
    private _wanted = false;

    release() {
        this._wanted = false;

        if (this._currentLock) {
            this._currentLock.release().catch(() => {});
            this._currentLock = null;
            this._toastService.popI18n('service.wakeLock.released');
        }
    }

    request(): Promise<void> {
        this._wanted = true;

        if (!window.navigator.wakeLock || this._currentLock) {
            return Promise.resolve();
        }

        this._pending ??= this._obtain().finally(() => (this._pending = null));

        return this._pending;
    }

    private async _obtain() {
        const lock = await window.navigator.wakeLock
            .request()
            .catch(() => null);

        if (!lock) {
            return;
        }

        if (!this._wanted) {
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
}
