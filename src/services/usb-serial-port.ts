// A serial port over WebUSB, for adapters that follow the USB standard for
// serial ports (CDC ACM), such as the CH9101 in the VOTOL CAN cable. Chrome's
// own serial ports only work with cables on Android 17 and newer. This has the
// parts of the browser's SerialPort that SerialService uses.

const CLASS_CONTROL = 2;
const CLASS_DATA = 10;
const SET_LINE_CODING = 0x20;
const SET_CONTROL_LINE_STATE = 0x22;
const READ_SIZE = 512;
const WCH_VENDOR = 0x1a86;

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

    constructor(readonly device: USBDevice) {}

    static async request() {
        return new UsbSerialPort(
            await navigator.usb.requestDevice({
                filters: [
                    { classCode: CLASS_CONTROL },
                    { vendorId: WCH_VENDOR },
                ],
            })
        );
    }

    describe() {
        const { configuration, productId, productName, vendorId } = this.device;
        const classes = (configuration?.interfaces || []).map(
            (item) => item.alternates[0]?.interfaceClass
        );

        return `${usbId(vendorId, productId)} ${productName || ''}, interface classes ${classes.join(' ') || 'unknown'}`;
    }

    async open({ baudRate }: { baudRate: number }) {
        await this.device.open();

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

    async _start(baudRate: number) {
        const device = this.device;

        if (!device.configuration) {
            await device.selectConfiguration(1);
        }

        const control = findInterface(device, CLASS_CONTROL);
        const data = findInterface(device, CLASS_DATA);
        const endpoints = data?.alternates[0].endpoints || [];
        const input = endpoints.find((item) => item.direction === 'in');
        const output = endpoints.find((item) => item.direction === 'out');

        if (!control || !data || !input || !output) {
            throw new Error(
                `REV_3318 This USB adapter is not supported: ${this.describe()}`
            );
        }

        await device.claimInterface(control.interfaceNumber);
        await device.claimInterface(data.interfaceNumber);

        // The speed, then 1 stop bit, no parity and 8 data bits.
        const coding = new DataView(new ArrayBuffer(7));
        coding.setUint32(0, baudRate, true);
        coding.setUint8(6, 8);
        await this._control(control, SET_LINE_CODING, 0, coding.buffer);
        // Says that a program is listening (DTR and RTS), as other systems do.
        await this._control(control, SET_CONTROL_LINE_STATE, 3);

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

    async _control(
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
    async _read(endpoint: number) {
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
