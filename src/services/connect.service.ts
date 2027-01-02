import { BehaviorSubject } from 'rxjs';
import { BluetoothService } from './bluetooth.service';
import { describeBrowser } from '../controller/describe-browser';
import { di } from 'fudgel';
import { filter, first } from 'rxjs/operators';
import { I18nService } from '../i18n/i18n.service';
import { LogService } from './log.service';
import { MessageService } from './message.service';
import { Problem, problemText } from '../controller/problem';
import { SerialMethod, SerialService, SerialState } from './serial.service';

// An iPad says that it is a Mac, but no Mac has a touch screen.
const isIphoneOrIpad = () =>
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

export type ConnectWay = 'bluetooth' | SerialMethod;

export interface ConnectState {
    // The browser's list was closed without choosing. That isn't a problem.
    cancelled: boolean;
    // Why the last attempt failed. Connections that end later are in the status
    // of ControllerService.
    error: string | null;
    // The last cable is still closing. Connecting continues after that.
    waiting: boolean;
    // The way that was used last
    way: ConnectWay | null;
}

// Starts connections, for every page that has a button for it.
export class ConnectService {
    readonly serialSupported: boolean;
    // To ignore the end of an attempt that was stopped
    private _attempt = 0;
    private _state = new BehaviorSubject<ConnectState>({
        cancelled: false,
        error: null,
        waiting: false,
        way: null,
    });
    // What the last attempt failed with
    private _problem: string | null = null;
    // The last cable, when it is an adapter for CAN frames
    private _usbDevice: BluetoothDevice | null = null;

    constructor(
        private _bluetoothService = di(BluetoothService),
        private _serialService = di(SerialService),
        private _messageService = di(MessageService),
        private _logService = di(LogService),
        private _i18nService = di(I18nService)
    ) {
        this.serialSupported = _serialService.supported();
    }

    // Bluetooth is missing, but other apps can add it on this device.
    get bluetoothApps() {
        return !this.bluetoothSupported && isIphoneOrIpad();
    }

    // Asked again each time, because an extension can add it after the start.
    get bluetoothSupported() {
        return this._bluetoothService.supported();
    }

    // If this browser can connect at all
    get supported() {
        return this.bluetoothSupported || this.serialSupported;
    }

    // Stops connecting, and also ends a connection.
    cancel() {
        this._attempt += 1;
        this.clear();
        this._update({ waiting: false });
        this._bluetoothService.disconnect();
        this._serialService.disconnect();
    }

    // Forgets what went wrong.
    clear() {
        this._update({ cancelled: false, error: null });
    }

    // Must be called right after a tap. Browsers only show their list of
    // devices then. Returns if this is connected now.
    async connect(way: ConnectWay, again = false): Promise<boolean> {
        const attempt = (this._attempt += 1);
        this._update({ cancelled: false, error: null, waiting: false, way });
        this._logService.event(
            `Connecting with ${way}, app ${__REVVIA_VERSION__.substr(0, 7)}, ${navigator.userAgent}`
        );
        // Not awaited, because this has to continue right away.
        describeBrowser().then((line) => this._logService.event(line));

        try {
            const connected = await this._open(way, again, attempt);

            if (attempt === this._attempt) {
                this._update({ cancelled: !connected });
            }

            return connected;
        } catch (error) {
            this._logService.event(`Failed to connect with ${way}: ${error}`);

            if (attempt === this._attempt) {
                this._problem = error instanceof Problem ? error.id : null;
                this._update({
                    error: problemText(error, (id, values) =>
                        this._i18nService.get(id, values)
                    ),
                });
            }

            return false;
        }
    }

    // Another way for the cable, once the first one didn't work
    otherSerialMethod(): SerialMethod | null {
        const { error, way } = this.snapshot();

        if (!error || !way || way === 'bluetooth') {
            return null;
        }

        // It answered, so the other way would say the same.
        if (
            this._usbDevice &&
            !['bridgeNoUsb', 'cableOpen'].includes(`${this._problem}`)
        ) {
            return null;
        }

        return this._serialService.methods().find((x) => x !== way) ?? null;
    }

    // Connects with the last adapter. A cable has to be chosen again, because
    // plugging it in makes it a new one for the browser. Only adapters
    // for CAN frames find their port again.
    async reconnect(): Promise<boolean> {
        const { way } = this.snapshot();

        return !!way && this.connect(way, true);
    }

    snapshot() {
        return this._state.getValue();
    }

    state() {
        return this._state.asObservable();
    }

    private async _open(way: ConnectWay, again: boolean, attempt: number) {
        if (way === 'bluetooth') {
            return this._openBluetooth(again);
        }

        if (this._serialService.isClosing()) {
            this._update({ waiting: true });
            await this._serialClosed();

            // Cancelled, or the button was pressed again
            if (attempt !== this._attempt) {
                return false;
            }

            this._update({ waiting: false });
        }

        const known = again ? this._usbDevice : null;
        this._usbDevice = null;
        const result = known ?? (await this._serialService.connect(way));

        if (typeof result === 'object') {
            this._usbDevice = result;

            return (
                attempt === this._attempt && this._openBluetooth(false, result)
            );
        }

        if (result) {
            this._messageService.open(this._serialService);
        }

        return result;
    }

    // With a device, it isn't over Bluetooth, but works the same.
    private async _openBluetooth(again: boolean, device?: BluetoothDevice) {
        const connected = await this._bluetoothService.connect(again, device);

        if (connected) {
            this._messageService.open(this._bluetoothService);
        }

        return connected;
    }

    // Closing the last connection takes a moment.
    private _serialClosed() {
        return new Promise<unknown>((resolve) =>
            this._serialService
                .state()
                .pipe(
                    filter((state) => state !== SerialState.CLOSING),
                    first()
                )
                .subscribe(resolve)
        );
    }

    private _update(changes: Partial<ConnectState>) {
        this._state.next({ ...this.snapshot(), ...changes });
    }
}
