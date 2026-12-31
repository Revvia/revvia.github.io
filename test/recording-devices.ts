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
// How long each command is
const COMMAND_SIZES: Record<number, number> = {
    1: 1,
    2: 3,
    3: 2,
    4: 1,
    5: 1,
    7: 1,
};
const BIT_RATES = [125, 250, 500, 1000];

const later = (ms = 0) => new Promise<void>((done) => setTimeout(done, ms));

export const frame = (id: number, ...data: number[]): CanFrame => ({
    data: Uint8Array.from(data),
    dlc: data.length,
    id,
    time: 0,
});

// A packet of the homemade adapter. The filter is 0 when it is off.
export const framePacket = (
    sequence: number,
    frames: (CanFrame & { sent?: boolean })[],
    { filter = 0, leftOut = 0, lost = 0 } = {}
) => {
    const bytes: number[] = [];
    const add = (value: number, size: number) => {
        for (let i = 0; i < size; i += 1) {
            bytes.push(Math.floor(value / 2 ** (8 * i)) % 256);
        }
    };
    add(0xc3, 1);
    add(frames.length, 1);
    add(sequence, 4);
    add(lost, 4);
    add(leftOut, 4);
    add(filter, 1);
    add(frames[0].time, 8);
    let last = frames[0].time;

    for (const { data, dlc, id, sent, time } of frames) {
        const isExtended = id >= 0x80000000;
        const isRemote = !!(id & 0x40000000);
        add(time - last, 2);
        add(
            (isExtended ? 0x80 : 0) |
                (isRemote ? 0x40 : 0) |
                (sent ? 0x20 : 0) |
                dlc,
            1
        );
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
        private _read: (() => DataView) | null,
        private _write: ((bytes: number[]) => void) | null,
        private _notifies = true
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

        if (!this._read) {
            throw new DOMException('Not permitted.', 'NotSupportedError');
        }

        return this._read();
    }

    async startNotifications() {
        await this._ready();
        this._checkPaired();

        if (!this._notifies) {
            throw new DOMException('Not supported.', 'NotSupportedError');
        }

        this.notifying = true;
    }

    async writeValueWithResponse(bytes: Uint8Array) {
        await this._ready();
        this._checkPaired();

        if (!this._write) {
            throw new DOMException('Not permitted.', 'NotSupportedError');
        }

        this._write([...bytes]);
    }

    // Only reading makes the phone pair.
    private _checkPaired() {
        if (this._adapter.unpaired) {
            throw new DOMException('GATT Error: Not paired.', 'NetworkError');
        }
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
    // For so many statuses, the bus is closed.
    closed = 0;
    commands: number[][] = [];
    connects = 0;
    // Attempts to connect that fail
    failures = 0;
    filtered = false;
    // The bits at the end of its version. Null when it doesn't say them.
    features: number | null = 3;
    firmware = [1, 0, 0];
    // It can't send its memory, whatever its features say.
    refusesHistory = false;
    // It ignores commands.
    isDeaf = false;
    // It doesn't even answer.
    isDead = false;
    // Bluetooth is slower than the bus, so frames wait in the adapter until
    // flush().
    isSlow = false;
    // The result of all commands. 0 means that it checks them.
    result = 0;
    mtuTooSmall = false;
    // It disconnects when this command arrives.
    dropsAt = 0;
    lostEarly = 0;
    name = 'Revvia CAN Bridge';
    operating = false;
    // All frames since the last start or clearing
    received = 0;
    // The service is missing.
    isOther = false;
    running = true;
    // Bits of the status and whether it may send
    sending = false;
    sequence = 0;
    // The frames were started.
    streaming = false;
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
    private _backlog: DataView[] = [];
    private _characteristics: Record<string, SimCharacteristic> = {};
    private _memory: CanFrame[] = [];

    constructor() {
        super();
        const none = () => new DataView(new ArrayBuffer(0));
        this._characteristics = {
            [COMMAND_CHARACTERISTIC]: new SimCharacteristic(this, null, (x) =>
                this.command(x)
            ),
            [FRAMES_CHARACTERISTIC]: new SimCharacteristic(this, null, null),
            [STATUS_CHARACTERISTIC]: new SimCharacteristic(
                this,
                () => {
                    if (this.unpaired) {
                        this.unpaired -= 1;

                        return none();
                    }

                    return this.status();
                },
                null
            ),
        };
    }

    private get _hasHistory() {
        return (
            !this.refusesHistory &&
            (this.features === null || !!(this.features & 2))
        );
    }

    // Microseconds since it was switched on
    get time() {
        return Math.round((performance.now() - this._born) * 1000);
    }

    // The connection breaks.
    drop() {
        if (this.gatt.connected) {
            this.gatt.connected = false;
            this.streaming = false;
            this._backlog = [];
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
        this.received += stored.length;

        if (this.streaming && !skip) {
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
        this.received = 0;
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
        const isOpen = this.running && !this.closed;
        this.closed = Math.max(0, this.closed - 1);
        view.setUint8(0, 1);
        view.setUint8(
            1,
            (this.streaming ? 0x01 : 0) |
                (this.sending ? 0x02 : 0) |
                // CanBus::close() clears it.
                (isOpen && !this.sending ? 0x10 : 0) |
                (this.filtered ? 0x20 : 0) |
                (this.mtuTooSmall ? 0x04 : 0)
        );
        view.setUint8(2, isOpen ? 1 : 0);
        view.setUint8(3, this.sending ? 1 : 0);
        view.setUint16(4, this.bitRate, true);
        view.setUint32(10, this.received, true);
        view.setUint32(18, this.busErrors, true);
        view.setUint32(22, this.lostEarly, true);
        view.setUint32(30, this.time % 2 ** 32, true);
        view.setUint32(34, Math.floor(this.time / 2 ** 32), true);

        return view;
    }

    // Also from another program, which shares the connection
    command(bytes: number[]) {
        this.commands.push(bytes);
        const [command, value] = bytes;
        const rate = value | (bytes[2] << 8);
        let { result } = this;

        if (!result && !COMMAND_SIZES[command]) {
            result = 1;
        } else if (!result && bytes.length !== COMMAND_SIZES[command]) {
            result = 2;
        } else if (
            !result &&
            ((command === 2 && !BIT_RATES.includes(rate)) ||
                (command === 3 && value > (this._hasHistory ? 1 : 0)))
        ) {
            result = 3;
        }

        const answer = [command | 0x80, result];

        if (this.isDead) {
            return;
        }

        if (command === this.dropsAt) {
            this.dropsAt = 0;
            this.drop();

            return;
        }

        if (result) {
            // It changes nothing.
        } else if (command === 1) {
            answer.push(...this.firmware, 1, 0xc3, 0, 0x10, 32);

            if (this.features !== null) {
                answer.push(this.features, 0, 0, 0);
            }
        } else if (command === 2 && !this.isDeaf) {
            this.bitRate = rate;
            // In the status after this, and in one that is read
            this.closed = 2;
        } else if (command === 7 && !this.isDeaf) {
            this.filtered = false;
        } else if (command === 3) {
            this.streaming = true;
            this._backlog = [];
        } else if (command === 4) {
            this.streaming = false;
            this._backlog = [];
        } else if (command === 5) {
            this.busErrors = 0;
            this.lostEarly = 0;
            this.received = 0;
            this._memory = [];
        }

        this._characteristics[COMMAND_CHARACTERISTIC].notify(
            new DataView(Uint8Array.from(answer).buffer)
        );
        this.sendStatus();

        if (command === 3 && value && !result) {
            this._replay();
        }
    }

    flush() {
        this._backlog.splice(0).forEach((x) => this.sendRaw(x));
    }

    private _notifyFrames(first: number, frames: CanFrame[]) {
        for (let i = 0; i < frames.length; i += 10) {
            this._send(framePacket(first + i, frames.slice(i, i + 10)));
        }
    }

    // One packet can't have more than 65 ms between two frames.
    private _replay() {
        const first = this.sequence - this._memory.length;
        this._memory.forEach((x, i) => this._send(framePacket(first + i, [x])));
    }

    private _send(packet: DataView) {
        this._backlog.push(packet);

        if (!this.isSlow) {
            this.flush();
        }
    }
}

export class SimUsb {
    canClaim = true;
    canOpen = true;
    clock = 48e6;
    // Listen-only, loopback, one-shot, timestamps, identify
    features = 0b110011 | (1 << 4);
    config: any = null;
    // It is still plugged in, but answers nothing any more.
    isDead = false;
    // [request, value, 32 bit words]
    messages: number[][] = [];
    opened = false;
    productId = 0x606f;
    // Where its clock of 32 bits starts, in microseconds
    offset = 0;
    vendorId = 0x1d50;
    private _arrived: DataView[] = [];
    private _born = performance.now();
    private _claimed = false;
    // Only then it gives frames.
    private _started = false;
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

        this._claimed = true;
    }

    async close() {
        if (this.isDead) {
            await new Promise(() => {});
        }

        this.opened = false;
        this._claimed = false;
        this._fail('The transfer was cancelled.');
    }

    async controlTransferIn(
        setup: USBControlTransferParameters,
        length: number
    ) {
        await this._ready();
        const { request, value } = setup;
        this._check(setup, { 4: 40, 6: 4 }[request] === length);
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
        setup: USBControlTransferParameters,
        bytes: ArrayBuffer
    ) {
        await this._ready();
        const { request, value } = setup;
        this._check(setup, { 0: 4, 1: 20, 2: 8 }[request] === bytes.byteLength);
        const words = [...new Uint32Array(bytes)];
        this.messages.push([request, value, ...words]);

        if (request === 2) {
            this._started = words[0] === 1;
        }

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
        if (!this._started || this.isDead) {
            return;
        }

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

    transferIn(endpoint: number, length: number) {
        return new Promise((give, fail) => {
            if (!this._claimed || endpoint !== 1 || length !== 32) {
                throw new DOMException(
                    'The specified endpoint is not part of a claimed interface.',
                    'NotFoundError'
                );
            }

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

    // A real one answers anything else with a stall.
    private _check(
        { index, recipient, requestType }: USBControlTransferParameters,
        isLength: boolean
    ) {
        if (
            !this._claimed ||
            index !== 0 ||
            recipient !== 'interface' ||
            requestType !== 'vendor' ||
            !isLength
        ) {
            throw new DOMException('A transfer error.', 'NetworkError');
        }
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

        if (this.isDead) {
            await new Promise(() => {});
        }
    }
}
