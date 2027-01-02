// A USB CAN adapter that looks like a serial port and understands slcan, such as the CANable.
// SlcanAdapter sends and receives through it. recording/slcan.ts has the protocol, and where
// what it says about the firmware is from.

import {
    CLEAR_LINE,
    isSendingSlcanDevice,
    parseVersion,
    SlcanCommand,
    SlcanMessage,
    SlcanReader,
} from '../recording/slcan';
import { deviceFinder, Port, UsbDevice } from './usb-device';
import { Problem } from '../controller/problem';
import { Subject } from 'rxjs';
import { unlessAborted, within } from '../controller/async';

const lines = (commands: readonly string[]) =>
    commands.map((x) => `${x}\r`).join('');

export class UsbSlcan extends UsbDevice {
    static timing = {
        // For the version. All known firmware says it.
        answer: 1000,
        close: 3000,
        open: 10000,
        // For each command. It hangs when it takes none.
        write: 3000,
    };
    readonly messages = new Subject<SlcanMessage>();
    readonly name = 'USB CAN adapter (slcan)';
    protected readonly goodbye = lines([SlcanCommand.CLOSE]);
    private _connection = new AbortController();

    // Aborted when this connection ends. The next one has another.
    get signal() {
        return this._connection.signal;
    }

    protected get timing() {
        return UsbSlcan.timing;
    }

    // Takes it off the bus. Resolves when it can be opened again. The answer means that it did
    // what was before the question. Only some firmware forgets the frames that it still had to
    // send.
    async reset() {
        let found = (_version: string) => {};
        const version = new Promise<string>((resolve) => (found = resolve));
        // Another software can have an answer that is not known here.
        let other = '';
        const subscription = this.messages.subscribe(({ kind, text }) => {
            if (parseVersion(text)) {
                found(text);
            } else if (kind !== 'frame') {
                other = `unknown ${JSON.stringify(text)}`;
            }
        });

        try {
            await this.command(
                CLEAR_LINE,
                SlcanCommand.CLOSE,
                SlcanCommand.VERSION
            );

            return await within(
                unlessAborted(this._connection.signal, version),
                UsbSlcan.timing.answer,
                () => new Problem('cableOpen', 'REV_6711 It says no version')
            );
        } catch (error) {
            if (other && !this._connection.signal.aborted) {
                return other;
            }

            throw error;
        } finally {
            subscription.unsubscribe();
        }
    }

    async command(...commands: string[]) {
        const { signal } = this;

        try {
            await within(
                this.write(lines(commands)),
                UsbSlcan.timing.write,
                () => new Problem('cableLost', 'REV_6713 It takes nothing')
            );
        } catch (error) {
            // A late failure must not end the next connection.
            if (!signal.aborted) {
                this.fail();
            }

            throw error;
        }
    }

    // It doesn't work any more. Whoever uses it can connect again.
    fail() {
        this.end(true);
    }

    protected accepts(port: Port) {
        return isSendingSlcanDevice(port.getInfo());
    }

    protected async begin() {
        await this.reset();
    }

    protected ended() {
        this._connection.abort(new Error('REV_6712 The port was closed'));
    }

    protected opened() {
        const reader = new SlcanReader();
        this._connection = new AbortController();

        return (bytes: Uint8Array) =>
            reader.add(bytes).forEach((x) => this.messages.next(x));
    }

    // It has no services like Bluetooth.
    protected server() {
        return {
            getPrimaryService: async () => {
                throw new DOMException('No services', 'NotFoundError');
            },
            getPrimaryServices: async () => [],
        };
    }
}

export const usbSlcan = deviceFinder((port) => new UsbSlcan(port));
