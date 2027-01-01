// A simulated Revvia CAN Bridge with a controller behind it, made from docs/protocol.md
// and docs/controller.md of its firmware. It uses nothing of the app's code for
// messages, so that a mistake there is noticed here.

import {
    ADAPTER_SERVICE,
    COMMAND_CHARACTERISTIC,
    STATUS_CHARACTERISTIC,
} from '../src/recording/adapter-protocol';
import { fromHex } from './helpers';

// The settings of a Sondors Metacycle as they were on the CAN bus. From
// test/recorded.h of the firmware, without the start and the checksum.
export const RECORDED = fromHex(
    `00 02 5c 03 3a 02 0a 78 00 e8 26 26 02 00 00 00 00 fa 00 50 64 64 b8 0b e0 2e 70 17
    04 25 08 78 1e 0a 78 00 8c af b4 69 00 54 24 d4 24 0a 70 10 23 00 00 04 cc 0c e8 03
    b0 04 51 5a 14 2c 01 88 13 28 00 0a 00 c0 00 c0 80 c8 0b c0 25 c0 11 c3 00 c0 00 58
    00 00 c0 0f c0 8a c0 09 c2 10 c1 07 c2 00 c0 92 cb 00 3a c7 0f df 52 ff 00 00 00 00
    51 00 d2 05 00 00 00`
);

const SETTINGS = 119;
const SIZES: Record<number, number> = {
    0x01: 1,
    0x02: 3,
    0x06: 3,
    0x10: 1,
    0x11: 2,
    0x12: 122,
    0x13: 1,
};

const later = (ms = 0) => new Promise<void>((done) => setTimeout(done, ms));

const crc = (bytes: number[]) =>
    bytes.reduce((sum, byte) => {
        let x = sum ^ (byte << 8);

        for (let i = 0; i < 8; i += 1) {
            x = ((x << 1) ^ (x & 0x8000 ? 0x1021 : 0)) & 0xffff;
        }

        return x;
    }, 0);

class Characteristic extends EventTarget {
    notifying = false;
    value?: DataView;

    constructor(
        private _bridge: SimBridge,
        private _read: () => number[],
        private _write: (bytes: number[]) => void
    ) {
        super();
    }

    notify(bytes: number[]) {
        if (this.notifying && this._bridge.gatt.connected) {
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

    async writeValueWithResponse(bytes: Uint8Array) {
        await this._bridge.operate();
        this._bridge.checkPaired();

        if (bytes[0] === this._bridge.failing) {
            throw new Error('GATT failed');
        }

        this._write([...bytes]);
    }
}

export class SimBridge extends EventTarget {
    bitRate = 250;
    // When each command arrived
    times: number[] = [];
    commands: number[][] = [];
    features = 0x0b;
    // The settings that stay without power, and the ones that it uses
    memory = [...RECORDED];
    running = [...RECORDED];
    name = 'Revvia CAN Bridge';
    // Results of the next commands to the controller, instead of asking it
    failures: number[] = [];
    // Fault 9 is in the live values.
    hasMemoryFault = false;
    // How much of the live values it sends
    liveSize = 17;
    // The result of a write that isn't stored. It can change what is read.
    onWrite: ((written: number[]) => number) | null = null;
    // The same for a restart
    onRestart: (() => number) | null = null;
    // Nobody hears an answer to these commands.
    lost: number[] = [];
    rebootTime = 10;
    restarts = 0;
    storingTime = 10;
    // How long the controller needs to answer to a write
    writingTime = 1;
    // The vehicle is on.
    traffic = true;
    // How many statuses are empty, until the user allowed pairing
    unpaired = 1;
    writes = 0;
    // What the app must never do
    wrong: string[] = [];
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
        disconnect: () => this.drop(),
    };
    private _busy = false;
    private _characteristics: Record<string, Characteristic>;
    private _connection = 0;
    private _failed = false;
    private _hasRead = false;
    private _mayRead = false;
    private _offUntil = 0;
    private _operating = false;
    private _storingUntil = 0;
    private _writeUntil = 0;

    constructor() {
        super();
        this._characteristics = {
            [COMMAND_CHARACTERISTIC]: new Characteristic(
                this,
                () => [],
                (x) => this._command(x)
            ),
            [STATUS_CHARACTERISTIC]: new Characteristic(
                this,
                () => this._status(),
                () => {}
            ),
        };
    }

    get mayRead() {
        return this._mayRead;
    }

    get mayWrite() {
        return performance.now() < this._writeUntil;
    }

    checkPaired() {
        if (this.unpaired) {
            throw new DOMException('GATT Error: Not paired.', 'NetworkError');
        }
    }

    drop() {
        if (this.gatt.connected) {
            this.gatt.connected = false;
            this._connection += 1;
            this._close();
            this._failed = false;
            this._hasRead = false;
            this._characteristics[COMMAND_CHARACTERISTIC].notifying = false;
            this.dispatchEvent(new Event('gattserverdisconnected'));
        }
    }

    // These Bluetooth operations fail or never end.
    fails: (() => Promise<void>) | null = null;

    // A recording uses the same connection.
    streaming = false;
    // The first byte of a status
    statusFormat = 1;
    // Bluetooth can't send this command.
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
        await later();
        this._operating = false;
    }

    // Too many errors on the CAN bus
    busOff() {
        this._close();
        this._failed = true;
    }

    private _answer(command: number, result: number, data: number[] = []) {
        this._characteristics[COMMAND_CHARACTERISTIC].notify([
            command | 0x80,
            result,
            ...data,
        ]);
    }

    private _ask(bytes: number[]) {
        const [command] = bytes;
        const connection = this._connection;
        const isChange = command >= 0x12;
        const now = performance.now();

        if (this._busy) {
            return this._answer(command, 4);
        }

        if (this._failed) {
            return this._answer(command, 16);
        }

        if (!(isChange ? this.mayWrite : this._mayRead)) {
            return this._answer(command, 6);
        }

        if (command === 0x12) {
            const block = bytes.slice(1);
            const sum = block[119] | (block[120] << 8);

            if (sum !== crc(block.slice(0, SETTINGS))) {
                this.wrong.push('A wrong checksum');

                return this._answer(command, 3);
            }
        }

        if (isChange && now < this._storingUntil) {
            return this._answer(command, 4);
        }

        if ((command === 0x11 || command === 0x12) && !this._hasRead) {
            return this._answer(command, 12);
        }

        this._busy = true;
        setTimeout(
            () => {
                this._busy = false;
                const [result, data = []] = this._controller(bytes);

                if (
                    connection === this._connection &&
                    !this._forgets(command)
                ) {
                    this._answer(command, result, data);
                }
            },
            command === 0x12 ? this.writingTime : 1
        );
    }

    private _close() {
        this._mayRead = false;
        this._writeUntil = 0;
    }

    private _command(bytes: number[]) {
        this.commands.push(bytes);
        this.times.push(performance.now());
        const [command, ...values] = bytes;

        if (SIZES[command] !== bytes.length) {
            this.wrong.push(`Not a command: ${bytes}`);

            return this._answer(command, SIZES[command] ? 2 : 1);
        }

        if (command === 1) {
            this._answer(command, 0, [
                1,
                1,
                0,
                1,
                0xc3,
                0,
                0x10,
                32,
                this.features,
                0,
                0,
                0,
            ]);
        } else if (command === 2) {
            this.bitRate = values[0] | (values[1] << 8);
            this._answer(command, 0);
        } else if (command === 6) {
            this._answer(command, this._permit(values[0], values[1]));
        } else {
            this._ask(bytes);
        }
    }

    // What the controller does
    private _controller(bytes: number[]): [number, number[]?] {
        const [command] = bytes;
        const now = performance.now();

        if (this.failures.length) {
            return [this.failures.shift()!];
        }

        if (now < this._offUntil) {
            return [9];
        }

        if (command === 0x10) {
            this._hasRead = true;

            return [0, [...this.running]];
        }

        if (command === 0x11) {
            // As recorded
            return [
                0,
                [
                    ...[0x02, 0xf5, 0xff, 0xff, 0, 0, 0],
                    ...[this.hasMemoryFault ? 0x02 : 0, 0, 0, 0],
                    ...[0x33, 0x32, 0, 0, 0x09, 0],
                ].slice(0, this.liveSize),
            ];
        }

        if (command === 0x12 && this.onWrite) {
            return [
                this.onWrite([
                    ...bytes.slice(1, 1 + 112),
                    ...this.running.slice(112),
                ]),
            ];
        }

        if (command === 0x13 && this.onRestart) {
            return [this.onRestart()];
        }

        if (command === 0x12) {
            this.writes += 1;
            // The adapter puts in the calibration that it read.
            this.running = [
                ...bytes.slice(1, 1 + 112),
                ...this.running.slice(112),
            ];
            this._storingUntil = now + this.storingTime;
            this.memory = [...this.running];
        } else {
            this.restarts += 1;
            this._offUntil = now + this.rebootTime;
            this.running = [...this.memory];
        }

        return [0];
    }

    private _forgets(command: number) {
        const i = this.lost.indexOf(command);
        this.lost.splice(i, i < 0 ? 0 : 1);

        return i >= 0;
    }

    private _permit(mode: number, seconds: number) {
        if (mode === 0) {
            this._close();

            return 0;
        }

        if (this._failed) {
            return 16;
        }

        if (!this._mayRead && (this.bitRate !== 250 || !this.traffic)) {
            return 7;
        }

        this._mayRead = true;
        this._writeUntil = mode === 1 ? performance.now() + seconds * 1000 : 0;

        return 0;
    }

    private _status() {
        if (this.unpaired) {
            this.unpaired -= 1;

            return [];
        }

        const status = new Array<number>(44).fill(0);
        status[0] = this.statusFormat;
        status[1] = (this._mayRead ? 0x02 : 0x10) | (this.streaming ? 0x01 : 0);
        status[2] = 1;
        status[4] = this.bitRate & 0xff;
        status[5] = this.bitRate >> 8;
        status[43] = Math.ceil(
            Math.max(0, this._writeUntil - performance.now()) / 1000
        );

        return status;
    }
}
