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
import { UsbSerialPort } from './usb-serial-port';

type Port = SerialPort | UsbSerialPort;

// The same as in src/usb_serial.cpp of its firmware. Other devices with an Espressif chip
// can have them too, so only its answer shows that it is the adapter.
export const BRIDGE_DEVICE = { usbProductId: 0x4001, usbVendorId: 0x303a };
// The USB port that is built into every ESP32-S3. The adapter has it while it waits for a
// new firmware, and always with a firmware before 2.1.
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

// The browser only has room for 255 bytes otherwise.
const BUFFER_BYTES = 65536;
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

const notConnected = () =>
    new DOMException('REV_6701 USB is not connected', 'NetworkError');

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

interface Opened {
    // When something arrived last
    heard: number;
    isGreeted: boolean;
    nonce: number[];
    port: Port;
    reader: ReadableStreamDefaultReader<Uint8Array> | null;
    // The loop that reads. Never rejects.
    reading: Promise<void>;
    // After the greeting and the first status. Fails when the port closes before that.
    ready: Promise<void>;
    settle(error?: Error): void;
    watch: ReturnType<typeof setInterval> | undefined;
    writer: WritableStreamDefaultWriter<Uint8Array>;
}

class UsbBridge extends EventTarget {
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
    readonly gatt = {
        connect: () => this._connect(),
        connected: false,
        disconnect: () => {
            this._attempt += 1;
            this._end(this._opened, true);
        },
    };
    readonly name = ADAPTER_NAME;
    private _attempt = 0;
    private _characteristics: Record<string, Characteristic>;
    private _closing: Promise<void> = Promise.resolve();
    private _opened: Opened | null = null;

    constructor(private _port: Port) {
        super();
        const refuse = () => Promise.reject(notConnected());
        this._characteristics = {
            [COMMAND_CHARACTERISTIC]: new Characteristic(this, (bytes) =>
                this._command(bytes)
            ),
            [FRAMES_CHARACTERISTIC]: new Characteristic(this, refuse),
            [STATUS_CHARACTERISTIC]: new Characteristic(this, refuse),
        };

        // The adapter also notices this by itself after some seconds.
        globalThis.window?.addEventListener('pagehide', () =>
            this._end(this._opened, true)
        );
    }

    // For another port, unless this one is in use. An adapter that was unplugged has a new
    // one, and must not get a second UsbBridge.
    adopt(port: Port) {
        if (this._opened) {
            return false;
        }

        this._port = port;

        return true;
    }

    uses(port: Port) {
        return port instanceof UsbSerialPort
            ? this._port instanceof UsbSerialPort &&
                  this._port.device === port.device
            : this._port === port;
    }

    private async _command(bytes: number[]) {
        if (!this.gatt.connected || !this._opened) {
            throw notConnected();
        }

        await this._write(this._opened, bridgeLine(ToBridge.COMMAND, bytes));
    }

    private async _connect() {
        if (!this.gatt.connected) {
            this._end(this._opened, true);
            const attempt = (this._attempt += 1);
            const check = () => {
                if (attempt !== this._attempt) {
                    throw notConnected();
                }
            };
            await this._closing;
            check();
            const before = this._port;
            await this._findAgain();
            check();

            try {
                await this._start(check);
            } catch (error) {
                // It was not the right one.
                if (attempt === this._attempt) {
                    this._port = before;
                }

                throw error;
            }

            this.gatt.connected = true;
        }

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

    private _end(opened: Opened | null, sayBye = false) {
        if (!opened || opened !== this._opened) {
            return;
        }

        const wasConnected = this.gatt.connected;
        this._opened = null;
        this.gatt.connected = false;
        clearInterval(opened.watch);
        opened.settle(notConnected());
        this._closing = this._shut(opened, sayBye);
        Object.values(this._characteristics).forEach((x) => x.reset());

        if (wasConnected) {
            this.dispatchEvent(new Event('gattserverdisconnected'));
        }
    }

    // An adapter that was unplugged is a new one for the browser when it comes back, but
    // it is still allowed.
    private async _findAgain() {
        const ports: Port[] =
            this._port instanceof UsbSerialPort
                ? ((await navigator.usb.getDevices?.()) ?? []).map(
                      (x) => new UsbSerialPort(x, () => {})
                  )
                : ((await navigator.serial.getPorts?.()) ?? []);
        const found = ports.filter(
            (x) =>
                isBridgePort(x) &&
                (x as { connected?: boolean }).connected !== false
        );

        // With several, nobody knows which one it is.
        if (found.length === 1 && !this.uses(found[0])) {
            this._port = found[0];
        }
    }

    // Says hello until it answers.
    private async _greet(opened: Opened) {
        while (this._opened === opened && !opened.isGreeted) {
            await this._write(
                opened,
                `\r${bridgeLine(ToBridge.HELLO, opened.nonce)}`
            );
            await Promise.race([opened.ready, pause(UsbBridge.timing.hello)]);
        }
    }

    private async _open(port: Port, check: () => void) {
        const opening = port.open({
            baudRate: 115200,
            bufferSize: BUFFER_BYTES,
        });

        try {
            await within(
                opening,
                UsbBridge.timing.open,
                () => new Error('Opening took too long')
            );
        } catch (error) {
            // If it opens later anyway, nothing uses it.
            opening.then(() => port.close()).catch(() => {});

            throw error instanceof Problem
                ? error
                : new Problem('cableOpen', `REV_6703 ${error}`);
        }

        try {
            check();
        } catch (error) {
            this._closing = port.close().catch(() => {});

            throw error;
        }

        let settle = (_error?: Error) => {};
        const ready = new Promise<void>((resolve, reject) => {
            settle = (error) => (error ? reject(error) : resolve());
        });
        ready.catch(() => {});
        const opened: Opened = {
            heard: steadyNow(),
            isGreeted: false,
            nonce: [...crypto.getRandomValues(new Uint8Array(4))],
            port,
            reader: null,
            reading: Promise.resolve(),
            ready,
            settle,
            watch: setInterval(
                () => this._watch(opened),
                UsbBridge.timing.check
            ),
            writer: port.writable!.getWriter(),
        };
        // Reading also ends when it is unplugged.
        opened.writer.closed.catch(() => {});
        this._opened = opened;
        opened.reading = this._read(opened);

        return opened;
    }

    private async _read(opened: Opened) {
        const { port } = opened;
        let rest = '';

        // After some errors, such as a buffer that is full, there is a new stream.
        while (this._opened === opened && port.readable) {
            const reader = port.readable.getReader();
            opened.reader = reader;

            try {
                for (;;) {
                    const { done, value } = await reader.read();

                    if (done) {
                        this._end(opened);
                        break;
                    }

                    const lines = (rest + String.fromCharCode(...value)).split(
                        /[\r\n]+/
                    );
                    rest = lines.pop()!.slice(-MAX_LINE);
                    lines.forEach((x) => this._receive(opened, x));
                }
            } catch (_ignore) {
                // What is missing is noticed by the checksum and the numbers of frames.
            } finally {
                opened.reader = null;
                reader.releaseLock();
            }
        }

        this._end(opened);
    }

    private _receive(opened: Opened, line: string) {
        const message = readBridgeLine(line);

        if (!message || opened !== this._opened) {
            return;
        }

        const { content, kind } = message;
        opened.heard = steadyNow();

        if (kind === FromBridge.GREETING) {
            opened.isGreeted ||= `${content}` === `${opened.nonce}`;
        } else if (!opened.isGreeted) {
            // It is from before.
        } else if (kind === FromBridge.ANSWER) {
            this._characteristics[COMMAND_CHARACTERISTIC].receive(content);
        } else if (kind === FromBridge.FRAMES) {
            this._characteristics[FRAMES_CHARACTERISTIC].receive(content);
        } else if (kind === FromBridge.STATUS) {
            // Not with a timer, because browsers slow those down in the background.
            this._sayStillHere(opened);
            this._characteristics[STATUS_CHARACTERISTIC].receive(content);
            opened.settle();
        } else if (kind === FromBridge.GONE) {
            this._end(opened);
        }
    }

    private _sayStillHere(opened: Opened) {
        // When it can't be written, reading ends too.
        this._write(opened, bridgeLine(ToBridge.STILL_HERE)).catch(() => {});
    }

    // Nothing in here can wait forever, and it never rejects.
    private async _shut(opened: Opened, sayBye: boolean) {
        const { port, reader, reading, writer } = opened;
        const limit = (action: () => Promise<unknown> | undefined) =>
            within(
                (async () => action())(),
                UsbBridge.timing.close,
                () => new Error('Too long')
            ).catch(() => {});

        if (sayBye) {
            // Closing the port alone could throw away what wasn't sent yet. Closing the
            // writer waits for it.
            await limit(() =>
                this._write(opened, bridgeLine(ToBridge.BYE)).then(() =>
                    writer.close()
                )
            );
        }

        writer.releaseLock();
        await limit(() => reader?.cancel());
        await limit(() => reading);
        await limit(() => port.close());
    }

    private _watch(opened: Opened) {
        const silence = steadyNow() - opened.heard;

        if (silence > UsbBridge.timing.silent) {
            this._end(opened, true);
        } else if (silence > UsbBridge.timing.quiet) {
            // If it ended the connection, it answers that.
            this._sayStillHere(opened);
        }
    }

    private async _start(check: () => void) {
        const opened = await this._open(this._port, check);

        try {
            await within(
                Promise.all([this._greet(opened), opened.ready]),
                UsbBridge.timing.greeting,
                () => new Problem('bridgeNoUsb', 'REV_6702 No answer over USB')
            );
            check();
        } catch (error) {
            this._end(opened, true);

            throw error;
        }
    }

    private async _write({ writer }: Opened, text: string) {
        await writer.write(Uint8Array.from(text, (x) => x.charCodeAt(0)));
    }
}

export const usbBridgeTiming = UsbBridge.timing;

const bridges: UsbBridge[] = [];

// Always the same one for the same adapter, so that adapter-use.ts knows when it is used
// twice. Nobody uses two of them at once, so a new port belongs to one without a
// connection.
export const usbBridge = (port: Port) => {
    let bridge =
        bridges.find((x) => x.uses(port)) ?? bridges.find((x) => x.adopt(port));

    if (!bridge) {
        bridge = new UsbBridge(port);
        bridges.push(bridge);
    }

    return bridge as unknown as BluetoothDevice;
};

export const isUsbBridge = (device: unknown) => device instanceof UsbBridge;
