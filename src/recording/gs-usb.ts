// The protocol of USB CAN adapters with candleLight firmware, called gs_usb in
// Linux. From these sources, read on 2026-12-26:
// - Linux, drivers/net/can/usb/gs_usb.c
//   https://github.com/torvalds/linux/blob/master/drivers/net/can/usb/gs_usb.c
// - The firmware, include/gs_usb.h, src/usbd_gs_can.c and src/can/bxcan.c
//   https://github.com/candle-usb/candleLight_fw
// Numbers have the lowest byte first.

import { CanFrame, ERROR, EXTENDED, REMOTE } from './frames';

// gs_usb_table in gs_usb.c
export const GS_USB_DEVICES = [
    { productId: 0x606f, vendorId: 0x1d50 },
    { productId: 0x2323, vendorId: 0x1209 },
    { productId: 0x606f, vendorId: 0x1cd2 },
    { productId: 0x10b8, vendorId: 0x16d0 },
    { productId: 0x0f30, vendorId: 0x16d0 },
    { productId: 0xca01, vendorId: 0x1209 },
];

// enum gs_usb_breq. The others aren't needed.
export enum GsRequest {
    HOST_FORMAT = 0,
    BIT_TIMING = 1,
    MODE = 2,
    LIMITS = 4,
    TIMESTAMP = 6,
}

// GS_CAN_FEATURE_*, for what a device offers and for how it is started
export const LISTEN_ONLY = 1 << 0;
export const HARDWARE_TIMESTAMP = 1 << 4;

export const LIMITS_BYTES = 40;

const HEADER_BYTES = 12;
const DATA_BYTES = 8;
// GS_CAN_FLAG_OVERFLOW and GS_CAN_FLAG_FD
const FLAG_OVERFLOW = 1;
const FLAG_FD = 2;
// CAN_ERR_CRTL in the ID, and CAN_ERR_CRTL_RX_OVERFLOW in the second byte
const ERROR_CONTROLLER = 4;
const ERROR_RX_OVERFLOW = 1;
// echo_id of frames that were received. Others would be ones that it sent.
const RECEIVED = 0xffffffff;

const words = (...values: number[]) => {
    const view = new DataView(new ArrayBuffer(values.length * 4));
    values.forEach((x, i) => view.setUint32(i * 4, x, true));

    return view.buffer;
};

// struct gs_host_config, which asks for this order of the bytes
export const hostFormat = () => words(0x0000beef);

// struct gs_device_mode. There is no way to start it without listen-only.
export const stopMode = () => words(0, 0);
export const listenMode = (features: number) =>
    words(1, LISTEN_ONLY | (features & HARDWARE_TIMESTAMP));

// struct gs_device_bt_const
export interface GsLimits {
    brpInc: number;
    brpMax: number;
    brpMin: number;
    clock: number;
    features: number;
    sjwMax: number;
    tseg1Max: number;
    tseg1Min: number;
    tseg2Max: number;
    tseg2Min: number;
}

export const parseLimits = (view: DataView): GsLimits => {
    const word = (index: number) => view.getUint32(index * 4, true);

    return {
        features: word(0),
        clock: word(1),
        tseg1Min: word(2),
        tseg1Max: word(3),
        tseg2Min: word(4),
        tseg2Max: word(5),
        sjwMax: word(6),
        brpMin: word(7),
        brpMax: word(8),
        brpInc: word(9),
    };
};

export interface BitTiming {
    brp: number;
    // Where in the bit it is read, from 0 to 1
    samplePoint: number;
    sjw: number;
    tseg1: number;
    tseg2: number;
}

// Finds the timing for exactly this bit rate, or null. Aims for the same point
// as Linux, see can_calc_bittiming() in drivers/net/can/dev/calc_bittiming.c.
export const bitTiming = (
    limits: GsLimits,
    bitsPerSecond: number
): BitTiming | null => {
    const target = bitsPerSecond > 800000 ? 0.75 : 0.875;
    let best: BitTiming | null = null;
    const distance = (x: BitTiming) => Math.abs(x.samplePoint - target);

    // The smallest divider comes first, because more steps are more exact.
    for (
        let brp = limits.brpMin;
        brp <= limits.brpMax;
        brp += limits.brpInc || 1
    ) {
        const steps = limits.clock / (brp * bitsPerSecond);

        // One step is always the start of the bit.
        if (steps < 1 + limits.tseg1Min + limits.tseg2Min) {
            break;
        }

        if (!Number.isInteger(steps)) {
            continue;
        }

        const tseg2 = Math.min(
            Math.max(
                Math.round(steps * (1 - target)),
                limits.tseg2Min,
                steps - 1 - limits.tseg1Max
            ),
            limits.tseg2Max
        );
        const tseg1 = steps - 1 - tseg2;

        if (tseg1 >= limits.tseg1Min && tseg1 <= limits.tseg1Max) {
            const found = {
                brp,
                samplePoint: (1 + tseg1) / steps,
                sjw: Math.max(1, Math.min(limits.sjwMax, tseg2 >> 1)),
                tseg1,
                tseg2,
            };

            if (!best || distance(found) < distance(best)) {
                best = found;
            }
        }
    }

    return best;
};

// struct gs_device_bittiming. The device adds the first two together.
export const timingMessage = ({ brp, sjw, tseg1, tseg2 }: BitTiming) => {
    const propagation = tseg1 >> 1;

    return words(propagation, tseg1 - propagation, tseg2, sjw, brp);
};

export type GsMessage =
    // The time is only the lowest 32 bits. Null without hardware timestamps.
    | {
          frame: CanFrame;
          kind: 'frame';
          lost: boolean;
          timestamp: number | null;
      }
    // The adapter reports something about itself or the bus.
    | { kind: 'error'; lost: boolean }
    | { kind: 'damaged' }
    // Nothing that belongs in a recording
    | { kind: 'other' };

// struct gs_host_frame, one in each USB transfer. It can be longer than needed,
// because some devices fill up the packet.
export const parseGsFrame = (
    view: DataView,
    hasTimestamp: boolean
): GsMessage => {
    if (view.byteLength < HEADER_BYTES) {
        return { kind: 'damaged' };
    }

    const id = view.getUint32(4, true);
    const dlc = view.getUint8(8);
    const flags = view.getUint8(10);

    // Only the first channel was started, and no CAN FD.
    if (
        view.getUint32(0, true) !== RECEIVED ||
        view.getUint8(9) !== 0 ||
        flags & FLAG_FD
    ) {
        return { kind: 'other' };
    }

    const isRemote = (id & REMOTE) !== 0;
    const length = isRemote ? 0 : Math.min(dlc, DATA_BYTES);
    const end = HEADER_BYTES + (hasTimestamp ? DATA_BYTES + 4 : length);

    if (dlc > 15 || view.byteLength < end) {
        return { kind: 'damaged' };
    }

    const lost = !!(flags & FLAG_OVERFLOW);

    if (id & ERROR) {
        const isOverflow =
            !!(id & ERROR_CONTROLLER) &&
            length > 1 &&
            !!(view.getUint8(HEADER_BYTES + 1) & ERROR_RX_OVERFLOW);

        return { kind: 'error', lost: lost || isOverflow };
    }

    if (
        (id & ~(EXTENDED | REMOTE)) >>> 0 >
        (id & EXTENDED ? 0x1fffffff : 0x7ff)
    ) {
        return { kind: 'damaged' };
    }

    return {
        frame: {
            data: new Uint8Array(
                view.buffer,
                view.byteOffset + HEADER_BYTES,
                length
            ),
            dlc,
            id,
            time: 0,
        },
        kind: 'frame',
        lost,
        timestamp: hasTimestamp
            ? view.getUint32(HEADER_BYTES + DATA_BYTES, true)
            : null,
    };
};

const WRAP = 2 ** 32;

// The device's clock starts over after 71.6 minutes. This makes one that
// doesn't, also when nothing arrived for hours, because the time that passed
// here says how often that was. Both times are in microseconds.
export class LongClock {
    private _last: { device: number; host: number } | null = null;

    add(timestamp: number, host: number) {
        const { _last: last } = this;
        const expected = last ? last.device + host - last.host : timestamp;
        // A frame can be a bit older than what was asked for before it.
        const device =
            timestamp + Math.round((expected - timestamp) / WRAP) * WRAP;
        this._last = { device, host };

        return device;
    }
}
