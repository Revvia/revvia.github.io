import { BehaviorSubject, Subject } from 'rxjs';
import { di } from 'fudgel';
import { LogService } from './log.service';
import { MessageInterface } from './message.service';
import { map } from 'rxjs/operators';

export enum BluetoothState {
    CLOSED = 'CLOSED',
    CONNECTED = 'CONNECTED',
    CONNECTING = 'CONNECTING',
    PENDING = 'PENDING',
    RECONNECTING = 'RECONNECTING',
}

// The Bluetooth adapter is a UART-over-BLE bridge with a serial service. Some
// modules use 0xffe1 for both directions. Others only notify on it and take
// writes on another characteristic, usually 0xffe2.
const SERIAL_SERVICE = 0xffe0;
const NOTIFY_CHARACTERISTICS = [0xffe1];
const WRITE_CHARACTERISTICS = [0xffe1, 0xffe2];

// Never written to. The browser only reveals services that are listed when the
// device is requested, so these are here to be reported by describe().
const OTHER_SERIAL_SERVICES = [
    0xff00,
    0xffe5,
    0xfff0,
    '6e400001-b5a3-f393-e0a9-e50e24dcca9e', // Nordic UART
];

const shortUuid = (uuid: string) =>
    uuid.replace(/^0000([0-9a-f]{4})-0000-1000-8000-00805f9b34fb$/, '$1');

const canNotify = (characteristic: any) =>
    characteristic.properties.notify || characteristic.properties.indicate;

const canWrite = (characteristic: any) =>
    characteristic.properties.write ||
    characteristic.properties.writeWithoutResponse;

const describeCharacteristic = (characteristic: any) => {
    const { properties } = characteristic;
    const names = [
        'read',
        'write',
        'writeWithoutResponse',
        'notify',
        'indicate',
    ].filter((name) => properties[name]);

    return `${shortUuid(characteristic.uuid)} (${names.join(', ') || 'none'})`;
};

const findCharacteristic = (
    characteristics: any[],
    ids: number[],
    usable: (characteristic: any) => boolean
) =>
    ids
        .map((id) =>
            characteristics.find(
                (item) =>
                    shortUuid(item.uuid) === id.toString(16) && usable(item)
            )
        )
        .find((item) => item);

export class BluetoothService implements MessageInterface {
    private _characteristic: any | null = null;
    private _description: string[] = [];
    private _device: any | null = null;
    private _disconnectListener: (() => void) | null = null;
    private _logService = di(LogService);
    private _notificationsListener: ((event: Event) => void) | null = null;
    private _receive = new Subject<Uint8Array>();
    private _sendPromise = Promise.resolve();
    private _state = new BehaviorSubject(BluetoothState.CLOSED);
    private _writeCharacteristic: any | null = null;

    constructor() {
        if (!this.supported()) {
            this._logService.log('Bluetooth not supported');
            return;
        }
    }

    async connect() {
        if (this._device || this._state.getValue() !== BluetoothState.CLOSED) {
            throw new Error('REV_5970 Already using a Bluetooth device');
        }

        this._state.next(BluetoothState.PENDING);
        this._description = [];

        try {
            this._logService.log('Requesting Bluetooth device');
            // Show every nearby BLE device rather than filtering on the serial
            // service UUID. Many of these HM-10 / CC2541-class adapters do not
            // advertise the 0xffe0 service in their advertising packet (they
            // only expose it in the GATT table after connecting). Android
            // Chrome filters the chooser strictly on advertised data, so a
            // `filters: [{services: [0xffe0]}]` request hides the adapter
            // entirely and it never appears for the user to pick. acceptAllDevices
            // keeps it visible; optionalServices still grants access to the
            // serial service after connecting, which Android requires.
            this._device = await (navigator as any).bluetooth.requestDevice({
                acceptAllDevices: true,
                optionalServices: [SERIAL_SERVICE, ...OTHER_SERIAL_SERVICES],
            });
            this._logService.log(`Device selected: ${this._device.name}`);
            this._state.next(BluetoothState.CONNECTING);
            await this._connectToDevice();
            this._state.next(BluetoothState.CONNECTED);
        } catch (error) {
            this._logService.log(`Error connecting to Bluetooth device: ${error}`);
            this.disconnect();
            this._state.next(BluetoothState.CLOSED);

            throw this._friendlyError(error);
        }
    }

    // What the most recently selected adapter offers, also when connecting to
    // it failed. Used to diagnose adapters that are not at hand.
    describe() {
        return [...this._description];
    }

    async disconnect() {
        if (this._device) {
            this._removeDisconnectListener();
            this._removeNotificationsListener();

            if (!this._device.gatt.connected) {
                this._logService.log('Device already disconnected');
            } else {
                this._logService.log('Disconnecting from GATT server');
                this._device.gatt.disconnect();
            }

            this._characteristic = null;
            this._writeCharacteristic = null;
            this._device = null;
            this._state.next(BluetoothState.CLOSED);
        }
    }

    ready() {
        return this._state.asObservable().pipe(map((state => state === BluetoothState.CONNECTED)));
    }

    receive() {
        return this._receive.asObservable();
    }

    async sendBytes(data: Uint8Array) {
        if (!this._writeCharacteristic) {
            throw new Error('REV_3159 Not connected to a device');
        }

        // Can only send 20 bytes at a time. After a failure, everything that is
        // still queued also fails. Sending starts again with a new connection.
        for (let i = 0; i < data.length; i += 20) {
            const chunk = data.slice(i, i + 20);
            this._sendPromise = this._sendPromise.then(() => this._send(chunk));
        }

        return this._sendPromise;
    }

    state() {
        return this._state.asObservable();
    }

    supported() {
        return 'bluetooth' in navigator;
    }

    async _connectToDevice() {
        const device = this._device;
        this._logService.log('Connecting to GATT server');
        const server = await device.gatt.connect();
        this._logService.log('Getting service');
        let characteristics: any[];

        try {
            await this._describeServices(device, server);
            const service = await server.getPrimaryService(SERIAL_SERVICE);
            this._logService.log('Getting characteristics');
            characteristics = await service.getCharacteristics();
        } catch (error) {
            this._logService.log(`Could not reach the serial service: ${error}`);
            device.gatt.disconnect();

            if (this._device !== device) {
                // disconnect() tore down the GATT server while we were looking
                // up the service, so the lookup failed for that reason.
                throw new Error('REV_4418 Disconnected while connecting');
            }

            // A NotFoundError means the service genuinely is not present, so the
            // user picked something that is not the adapter. Any other failure
            // (transient GATT/network error) is reported as-is.
            if ((error as { name?: string })?.name === 'NotFoundError') {
                throw new Error(
                    'REV_1005 That device does not have the Bluetooth serial service. Disconnect and pick the serial adapter instead.'
                );
            }

            throw error;
        }

        const characteristic = findCharacteristic(
            characteristics,
            NOTIFY_CHARACTERISTICS,
            canNotify
        );
        const writeCharacteristic = findCharacteristic(
            characteristics,
            WRITE_CHARACTERISTICS,
            canWrite
        );

        if (!characteristic || !writeCharacteristic) {
            device.gatt.disconnect();
            throw new Error(
                `REV_1006 This adapter is not supported yet, it can't ${characteristic ? 'send' : 'receive'} in a known way: ${characteristics.map(describeCharacteristic).join(', ')}`
            );
        }

        this._logService.log('Starting notifications');
        await characteristic.startNotifications();

        if (this._device !== device) {
            // disconnect() was called while waiting.
            device.gatt.disconnect();
            throw new Error('REV_4418 Disconnected while connecting');
        }

        this._removeNotificationsListener();
        this._characteristic = characteristic;
        this._writeCharacteristic = writeCharacteristic;
        this._sendPromise = Promise.resolve();
        this._setupNotificationsListener();
        this._setupDisconnectListener();
    }

    async _describeServices(device: any, server: any) {
        const lines = [`Adapter ${device.name}`];

        try {
            for (const service of await server.getPrimaryServices()) {
                const characteristics = await service.getCharacteristics();
                lines.push(
                    `Service ${shortUuid(service.uuid)}: ${characteristics.map(describeCharacteristic).join(', ')}`
                );
            }
        } catch (error) {
            // Only information. Connecting reports its own problems.
            lines.push(`Listing services failed: ${error}`);
        }

        this._description = lines;
        lines.forEach((line) => this._logService.log(line));
    }

    // Translate the Web Bluetooth DOMExceptions into messages that tell the
    // user what to do next. The chooser and GATT errors are otherwise opaque,
    // especially on Android where this is the only supported transport.
    _friendlyError(error: unknown) {
        const name = (error as { name?: string })?.name;

        if (name === 'NotFoundError') {
            // Either the user dismissed the chooser or no device was picked.
            return new Error(
                'REV_1002 No Bluetooth device was selected. Pick the adapter from the list; if it is missing, make sure it is powered and in range.'
            );
        }

        if (name === 'SecurityError') {
            return new Error(
                'REV_1003 The browser blocked access to the adapter. Reload the page over HTTPS and try again.'
            );
        }

        if (name === 'NetworkError') {
            return new Error(
                'REV_1004 Could not open a connection to the adapter. Move closer, power-cycle the adapter, then try again.'
            );
        }

        return error instanceof Error ? error : new Error(String(error));
    }

    _removeDisconnectListener() {
        if (this._disconnectListener) {
            this._logService.log('Removing disconnect listener');
            this._device.removeEventListener('gattserverdisconnected', this._disconnectListener);
            this._disconnectListener = null;
        }
    }

    _removeNotificationsListener() {
        if (this._notificationsListener) {
            this._logService.log('Removing notifications listener');
            this._characteristic.removeEventListener('characteristicvaluechanged', this._notificationsListener);
            this._notificationsListener = null;
        }
    }

    async _send(chunk: Uint8Array) {
        const characteristic = this._writeCharacteristic;

        if (!characteristic) {
            throw new Error('REV_8291 Incomplete send - no longer connected');
        }

        try {
            // writeValue() picks the kind of write that is supported.
            await characteristic.writeValue(chunk);
        } catch (error) {
            throw new Error(
                `REV_1007 Sending ${chunk.length} bytes to ${describeCharacteristic(characteristic)} failed: ${error}`
            );
        }
    }

    _setupDisconnectListener() {
        this._removeDisconnectListener();
        this._logService.log('Setting up disconnect listener');
        this._disconnectListener = async () => {
            // Only one reconnect at a time. Connecting adds the listener again.
            this._removeDisconnectListener();

            try {
                this._logService.log('Bluetooth device disconnected, trying to reconnect');
                this._state.next(BluetoothState.RECONNECTING);
                await this._connectToDevice();
                this._state.next(BluetoothState.CONNECTED);
            } catch (error) {
                this._logService.log(`Error reconnecting to Bluetooth device: ${error}`);
                this.disconnect();
            }
        };
        this._device.addEventListener('gattserverdisconnected', this._disconnectListener);
    }

    _setupNotificationsListener() {
        this._logService.log('Setting up notifications listener');
        const listener = (event: Event) => {
            const value = (event.target as any).value as DataView | undefined;

            if (value) {
                this._receive.next(
                    new Uint8Array(
                        value.buffer as ArrayBuffer,
                        value.byteOffset,
                        value.byteLength
                    )
                );
            }
        };
        this._notificationsListener = listener;
        this._characteristic.addEventListener('characteristicvaluechanged', listener);
    }
}
