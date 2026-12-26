import { BluetoothService } from './services/bluetooth.service';
import {
    CaptureConnection,
    CaptureService,
    settingsState,
} from './services/capture.service';
import { Component, css, di, html } from 'fudgel';
import { fields } from './fields';
import { merge, Subject } from 'rxjs';
import { LogService } from './services/log.service';
import {
    MessageInterface,
    MessageService,
    MessageState,
} from './services/message.service';
import { SerialMethod, SerialService } from './services/serial.service';
import { takeUntil } from 'rxjs/operators';

const SHOWN = [
    'model',
    'voltage',
    'overvoltage',
    'softUndervoltage',
    'underVoltage',
    'voltageCalibration',
    'currentCalibration',
    'hallShiftAngle',
    'polePairs',
    'softwareVersion',
    'hardwareVersion',
];

// The user agent hides the real Android version, which decides what works.
const describeBrowser = async () => {
    const apis = ['bluetooth', 'serial', 'usb'].filter((x) => x in navigator);
    const data = (navigator as any).userAgentData;
    const { model, platform, platformVersion } =
        (await data
            ?.getHighEntropyValues(['model', 'platformVersion'])
            .catch(() => null)) || {};

    return `Browser offers ${apis.join(', ') || 'no connections'}; ${platform || 'unknown system'} ${platformVersion || ''} ${model || ''}`.trim();
};

// This page records what the controller says, to check the protocol. It will be
// replaced by real settings pages, so it isn't translated.
@Component('app-controller-test', {
    style: css`
        :host {
            box-sizing: border-box;
            display: block;
            height: 100%;
            overflow: auto;
            padding: 0.5em;
        }

        button {
            display: block;
            font-size: 1.3em;
            margin: 0.4em 0;
            padding: 0.6em;
            width: 100%;
            max-width: 24em;
        }

        .status {
            border: 2px solid;
            font-size: 1.4em;
            font-weight: bold;
            max-width: 24em;
            box-sizing: border-box;
            padding: 0.5em;
        }

        .good {
            background-color: #00800060;
        }

        .bad {
            background-color: #ff000060;
        }

        pre {
            font-size: 0.8em;
            white-space: pre-wrap;
            word-break: break-all;
        }
    `,
    template: html`
        <h2>Controller test</h2>
        <p>
            This only reads from the controller. It never changes settings.
        </p>
        <div class="status {{statusClass}}">{{status}}</div>
        <div *if="!connected">
            <button *if="serialSupported" .disabled="busy" @click="connectSerial()">
                1. Connect USB
            </button>
            <button *if="otherMethod" .disabled="busy" @click="connectSerialOther()">
                1. Connect USB another way ({{otherMethod}})
            </button>
            <button *if="bluetoothSupported" .disabled="busy" @click="connectBluetooth()">
                1. Connect Bluetooth
            </button>
            <p *if="!serialSupported && !bluetoothSupported">
                This browser can't connect. Use Chrome or Edge.
            </p>
        </div>
        <div *if="connected">
            <button .disabled="busy" @click="capture()">
                2. Capture (15 seconds)
            </button>
            <button .disabled="busy || !captured" @click="controls()">
                3. Record controls (30 seconds)
            </button>
            <button .disabled="busy" @click="disconnect()">Disconnect</button>
        </div>
        <button .disabled="busy || !hasText" @click="download()">
            Save capture file
        </button>
        <ul>
            <li *for="row of rows">{{row}}</li>
        </ul>
        <button *if="hasText" .disabled="busy" @click="clear()">
            {{clearLabel}}
        </button>
        <pre>{{text}}</pre>
    `,
})
export class AppControllerTestComponent {
    bluetoothSupported = false;
    busy = false;
    captured = false;
    clearLabel = 'Erase capture';
    connected = false;
    hasText = false;
    otherMethod?: SerialMethod;
    rows: string[] = [];
    serialSupported = false;
    status = 'Not connected';
    statusClass = '';
    text = '';
    private readonly _bluetoothService = di(BluetoothService);
    private readonly _captureService = di(CaptureService);
    private readonly _logService = di(LogService);
    private readonly _messageService = di(MessageService);
    private readonly _serialService = di(SerialService);
    private readonly _terminationSubject = new Subject<void>();
    private readonly _connection: CaptureConnection = {
        messages: this._messageService.listen(),
        raw: merge(
            this._bluetoothService.receive(),
            this._serialService.receive()
        ),
        send: (payload) => this._messageService.sendMessage(payload),
    };

    constructor() {
        this.bluetoothSupported = this._bluetoothService.supported();
        this.serialSupported = this._serialService.supported();
        this.otherMethod = this._serialService.methods()[1];
        this._logService
            .events()
            .pipe(takeUntil(this._terminationSubject))
            .subscribe((message) => {
                this._captureService.note(message);

                if (!this.busy) {
                    // Such as when the adapter is unplugged.
                    this._showText();
                }
            });
        this._messageService
            .state()
            .pipe(takeUntil(this._terminationSubject))
            .subscribe((state) => {
                const connected = state === MessageState.OPEN;

                if (connected !== this.connected) {
                    this.connected = connected;
                    this._setStatus(connected ? 'Connected' : 'Not connected');
                }
            });
        this._showText();
    }

    onDestroy() {
        this._terminationSubject.next();
        this._terminationSubject.complete();
    }

    capture() {
        return this._run('DONE. The settings and live data are saved.', async () => {
            const settings = await this._captureService.captureAll(
                this._connection,
                (message) => this._setStatus(message)
            );
            const state = settingsState(settings);
            this.rows = SHOWN.map(
                (name) =>
                    `${name}: ${state.getField(fields[name])} ${fields[name].unit || ''}`
            );
            this.captured = true;
        });
    }

    clear() {
        // Ask again, because a capture means another trip to the vehicle.
        if (this.clearLabel === 'Erase capture') {
            this.clearLabel = 'Tap again to erase';

            return;
        }

        this._captureService.clear();
        this.captured = false;
        this.rows = [];
        this._showText();
    }

    connectBluetooth() {
        return this._connect('Bluetooth', this._bluetoothService);
    }

    connectSerial() {
        return this._connect('USB', this._serialService);
    }

    connectSerialOther() {
        return this._connect('USB another way', this._serialService, () =>
            this._serialService.connect(this.otherMethod)
        );
    }

    controls() {
        return this._run('DONE. The controls are saved.', () =>
            this._captureService.captureControls(this._connection, (message) =>
                this._setStatus(message)
            )
        );
    }

    disconnect() {
        this._messageService.close();
    }

    download() {
        const url = URL.createObjectURL(
            new Blob([this._captureService.text()], { type: 'text/plain' })
        );
        const link = document.createElement('a');
        link.href = url;
        link.download = `revvia-capture-${new Date().toISOString().replace(/[:.]/g, '-')}.txt`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 10000);
    }

    _connect(
        name: string,
        service: MessageInterface & { connect(): Promise<void> },
        connect = () => service.connect()
    ) {
        return this._run('Connected', async () => {
            this._setStatus(`Connecting to ${name}`);
            this._captureService.note(
                `Connecting with ${name}, app ${__REVVIA_VERSION__.substr(0, 7)}, ${navigator.userAgent}`
            );

            // Not awaited. The browser only shows its list of devices right after
            // a tap.
            describeBrowser().then((line) => this._captureService.note(line));

            try {
                await connect();
                this._messageService.open(service);
                this._captureService.note('Connected');
            } catch (error) {
                this._captureService.note(`FAILED ${error}`);
                throw error;
            }
        });
    }

    async _run(success: string, action: () => Promise<void>) {
        this.busy = true;

        try {
            await action();
            this._setStatus(success, 'good');
        } catch (error) {
            this._setStatus(`Problem: ${(error as Error).message}`, 'bad');
        }

        this.busy = false;
        this._showText();
    }

    _setStatus(status: string, statusClass = '') {
        this.status = status;
        this.statusClass = statusClass;
    }

    _showText() {
        this.clearLabel = 'Erase capture';
        this.text = this._captureService.text();
        this.hasText = !!this.text;
    }
}
