// Puts a simulated adapter for Bluetooth behind a serial port, as in "USB" of
// docs/protocol.md of its firmware. It uses nothing of the app's code for lines.

import {
    ADAPTER_SERVICE,
    COMMAND_CHARACTERISTIC,
    FRAMES_CHARACTERISTIC,
    STATUS_CHARACTERISTIC,
} from '../src/recording/adapter-protocol';
import { SimFirmware, SimPort } from './slcan-devices';

interface SimDevice extends EventTarget {
    drop(): void;
    gatt: { connect(): Promise<any>; connected: boolean };
}

const checksum = (text: string) => {
    let sum = 0;

    for (const byte of [
        text.charCodeAt(0),
        ...Buffer.from(text.slice(1), 'hex'),
    ]) {
        for (let bit = 7; bit >= 0; bit -= 1) {
            const isOdd = (sum >> 15) ^ ((byte >> bit) & 1);
            sum = ((sum << 1) & 0xffff) ^ (isOdd ? 0x1021 : 0);
        }
    }

    const hex = sum.toString(16).toUpperCase().padStart(4, '0');

    return hex.slice(2) + hex.slice(0, 2);
};

export const simLine = (text: string) => `!${text}${checksum(text)}\r`;

const hexOf = (view: DataView) =>
    Buffer.from(view.buffer, view.byteOffset, view.byteLength)
        .toString('hex')
        .toUpperCase();

export class BridgeFirmware extends SimFirmware {
    // What the app sent, without the checksum
    lines: string[] = [];
    // Older firmware knows nothing of this.
    isOld = false;
    // It doesn't say that the connection is there, for so many times.
    ignoredHellos = 0;
    // Another program uses it: the bit in the status
    inUse = false;
    // It says nothing at the moment.
    isQuiet = false;
    statusEvery = 5;
    private _connection = new AbortController();
    private _line = '';
    private _characteristics: Record<string, any> = {};
    private _jobs: Promise<unknown> = Promise.resolve();

    constructor(readonly device: SimDevice) {
        super();
    }

    // The connection ends, as after holding the button.
    end() {
        this.device.drop();
        this.send('X');
    }

    send(text: string) {
        if (!this.isQuiet) {
            // In pieces, as USB brings it
            (`\r${simLine(text)}`.match(/[^]{1,64}/g) ?? []).forEach((x) =>
                this.say(x)
            );
        }
    }

    take(byte: number) {
        if (byte !== 13) {
            this._line += String.fromCharCode(byte);

            return;
        }

        const line = this._line;
        this._line = '';
        const text = line.slice(1, -4);

        if (!line || this.isOld) {
            return;
        }

        if (`${line}\r` !== simLine(text)) {
            throw new Error(`Damaged: ${line}`);
        }

        this.lines.push(text);

        if (text[0] === 'H') {
            this._do(() => this._greet(text));
        } else if (text[0] === 'B') {
            this.device.drop();
        } else {
            // After what came before it, such as another hello
            this._do(async () => {
                if (!this.device.gatt.connected) {
                    this.send('X');
                } else if (text[0] === 'C') {
                    await this._characteristics[
                        COMMAND_CHARACTERISTIC
                    ].writeValueWithResponse(Buffer.from(text.slice(1), 'hex'));
                }
            });
        }
    }

    // One at a time, as the simulated Bluetooth wants it. It can disconnect meanwhile.
    private _do(job: () => Promise<unknown>) {
        this._jobs = this._jobs.then(job).catch(() => {});
    }

    private async _greet(text: string) {
        if (this.ignoredHellos) {
            this.ignoredHellos -= 1;

            return;
        }

        this.device.drop();
        this._connection.abort();
        const { signal } = (this._connection = new AbortController());
        const server = await this.device.gatt.connect();
        const service = await server.getPrimaryService(ADAPTER_SERVICE);

        for (const [id, letter] of [
            [COMMAND_CHARACTERISTIC, 'A'],
            [FRAMES_CHARACTERISTIC, 'F'],
            [STATUS_CHARACTERISTIC, 'S'],
        ]) {
            const characteristic = await service.getCharacteristic(id);
            this._characteristics[id] = characteristic;

            if (characteristic && letter !== 'S') {
                characteristic.addEventListener(
                    'characteristicvaluechanged',
                    () => this.send(`${letter}${hexOf(characteristic.value)}`),
                    { signal }
                );
                await characteristic.startNotifications();
            }
        }

        this.send(`G${text.slice(1)}`);
        this._sendStatus(signal);
    }

    private _sendStatus(signal: AbortSignal) {
        this._do(async () => {
            if (signal.aborted) {
                return;
            }

            const view: DataView =
                await this._characteristics[STATUS_CHARACTERISTIC].readValue();
            const copy = new DataView(
                view.buffer.slice(0) as ArrayBuffer,
                view.byteOffset,
                view.byteLength
            );
            copy.setUint8(1, copy.getUint8(1) | (this.inUse ? 0x80 : 0));
            this.send(`S${hexOf(copy)}`);
            setTimeout(() => this._sendStatus(signal), this.statusEvery);
        });
    }
}

export class BridgePort extends SimPort {
    override usbProductId = 0x8478;
    override usbVendorId = 0x303a;

    constructor(readonly bridge: BridgeFirmware) {
        super(bridge);
    }

    // It also gets its power from there.
    override unplug() {
        this.bridge.device.drop();
        super.unplug();
        // This one never comes back.
        this.isBusy = true;
    }
}

// The same over WebUSB, as on Android. Here the browser's own device has no streams.
export class BridgeUsbDevice {
    configuration = {
        interfaces: [
            { alternates: [{ endpoints: [], interfaceClass: 2 }] },
            {
                alternates: [
                    {
                        endpoints: [
                            { direction: 'out', endpointNumber: 1 },
                            { direction: 'in', endpointNumber: 1 },
                        ],
                        interfaceClass: 10,
                    },
                ],
            },
        ].map((x, interfaceNumber) => ({ ...x, interfaceNumber })),
    };
    productId = 0x8478;
    vendorId = 0x303a;
    private _reader: ReadableStreamDefaultReader<Uint8Array> | null = null;
    private _writer: WritableStreamDefaultWriter<Uint8Array> | null = null;

    constructor(readonly port: BridgePort) {}

    async claimInterface() {}

    async close() {
        const { _reader: reader, _writer: writer } = this;
        this._reader = null;
        this._writer = null;
        await reader?.cancel().catch(() => {});
        reader?.releaseLock();
        writer?.releaseLock();
        await this.port.close();
    }

    async controlTransferOut() {
        return { status: 'ok' };
    }

    async open() {
        await this.port.open({});
        this._reader = this.port.readable!.getReader();
        this._writer = this.port.writable!.getWriter();
        this._writer.closed.catch(() => {});
    }

    async transferIn() {
        const { done, value } = await this._reader!.read();

        if (done) {
            throw new DOMException('Closed.', 'AbortError');
        }

        return { data: new DataView(value.buffer), status: 'ok' };
    }

    async transferOut(_endpoint: number, data: Uint8Array) {
        await this._writer!.write(data);
        // Unlike a serial port, it waits until the device has it.
        await new Promise((done) => setTimeout(done, 1));

        return { status: 'ok' };
    }
}
