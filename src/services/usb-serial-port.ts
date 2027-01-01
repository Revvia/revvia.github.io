// A serial port over WebUSB, for adapters that follow the USB standard for
// serial ports (CDC ACM), such as the CH9101 in the VOTOL CAN cable. Chrome's
// own serial ports only work with cables on Android 17 and newer. This has the
// parts of the browser's SerialPort that SerialService uses.

import { Problem } from '../controller/problem';

const CLASS_CONTROL = 2;
const CLASS_DATA = 10;
const SET_LINE_CODING = 0x20;
const SET_CONTROL_LINE_STATE = 0x22;
const READ_SIZE = 512;

const hex = (value: number) => value.toString(16).padStart(4, '0');

export const usbId = (vendor?: number, product?: number) =>
    vendor === undefined || product === undefined
        ? 'not a USB device'
        : `USB ${hex(vendor)}:${hex(product)}`;

// Finds the interface of this class, using its first setting.
const findInterface = (device: USBDevice, interfaceClass: number) =>
    device.configuration?.interfaces.find(
        (item) => item.alternates[0]?.interfaceClass === interfaceClass
    );

export class UsbSerialPort {
    readable: ReadableStream<Uint8Array> | null = null;
    writable: WritableStream<Uint8Array> | null = null;

    constructor(
        readonly device: USBDevice,
        private readonly _log: (message: string) => void
    ) {}

    static async request(log: (message: string) => void) {
        // Lists every device. One that can't be used is then reported with its
        // details, which says more than an empty list.
        const port = new UsbSerialPort(
            await navigator.usb.requestDevice({ filters: [] }),
            log
        );
        log(`USB device chosen: ${port.describe()}`);

        return port;
    }

    getInfo() {
        const { productId, vendorId } = this.device;

        return { usbProductId: productId, usbVendorId: vendorId };
    }

    describe() {
        const { configuration, configurations, manufacturerName } = this.device;
        const { productId, productName, vendorId } = this.device;
        const interfaces = (configuration || configurations?.[0])?.interfaces;
        const details = (interfaces || []).map((item) => {
            const { endpoints = [], interfaceClass } = item.alternates[0] || {};
            const names = endpoints.map(
                ({ direction, endpointNumber, type }) =>
                    `${type} ${direction} ${endpointNumber}`
            );

            return `interface ${item.interfaceNumber} class ${interfaceClass} (${names.join(', ')})`;
        });

        return [
            usbId(vendorId, productId),
            `"${manufacturerName || ''}" "${productName || ''}"`,
            ...details,
        ].join(', ');
    }

    async open({ baudRate }: { baudRate: number }) {
        await this._step('Opening the USB device', () => this.device.open());

        try {
            await this._start(baudRate);
        } catch (error) {
            await this.device.close().catch(() => {});
            throw error;
        }
    }

    async close() {
        this.readable = null;
        this.writable = null;
        // This also ends a read that is still waiting for data.
        await this.device.close();
    }

    private async _start(baudRate: number) {
        const device = this.device;

        if (!device.configuration) {
            await this._step('Selecting configuration 1', () =>
                device.selectConfiguration(1)
            );
        }

        const control = findInterface(device, CLASS_CONTROL);
        const data = findInterface(device, CLASS_DATA);
        const endpoints = data?.alternates[0].endpoints || [];
        const input = endpoints.find((item) => item.direction === 'in');
        const output = endpoints.find((item) => item.direction === 'out');

        if (!control || !data || !input || !output) {
            throw new Problem(
                'cableUnsupported',
                `REV_3318 This USB adapter is not supported: ${this.describe()}`
            );
        }

        for (const { interfaceNumber } of [control, data]) {
            await this._step(`Claiming interface ${interfaceNumber}`, () =>
                device.claimInterface(interfaceNumber)
            );
        }

        // The speed, then 1 stop bit, no parity and 8 data bits.
        const coding = new DataView(new ArrayBuffer(7));
        coding.setUint32(0, baudRate, true);
        coding.setUint8(6, 8);
        await this._step(`Setting the speed to ${baudRate}`, () =>
            this._control(control, SET_LINE_CODING, 0, coding.buffer)
        );
        // Says that a program is listening (DTR and RTS), as other systems do.
        await this._step('Turning on DTR and RTS', () =>
            this._control(control, SET_CONTROL_LINE_STATE, 3)
        );

        this.readable = new ReadableStream<Uint8Array>({
            pull: async (controller) => {
                try {
                    controller.enqueue(await this._read(input.endpointNumber));
                } catch (error) {
                    // The reader stops when there is no stream to go back to.
                    this.readable = null;
                    throw error;
                }
            },
        });
        this.writable = new WritableStream<Uint8Array>({
            write: async (chunk) => {
                const { status } = await device.transferOut(
                    output.endpointNumber,
                    chunk as Uint8Array<ArrayBuffer>
                );

                if (status !== 'ok') {
                    throw new Error(`REV_3319 USB write failed: ${status}`);
                }
            },
        });
    }

    // The browser's own errors don't say which part of connecting failed.
    private async _step(name: string, action: () => Promise<void>) {
        this._log(name);

        try {
            await action();
        } catch (error) {
            throw new Problem('cableOpen', `REV_3322 ${name} failed: ${error}`);
        }
    }

    private async _control(
        control: USBInterface,
        request: number,
        value: number,
        data?: ArrayBuffer
    ) {
        const { status } = await this.device.controlTransferOut(
            {
                requestType: 'class',
                recipient: 'interface',
                request,
                value,
                index: control.interfaceNumber,
            },
            data
        );

        if (status !== 'ok') {
            throw new Error(`REV_3320 USB setup failed: ${status}`);
        }
    }

    // Waits for data. Adapters may send empty packets, which are skipped.
    private async _read(endpoint: number) {
        for (;;) {
            const { data, status } = await this.device.transferIn(
                endpoint,
                READ_SIZE
            );

            if (status !== 'ok') {
                throw new Error(`REV_3321 USB read failed: ${status}`);
            }

            if (data?.byteLength) {
                return new Uint8Array(
                    data.buffer as ArrayBuffer,
                    data.byteOffset,
                    data.byteLength
                );
            }
        }
    }
}
