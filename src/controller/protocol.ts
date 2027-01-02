import { CHANNELS } from './channels';
import { WEAK_FLUX_BYTE } from './write-layout';

// The messages are described at https://revvia.github.io/docs/en/protocol/

export const PAGES = 7;
export const PAGE_BYTES = 17;

export enum ShowKind {
    BATTERY = 0x00,
    AXIS_CURRENT = 0x08,
    AXIS_VOLTAGE = 0x10,
}

export interface LiveData {
    // What the first two values are, from the request. The reply doesn't say.
    kind: ShowKind;
    // Battery voltage in V, or the Q axis as the number that was sent. Nobody
    // knows the unit of the axes.
    first: number;
    // Battery current in A, or the D axis
    second: number;
    faults: number;
    rpm: number;
    controllerTemp: number;
    motorTemp: number;
    gear: number;
    flags: number;
    status: number;
    // In %. The battery sends it, so it isn't in the reply of the controller.
    batteryLevel?: number | null;
}

const ascii = (text: string) => [...text].map((c) => c.charCodeAt(0));
const signed = (high: number, low: number) => ((high << 24) >> 16) | low;

export const toHex = (bytes: Iterable<number>) =>
    Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join(' ');

const commandPayload = (name: string) => {
    const payload = new Uint8Array(20);
    payload.set([0x02, ...ascii(name)]);

    return payload;
};

export const ldgetPayload = () => commandPayload('LDGET');

// Restarts the controller, and cuts the drive. Votol's apps send exactly this. Only
// MessageService.sendRestart() uses it. See /docs/en/revvia/writing/ for its answer.
export const resetPayload = () => commandPayload('RESET');

// Restarts only the blue adapter, and sends nothing to the controller. Only
// MessageService.sendAdapterRestart() uses it. See /docs/en/adapters/blue/.
export const resetAdapterPayload = () => commandPayload('RESTT');

// Moves the blue adapter to a CAN channel with 250 kbit/s: in a SHOW, "O" is channel A,
// "V" is H, and "Y" is the speed. Never send another speed, because that could disturb the
// bus. The adapter passes it on as a request for live data, and a controller on that
// channel gets it. Nobody knows its calibration yet, so there is no "aa" that says to use
// the one in here. Only MessageService.sendAdapterChannel() uses it. See
// /docs/en/adapters/blue/.
export const channelPayload = (channel: string) => {
    const index = CHANNELS.indexOf(channel);

    if (channel.length !== 1 || index < 0) {
        throw new Error(`REV_4745 No channel: ${channel}`);
    }

    const payload = commandPayload(`SH${'OPQRSTUV'[index]}Y`);
    // Local mode, as in showPayload()
    payload[10] = 0xaa;

    return payload;
};

// The controller uses the calibration values in this request, so they must be
// the ones that were just read from it. The first "aa" is local mode: the
// throttle and gear in the request are ignored. The second one means that the
// calibration isn't saved: in the program code of EM_V3-40, only the button
// "Calibration" changes it, to "55" in the next two requests.
//
// The protocol page says that the first number of the calibration is from page 2,
// byte 33. It is from page 5, see write-layout.ts. Both are 10 in all examples.
export const showPayload = (settings: readonly number[], kind: ShowKind) =>
    Uint8Array.from([
        0x02,
        ...ascii('SHOW'),
        ...[0, 0, 0, 0, 0],
        0xaa,
        ...[0, 0],
        kind,
        settings[WEAK_FLUX_BYTE],
        0xaa,
        ...settings.slice(13, 17),
    ]);

// If this is exactly LDGET, or SHOW without anything that controls the vehicle or
// saves the calibration. These only read. MessageService sends nothing else
// without a WriteOrder or a RemoteOrder.
export const isReadRequest = (payload: Uint8Array) => {
    // Only these bytes of SHOW may vary: the kind, and 5 for the calibration.
    const settings = new Array<number>(PAGES * PAGE_BYTES).fill(0);
    settings[WEAK_FLUX_BYTE] = payload[14];
    settings.splice(13, 4, ...payload.slice(16, 20));
    const kinds = [
        ShowKind.BATTERY,
        ShowKind.AXIS_CURRENT,
        ShowKind.AXIS_VOLTAGE,
    ];

    return [
        ldgetPayload(),
        ...kinds.map((kind) => showPayload(settings, kind)),
    ].some((allowed) => toHex(allowed) === toHex(payload));
};

// One of the 7 messages that store settings. The bytes are in the layout for
// writing, see write-layout.ts. Only write-order.ts and tests need this.
export const programPayload = (bytes: readonly number[], page: number) =>
    Uint8Array.from([
        0x02,
        ...ascii('P'),
        page,
        ...bytes.slice((page - 1) * PAGE_BYTES, page * PAGE_BYTES),
    ]);

// "PN" comes after all 7 pages. The rest of it is probably live data, as in the
// answer to SHOW. It is not known if page 7 alone is enough for it, or if there
// is an answer for a write that failed. So it proves nothing.
export const isProgramReply = (payload: number[]) =>
    payload[0] === 0x0d && payload[1] === 0x50 && payload[2] === 0x4e;

// The answer to RESET. Some controllers send it when they start again. With others,
// it may come before that, or never.
export const isRestartReply = (payload: number[]) =>
    payload[0] === 0x0d && payload[1] === 0xfe && payload[2] === 0xef;

export const isSettingsPage = (payload: number[]) =>
    payload[0] === 0x05 &&
    payload[1] === 0x52 &&
    payload[2] >= 1 &&
    payload[2] <= PAGES;

// Puts the pages of one answer together. A controller sends all of them in a
// row, normally the last one first. Anything else is from two answers, or a
// message got lost, and then this waits for the start of another answer.
export class PageCollector {
    // The numbers of the pages, to report what arrived
    seen: number[] = [];
    // Null until the answer is complete. Nothing changes it after that.
    settings: number[] | null = null;
    private _pages: number[][] = [];

    // Returns if the settings are complete.
    add(payload: number[]) {
        if (!isSettingsPage(payload) || this.settings) {
            return !!this.settings;
        }

        const number = payload[2];
        this.seen.push(number);
        const first = this._pages[0]?.[2];
        const step = first === 1 ? 1 : -1;

        if (first && number === first + step * this._pages.length) {
            this._pages.push(payload);
        } else {
            const isStart = number === 1 || number === PAGES;
            this._pages = isStart ? [payload] : [];
        }

        if (this._pages.length === PAGES) {
            this.settings = [...this._pages]
                .sort((a, b) => a[2] - b[2])
                .flatMap((page) => page.slice(3));
        }

        return !!this.settings;
    }
}

export const isShowReply = (payload: number[]) =>
    payload[0] === 0x0d && payload[1] === 0x59 && payload[2] === 0x42;

// Only the values of the battery are tenths.
const scale = (kind: ShowKind) => (kind === ShowKind.BATTERY ? 10 : 1);

export const parseShowReply = (
    payload: number[],
    kind: ShowKind
): LiveData => ({
    kind,
    first: signed(payload[3], payload[4]) / scale(kind),
    second: signed(payload[5], payload[6]) / scale(kind),
    // >>> 0 because the highest bit would make it negative
    faults:
        ((payload[8] << 24) |
            (payload[9] << 16) |
            (payload[10] << 8) |
            payload[11]) >>>
        0,
    rpm: signed(payload[12], payload[13]),
    controllerTemp: payload[14] - 50,
    motorTemp: payload[15] - 50,
    gear: payload[18] & 0x03,
    flags: payload[18] & 0xfc,
    status: payload[19],
});
