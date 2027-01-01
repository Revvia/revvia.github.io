import { BehaviorSubject } from 'rxjs';
import { di } from 'fudgel';
import { BRIDGE_DEVICE, isBridgeOpen } from './usb-bridge';
import { errorName, Problem } from '../controller/problem';
import { install, InstallStep } from '../adapter/install';
import { isActive, RecordingService } from './recording.service';
import { loadFirmware } from '../adapter/firmware';
import { LogService } from './log.service';

export interface InstallState {
    // Why the last one failed
    error: unknown;
    // The list was closed without choosing, maybe because it was empty.
    isCancelled: boolean;
    // The adapter still knows the phones and computers that were paired before.
    isPaired: boolean;
    // From 0 to 1
    progress: number;
    step: 'idle' | 'loading' | InstallStep | 'done';
}

const IDLE: InstallState = {
    error: null,
    isCancelled: false,
    isPaired: false,
    progress: 0,
    step: 'idle',
};

export const isInstalling = ({ step }: InstallState) =>
    step !== 'idle' && step !== 'done';

// Installs the firmware of the homemade adapter. This is a service, so that it goes on
// when the user looks at another page.
export class InstallService {
    // Tests replace these.
    loadEsptool = () => import('../adapter/esptool');
    loadFirmware = () => loadFirmware();
    // From the click until it is over, also while the list is shown
    private _isBusy = false;
    private readonly _logService = di(LogService);
    private readonly _recordingService = di(RecordingService);
    private readonly _state = new BehaviorSubject(IDLE);

    // Forgets how the last one went.
    clear() {
        if (!isInstalling(this._state.getValue())) {
            this._change(IDLE);
        }
    }

    // Never rejects. The state says how it went.
    async install() {
        if (this._isBusy) {
            return;
        }

        this._isBusy = true;

        try {
            if (isActive(this._recordingService.snapshot())) {
                throw new Problem(
                    'installRecording',
                    'REV_7212 A recording is running'
                );
            }

            // First, because browsers only show the list right after a click
            const port = await this._choosePort();

            if (!port) {
                this._change({ ...IDLE, isCancelled: true });

                return;
            }

            if (isBridgeOpen(port)) {
                throw new Problem(
                    'installForSettings',
                    'REV_7216 Used for the settings'
                );
            }

            this._change({ ...IDLE, step: 'loading' });
            const [firmware, esptool] = await Promise.all([
                this.loadFirmware(),
                this._loadEsptool(),
            ]);
            const isPaired = await install({
                esptool,
                firmware,
                log: (message) => this._logService.event(message.trim()),
                onProgress: (progress) => this._change({ progress }),
                onStep: (step) => this._change({ step }),
                port,
            });
            this._change({ isPaired, progress: 1, step: 'done' });
        } catch (error) {
            this._logService.event(`Installing the firmware: ${error}`);
            this._change({ ...IDLE, error });
        } finally {
            this._isBusy = false;
        }
    }

    state() {
        return this._state.asObservable();
    }

    // Android has serial ports too, but they rarely work with cables.
    supported() {
        return 'serial' in navigator && !/Android/.test(navigator.userAgent);
    }

    private _change(change: Partial<InstallState>) {
        this._state.next({ ...this._state.getValue(), ...change });
    }

    // Null when the user closed the list without choosing
    private async _choosePort() {
        try {
            return await navigator.serial.requestPort({
                filters: [BRIDGE_DEVICE],
            });
        } catch (error) {
            if (errorName(error) === 'NotFoundError') {
                return null;
            }

            throw new Problem('blocked', `REV_7213 ${error}`);
        }
    }

    private async _loadEsptool() {
        try {
            const esptool = await this.loadEsptool();
            await esptool.loadChipProgram();

            return esptool;
        } catch (error) {
            throw new Problem('firmwareMissing', `REV_7214 ${error}`);
        }
    }
}
