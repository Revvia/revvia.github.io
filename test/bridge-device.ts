// A simulated Revvia CAN Bridge with a controller behind it, made from docs/protocol.md of
// its firmware. It uses nothing of the app's code for commands, so that a mistake there is
// noticed here.

import {
    ADAPTER_SERVICE,
    COMMAND_CHARACTERISTIC,
    FRAMES_CHARACTERISTIC,
    STATUS_CHARACTERISTIC,
} from '../src/recording/adapter-protocol';
import { framePacket } from './recording-devices';
import { SimController } from './votol-controller';

const SIZES: Record<number, number> = {
    0x01: 1,
    0x02: 3,
    0x03: 2,
    0x04: 1,
    0x06: 2,
    0x07: 1,
    0x08: 2,
    0x09: 10,
    0x0a: 2,
};
// The only IDs that the app wants without a ride
const isWanted = (id: number) =>
    (id >= 0x3f0 && id <= 0x3ff) || id === 0x90261051;
const FILTER = [
    [8, 0],
    // Of all CAN channels
    [9, 0, 0xf0, 3, 0, 0, 0xff, 3, 0, 0],
    [9, 1, 0x51, 0x10, 0x26, 0x10, 0x51, 0x10, 0x26, 0x10],
    [10, 2],
];

const later = (ms = 0) => new Promise<void>((done) => setTimeout(done, ms));

class Characteristic extends EventTarget {
    // A page that disconnected gets the values, and this one doesn't.
    lost = false;
    notifying = false;
    service: { device: SimBridge };
    value?: DataView;

    constructor(
        private _bridge: SimBridge,
        private _read: () => number[],
        private _write: (bytes: number[]) => void
    ) {
        super();
        this.service = { device: _bridge };
    }

    notify(bytes: number[]) {
        if (this.notifying && !this.lost && this._bridge.gatt.connected) {
            this.value = new DataView(Uint8Array.from(bytes).buffer);
            this.dispatchEvent(new Event('characteristicvaluechanged'));
        }
    }

    async readValue() {
        await this._bridge.operate();

        return new DataView(Uint8Array.from(this._read()).buffer);
    }

    async startNotifications() {
        await this._bridge.operate();
        this._bridge.checkPaired();
        this.notifying = true;
    }

    async stopNotifications() {
        await this._bridge.operate();
        this.lost = false;
        this.notifying = false;
    }

    async writeValueWithResponse(bytes: Uint8Array) {
        await this._bridge.operate();
        this._bridge.checkPaired();

        if (bytes.length > this._bridge.largestWrite) {
            throw new Error('GATT failed');
        }

        // The first byte for the controller is after the head of the first frame.
        if (bytes[0] === 0x14 && bytes[5] === this._bridge.failing) {
            throw new Error('GATT failed');
        }

        this._write([...bytes]);
    }
}

export class SimBridge extends EventTarget {
    bitRate = 250;
    // In the status
    busErrors = 0;
    // More of them for each look
    errorsReceived = 0;
    commands: number[][] = [];
    features = 0x17;
    // What the app must never do
    wrong: string[] = [];
    controller = new SimController((frames) => this._say(frames), this.wrong);
    // How long until an answer or frames arrive, as with slow Bluetooth
    delay = 0;
    // Each of these commands says once that it failed, after it was done.
    settingsThatFail: number[] = [];
    // For each look at the status
    framesReceived = 60;
    // A message with this first byte is sent, but this says nothing about it.
    keepsQuietAbout: number | null = null;
    // As in Chrome on Linux, for a paired device
    leaksLink = false;
    // How often somebody looked at the status
    looks = 0;
    // It looks for the bit rate.
    detecting = false;
    // The MTU minus 3
    largestWrite = 244;
    name = 'Revvia CAN Bridge';
    mtuTooSmall = false;
    // For the next message with this first byte: the result, and then nothing is sent
    refuses: { first: number; result: number } | null = null;
    // The next write ends after so many frames.
    stopsAfter: number | null = null;
    // The vehicle is on.
    traffic = true;
    // How many statuses are empty, until the user allowed pairing
    unpaired = 1;
    gatt = {
        connect: async () => {
            await later();
            this.gatt.connected = true;

            return {
                getPrimaryService: async (id: string) => {
                    if (id !== ADAPTER_SERVICE) {
                        throw new DOMException('No Services', 'NotFoundError');
                    }

                    return {
                        getCharacteristic: async (name: string) =>
                            this._characteristics[name],
                    };
                },
                getPrimaryServices: async () => [],
            };
        },
        connected: false,
        disconnect: () => (this.leaksLink ? this.leak() : this.drop()),
    };
    private _busy = false;
    private _characteristics: Record<string, Characteristic>;
    private _connection = 0;
    // Empty when everything is passed on
    private _filter: number[][] | null = null;
    private _isStarted = false;
    private _maySend = false;
    private _operating = false;
    private _received = 0;
    private _sequence = 0;

    constructor() {
        super();
        this._characteristics = {
            [COMMAND_CHARACTERISTIC]: new Characteristic(
                this,
                () => [],
                (x) => this._command(x)
            ),
            [FRAMES_CHARACTERISTIC]: new Characteristic(
                this,
                () => [],
                () => {}
            ),
            [STATUS_CHARACTERISTIC]: new Characteristic(
                this,
                () => this._status(),
                () => {}
            ),
        };
    }

    get isStarted() {
        return this._isStarted;
    }

    get maySend() {
        return this._maySend;
    }

    checkPaired() {
        if (this.unpaired) {
            throw new DOMException('GATT Error: Not paired.', 'NetworkError');
        }
    }

    // What a closed tab left, when the link stayed
    leaveOn() {
        this._maySend = true;
        this._isStarted = true;
    }

    // The page is disconnected, but the adapter doesn't notice that.
    leak() {
        if (this.gatt.connected) {
            this.gatt.connected = false;

            for (const characteristic of Object.values(this._characteristics)) {
                characteristic.lost = characteristic.notifying;
            }

            this.dispatchEvent(new Event('gattserverdisconnected'));
        }
    }

    drop() {
        if (this.gatt.connected) {
            this.gatt.connected = false;
            this._connection += 1;
            this._maySend = false;
            this._isStarted = false;

            for (const characteristic of Object.values(this._characteristics)) {
                characteristic.lost = false;
                characteristic.notifying = false;
            }

            this.dispatchEvent(new Event('gattserverdisconnected'));
        }
    }

    // These Bluetooth operations fail or never end.
    fails: (() => Promise<void>) | null = null;

    // How long each of them takes
    operation = 0;

    // A recording uses the same connection.
    streaming = false;
    // The first byte of a status
    statusFormat = 1;
    // Bluetooth can't send messages with this first byte.
    failing: number | null = null;

    // Android refuses a second operation meanwhile.
    async operate() {
        await this.fails?.();
        await later();

        if (!this.gatt.connected || this._operating) {
            this.wrong.push(this._operating ? 'Two operations' : '');
            throw new DOMException(
                this._operating ? 'already in progress' : 'disconnected',
                'NetworkError'
            );
        }

        this._operating = true;
        await later(this.operation);
        this._operating = false;
    }

    // Somebody else asks the controller.
    disturb() {
        this._stream([[0x0a, 0x55, 0xaa, 0xaa, 0, 0, 0, 0]], 0x3ff, false);
    }

    // Frames that never reach the page
    lose(count: number) {
        this._sequence += count;
    }

    // A frame that isn't from the controller
    receive(id: number, data: number[]) {
        this._stream([data], id, false);
    }

    private _answer(command: number, result: number, data: number[] = []) {
        const connection = this._connection;
        setTimeout(() => {
            if (connection === this._connection) {
                this._characteristics[COMMAND_CHARACTERISTIC].notify([
                    command | 0x80,
                    result,
                    ...data,
                ]);
            }
        }, this.delay);
    }

    private _command(bytes: number[]) {
        this.commands.push(bytes);
        const [command, ...values] = bytes;

        if (command === 0x14) {
            this._send(values);

            return;
        }

        // Revvia tries if a write fits, or the most that one command can send.
        if (command === 1 && [205, 241].includes(bytes.length)) {
            this._answer(command, 2);

            return;
        }

        if (SIZES[command] !== bytes.length) {
            this.wrong.push(`Not a command: ${bytes}`);
            this._answer(command, SIZES[command] ? 2 : 1);

            return;
        }

        if (command === 1) {
            this._answer(command, 0, [
                ...[1, 3, 0, 1, 0xc3, 0, 0x10, 32],
                ...[this.features, 0, 0, 0],
            ]);

            return;
        }

        // No other bit rate while it may send
        if (command === 2 && this._maySend) {
            this._answer(command, 4);

            return;
        }

        if (command === 2) {
            this.bitRate = values[0] | (values[1] << 8);
            this.detecting = false;
        } else if (command === 3) {
            this._isStarted = true;
        } else if (command === 4) {
            this._isStarted = false;
        } else if (command === 6) {
            this._maySend = values[0] === 1;

            if (
                this._maySend &&
                (this.bitRate !== 250 || this.errorsReceived > 6)
            ) {
                this.wrong.push('Sending on a bus that it does not know');
            }
        } else if (command === 7) {
            this._filter = [];
        } else if (command === 8) {
            this._filter = [bytes];
        } else {
            this._filter!.push(bytes);
        }

        const failure = this.settingsThatFail.indexOf(command);
        this.settingsThatFail = this.settingsThatFail.filter(
            (_x, i) => i !== failure
        );
        this._answer(command, failure < 0 ? 0 : 3);
    }

    private _say(frames: number[][]) {
        this._stream(frames, this.controller.requestId - 1, false);
    }

    private async _send(bytes: number[]) {
        const command = 0x14;

        if (bytes.length > 243) {
            this.wrong.push('Too long');
        }

        if (!this._maySend) {
            return this._answer(command, 6);
        }

        if (this._busy) {
            this.wrong.push('Sent while it still sends');

            return this._answer(command, 4);
        }

        if (this.refuses?.first === bytes[4]) {
            const { result } = this.refuses;
            this.refuses = null;

            return this._answer(command, result);
        }

        if (this.keepsQuietAbout === bytes[4]) {
            return;
        }

        this._busy = true;
        let count = 0;

        // Goes on without a connection
        for (let at = 0; at < bytes.length; at += 12) {
            const [pause, flags, low, high] = bytes.slice(at);

            const id = low + high * 256;

            if (flags !== 8 || !(id & 1) || id < 0x3f1 || id > 0x3ff) {
                this.wrong.push(`Not for the controller: ${bytes.slice(at)}`);
            }

            if (pause) {
                await later(pause);
            }

            if (
                !this.traffic ||
                (bytes[4] === 0x07 && count === this.stopsAfter)
            ) {
                this.stopsAfter = null;
                this._busy = false;

                return this._answer(command, 14, [count]);
            }

            const data = bytes.slice(at + 4, at + 12);
            this._stream([data], id, true);

            if (id === this.controller.requestId) {
                this.controller.receive(data);
            }

            count += 1;
        }

        this._busy = false;

        this._answer(command, 0, [count]);
    }

    private _status() {
        if (this.unpaired) {
            this.unpaired -= 1;

            return [];
        }

        const status = new Array<number>(44).fill(0);
        const isStreaming = this.streaming || this._isStarted;
        this.looks += 1;
        this._received += this.traffic ? this.framesReceived : 0;
        this.busErrors += this.errorsReceived;
        status[0] = this.statusFormat;
        status[1] =
            (this._maySend ? 0x02 : 0x10) |
            (isStreaming ? 0x01 : 0) |
            (this.detecting ? 0x08 : 0) |
            (this.mtuTooSmall ? 0x04 : 0);
        status[2] = 1;
        status[4] = this.bitRate & 0xff;
        status[5] = this.bitRate >> 8;
        status[10] = this._received & 0xff;
        status[11] = this._received >> 8;
        status[18] = this.busErrors & 0xff;
        status[19] = this.busErrors >> 8;

        return status;
    }

    private _stream(frames: number[][], id: number, isOwn: boolean) {
        if (!this._isStarted) {
            return;
        }

        const isFiltered = !!this._filter?.length;

        if (
            !this._filter ||
            (isFiltered && `${this._filter}` !== `${FILTER}`)
        ) {
            this.wrong.push(`Another filter: ${this._filter?.join(' ')}`);
        }

        if (isFiltered && !isOwn && !isWanted(id)) {
            return;
        }

        const connection = this._connection;
        const packet = framePacket(
            this._sequence,
            frames.map((data) => ({
                data: Uint8Array.from(data),
                dlc: data.length,
                id,
                isOwn,
                time: 1000,
            })),
            { filter: isFiltered ? 1 : 0 }
        );
        this._sequence += frames.length;
        setTimeout(() => {
            if (connection === this._connection) {
                this._characteristics[FRAMES_CHARACTERISTIC].notify([
                    ...new Uint8Array(packet.buffer),
                ]);
            }
        }, this.delay);
    }
}
