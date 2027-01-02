import { BehaviorSubject, Subject } from 'rxjs';
import { di } from 'fudgel';
import { LogService } from './log.service';
import { MessageInterface } from './message.service';
import { map } from 'rxjs/operators';
import { errorName, Problem } from '../controller/problem';
import { PinFilter } from '../controller/pin-filter';
import { isSlcanDevice } from '../recording/slcan';
import { isBridgePort, isChipPort, usbBridge } from './usb-bridge';
import { usbId, UsbSerialPort } from './usb-serial-port';
import { within } from '../controller/async';

// Votol's USB adapter for CAN bus, translucent blue. See docs/blue-adapter.md.
const BLUE_ADAPTER = { usbProductId: 0x55d8, usbVendorId: 0x1a86 };

export enum SerialState {
    CLOSED = 'CLOSED',
    CONNECTED = 'CONNECTED',
    // Not ready any more, but another connection has to wait
    CLOSING = 'CLOSING',
    PENDING = 'PENDING',
}

export enum SerialMethod {
    WEB_SERIAL = 'Web Serial',
    WEB_USB = 'WebUSB',
}

export class SerialService implements MessageInterface {
    timing = { close: 5000, open: 15000 };
    private _attempt = 0;
    private _logService = di(LogService);
    private _lost = new Subject<Error>();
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
                    this._lose('REV_8516 USB device unplugged');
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
                    this._lose('REV_8516 Serial port unplugged');
                }
            });
        }

        if (!this.supported()) {
            this._logService.event('Serial not supported');
        }
    }

    // Returns false when the user cancelled this. Rejects with a Problem. The Revvia CAN
    // Bridge isn't opened but returned, because BluetoothService talks to it.
    async connect(
        method = this.methods()[0]
    ): Promise<BluetoothDevice | boolean> {
        if (this._state.getValue() !== SerialState.CLOSED) {
            throw new Problem(
                'alreadyConnected',
                'REV_8514 Already using a serial port'
            );
        }

        // disconnect() changes this, and then this attempt must stop.
        const attempt = (this._attempt += 1);
        const cancelled = () => attempt !== this._attempt;
        this._state.next(SerialState.PENDING);

        try {
            this._logService.event(`Requesting serial port using ${method}`);
            const port = await this._requestPort(method);

            if (cancelled()) {
                return false;
            }

            if (!port) {
                this._logService.event('No serial port was chosen');
                this._state.next(SerialState.CLOSED);

                return false;
            }

            if (isChipPort(port)) {
                throw new Problem(
                    'bridgeNoUsb',
                    'REV_8522 The chip without our firmware for USB'
                );
            }

            if (isBridgePort(port)) {
                this._state.next(SerialState.CLOSED);

                return usbBridge(port);
            }

            this._logService.event('Opening serial port');
            await this._openPort(port);

            if (cancelled()) {
                await port.close().catch(() => {});

                return false;
            }

            this._logService.event('Serial port opened');
            this._port = port;
            this._sendPromise = Promise.resolve();
            this._setupWriter(port);
            this._readerDone = this._setupReader(port, cancelled);

            if (cancelled()) {
                return false;
            }

            this._state.next(SerialState.CONNECTED);

            return true;
        } catch (error) {
            this._logService.event(`Error connecting to serial port: ${error}`);

            if (cancelled()) {
                return false;
            }

            await this.disconnect();
            throw error;
        }
    }

    // Also cancels connecting.
    async disconnect() {
        const state = this._state.getValue();

        if (state === SerialState.CLOSED || state === SerialState.CLOSING) {
            return;
        }

        const port = this._port;
        // This makes the reader loop stop.
        this._attempt += 1;
        this._port = null;

        if (port) {
            // Nothing can be sent from here on.
            this._state.next(SerialState.CLOSING);

            if (this._writer) {
                this._logService.event('Releasing writer lock');
                this._writer.releaseLock();
                this._writer = null;
            }

            try {
                // Closing may wait for a write that never finishes.
                await within(
                    this._closePort(port),
                    this.timing.close,
                    () => new Error('REV_8515 Closing took too long')
                );
            } catch (error) {
                // Expected when the adapter was unplugged.
                this._logService.event(`Error closing serial port: ${error}`);
            }
        }

        this._state.next(SerialState.CLOSED);
    }

    isBlueAdapter() {
        const info = this._port?.getInfo();

        return (
            info?.usbProductId === BLUE_ADAPTER.usbProductId &&
            info.usbVendorId === BLUE_ADAPTER.usbVendorId
        );
    }

    // Closing takes a moment. connect() fails until then.
    isClosing() {
        return this._state.getValue() === SerialState.CLOSING;
    }

    // Why a connection ended without being asked to
    lost() {
        return this._lost.asObservable();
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
        return this._state
            .asObservable()
            .pipe(map((state) => state === SerialState.CONNECTED));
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

    private async _closePort(port: SerialPort | UsbSerialPort) {
        // A port can't be closed while a reader has it locked.
        await this._reader?.cancel().catch(() => {});
        await this._readerDone;
        this._logService.event('Closing serial port');
        await port.close();
    }

    private _lose(message: string) {
        this.disconnect();
        this._lost.next(new Problem('cableLost', message));
    }

    private async _openPort(port: SerialPort | UsbSerialPort) {
        const opening = port.open({ baudRate: 115200 });

        try {
            await within(
                opening,
                this.timing.open,
                () => new Problem('cableOpen', 'REV_8517 Opening took too long')
            );
        } catch (error) {
            // If it opens later anyway, nothing uses it.
            opening.then(() => port.close()).catch(() => {});

            throw error instanceof Problem
                ? error
                : new Problem(
                      'cableOpen',
                      `REV_8518 Opening the serial port failed: ${error}`
                  );
        }
    }

    // It is in the same list. It doesn't know the controller's protocol, and may be
    // recording.
    private _refuseCanAdapter(info: SerialPortInfo) {
        if (isSlcanDevice(info)) {
            throw new Problem(
                'cableIsCanAdapter',
                'REV_8521 This is the CAN adapter for recording'
            );
        }
    }

    // Returns null when the user closed the list without choosing.
    private async _requestPort(method: SerialMethod) {
        try {
            return await this._showChooser(method);
        } catch (error) {
            if (error instanceof Problem) {
                throw error;
            }

            if (errorName(error) === 'NotFoundError') {
                return null;
            }

            throw new Problem(
                errorName(error) === 'SecurityError' ? 'blocked' : 'cableOpen',
                `REV_8519 Choosing a serial port failed: ${error}`
            );
        }
    }

    private async _showChooser(method: SerialMethod) {
        if (method === SerialMethod.WEB_USB) {
            const usbPort = await UsbSerialPort.request((message) =>
                this._logService.event(message)
            );
            this._refuseCanAdapter(usbPort.getInfo());

            return usbPort;
        }

        const port = await navigator.serial.requestPort();
        const info = port.getInfo();
        this._logService.event(
            `Web Serial port chosen: ${usbId(info.usbVendorId, info.usbProductId)}`
        );
        this._refuseCanAdapter(info);

        return port;
    }

    private async _send(data: Uint8Array) {
        if (!this._writer) {
            throw new Error('REV_8446 Writer is not available');
        }

        await this._writer.write(data);
    }

    private async _setupReader(
        port: SerialPort | UsbSerialPort,
        cancelled: () => boolean
    ) {
        this._logService.event('Setting up reader');
        const filter = new PinFilter();
        let ended = false;

        while (!cancelled() && port.readable && !ended) {
            const reader = port.readable.getReader();
            this._reader = reader;
            try {
                while (!cancelled()) {
                    const { value, done } = await reader.read();

                    if (done) {
                        ended = true;
                        break;
                    }

                    this._receive.next(filter.hide(value));
                }
            } catch (error) {
                this._logService.event(`Error reading from port: ${error}`);
            } finally {
                reader.releaseLock();
                this._reader = null;
            }
        }

        // Without a reader, the connection looks good but nothing arrives.
        // Closing the port waits for this function, so this can't wait for it.
        if (!cancelled()) {
            this._lose('REV_8520 Reading from the port stopped');
        }
    }

    private _setupWriter(port: SerialPort | UsbSerialPort) {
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
