import { BehaviorSubject, Subject } from 'rxjs';
import { di } from 'fudgel';
import { LogService } from './log.service';
import { MessageInterface } from './message.service';
import { map } from 'rxjs/operators';
import { usbId, UsbSerialPort } from './usb-serial-port';

export enum SerialState {
    CLOSED = 'CLOSED',
    CONNECTED = 'CONNECTED',
    OPEN = 'OPEN',
    PENDING = 'PENDING',
}

export enum SerialMethod {
    WEB_SERIAL = 'Web Serial',
    WEB_USB = 'WebUSB',
}

export class SerialService implements MessageInterface {
    private _logService = di(LogService);
    private _port: SerialPort | UsbSerialPort | null = null;
    private _reader: ReadableStreamDefaultReader<Uint8Array> | null = null;
    private _readerDone: Promise<void> = Promise.resolve();
    private _receive = new Subject<Uint8Array>();
    private _sendPromise = Promise.resolve();
    private _state = new BehaviorSubject(SerialState.CLOSED);
    private _writer: WritableStreamDefaultWriter<Uint8Array> | null = null;

    constructor() {
        if ('usb' in navigator) {
            navigator.usb.addEventListener('disconnect', (event) => {
                this._logService.event('USB device unplugged');

                if (
                    this._port instanceof UsbSerialPort &&
                    event.device === this._port.device
                ) {
                    this.disconnect();
                }
            });
        }

        if ('serial' in navigator) {
            // These events are about adapters being plugged in and unplugged.
            // They do not say that a port was opened.
            navigator.serial.addEventListener('connect', () => {
                this._logService.event('Serial port plugged in');
            });
            navigator.serial.addEventListener('disconnect', (event) => {
                this._logService.event('Serial port unplugged');

                if (this._port && event.target === this._port) {
                    this.disconnect();
                }
            });
        }

        if (!this.supported()) {
            this._logService.event('Serial not supported');
        }
    }

    async connect(method = this.methods()[0]) {
        if (this._port || this._state.getValue() !== SerialState.CLOSED) {
            throw new Error('REV_8514 Already using a serial port');
        }

        this._state.next(SerialState.PENDING);

        try {
            this._logService.event(
                `Requesting serial port using ${method}`
            );
            const port = await this._requestPort(method);
            this._logService.event('Opening serial port');
            await port.open({ baudRate: 115200 });
            this._logService.event('Serial port opened');
            this._port = port;
            this._sendPromise = Promise.resolve();
            this._setupWriter(port);
            this._readerDone = this._setupReader(port);
            this._state.next(SerialState.CONNECTED);
        } catch (error) {
            this._logService.event(`Error connecting to serial port: ${error}`);
            await this.disconnect();
            throw error;
        }
    }

    async disconnect() {
        const port = this._port;

        if (port) {
            // Clearing the port first makes the reader loop stop.
            this._port = null;

            if (this._writer) {
                this._logService.event('Releasing writer lock');
                this._writer.releaseLock();
                this._writer = null;
            }

            try {
                // A port can't be closed while a reader has it locked.
                await this._reader?.cancel().catch(() => {});
                await this._readerDone;
                this._logService.event('Closing serial port');
                await port.close();
            } catch (error) {
                // Expected when the adapter was unplugged.
                this._logService.event(`Error closing serial port: ${error}`);
            }
        } else if (this._state.getValue() === SerialState.CONNECTED) {
            // Another call is already closing the port.
            return;
        }

        this._state.next(SerialState.CLOSED);
    }

    // What this browser offers, starting with the one that likely works. The
    // others are worth trying, because browsers don't say if a cable will work.
    methods() {
        const methods: SerialMethod[] = [];

        if ('serial' in navigator) {
            methods.push(SerialMethod.WEB_SERIAL);
        }

        if ('usb' in navigator) {
            methods.push(SerialMethod.WEB_USB);
        }

        // Android's own support for serial cables is new and often missing.
        return /Android/.test(navigator.userAgent)
            ? methods.reverse()
            : methods;
    }

    ready() {
        return this._state.asObservable().pipe(map((state => state === SerialState.CONNECTED)));
    }

    receive() {
        return this._receive.asObservable();
    }

    async sendBytes(data: Uint8Array) {
        if (!this._port?.writable) {
            throw new Error('REV_6127 Serial port is not open');
        }

        this._sendPromise = this._sendPromise.then(() => this._send(data));

        return this._sendPromise;
    }

    state() {
        return this._state.asObservable();
    }

    supported() {
        return this.methods().length > 0;
    }

    async _requestPort(method: SerialMethod) {
        if (method === SerialMethod.WEB_USB) {
            return UsbSerialPort.request((message) =>
                this._logService.event(message)
            );
        }

        const port = await navigator.serial.requestPort();
        const { usbProductId, usbVendorId } = port.getInfo();
        this._logService.event(
            `Web Serial port chosen: ${usbId(usbVendorId, usbProductId)}`
        );

        return port;
    }

    async _send(data: Uint8Array) {
        if (!this._writer) {
            throw new Error('REV_8446 Writer is not available');
        }

        await this._writer.write(data);
    }

    async _setupReader(port: SerialPort | UsbSerialPort) {
        this._logService.event('Setting up reader');
        while (this._port === port && port.readable) {
            const reader = port.readable.getReader();
            this._reader = reader;
            try {
                while (this._port === port) {
                    const { value, done } = await reader.read();

                    if (done) {
                        break;
                    }

                    this._receive.next(value);
                }
            } catch (error) {
                this._logService.event(`Error reading from port: ${error}`);
            } finally {
                reader.releaseLock();
                this._reader = null;
            }
        }
    }

    _setupWriter(port: SerialPort | UsbSerialPort) {
        this._logService.event('Setting up writer');

        if (!port.writable) {
            throw new Error('REV_4072 Port is not writable');
        }

        if (this._writer) {
            this._logService.event('Writer already exists');

            return;
        }

        this._writer = port.writable.getWriter();
    }
}
