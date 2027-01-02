import { BehaviorSubject, Subject } from 'rxjs';
import { ADAPTER_SERVICE } from '../recording/adapter-protocol';
import {
    adapterLeft,
    claimAdapter,
    leaveAdapter,
    releaseAdapter,
} from '../recording/adapter-use';
import {
    bluetoothProblem,
    chooseBluetoothDevice,
    connectTwice,
    restartNotifications,
    unreachable,
} from './bluetooth-chooser';
import { Bridge } from './bridge';
import type { BridgeHint, CanPacket } from './can-adapter';
import type { CanUploadOptions } from '../firmware/can-upload';
import { di } from 'fudgel';
import type { FirmwareImage } from '../firmware/image';
import { LogService } from './log.service';
import { MessageInterface } from './message.service';
import { map } from 'rxjs/operators';
import { errorName, Problem } from '../controller/problem';
import { steadyNow } from '../controller/clock';
import { pause, within } from '../controller/async';
import { SlcanAdapter } from './slcan-adapter';
import { isUsbDevice } from './usb-device';
import { UsbSlcan } from './usb-slcan';
import { VotolConnection } from './votol-connection';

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

const canNotify = (characteristic: BluetoothRemoteGATTCharacteristic) =>
    characteristic.properties.notify || characteristic.properties.indicate;

const canWrite = (characteristic: BluetoothRemoteGATTCharacteristic) =>
    characteristic.properties.write ||
    characteristic.properties.writeWithoutResponse;

// writeValue() is not the same everywhere: beacio, which adds Bluetooth to Safari,
// always waits for a response. So the kind is chosen here when there is only one.
// With both, it stays with writeValue(), because no other call does the same as
// Chrome does with it: on Android it writes without response, and on Windows and
// macOS with response. Older browsers only have writeValue().
const write = (
    characteristic: BluetoothRemoteGATTCharacteristic,
    chunk: Uint8Array<ArrayBuffer>
) => {
    const { write, writeWithoutResponse } = characteristic.properties;

    if (
        write &&
        !writeWithoutResponse &&
        characteristic.writeValueWithResponse
    ) {
        return characteristic.writeValueWithResponse(chunk);
    }

    if (
        writeWithoutResponse &&
        !write &&
        characteristic.writeValueWithoutResponse
    ) {
        return characteristic.writeValueWithoutResponse(chunk);
    }

    return characteristic.writeValue(chunk);
};

const describeCharacteristic = (
    characteristic: BluetoothRemoteGATTCharacteristic
) => {
    const { properties } = characteristic;
    const names = [
        'read',
        'write',
        'writeWithoutResponse',
        'notify',
        'indicate',
    ] as const;
    const offered = names.filter((name) => properties[name]);

    return `${shortUuid(characteristic.uuid)} (${offered.join(', ') || 'none'})`;
};

const findCharacteristic = (
    characteristics: BluetoothRemoteGATTCharacteristic[],
    ids: number[],
    usable: (characteristic: BluetoothRemoteGATTCharacteristic) => boolean
) =>
    ids
        .map((id) =>
            characteristics.find(
                (item) =>
                    shortUuid(item.uuid) === id.toString(16) && usable(item)
            )
        )
        .find((item) => item);

const isWaitOver = (error: unknown): error is Problem =>
    error instanceof Problem &&
    ['bridgeInUse', 'bridgeRecords', 'bridgeSilent'].includes(error.id);

export class BluetoothService implements MessageInterface {
    // Phones may wait forever for an adapter that is off or out of range.
    timing = {
        connect: 20000,
        // For all attempts together, after the connection dropped
        reconnect: 30000,
        // Between those attempts
        retry: 1000,
        // Ending this much later than planned means that the phone slept.
        slept: 1000,
        // For more attempts after that
        wake: 10000,
    };
    private _attempt = 0;
    // The controller, while this is connected to an adapter that only passes on CAN frames.
    // Otherwise it is an adapter with a serial service.
    private _bridge: VotolConnection | null = null;
    private _bridgeHint = new BehaviorSubject<BridgeHint | null>(null);
    private _canPackets = new Subject<CanPacket & { source: object }>();
    private _characteristic: BluetoothRemoteGATTCharacteristic | null = null;
    // Changes with every connection. What was started on another one must stop.
    private _connection = 0;
    private _device: BluetoothDevice | null = null;
    private _disconnectListener: (() => void) | null = null;
    private _hearsAll = false;
    private _lastDevice: BluetoothDevice | null = null;
    private _logService = di(LogService);
    private _lost = new Subject<Error>();
    private _notificationsListener: ((event: Event) => void) | null = null;
    private _receive = new Subject<Uint8Array>();
    // When to give up. It only starts over once a message was sent, so an adapter
    // that connects but doesn't work can't keep this busy forever.
    private _reconnectUntil: number | null = null;
    private _sendPromise = Promise.resolve();
    private _state = new BehaviorSubject(BluetoothState.CLOSED);
    private _writeCharacteristic: BluetoothRemoteGATTCharacteristic | null =
        null;

    constructor() {
        if (!this.supported()) {
            this._logService.event('Bluetooth not supported');
            return;
        }
    }

    // What an adapter for CAN frames hears on the bus. It is another "source" with every
    // connection.
    canPackets() {
        return this._canPackets.asObservable();
    }

    // Returns false when the user cancelled this. Rejects with a Problem. Can use
    // the last device again without asking. Or one that the user chose elsewhere, over USB.
    async connect(
        again = false,
        chosen: BluetoothDevice | null = null
    ): Promise<boolean> {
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
                chosen
                    ? `Using USB: ${chosen.name}`
                    : again
                      ? 'Using the last Bluetooth device'
                      : 'Requesting Bluetooth device'
            );
            const device =
                chosen ||
                (again && this._lastDevice) ||
                (await this._requestDevice());

            if (cancelled()) {
                return false;
            }

            if (!device) {
                this._logService.event('No Bluetooth device was chosen');
                this._state.next(BluetoothState.CLOSED);

                return false;
            }

            await adapterLeft();

            if (cancelled()) {
                return false;
            }

            claimAdapter('settings', device);
            this._device = device;
            this._reconnectUntil = null;
            this._logService.event(`Device selected: ${device.name}`);
            this._state.next(BluetoothState.CONNECTING);
            await connectTwice(device, this.timing.retry, cancelled, () =>
                this._connectInTime(this.timing.connect, cancelled)
            );
            this._lastDevice = chosen ? this._lastDevice : device;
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

            const problem = bluetoothProblem(error, this._device);
            this.disconnect();

            throw problem;
        }
    }

    // Also cancels connecting and reconnecting.
    async disconnect() {
        if (this._state.getValue() === BluetoothState.CLOSED) {
            await adapterLeft();

            return;
        }

        this._attempt += 1;
        const bridge = this._bridge;
        const device = this._device;
        // First, because the end of the connection also closes the bridge.
        const left = bridge?.leave();

        if (device) {
            this._endConnection();
            const disconnect = () => {
                this._logService.event('Disconnecting from GATT server');
                // This also ends an attempt to connect.
                device.gatt!.disconnect();
                releaseAdapter('settings', device);
            };

            if (left) {
                leaveAdapter(left.then(disconnect));
            } else {
                disconnect();
            }
        }

        this._device = null;
        this._state.next(BluetoothState.CLOSED);
        await adapterLeft();
    }

    // All CAN messages, or only those that the connection needs. Also for the next
    // connections.
    hearAll(hearsAll: boolean) {
        this._hearsAll = hearsAll;
        this._bridge?.hearAll(hearsAll);
    }

    // What the user has to do with an adapter for CAN frames
    hint() {
        return this._bridgeHint.asObservable();
    }

    // Fails when a write is not possible with this connection.
    async prepareWrite() {
        await this._bridge?.checkWrite();
    }

    // Updates the controller through an adapter for CAN frames.
    async updateFirmware(image: FirmwareImage, options: CanUploadOptions) {
        if (!this._bridge) {
            throw new Problem('firmwareAdapter', 'REV_5971 No CAN frames');
        }

        return this._bridge.updateFirmware(image, options);
    }

    // Only those adapters can hear the battery.
    get batteryLevel() {
        return this._bridge?.batteryLevel ?? null;
    }

    // The adapter only passes on CAN frames, like the Revvia CAN Bridge.
    get isBridge() {
        return !!this._bridge;
    }

    // Only for an adapter that passes on CAN frames
    async useChannel(channel: string) {
        await this._bridge?.useChannel(channel);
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

    // For when it isn't known what was sent. Ends this connection and connects
    // again with the same device, so nothing continues in the middle of a
    // message. Returns false when there is no connection.
    restart() {
        if (this._state.getValue() !== BluetoothState.CONNECTED) {
            return false;
        }

        this._logService.event('Restarting the Bluetooth connection');
        // Without the listener, because this isn't a drop.
        this._endConnection();
        this._device!.gatt!.disconnect();
        this._reconnect();

        return true;
    }

    async sendBytes(data: Uint8Array) {
        const bridge = this._bridge;

        if (bridge) {
            await bridge.send(Uint8Array.from(data));
            this._reconnectUntil = null;

            return;
        }

        if (!this._writeCharacteristic) {
            throw new Error('REV_3159 Not connected to a device');
        }

        // Can only send 20 bytes at a time. After a failure, everything that is
        // still queued also fails. Sending starts again with a new connection.
        const connection = this._connection;

        for (let i = 0; i < data.length; i += 20) {
            const chunk = data.slice(i, i + 20);
            this._sendPromise = this._sendPromise.then(() =>
                this._send(chunk, connection)
            );
        }

        await this._sendPromise;
        this._checkConnection(connection);
        this._reconnectUntil = null;
    }

    state() {
        return this._state.asObservable();
    }

    supported() {
        return 'bluetooth' in navigator;
    }

    private _checkConnection(connection: number) {
        if (connection !== this._connection) {
            throw new Error('REV_8291 Incomplete send - no longer connected');
        }
    }

    private async _connectInTime(ms: number, cancelled: () => boolean) {
        let late = false;
        await within(
            this._connectToDevice(() => late || cancelled()),
            ms,
            () => {
                late = true;

                return unreachable(
                    this._device,
                    'REV_1008 Connecting took too long'
                );
            }
        );

        if (cancelled()) {
            throw new Error('REV_4419 Disconnected while connecting');
        }

        const bridge = this._bridge;

        if (bridge) {
            await this._startBridge(bridge, cancelled);
        }

        this._setupDisconnectListener(cancelled);
    }

    // Stops with an error when it was cancelled while waiting. Then it must not
    // touch the device, unless nothing else is using it.
    private async _connectToDevice(cancelled: () => boolean) {
        const device = this._device!;
        const gatt = device.gatt!;
        const checkCancelled = () => {
            if (cancelled()) {
                if (this._device !== device) {
                    gatt.disconnect();
                }

                throw new Error('REV_4418 Disconnected while connecting');
            }
        };
        this._logService.event('Connecting to GATT server');
        const server = await gatt.connect();
        checkCancelled();
        this._logService.event('Getting service');
        let characteristics: BluetoothRemoteGATTCharacteristic[];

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

            if (errorName(error) === 'NotFoundError') {
                const bridge = await this._findBridge(device, server);
                checkCancelled();

                if (bridge) {
                    this._endConnection();
                    this._bridge = bridge;

                    return;
                }
            }

            gatt.disconnect();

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
            gatt.disconnect();
            throw new Problem(
                'adapterUnsupported',
                `REV_1006 This adapter is not supported yet, it can't ${characteristic ? 'send' : 'receive'} in a known way: ${characteristics.map(describeCharacteristic).join(', ')}`
            );
        }

        this._logService.event('Starting notifications');
        await restartNotifications(characteristic);
        checkCancelled();
        this._endConnection();
        this._characteristic = characteristic;
        this._writeCharacteristic = writeCharacteristic;
        this._sendPromise = Promise.resolve();
        this._setupNotificationsListener();
    }

    // Reports what the adapter offers, to diagnose adapters that aren't at hand.
    private async _describeServices(
        device: BluetoothDevice,
        server: BluetoothRemoteGATTServer
    ) {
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

    // Forgets everything that belongs to one connection. Messages that are only
    // partly sent stay like that.
    private _endConnection() {
        this._removeDisconnectListener();
        this._removeNotificationsListener();
        this._bridge?.close();
        this._bridge = null;
        this._characteristic = null;
        this._connection += 1;
        this._writeCharacteristic = null;
    }

    // An adapter for CAN frames. The homemade one has a service of its own.
    private async _findBridge(
        device: BluetoothDevice,
        server: BluetoothRemoteGATTServer
    ) {
        try {
            const log = (text: string) => this._logService.event(text);
            const usb: unknown = device;

            return new VotolConnection(
                usb instanceof UsbSlcan
                    ? new SlcanAdapter(usb, log)
                    : await Bridge.open(server, log),
                (message) => this._receive.next(message),
                log
            );
        } catch (error) {
            this._logService.event(`Could not reach the CAN Bridge: ${error}`);

            return null;
        }
    }

    // This takes as long as the user needs to pair and to turn the vehicle on, so the
    // time limit for connecting doesn't count here.
    private async _startBridge(
        bridge: VotolConnection,
        cancelled: () => boolean
    ) {
        const device = this._device!;
        const dropped = () => bridge.close();
        bridge.hint.subscribe((x) => this._bridgeHint.next(x));
        bridge.packets.subscribe((x) =>
            this._canPackets.next({ ...x, source: bridge })
        );
        bridge.hearAll(this._hearsAll);
        device.addEventListener('gattserverdisconnected', dropped);

        // It can have dropped before the listener was there.
        if (!device.gatt!.connected) {
            dropped();
        }

        try {
            await bridge.start();
        } finally {
            device.removeEventListener('gattserverdisconnected', dropped);
        }

        if (cancelled()) {
            throw new Error('REV_4417 Disconnected while connecting');
        }
    }

    // Keeps trying until the time is up. disconnect() stops it at any moment.
    private async _reconnect() {
        const attempt = this._attempt;
        const cancelled = () => attempt !== this._attempt;
        const device = this._device!;
        this._reconnectUntil ??= steadyNow() + this.timing.reconnect;
        const left = () => this._reconnectUntil! - steadyNow();
        let slept = false;
        let problem: unknown = new Error('REV_1010 It dropped again');
        this._state.next(BluetoothState.RECONNECTING);

        // Whoever got that state may have cancelled this.
        while (!cancelled() && left() > 0) {
            try {
                await this._connectInTime(left(), cancelled);
                this._state.next(BluetoothState.CONNECTED);

                return;
            } catch (error) {
                this._logService.event(
                    `Error reconnecting to Bluetooth device: ${error}`
                );
                problem = error;
            }

            // The adapter is there, but the vehicle is off, or somebody else uses it.
            // The user had enough time for that.
            if (isWaitOver(problem)) {
                break;
            }

            // Another attempt may be using the device already.
            if (!cancelled()) {
                device.gatt!.disconnect();
                await pause(Math.max(0, Math.min(this.timing.retry, left())));
            }

            // The time passed without trying. Only once, so this always ends.
            if (!cancelled() && !slept && left() < -this.timing.slept) {
                slept = true;
                this._reconnectUntil = steadyNow() + this.timing.wake;
            }
        }

        if (!cancelled()) {
            this.disconnect();
            this._lost.next(
                isWaitOver(problem)
                    ? problem
                    : new Problem(
                          isUsbDevice(device) ? 'cableLost' : 'bluetoothLost',
                          `REV_1009 ${problem}`
                      )
            );
        }
    }

    private _removeDisconnectListener() {
        if (this._disconnectListener) {
            this._logService.event('Removing disconnect listener');
            this._device?.removeEventListener(
                'gattserverdisconnected',
                this._disconnectListener
            );
            this._disconnectListener = null;
        }
    }

    private _removeNotificationsListener() {
        if (this._notificationsListener) {
            this._logService.event('Removing notifications listener');
            this._characteristic?.removeEventListener(
                'characteristicvaluechanged',
                this._notificationsListener
            );
            this._notificationsListener = null;
        }
    }

    private _requestDevice() {
        // Show every nearby BLE device rather than filtering on the serial
        // service UUID. Many of these HM-10 / CC2541-class adapters do not
        // advertise the 0xffe0 service in their advertising packet (they only
        // expose it in the GATT table after connecting). Android Chrome filters
        // the chooser strictly on advertised data, so a
        // `filters: [{services: [0xffe0]}]` request hides the adapter entirely
        // and it never appears for the user to pick. acceptAllDevices keeps it
        // visible; optionalServices still grants access to the serial service
        // after connecting, which Android requires.
        return chooseBluetoothDevice({
            acceptAllDevices: true,
            optionalServices: [
                SERIAL_SERVICE,
                ADAPTER_SERVICE,
                ...OTHER_SERIAL_SERVICES,
            ],
        });
    }

    private async _send(chunk: Uint8Array<ArrayBuffer>, connection: number) {
        this._checkConnection(connection);
        const characteristic = this._writeCharacteristic!;

        try {
            await write(characteristic, chunk);
        } catch (error) {
            throw new Error(
                `REV_1007 Sending ${chunk.length} bytes to ${describeCharacteristic(characteristic)} failed: ${error}`
            );
        }
    }

    private _setupDisconnectListener(cancelled: () => boolean) {
        this._removeDisconnectListener();
        this._logService.event('Setting up disconnect listener');
        this._disconnectListener = () => {
            if (cancelled()) {
                return;
            }

            this._logService.event(
                'Bluetooth device disconnected, trying to reconnect'
            );
            // Only one reconnect at a time. Connecting adds the listener again.
            this._endConnection();
            this._reconnect();
        };
        this._device!.addEventListener(
            'gattserverdisconnected',
            this._disconnectListener
        );
    }

    private _setupNotificationsListener() {
        this._logService.event('Setting up notifications listener');
        const listener = (event: Event) => {
            const value = (event.target as BluetoothRemoteGATTCharacteristic)
                .value;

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
        this._characteristic!.addEventListener(
            'characteristicvaluechanged',
            listener
        );
    }
}
