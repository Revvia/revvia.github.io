import { BusyService } from '../pwa/busy.service';
import { di } from 'fudgel';
import { combineLatest } from 'rxjs';
import { FirmwareService, isBroken, isUpdating } from './firmware.service';
import { hasEdits, SettingsService } from './settings.service';
import { InstallService, isInstalling } from './install.service';
import { isActive, RecordingService } from './recording.service';
import { isRiding, RideService } from './ride.service';
import { WriteService } from './write.service';

// Why the page should stay. The language file has "updatePwa.waiting.<id>".
export type UnsavedReason =
    'edits' | 'firmware' | 'installing' | 'recording' | 'writing';

// Settings that are being written must be read back, the changes of the user are
// only in memory, and a recording or a ride ends with the page. As long as there
// is one of them, the browser asks before the page is left, and updates of the
// app wait. The same while firmware is on its way, and while the page says what to
// do after that failed.
export class UnsavedService {
    reason: UnsavedReason | null = null;
    private readonly _busyService = di(BusyService);
    private readonly _firmwareService = di(FirmwareService);
    private readonly _installService = di(InstallService);
    private readonly _recordingService = di(RecordingService);
    private readonly _rideService = di(RideService);
    private readonly _settingsService = di(SettingsService);
    private readonly _writeService = di(WriteService);
    private _release: (() => void) | null = null;
    private readonly _warn = (event: BeforeUnloadEvent) => {
        event.preventDefault();
        // For browsers that don't look at the line above
        event.returnValue = true;
    };

    listenForEvents() {
        combineLatest([
            this._settingsService.state(),
            this._recordingService.state(),
            this._rideService.state(),
            this._writeService.state(),
            this._firmwareService.state(),
            this._installService.state(),
        ]).subscribe(
            ([settings, recording, ride, { phase }, firmware, installing]) => {
                const edits = hasEdits(settings) ? 'edits' : null;
                const others =
                    isActive(recording) || isRiding(ride) ? 'recording' : edits;
                const running = isInstalling(installing)
                    ? 'installing'
                    : others;
                const write = phase === 'idle' ? running : 'writing';
                this.reason =
                    isUpdating(firmware) || isBroken(firmware.result)
                        ? 'firmware'
                        : write;

                if (!this.reason) {
                    this._release?.();
                    this._release = null;
                    window.removeEventListener('beforeunload', this._warn);
                } else if (!this._release) {
                    this._release = this._busyService.begin();
                    window.addEventListener('beforeunload', this._warn);
                }
            }
        );
    }
}
