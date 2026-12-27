import { BusyService } from '../pwa/busy.service';
import { di } from 'fudgel';
import { hasEdits, SettingsService } from './settings.service';

// The changes of the user are only in memory. As long as there are some, the
// browser asks before the page is left, and updates of the app wait.
export class UnsavedService {
    private readonly _busyService = di(BusyService);
    private readonly _settingsService = di(SettingsService);
    private _release: (() => void) | null = null;
    private readonly _warn = (event: BeforeUnloadEvent) => {
        event.preventDefault();
        // For browsers that don't look at the line above
        event.returnValue = true;
    };

    get hasChanges() {
        return !!this._release;
    }

    listenForEvents() {
        this._settingsService.state().subscribe((state) => {
            if (!hasEdits(state)) {
                this._release?.();
                this._release = null;
                window.removeEventListener('beforeunload', this._warn);
            } else if (!this._release) {
                this._release = this._busyService.begin();
                window.addEventListener('beforeunload', this._warn);
            }
        });
    }
}
