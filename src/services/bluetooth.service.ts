import { BehaviorSubject, Subject } from 'rxjs';
import { di } from 'fudgel';
import { LogService } from './log.service';
import { MessageInterface } from './message.service';
import { map } from 'rxjs/operators';
import { errorName, Problem } from '../controller/problem';
import { within } from '../controller/async';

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
// device is requested, so these are here to be reported by
// _describeServices().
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
    // Phones may wait forever for an adapter that is off or out of range.
    timing = { connect: 20000, reconnect: 30000 };
    private _attempt = 0;
    private _characteristic: any | null = null;
    private _device: any | null = null;
    private _disconnectListener: (() => void) | null = null;
    private _lastDevice: any | null = null;
    private _logService = di(LogService);
    private _lost = new Subject<Error>();
    private _notificationsListener: ((event: Event) => void) | null = null;
    private _receive = new Subject<Uint8Array>();
    private _sendPromise = Promise.resolve();
    private _state = new BehaviorSubject(BluetoothState.CLOSED);
    private _writeCharacteristic: any | null = null;

    constructor() {
        if (!this.supported()) {
            this._logService.event('Bluetooth not supported');
            return;
        }
    }

    // Returns false when the user cancelled this. Rejects with a Problem. Can use
    // the last device again without asking.
    async connect(again = false): Promise<boolean> {
        if (this._state.getValue() !== BluetoothState.CLOSED) {
            throw new Problem(
                'alreadyConnected',
                'REV_5970 Already using a Bluetooth device'
            );
        }

        // disconnect() changes this, and then this attempt must stop. Comparing
        // devices isn't enough, because it can be the same one again.
        const attempt = (this._attempt += 1);
        const cancelled = () => attempt !== this._attempt;
        this._state.next(BluetoothState.PENDING);

        try {
            this._logService.event(
                again
                    ? 'Using the last Bluetooth device'
                    : 'Requesting Bluetooth device'
            );
            const device =
                (again && this._lastDevice) || (await this._requestDevice());

            if (cancelled()) {
                return false;
            }

            if (!device) {
                this._logService.event('No Bluetooth device was chosen');
                this._state.next(BluetoothState.CLOSED);

                return false;
            }

            this._device = device;
            this._logService.event(`Device selected: ${device.name}`);
            this._state.next(BluetoothState.CONNECTING);
            await this._connectInTime(this.timing.connect, cancelled);
            this._lastDevice = device;
            this._state.next(BluetoothState.CONNECTED);

            return true;
        } catch (error) {
            this._logService.event(
                `Error connecting to Bluetooth device: ${error}`
            );

            // Another attempt may be using the device already.
            if (cancelled()) {
                return false;
            }

            this.disconnect();

            throw this._friendlyError(error);
        }
    }

    // Also cancels connecting and reconnecting.
    async disconnect() {
        if (this._state.getValue() === BluetoothState.CLOSED) {
            return;
        }

        this._attempt += 1;
        const device = this._device;

        if (device) {
            this._removeDisconnectListener();
            this._removeNotificationsListener();
            this._logService.event('Disconnecting from GATT server');
            // This also ends an attempt to connect.
            device.gatt.disconnect();
        }

        this._characteristic = null;
        this._writeCharacteristic = null;
        this._device = null;
        this._state.next(BluetoothState.CLOSED);
    }

    // Why a connection ended without being asked to
    lost() {
        return this._lost.asObservable();
    }

    ready() {
        return this._state
            .asObservable()
            .pipe(map((state) => state === BluetoothState.CONNECTED));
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

    private async _connectInTime(ms: number, cancelled: () => boolean) {
        let late = false;
        await within(
            this._connectToDevice(() => late || cancelled()),
            ms,
            () => {
                late = true;

                return new Problem(
                    'bluetoothUnreachable',
                    'REV_1008 Connecting took too long'
                );
            }
        );
        this._setupDisconnectListener(cancelled);
    }

    // Stops with an error when it was cancelled while waiting. Then it must not
    // touch the device, unless nothing else is using it.
    private async _connectToDevice(cancelled: () => boolean) {
        const device = this._device;
        const checkCancelled = () => {
            if (cancelled()) {
                if (this._device !== device) {
                    device.gatt.disconnect();
                }

                throw new Error('REV_4418 Disconnected while connecting');
            }
        };
        this._logService.event('Connecting to GATT server');
        const server = await device.gatt.connect();
        checkCancelled();
        this._logService.event('Getting service');
        let characteristics: any[];

        try {
            await this._describeServices(device, server);
            const service = await server.getPrimaryService(SERIAL_SERVICE);
            this._logService.event('Getting characteristics');
            characteristics = await service.getCharacteristics();
        } catch (error) {
            this._logService.event(
                `Could not reach the serial service: ${error}`
            );
            // disconnect() while looking up the service also makes that fail.
            checkCancelled();
            device.gatt.disconnect();

            // A NotFoundError means the service genuinely is not present, so the
            // user picked something that is not the adapter. Any other failure
            // (transient GATT/network error) is reported as-is.
            if (errorName(error) === 'NotFoundError') {
                throw new Problem(
                    'notAnAdapter',
                    'REV_1005 The device does not have the serial service'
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
            throw new Problem(
                'adapterUnsupported',
                `REV_1006 This adapter is not supported yet, it can't ${characteristic ? 'send' : 'receive'} in a known way: ${characteristics.map(describeCharacteristic).join(', ')}`
            );
        }

        this._logService.event('Starting notifications');
        await characteristic.startNotifications();
        checkCancelled();
        this._removeNotificationsListener();
        this._characteristic = characteristic;
        this._writeCharacteristic = writeCharacteristic;
        this._sendPromise = Promise.resolve();
        this._setupNotificationsListener();
    }

    // Reports what the adapter offers, to diagnose adapters that aren't at hand.
    private async _describeServices(device: any, server: any) {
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

        lines.forEach((line) => this._logService.event(line));
    }

    // Translate the Web Bluetooth DOMExceptions into messages that tell the
    // user what to do next. The GATT errors are otherwise opaque, especially on
    // Android.
    private _friendlyError(error: unknown) {
        if (error instanceof Problem) {
            return error;
        }

        if (errorName(error) === 'SecurityError') {
            return new Problem('blocked', `REV_1003 ${error}`);
        }

        return new Problem('bluetoothUnreachable', `REV_1004 ${error}`);
    }

    private _removeDisconnectListener() {
        if (this._disconnectListener) {
            this._logService.event('Removing disconnect listener');
            this._device.removeEventListener(
                'gattserverdisconnected',
                this._disconnectListener
            );
            this._disconnectListener = null;
        }
    }

    private _removeNotificationsListener() {
        if (this._notificationsListener) {
            this._logService.event('Removing notifications listener');
            this._characteristic.removeEventListener(
                'characteristicvaluechanged',
                this._notificationsListener
            );
            this._notificationsListener = null;
        }
    }

    // Returns null when the user closed the list without choosing.
    private async _requestDevice() {
        try {
            // Show every nearby BLE device rather than filtering on the serial
            // service UUID. Many of these HM-10 / CC2541-class adapters do not
            // advertise the 0xffe0 service in their advertising packet (they
            // only expose it in the GATT table after connecting). Android
            // Chrome filters the chooser strictly on advertised data, so a
            // `filters: [{services: [0xffe0]}]` request hides the adapter
            // entirely and it never appears for the user to pick.
            // acceptAllDevices keeps it visible; optionalServices still grants
            // access to the serial service after connecting, which Android
            // requires.
            return await (navigator as any).bluetooth.requestDevice({
                acceptAllDevices: true,
                optionalServices: [SERIAL_SERVICE, ...OTHER_SERIAL_SERVICES],
            });
        } catch (error) {
            if (errorName(error) !== 'NotFoundError') {
                throw error;
            }

            // Chrome has the same name for "User cancelled the requestDevice()
            // chooser" and "Bluetooth adapter not available".
            if (/not available|disabled|denied|permission/i.test(`${error}`)) {
                throw new Problem('bluetoothUnavailable', `REV_1002 ${error}`);
            }

            return null;
        }
    }

    private async _send(chunk: Uint8Array) {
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

    private _setupDisconnectListener(cancelled: () => boolean) {
        this._removeDisconnectListener();
        this._logService.event('Setting up disconnect listener');
        this._disconnectListener = async () => {
            // Only one reconnect at a time. Connecting adds the listener again.
            this._removeDisconnectListener();

            try {
                this._logService.event(
                    'Bluetooth device disconnected, trying to reconnect'
                );
                this._state.next(BluetoothState.RECONNECTING);
                await this._connectInTime(this.timing.reconnect, cancelled);
                this._state.next(BluetoothState.CONNECTED);
            } catch (error) {
                this._logService.event(
                    `Error reconnecting to Bluetooth device: ${error}`
                );

                // A late failure must not end the next connection.
                if (!cancelled()) {
                    this.disconnect();
                    this._lost.next(
                        new Problem('bluetoothLost', `REV_1009 ${error}`)
                    );
                }
            }
        };
        this._device.addEventListener(
            'gattserverdisconnected',
            this._disconnectListener
        );
    }

    private _setupNotificationsListener() {
        this._logService.event('Setting up notifications listener');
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
        this._characteristic.addEventListener(
            'characteristicvaluechanged',
            listener
        );
    }
}
