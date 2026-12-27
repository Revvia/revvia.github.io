// Simulated devices for recording. They do what the documents of the real ones
// say: docs/protocol.md of revvia-adapter, and gs_usb.c and candleLight_fw.

import {
    ADAPTER_SERVICE,
    COMMAND_CHARACTERISTIC,
    FRAMES_CHARACTERISTIC,
    STATUS_CHARACTERISTIC,
} from '../src/recording/adapter-protocol';
import type { CanFrame } from '../src/recording/frames';

const MEMORY = 4096;

const later = (ms = 0) => new Promise<void>((done) => setTimeout(done, ms));

export const frame = (id: number, ...data: number[]): CanFrame => ({
    data: Uint8Array.from(data),
    dlc: data.length,
    id,
    time: 0,
});

// A packet of the homemade adapter
export const framePacket = (sequence: number, frames: CanFrame[]) => {
    const bytes: number[] = [];
    const add = (value: number, size: number) => {
        for (let i = 0; i < size; i += 1) {
            bytes.push(Math.floor(value / 2 ** (8 * i)) % 256);
        }
    };
    add(0xc3, 1);
    add(frames.length, 1);
    add(sequence, 4);
    // Lost, left out and the filter
    add(0, 9);
    add(frames[0].time, 8);
    let last = frames[0].time;

    for (const { data, dlc, id, time } of frames) {
        const isExtended = id >= 0x80000000;
        const isRemote = !!(id & 0x40000000);
        add(time - last, 2);
        add((isExtended ? 0x80 : 0) | (isRemote ? 0x40 : 0) | dlc, 1);
        add(id & 0x1fffffff, isExtended ? 4 : 2);
        bytes.push(...data);
        last = time;
    }

    return new DataView(Uint8Array.from(bytes).buffer);
};

class SimCharacteristic extends EventTarget {
    notifying = false;
    value?: DataView;
    service: any;

    constructor(
        private _adapter: SimAdapter,
        private _read: () => DataView,
        private _write: (bytes: number[]) => void
    ) {
        super();
        this.service = { device: _adapter };
    }

    notify(value: DataView) {
        if (this._adapter.gatt.connected && this.notifying) {
            this.value = value;
            this.dispatchEvent(new Event('characteristicvaluechanged'));
        }
    }

    async readValue() {
        await this._ready();

        return this._read();
    }

    async startNotifications() {
        await this._ready();
        this.notifying = true;
    }

    async writeValueWithResponse(bytes: Uint8Array) {
        await this._ready();
        this._write([...bytes]);
    }

    private async _ready() {
        await later();

        if (!this._adapter.gatt.connected) {
            throw new DOMException(
                'GATT Server is disconnected.',
                'NetworkError'
            );
        }

        // Android refuses a second operation meanwhile.
        if (this._adapter.operating) {
            throw new DOMException(
                'GATT operation already in progress.',
                'NetworkError'
            );
        }

        this._adapter.operating = true;
        await later();
        this._adapter.operating = false;
    }
}

export class SimAdapter extends EventTarget {
    bitRate = 250;
    busErrors = 0;
    commands: number[][] = [];
    connects = 0;
    // Attempts to connect that fail
    failures = 0;
    filtered = false;
    firmware = [1, 0, 0];
    // It ignores commands.
    isDeaf = false;
    // The result of all commands. 0 means that it worked.
    result = 0;
    mtuTooSmall = false;
    // It disconnects when this command arrives.
    dropsAt = 0;
    lostEarly = 0;
    name = 'BLE Adapter';
    operating = false;
    // The service is missing.
    isOther = false;
    running = true;
    // Bits of the status and whether it may send
    sending = false;
    sequence = 0;
    // How many answers are empty, until pairing is done
    unpaired = 0;
    gatt = {
        connect: async () => {
            this.connects += 1;
            await later();

            if (this.failures) {
                this.failures -= 1;
                throw new DOMException('Connection failed.', 'NetworkError');
            }

            this.gatt.connected = true;
            this.operating = false;

            return {
                getPrimaryService: async (id: string) => {
                    if (this.isOther || id !== ADAPTER_SERVICE) {
                        throw new DOMException('No Services', 'NotFoundError');
                    }

                    return {
                        getCharacteristic: async (name: string) =>
                            this._characteristics[name],
                    };
                },
            };
        },
        connected: false,
        disconnect: () => this.drop(),
    };
    private _born = performance.now() - 5000;
    private _characteristics: Record<string, SimCharacteristic> = {};
    private _isStreaming = false;
    private _memory: CanFrame[] = [];

    constructor() {
        super();
        const none = () => new DataView(new ArrayBuffer(0));
        this._characteristics = {
            [COMMAND_CHARACTERISTIC]: new SimCharacteristic(this, none, (x) =>
                this._command(x)
            ),
            [FRAMES_CHARACTERISTIC]: new SimCharacteristic(
                this,
                none,
                () => {}
            ),
            [STATUS_CHARACTERISTIC]: new SimCharacteristic(
                this,
                () => {
                    if (this.unpaired) {
                        this.unpaired -= 1;

                        return none();
                    }

                    return this.status();
                },
                () => {}
            ),
        };
    }

    // Microseconds since it was switched on
    get time() {
        return Math.round((performance.now() - this._born) * 1000);
    }

    // The connection breaks.
    drop() {
        if (this.gatt.connected) {
            this.gatt.connected = false;
            this._isStreaming = false;
            Object.values(this._characteristics).forEach(
                (x) => (x.notifying = false)
            );
            this.dispatchEvent(new Event('gattserverdisconnected'));
        }
    }

    // These are on the bus now. "skip" is how many the connection loses.
    receive(frames: CanFrame[], skip = 0) {
        const { time } = this;
        const stored = frames.map((x) => ({ ...x, time }));
        this._memory = [...this._memory, ...stored].slice(-MEMORY);
        this.sequence += stored.length;

        if (this._isStreaming && !skip) {
            this._notifyFrames(this.sequence - stored.length, stored);
        }
    }

    restart() {
        this.drop();
        this._born = performance.now();
        this._memory = [];
        this.bitRate = 250;
        this.busErrors = 0;
        this.filtered = false;
        this.lostEarly = 0;
        this.sequence = 0;
    }

    sendRaw(value: DataView) {
        this._characteristics[FRAMES_CHARACTERISTIC].notify(value);
    }

    // Once per second, and after each command
    sendStatus() {
        this._characteristics[STATUS_CHARACTERISTIC].notify(this.status());
    }

    status() {
        const view = new DataView(new ArrayBuffer(43));
        view.setUint8(0, 1);
        view.setUint8(
            1,
            (this.sending ? 0x02 : 0x10) |
                (this.filtered ? 0x20 : 0) |
                (this.mtuTooSmall ? 0x04 : 0)
        );
        view.setUint8(2, this.running ? 1 : 0);
        view.setUint8(3, this.sending ? 1 : 0);
        view.setUint16(4, this.bitRate, true);
        view.setUint32(18, this.busErrors, true);
        view.setUint32(22, this.lostEarly, true);
        view.setUint32(30, this.time % 2 ** 32, true);
        view.setUint32(34, Math.floor(this.time / 2 ** 32), true);

        return view;
    }

    private _command(bytes: number[]) {
        this.commands.push(bytes);
        const [command, value] = bytes;
        const answer = [command | 0x80, this.result];

        if (command === this.dropsAt) {
            this.dropsAt = 0;
            this.drop();

            return;
        }

        if (command === 1) {
            answer.push(...this.firmware, 1, 0xc3);
        } else if (command === 2 && !this.isDeaf) {
            this.bitRate = value | (bytes[2] << 8);
        } else if (command === 7 && !this.isDeaf) {
            this.filtered = false;
        }

        this._characteristics[COMMAND_CHARACTERISTIC].notify(
            new DataView(Uint8Array.from(answer).buffer)
        );
        this.sendStatus();

        if (command === 3) {
            this._isStreaming = true;

            if (value) {
                this._replay();
            }
        } else if (command === 4) {
            this._isStreaming = false;
        }
    }

    private _notifyFrames(first: number, frames: CanFrame[]) {
        for (let i = 0; i < frames.length; i += 10) {
            this.sendRaw(framePacket(first + i, frames.slice(i, i + 10)));
        }
    }

    // One packet can't have more than 65 ms between two frames.
    private _replay() {
        const first = this.sequence - this._memory.length;
        this._memory.forEach((x, i) =>
            this.sendRaw(framePacket(first + i, [x]))
        );
    }
}

export class SimUsb {
    canClaim = true;
    canOpen = true;
    clock = 48e6;
    // Listen-only, loopback, one-shot, timestamps, identify
    features = 0b110011 | (1 << 4);
    config: any = null;
    // [request, value, 32 bit words]
    messages: number[][] = [];
    opened = false;
    productId = 0x606f;
    // Where its clock of 32 bits starts, in microseconds
    offset = 0;
    vendorId = 0x1d50;
    private _arrived: DataView[] = [];
    private _born = performance.now();
    private _waiting: { fail(x: unknown): void; give(x: any): void }[] = [];

    get configuration() {
        return this.config;
    }

    get reads() {
        return this._waiting.length;
    }

    get time() {
        return (
            (Math.round((performance.now() - this._born) * 1000) +
                this.offset) %
            2 ** 32
        );
    }

    async claimInterface(number: number) {
        if (number !== 0) {
            throw new Error('This is not the interface for CAN.');
        }

        if (!this.canClaim) {
            throw new DOMException(
                'Unable to claim interface.',
                'NetworkError'
            );
        }
    }

    async close() {
        this.opened = false;
        this._fail('The transfer was cancelled.');
    }

    async controlTransferIn(
        { request, value }: USBControlTransferParameters,
        length: number
    ) {
        await this._ready();
        this.messages.push([request, value]);
        const words =
            request === 4
                ? [this.features, this.clock, 1, 16, 1, 8, 4, 1, 1024, 1]
                : [this.time];
        const data = new DataView(new ArrayBuffer(length));
        words.forEach((x, i) => data.setUint32(i * 4, x, true));

        return { data, status: 'ok' };
    }

    async controlTransferOut(
        { request, value }: USBControlTransferParameters,
        bytes: ArrayBuffer
    ) {
        await this._ready();
        this.messages.push([request, value, ...new Uint32Array(bytes)]);

        return { bytesWritten: bytes.byteLength, status: 'ok' };
    }

    async open() {
        if (!this.canOpen) {
            throw new DOMException('Access denied.', 'SecurityError');
        }

        this.opened = true;
    }

    receive({ data, dlc, id }: CanFrame, flags = 0, echo = 0xffffffff) {
        const hasTime = !!(this.features & 16);
        const view = new DataView(new ArrayBuffer(hasTime ? 24 : 20));
        view.setUint32(0, echo, true);
        view.setUint32(4, id, true);
        view.setUint8(8, dlc);
        view.setUint8(10, flags);
        data.forEach((x, i) => view.setUint8(12 + i, x));

        if (hasTime) {
            view.setUint32(20, this.time, true);
        }

        this.receiveRaw(view);
    }

    receiveRaw(data: DataView, status = 'ok') {
        const next = this._waiting.shift();

        if (next) {
            next.give({ data, status });
        } else {
            this._arrived.push(data);
        }
    }

    async selectConfiguration() {
        const endpoint = (direction: string) => ({
            direction,
            endpointNumber: direction === 'in' ? 1 : 2,
            packetSize: 32,
        });
        this.config = {
            interfaces: [
                {
                    alternates: [
                        {
                            endpoints: [endpoint('in')],
                            interfaceClass: 0xfe,
                        },
                    ],
                    interfaceNumber: 1,
                },
                {
                    alternates: [
                        {
                            endpoints: [endpoint('out'), endpoint('in')],
                            interfaceClass: 0xff,
                        },
                    ],
                    interfaceNumber: 0,
                },
            ],
        };
    }

    transferIn() {
        return new Promise((give, fail) => {
            const data = this._arrived.shift();

            if (data) {
                give({ data, status: 'ok' });
            } else {
                this._waiting.push({ fail, give });
            }
        });
    }

    transferOut() {
        throw new Error('Something was sent on the bus!');
    }

    unplug() {
        this.opened = false;
        this._fail('The device was disconnected.');
    }

    private _fail(message: string) {
        this._waiting
            .splice(0)
            .forEach((x) => x.fail(new DOMException(message, 'NetworkError')));
    }

    private async _ready() {
        await later();

        if (!this.opened) {
            throw new DOMException(
                'The device must be opened first.',
                'InvalidStateError'
            );
        }
    }
}
