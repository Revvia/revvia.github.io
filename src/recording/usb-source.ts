import {
    BitTiming,
    bitTiming,
    GS_USB_DEVICES,
    GsLimits,
    GsRequest,
    HARDWARE_TIMESTAMP,
    hostFormat,
    LIMITS_BYTES,
    listenMode,
    LISTEN_ONLY,
    LongClock,
    parseGsFrame,
    parseLimits,
    stopMode,
    timingMessage,
} from './gs-usb';
import { errorName, Problem } from '../controller/problem';
import { RecordingSource, SourceSink } from './source';
import { steadyNow } from '../controller/clock';
import { within } from '../controller/async';
import { usbId } from '../services/usb-serial-port';

// As many as GS_MAX_RX_URBS in gs_usb.c. Each one is for one frame, so with less
// the adapter has to wait.
const PENDING_READS = 30;
// So many questions without an answer or a frame mean that the adapter hangs.
const MAX_UNANSWERED = 3;
const VENDOR_CLASS = 0xff;

const now = () => steadyNow() * 1000;

interface Opened {
    device: USBDevice;
    input: USBEndpoint;
    interfaceNumber: number;
}

// USB CAN adapters with candleLight firmware, over WebUSB. See gs-usb.ts. This is
// always started as listen-only, and never uses the endpoint for sending frames.
// The protocol has no way to ask whether the adapter does it.
export class UsbSource implements RecordingSource {
    timing = {
        // For each request, like in gs_usb.c. The browser has no limit.
        answer: 1000,
        // For frames that are on their way at the end. The adapter has nearly no
        // memory, so they come within some milliseconds.
        drain: 100,
        // Between measurements of the clock
        measure: 10000,
    };
    private _device: USBDevice | null = null;
    // The one that the user allowed before did not work.
    private _needsList = false;
    private _opened: Opened | null = null;
    private _run = 0;
    // Questions without an answer since the last sign of the adapter
    private _unanswered = 0;

    constructor() {
        if (this.supported()) {
            // It is another device for the browser when it is plugged in again.
            navigator.usb.addEventListener('disconnect', ({ device }) => {
                if (device === this._device) {
                    this._device = null;
                }
            });
        }
    }

    async finish() {
        if (this._opened) {
            await new Promise((resolve) =>
                setTimeout(resolve, this.timing.drain)
            );
        }

        await this.stop();
    }

    async start(bitRate: number, sink: SourceSink) {
        const run = (this._run += 1);
        const cancelled = () => run !== this._run;

        try {
            this._device ??= await this._choose();

            if (cancelled() || !this._device) {
                return null;
            }

            const opened = await this._open(this._device);
            this._opened = opened;
            const { features, timing } = await this._setup(opened, bitRate);

            if (cancelled()) {
                await this._close();

                return null;
            }

            await this._listen(opened, features, timing, sink, cancelled);

            return [
                `CAN adapter ${usbId(opened.device.vendorId, opened.device.productId)}, gs_usb protocol`,
                features & HARDWARE_TIMESTAMP
                    ? 'times from the adapter'
                    : 'times from when frames arrived',
                `sample point ${(timing.samplePoint * 100).toFixed(1)} %`,
                'it may not report every loss',
            ].join(', ');
        } catch (error) {
            const wasCancelled = cancelled();
            await this._close();

            if (wasCancelled) {
                return null;
            }

            // Next time there is a list again, in case this was the wrong one.
            this._device = null;
            this._needsList = true;

            throw error instanceof Problem
                ? error
                : new Problem('usbSetup', `REV_6301 ${error}`);
        }
    }

    async stop() {
        this._run += 1;
        await this._close();
    }

    supported() {
        return 'usb' in navigator;
    }

    // Null when the user closed the list without choosing
    private async _choose() {
        const known = this._needsList ? null : await this._known();

        if (known) {
            return known;
        }

        try {
            return await navigator.usb.requestDevice({
                filters: GS_USB_DEVICES,
            });
        } catch (error) {
            if (errorName(error) === 'NotFoundError') {
                return null;
            }

            throw new Problem('blocked', `REV_6302 ${error}`);
        }
    }

    private async _close() {
        const opened = this._opened;
        this._opened = null;

        if (opened) {
            // The adapter leaves the bus. Both fail when it was unplugged.
            await this._write(opened, GsRequest.MODE, 0, stopMode()).catch(
                () => {}
            );
            // This also ends the reads that wait for data.
            await this._within(opened.device.close()).catch(() => {});
        }
    }

    // The adapter that the user allowed before, if it is plugged in and there is
    // only one
    private async _known() {
        const devices = (
            await Promise.resolve(navigator.usb.getDevices?.()).catch(() => [])
        )?.filter((device) =>
            GS_USB_DEVICES.some(
                ({ productId, vendorId }) =>
                    device.productId === productId &&
                    device.vendorId === vendorId
            )
        );

        return devices?.length === 1 ? devices[0] : null;
    }

    private async _listen(
        opened: Opened,
        features: number,
        timing: BitTiming,
        sink: SourceSink,
        cancelled: () => boolean
    ) {
        const { device, input } = opened;
        await this._write(
            opened,
            GsRequest.BIT_TIMING,
            0,
            timingMessage(timing)
        );
        const read = () => {
            const result = device.transferIn(
                input.endpointNumber,
                input.packetSize
            );
            // The loop below sees it. Without this, the others are reported as
            // errors that nobody handles.
            result.catch(() => {});

            return result;
        };
        const reads = Array.from({ length: PENDING_READS }, read);
        await this._write(opened, GsRequest.MODE, 0, listenMode(features));
        const hasTimestamp = !!(features & HARDWARE_TIMESTAMP);
        const clock = new LongClock();
        this._read(reads, read, hasTimestamp, clock, sink).catch((error) => {
            if (!cancelled()) {
                sink.failed(
                    new Problem('usbLost', `REV_6303 Reading failed: ${error}`)
                );
            }
        });

        if (hasTimestamp) {
            this._measureClock(opened, clock, sink, cancelled);
        }
    }

    private async _measureClock(
        opened: Opened,
        clock: LongClock,
        sink: SourceSink,
        cancelled: () => boolean
    ) {
        let works = false;
        this._unanswered = 0;

        while (!cancelled()) {
            try {
                const sent = now();
                const value = await this._ask(
                    opened,
                    GsRequest.TIMESTAMP,
                    0,
                    4
                );
                const received = now();

                if (cancelled()) {
                    return;
                }

                // It is from the last start of a USB frame, up to 1 ms before.
                sink.clock(
                    clock.add(value.getUint32(0, true), received),
                    received,
                    sent - 1000
                );
                works = true;
                this._unanswered = 0;
            } catch (_ignore) {
                // Older firmware can't do it. The frames also have times.
                if (!works || cancelled()) {
                    return;
                }

                this._unanswered += 1;

                // It would look like a quiet bus otherwise.
                if (this._unanswered >= MAX_UNANSWERED) {
                    sink.lost(null, null);
                    sink.failed(
                        new Problem(
                            'usbLost',
                            'REV_6312 The adapter does not answer any more'
                        )
                    );

                    return;
                }
            }

            await new Promise((resolve) =>
                setTimeout(resolve, this.timing.measure)
            );
        }
    }

    private async _open(device: USBDevice): Promise<Opened> {
        // Chrome says "Access denied." when the system doesn't let it open the
        // device: UsbDeviceLinux::OpenOnBlockingThread() and
        // DeviceImpl::OnOpen() in services/device/usb of Chromium.
        await device.open().catch((error) => {
            throw new Problem('usbAccess', `REV_6304 Opening failed: ${error}`);
        });

        try {
            if (!device.configuration) {
                await device.selectConfiguration(1);
            }

            const found = device.configuration?.interfaces.find(
                ({ alternates: [first] }) =>
                    first?.interfaceClass === VENDOR_CLASS &&
                    first.endpoints.some((x) => x.direction === 'in')
            );
            const input = found?.alternates[0].endpoints.find(
                (x) => x.direction === 'in'
            );

            if (!found || !input) {
                throw new Problem(
                    'usbUnknown',
                    'REV_6305 There is no interface for CAN'
                );
            }

            // On Linux, the driver gs_usb usually has it already. Chromium only
            // takes devices away from the drivers in
            // usb_interface_detach_allowlist.cc, and this one isn't among them.
            // On Linux it doesn't even try (kAutomaticUsbDetach).
            await device
                .claimInterface(found.interfaceNumber)
                .catch((error) => {
                    throw new Problem(
                        'usbBusy',
                        `REV_6306 Claiming failed: ${error}`
                    );
                });

            return { device, input, interfaceNumber: found.interfaceNumber };
        } catch (error) {
            await device.close().catch(() => {});
            throw error;
        }
    }

    // One transfer has one frame. They finish in the order in which they were
    // started.
    private async _read(
        reads: Promise<USBInTransferResult>[],
        read: () => Promise<USBInTransferResult>,
        hasTimestamp: boolean,
        clock: LongClock,
        sink: SourceSink
    ) {
        for (;;) {
            const { data, status } = await reads.shift()!;
            const received = now();
            this._unanswered = 0;

            if (status !== 'ok') {
                throw new Error(status);
            }

            reads.push(read());

            // Some adapters send empty packets.
            if (!data?.byteLength) {
                continue;
            }

            const message = parseGsFrame(data, hasTimestamp);

            if (message.kind === 'damaged') {
                sink.damaged();
            } else if (message.kind === 'error') {
                if (message.lost) {
                    sink.lost(null, null);
                } else {
                    sink.busErrors(1);
                }
            } else if (message.kind === 'frame') {
                const { frame, lost, timestamp } = message;
                const time =
                    timestamp === null
                        ? received
                        : clock.add(timestamp, received);

                if (lost) {
                    sink.lost(null, time);
                }

                sink.frames([{ ...frame, time }], received);
            }
        }
    }

    private async _setup(opened: Opened, bitRate: number) {
        // The value is 1 for this one, like in gs_usb.c.
        await this._write(opened, GsRequest.HOST_FORMAT, 1, hostFormat());
        const limits: GsLimits = parseLimits(
            await this._ask(opened, GsRequest.LIMITS, 0, LIMITS_BYTES)
        );

        if (!(limits.features & LISTEN_ONLY)) {
            throw new Problem(
                'usbNotSilent',
                'REV_6307 The adapter has no listen-only mode'
            );
        }

        const timing = bitTiming(limits, bitRate * 1000);

        if (!timing) {
            throw new Problem(
                'usbBitRate',
                `REV_6308 No timing for ${bitRate} kbit/s with ${JSON.stringify(limits)}`
            );
        }

        // Another program may have left it running in another mode.
        await this._write(opened, GsRequest.MODE, 0, stopMode());

        return { features: limits.features, timing };
    }

    private async _ask(
        { device, interfaceNumber }: Opened,
        request: GsRequest,
        value: number,
        length: number
    ) {
        const { data, status } = await this._within(
            device.controlTransferIn(
                {
                    index: interfaceNumber,
                    recipient: 'interface',
                    request,
                    requestType: 'vendor',
                    value,
                },
                length
            )
        );

        if (status !== 'ok' || !data || data.byteLength < length) {
            throw new Error(`REV_6309 Request ${request} failed: ${status}`);
        }

        return data;
    }

    // An adapter that hangs never answers.
    private _within<T>(operation: Promise<T>) {
        return within(
            operation,
            this.timing.answer,
            () => new Error('REV_6311 The adapter did not answer')
        );
    }

    private async _write(
        { device, interfaceNumber }: Opened,
        request: GsRequest,
        value: number,
        data: ArrayBuffer
    ) {
        const { status } = await this._within(
            device.controlTransferOut(
                {
                    index: interfaceNumber,
                    recipient: 'interface',
                    request,
                    requestType: 'vendor',
                    value,
                },
                data
            )
        );

        if (status !== 'ok') {
            throw new Error(`REV_6310 Request ${request} failed: ${status}`);
        }
    }
}
