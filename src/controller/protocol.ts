// The messages are described at https://metacyclopedia.github.io/serial-protocol/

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
    // Battery voltage, or the Q axis
    first: number;
    // Battery current, or the D axis
    second: number;
    faults: number;
    rpm: number;
    controllerTemp: number;
    motorTemp: number;
    tempCoefficient: number;
    gear: number;
    flags: number;
    status: number;
}

const ascii = (text: string) => [...text].map((c) => c.charCodeAt(0));
const signed = (high: number, low: number) => ((high << 24) >> 16) | low;

export const toHex = (bytes: Iterable<number>) =>
    Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join(' ');

export const ldgetPayload = () => {
    const payload = new Uint8Array(20);
    payload.set([0x02, ...ascii('LDGET')]);

    return payload;
};

// The controller uses the calibration values in this request, so they must be
// the ones that were just read from it. The first "aa" is local mode: the
// throttle and gear in the request are ignored. The second one is probably
// "don't save the calibration".
export const showPayload = (settings: number[], kind: ShowKind) =>
    Uint8Array.from([
        0x02,
        ...ascii('SHOW'),
        ...[0, 0, 0, 0, 0],
        0xaa,
        ...[0, 0],
        kind,
        settings[33],
        0xaa,
        ...settings.slice(13, 17),
    ]);

export const isSettingsPage = (payload: number[]) =>
    payload[0] === 0x05 &&
    payload[1] === 0x52 &&
    payload[2] >= 1 &&
    payload[2] <= PAGES;

export const isShowReply = (payload: number[]) =>
    payload[0] === 0x0d && payload[1] === 0x59 && payload[2] === 0x42;

export const parseShowReply = (payload: number[], kind: ShowKind): LiveData => ({
    kind,
    first: signed(payload[3], payload[4]) / 10,
    second: signed(payload[5], payload[6]) / 10,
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
    tempCoefficient: (payload[16] << 8) | payload[17],
    gear: payload[18] & 0x03,
    flags: payload[18] & 0xfc,
    status: payload[19],
});
