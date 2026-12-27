import { BluetoothService, BluetoothState } from './services/bluetooth.service';
import { Component, css, di, html } from 'fudgel';
import { describeBrowser } from './controller/describe-browser';
import { I18nService } from './i18n/i18n.service';
import { LogService } from './services/log.service';
import { MessageService } from './services/message.service';
import { problemText } from './controller/problem';
import {
    SerialMethod,
    SerialService,
    SerialState,
} from './services/serial.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component('app-connect', {
    style: css`
        :host {
            box-sizing: border-box;
            display: block;
            height: 100%;
            max-height: 100%;
            overflow: auto;
            padding: 0.5em;
        }

        .option {
            display: flex;
            gap: 1em;
            margin-bottom: 1em;
        }

        .option img {
            max-width: 20%;
            width: 8em;
            overflow: hidden;
            box-sizing: border-box;
            object-fit: contain;
            flex: none;
        }

        .centered {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100%;
        }

        .failed {
            background-color: #ff000040;
            padding: 0.5em;
        }

        .state {
            font-size: 2rem;
        }
    `,
    template: html`
        <page-title id="connect.title"></page-title>
        <div class="failed" role="alert" *if="error">
            <i18n-label id="connect.failed"></i18n-label> {{error}}
        </div>
        <div *if="showConnect">
            <p><i18n-label id="connect.selectConnection"></i18n-label></p>

            <div class="option">
                <img
                    src="/votol-bluetooth-serial.png"
                    #i18n-alt="connect.bluetoothImageAlt"
                />

                <div>
                    <button @click="bluetoothConnect()">
                        <i18n-label id="connect.bluetoothConnect"></i18n-label>
                    </button>

                    <div class="unsupported" *if="!bluetoothSupported">
                        <i18n-label
                            id="connect.bluetoothUnsupported"
                        ></i18n-label>
                    </div>

                    <i18n-html
                        id="connect.bluetoothDescriptionHtml"
                    ></i18n-html>
                </div>
            </div>
            <div class="option">
                <img
                    src="/votol-usb-serial-can.png"
                    #i18n-alt="connect.serialImageAlt"
                />

                <div>
                    <button *if="serialSupported" @click="serialConnect()">
                        <i18n-label id="connect.serialConnect"></i18n-label>
                    </button>
                    <button *if="serialOtherMethod" @click="serialConnectOther()">
                        <i18n-label id="connect.serialConnectOther"></i18n-label>
                    </button>

                    <div class="unsupported" *if="!serialSupported">
                        <i18n-label id="connect.serialUnsupported"></i18n-label>
                    </div>

                    <i18n-html id="connect.serialDescriptionHtml"></i18n-html>
                </div>
            </div>
            <div class="option">
                <img
                    src="/votol-usb-serial-blue.png"
                    #i18n-alt="connect.oldBlueSerialImageAlt"
                />

                <div>
                    <button *if="serialSupported" @click="serialConnect()">
                        <i18n-label id="connect.serialConnectTry"></i18n-label>
                    </button>
                    <button *if="serialOtherMethod" @click="serialConnectOther()">
                        <i18n-label id="connect.serialConnectOther"></i18n-label>
                    </button>

                    <div class="unsupported" *if="!serialSupported">
                        <i18n-label id="connect.serialUnsupported"></i18n-label>
                    </div>

                    <i18n-html
                        id="connect.oldBlueSerialDescriptionHtml"
                    ></i18n-html>
                </div>
            </div>
            <div class="option">
                <img
                    src="/votol-usb-serial-black.png"
                    #i18n-alt="connect.oldBlackSerialImageAlt"
                />

                <div>
                    <button *if="serialSupported" @click="serialConnect()">
                        <i18n-label id="connect.serialConnectTry"></i18n-label>
                    </button>
                    <button *if="serialOtherMethod" @click="serialConnectOther()">
                        <i18n-label id="connect.serialConnectOther"></i18n-label>
                    </button>

                    <div class="unsupported" *if="!serialSupported">
                        <i18n-label id="connect.serialUnsupported"></i18n-label>
                    </div>

                    <i18n-html
                        id="connect.oldBlackSerialDescriptionHtml"
                    ></i18n-html>
                </div>
            </div>
        </div>
        <div *if="bluetoothState !== BluetoothState.CLOSED" class="centered">
            <i18n-label
                class="state"
                id="connect.bluetoothState.{{bluetoothState}}"
            ></i18n-label>
            <connection-operations
                *if="bluetoothState !== BluetoothState.PENDING"
            ></connection-operations>
        </div>
        <div *if="serialState !== SerialState.CLOSED" class="centered">
            <i18n-label
                class="state"
                id="connect.serialState.{{serialState}}"
            ></i18n-label>
            <connection-operations
                *if="serialState === SerialState.CONNECTED"
            ></connection-operations>
        </div>
    `,
})
export class AppConnectComponent {
    BluetoothState = BluetoothState;
    bluetoothState = BluetoothState.CLOSED;
    bluetoothSupported = false;
    error = '';
    SerialState = SerialState;
    serialState = SerialState.CLOSED;
    serialOtherMethod?: SerialMethod;
    serialSupported = false;
    showConnect = true;
    private readonly _bluetoothService = di(BluetoothService);
    private readonly _i18nService = di(I18nService);
    private readonly _logService = di(LogService);
    private readonly _messageService = di(MessageService);
    private readonly _serialService = di(SerialService);
    private readonly _terminationSubject = new Subject<void>();

    constructor() {
        this.bluetoothSupported = this._bluetoothService.supported();
        this._bluetoothService
            .state()
            .pipe(takeUntil(this._terminationSubject))
            .subscribe((state) => {
                this.bluetoothState = state;
                this._updateButtons();
            });
        this.serialSupported = this._serialService.supported();
        this.serialOtherMethod = this._serialService.methods()[1];
        this._serialService
            .state()
            .pipe(takeUntil(this._terminationSubject))
            .subscribe((state) => {
                this.serialState = state;
                this._updateButtons();
            });
    }

    onDestroy() {
        this._terminationSubject.next();
        this._terminationSubject.complete();
    }

    async bluetoothConnect() {
        this._start('Bluetooth');

        try {
            // False when it was cancelled, which isn't a problem.
            if (await this._bluetoothService.connect()) {
                this._messageService.open(this._bluetoothService);
                this._showController();
            }
        } catch (error) {
            this._fail('Bluetooth', error);
        }
    }

    async serialConnect(method?: SerialMethod) {
        this._start(`USB ${method || ''}`);

        try {
            if (await this._serialService.connect(method)) {
                this._messageService.open(this._serialService);
                this._showController();
            }
        } catch (error) {
            this._fail('serial port', error);
        }
    }

    serialConnectOther() {
        return this.serialConnect(this.serialOtherMethod);
    }

    _fail(name: string, error: unknown) {
        this.error = problemText(error, (id) => this._i18nService.get(id));
        this._logService.event(`Failed to connect to ${name}: ${error}`);
    }

    _showController() {
        history.pushState({}, document.title, '/controller');
    }

    _start(name: string) {
        this.error = '';
        this._logService.event(
            `Connecting with ${name}, app ${__REVVIA_VERSION__.substr(0, 7)}, ${navigator.userAgent}`
        );

        // Not awaited. The browser only shows its list of devices right after a
        // tap.
        describeBrowser().then((line) => this._logService.event(line));
    }

    _updateButtons() {
        this.showConnect =
            this.bluetoothState === BluetoothState.CLOSED &&
            this.serialState === SerialState.CLOSED;
    }
}
