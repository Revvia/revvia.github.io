// A CAN adapter at a serial port, over Web Serial or WebUSB. It looks like a BluetoothDevice,
// with the parts that BluetoothService uses, so that both connect, end and come back in the
// same way.

import { isRecording } from '../recording/adapter-use';
import { Problem } from '../controller/problem';
import { UsbSerialPort } from './usb-serial-port';
import { within } from '../controller/async';

export type Port = SerialPort | UsbSerialPort;

// The browser only has room for 255 bytes otherwise.
const BUFFER_BYTES = 65536;

export const notConnected = () =>
    new DOMException('REV_6701 USB is not connected', 'NetworkError');

interface Opened {
    port: Port;
    reader: ReadableStreamDefaultReader<Uint8Array> | null;
    // The loop that reads. Never rejects.
    reading: Promise<void>;
    writer: WritableStreamDefaultWriter<Uint8Array>;
}

export abstract class UsbDevice extends EventTarget {
    readonly gatt = {
        connect: () => this._connect(),
        connected: false,
        disconnect: () => {
            this._attempt += 1;
            this._end(this._opened, true);
        },
    };
    private _attempt = 0;
    private _closing: Promise<void> = Promise.resolve();
    private _opened: Opened | null = null;

    constructor(private _port: Port) {
        super();

        // The browser closes the port, but the adapter could go on.
        globalThis.window?.addEventListener('pagehide', () => this.end(true));
    }

    abstract readonly name: string;
    protected abstract readonly timing: {
        // For each step
        close: number;
        open: number;
    };
    // If it is the same kind of adapter
    protected abstract accepts(port: Port): boolean;
    // Right after opening. Resolves when the adapter is ready.
    protected abstract begin(): Promise<void>;
    // The connection is over.
    protected abstract ended(): void;
    // What to send before closing, so that the adapter stops
    protected abstract readonly goodbye: string;
    // The port was opened. Returns what takes its bytes.
    protected abstract opened(): (bytes: Uint8Array) => void;
    // What connect() resolves to
    protected abstract server(): unknown;

    // For another port, unless this one is in use. An adapter that was unplugged has a new
    // one, and must not get a second device.
    adopt(port: Port) {
        if (this._opened || isRecording(this)) {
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

    protected get isOpen() {
        return !!this._opened;
    }

    protected end(saysGoodbye = false) {
        this._end(this._opened, saysGoodbye);
    }

    protected async write(text: string) {
        if (!this._opened) {
            throw notConnected();
        }

        await this._write(this._opened, text);
    }

    private async _connect() {
        if (!this.gatt.connected) {
            this.end(true);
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
        }

        return this.server();
    }

    private _end(opened: Opened | null, saysGoodbye = false) {
        if (!opened || opened !== this._opened) {
            return;
        }

        const wasConnected = this.gatt.connected;
        this._opened = null;
        this.gatt.connected = false;
        this._closing = this._shut(opened, saysGoodbye);
        this.ended();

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
                this.accepts(x) &&
                (x as { connected?: boolean }).connected !== false
        );

        // With several, nobody knows which one it is.
        if (found.length === 1 && !this.uses(found[0])) {
            this._port = found[0];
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
                this.timing.open,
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

        const opened: Opened = {
            port,
            reader: null,
            reading: Promise.resolve(),
            writer: port.writable!.getWriter(),
        };
        // Reading also ends when it is unplugged.
        opened.writer.closed.catch(() => {});
        this._opened = opened;
        opened.reading = this._read(opened, this.opened());

        return opened;
    }

    private async _read(opened: Opened, receive: (bytes: Uint8Array) => void) {
        const { port } = opened;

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

                    if (this._opened === opened) {
                        receive(value);
                    }
                }
            } catch (_ignore) {
                // Whoever gets the messages notices that some are missing.
            } finally {
                opened.reader = null;
                reader.releaseLock();
            }
        }

        this._end(opened);
    }

    // Nothing in here can wait forever, and it never rejects.
    private async _shut(opened: Opened, saysGoodbye: boolean) {
        const { port, reader, reading, writer } = opened;
        const limit = (action: () => Promise<unknown> | undefined) =>
            within(
                (async () => action())(),
                this.timing.close,
                () => new Error('Too long')
            ).catch(() => {});

        if (saysGoodbye) {
            // Closing the port alone could throw away what wasn't sent yet. Closing the
            // writer waits for it.
            await limit(() =>
                this._write(opened, this.goodbye).then(() => writer.close())
            );
        }

        writer.releaseLock();
        await limit(() => reader?.cancel());
        await limit(() => reading);
        await limit(() => port.close());
    }

    private async _start(check: () => void) {
        const opened = await this._open(this._port, check);

        try {
            await this.begin();
            check();

            // It can end at the same moment, such as when it is unplugged.
            if (this._opened !== opened) {
                throw notConnected();
            }

            this.gatt.connected = true;
        } catch (error) {
            this._end(opened, true);

            throw error;
        }
    }

    private async _write({ writer }: Opened, text: string) {
        await writer.write(Uint8Array.from(text, (x) => x.charCodeAt(0)));
    }
}

export const isUsbDevice = (device: unknown) => device instanceof UsbDevice;

// Finds or makes the device for a port. It is always the same one for the same adapter, so
// that adapter-use.ts knows when it is used twice. Nobody uses two of a kind at once, so a new
// port belongs to one without a connection.
export const deviceFinder = <T extends UsbDevice>(
    create: (port: Port) => T
) => {
    const devices: T[] = [];

    return (port: Port) => {
        let device =
            devices.find((x) => x.uses(port)) ??
            devices.find((x) => x.adopt(port));

        if (!device) {
            device = create(port);
            devices.push(device);
        }

        return device as unknown as BluetoothDevice;
    };
};
