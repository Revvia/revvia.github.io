// The Revvia CAN Bridge over USB. It has the same commands, status and frames there as
// over Bluetooth, in lines of text, see "USB" in docs/protocol.md of its firmware. So
// this looks like a BluetoothDevice, with the parts that Bridge and BluetoothSource use.

import {
    ADAPTER_NAME,
    ADAPTER_SERVICE,
    COMMAND_CHARACTERISTIC,
    FRAMES_CHARACTERISTIC,
    STATUS_CHARACTERISTIC,
} from '../recording/adapter-protocol';
import { crc16 } from '../controller/can-block';
import { pause, within } from '../controller/async';
import { Problem } from '../controller/problem';
import { steadyNow } from '../controller/clock';
import { deviceFinder, notConnected, Port, UsbDevice } from './usb-device';

// The same as in src/usb_serial.cpp of its firmware. Other devices with an Espressif chip
// can have them too, so only its answer shows that it is the adapter.
export const BRIDGE_DEVICE = { usbProductId: 0x4001, usbVendorId: 0x303a };
// The USB port that is built into every ESP32-S3. The adapter has it while it waits for a
// new firmware, and always with a firmware before 2.2.
export const CHIP_DEVICE = { usbProductId: 0x1001, usbVendorId: 0x303a };

const isDevice = (port: Port, wanted: typeof BRIDGE_DEVICE) => {
    const { usbProductId, usbVendorId } = port.getInfo();

    return (
        usbProductId === wanted.usbProductId &&
        usbVendorId === wanted.usbVendorId
    );
};

export const isBridgePort = (port: Port) => isDevice(port, BRIDGE_DEVICE);

export const isChipPort = (port: Port) => isDevice(port, CHIP_DEVICE);

// More than any line of it
const MAX_LINE = 4096;

enum ToBridge {
    BYE = 'B',
    COMMAND = 'C',
    HELLO = 'H',
    STILL_HERE = 'K',
}

enum FromBridge {
    ANSWER = 'A',
    FRAMES = 'F',
    GONE = 'X',
    GREETING = 'G',
    STATUS = 'S',
}

const toHex = (bytes: readonly number[]) =>
    bytes.map((x) => x.toString(16).toUpperCase().padStart(2, '0')).join('');

export const bridgeLine = (kind: string, content: readonly number[] = []) => {
    const sum = crc16([kind.charCodeAt(0), ...content]);

    return `!${kind}${toHex([...content, sum & 0xff, sum >> 8])}\r`;
};

// Null for everything else, also when it is damaged
export const readBridgeLine = (line: string) => {
    if (!/^![A-Z]([0-9A-F]{2}){2,}$/.test(line)) {
        return null;
    }

    const kind = line[1];
    const content = (line.slice(2, -4).match(/../g) ?? []).map((x) =>
        parseInt(x, 16)
    );

    return `${line}\r` === bridgeLine(kind, content) ? { content, kind } : null;
};

class Characteristic extends EventTarget {
    value?: DataView;
    readonly service: { device: UsbBridge };
    // Nobody has seen this value yet.
    private _isNew = false;
    private _notifies = false;
    private _reading: {
        reject(error: Error): void;
        resolve(value: DataView): void;
    }[] = [];

    constructor(
        device: UsbBridge,
        private _write: (bytes: number[]) => Promise<void>
    ) {
        super();
        this.service = { device };
    }

    // The next one, because the adapter sends its status again and again.
    async readValue() {
        if (!this.service.device.gatt.connected) {
            throw notConnected();
        }

        if (this._isNew) {
            this._isNew = false;

            return this.value!;
        }

        return new Promise<DataView>((resolve, reject) =>
            this._reading.push({ reject, resolve })
        );
    }

    receive(content: number[]) {
        this.value = new DataView(Uint8Array.from(content).buffer);
        const reading = this._reading.splice(0);
        reading.forEach((x) => x.resolve(this.value!));
        this._isNew = !reading.length && !this._notifies;

        if (this._notifies) {
            this.dispatchEvent(new Event('characteristicvaluechanged'));
        }
    }

    reset() {
        this._isNew = false;
        this._notifies = false;
        this._reading.splice(0).forEach((x) => x.reject(notConnected()));
    }

    async startNotifications() {
        this._notifies = true;
    }

    async writeValueWithResponse(bytes: Uint8Array) {
        await this._write([...bytes]);
    }
}

// From the hello until the connection ends
interface Greeting {
    isGreeted: boolean;
    nonce: number[];
    // After the greeting and the first status. Fails when the port closes before that.
    ready: Promise<void>;
    settle(error?: Error): void;
}

const newGreeting = (): Greeting => {
    let settle = (_error?: Error) => {};
    const ready = new Promise<void>((resolve, reject) => {
        settle = (error) => (error ? reject(error) : resolve());
    });
    ready.catch(() => {});

    return {
        isGreeted: false,
        nonce: [...crypto.getRandomValues(new Uint8Array(4))],
        ready,
        settle,
    };
};

class UsbBridge extends UsbDevice {
    static timing = {
        // How often to look whether something arrived
        check: 2000,
        close: 3000,
        // Until the adapter says that the connection began. It may still be
        // starting, when it was just plugged in.
        greeting: 6000,
        // Between attempts
        hello: 500,
        // With the greeting, this is less than what the services wait for a connection.
        open: 10000,
        // Its status comes every second. After this it is asked whether it is there, for
        // example because this computer slept.
        quiet: 3500,
        silent: 10000,
    };
    readonly name = ADAPTER_NAME;
    // The adapter also notices by itself after some seconds that this is gone.
    protected readonly goodbye = bridgeLine(ToBridge.BYE);
    private _characteristics: Record<string, Characteristic>;
    private _greeting = newGreeting();
    // When something arrived last
    private _heard = 0;
    private _watching: ReturnType<typeof setInterval> | undefined;

    constructor(port: Port) {
        super(port);
        const refuse = () => Promise.reject(notConnected());
        this._characteristics = {
            [COMMAND_CHARACTERISTIC]: new Characteristic(this, (bytes) =>
                this._command(bytes)
            ),
            [FRAMES_CHARACTERISTIC]: new Characteristic(this, refuse),
            [STATUS_CHARACTERISTIC]: new Characteristic(this, refuse),
        };
    }

    protected get timing() {
        return UsbBridge.timing;
    }

    protected accepts(port: Port) {
        return isBridgePort(port);
    }

    protected async begin() {
        await within(
            Promise.all([this._greet(), this._greeting.ready]),
            UsbBridge.timing.greeting,
            () => new Problem('bridgeNoUsb', 'REV_6702 No answer over USB')
        );
    }

    protected ended() {
        clearInterval(this._watching);
        this._greeting.settle(notConnected());
        Object.values(this._characteristics).forEach((x) => x.reset());
    }

    protected newReader() {
        let rest = '';
        this._greeting = newGreeting();
        this._heard = steadyNow();
        this._watching = setInterval(
            () => this._watch(),
            UsbBridge.timing.check
        );

        return (bytes: Uint8Array) => {
            const lines = (rest + String.fromCharCode(...bytes)).split(
                /[\r\n]+/
            );
            rest = lines.pop()!.slice(-MAX_LINE);
            lines.forEach((x) => this._receive(x));
        };
    }

    protected server() {
        return {
            getPrimaryService: async (id: BluetoothServiceUUID) => {
                if (id !== ADAPTER_SERVICE) {
                    throw new DOMException('No such service', 'NotFoundError');
                }

                return {
                    getCharacteristic: async (name: string) =>
                        this._characteristics[name],
                };
            },
            getPrimaryServices: async () => [],
        };
    }

    private async _command(bytes: number[]) {
        if (!this.gatt.connected) {
            throw notConnected();
        }

        await this.write(bridgeLine(ToBridge.COMMAND, bytes));
    }

    // Says hello until it answers.
    private async _greet() {
        const greeting = this._greeting;

        while (this.isOpen && this._greeting === greeting) {
            if (greeting.isGreeted) {
                return;
            }

            await this.write(`\r${bridgeLine(ToBridge.HELLO, greeting.nonce)}`);
            await Promise.race([greeting.ready, pause(UsbBridge.timing.hello)]);
        }
    }

    private _receive(line: string) {
        const message = readBridgeLine(line);

        // A line before this one can have ended the connection.
        if (!message || !this.isOpen) {
            return;
        }

        const { content, kind } = message;
        const greeting = this._greeting;
        this._heard = steadyNow();

        if (kind === FromBridge.GREETING) {
            greeting.isGreeted ||= `${content}` === `${greeting.nonce}`;
        } else if (!greeting.isGreeted) {
            // It is from before.
        } else if (kind === FromBridge.ANSWER) {
            this._characteristics[COMMAND_CHARACTERISTIC].receive(content);
        } else if (kind === FromBridge.FRAMES) {
            this._characteristics[FRAMES_CHARACTERISTIC].receive(content);
        } else if (kind === FromBridge.STATUS) {
            // Not with a timer, because browsers slow those down in the background.
            this._sayStillHere();
            this._characteristics[STATUS_CHARACTERISTIC].receive(content);
            greeting.settle();
        } else if (kind === FromBridge.GONE) {
            this.end();
        }
    }

    private _sayStillHere() {
        // When it can't be written, reading ends too.
        this.write(bridgeLine(ToBridge.STILL_HERE)).catch(() => {});
    }

    private _watch() {
        const silence = steadyNow() - this._heard;

        if (silence > UsbBridge.timing.silent) {
            this.end(true);
        } else if (silence > UsbBridge.timing.quiet) {
            // If it ended the connection, it answers that.
            this._sayStillHere();
        }
    }
}

export const usbBridgeTiming = UsbBridge.timing;

export const usbBridge = deviceFinder((port) => new UsbBridge(port));

export const isUsbBridge = (device: unknown) => device instanceof UsbBridge;
