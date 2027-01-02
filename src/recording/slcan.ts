// The protocol of USB CAN adapters that look like a serial port, called slcan or
// LAWICEL. Each command and each message is a line of text that ends with CR.
//
// From these sources, read on 2026-12-27:
// - The first firmware of the CANable 2, commit b158aa7, which was also the newest
//   one. src/slcan.c, src/can.c, src/usbd_cdc_if.c, src/main.c, src/error.c,
//   src/usbd_desc.c, inc/slcan.h, inc/can.h, inc/usbd_cdc_if.h and README.md
//   https://github.com/normaldotcom/canable2
// - CANable 2.5, Firmware/Slcan/control.c, buffer.c and usb_class.c, Firmware/can.c,
//   error.c, common.h and main.c, commit 0ccbd22
//   https://github.com/Elmue/CANable-2.5-firmware-Slcan-and-Candlelight
//
// What matters about them:
// - The first firmware can NOT only listen. It takes "M1", but can_enable() in
//   can.c, line 92, sets the normal mode again before it starts. Then it confirms
//   every frame on the bus, and disturbs the bus when the speed is wrong. It answers
//   no command and reports no errors, so nothing shows that. This is why the user is
//   asked each time before it is opened.
// - Its clock is the one inside the processor (system.c, line 27), and it can only
//   correct 1/17 of a bit (can.c, line 98). So it can also disturb the bus sometimes
//   when the speed is right.
// - It keeps frames that another program wanted to send while it was closed (can_tx()
//   in can.c). can_process() throws them away while it is closed, because the
//   hardware refuses them. This only happens after the command "close" is done, so it
//   is never opened together with that, but after it answered another question.
// - It can't leave the bus because of errors that it receives. That only happens to
//   devices that send.
// - CANable 2.5 has the same USB IDs. "OS" opens it as listen-only, whatever was set
//   before. It answers each command, and says in which mode it started.
// - With the first firmware, an empty line repeats the command before it, which can
//   be one that sends a frame. So this never sends an empty line.
// - Neither sends a time with the frames.

import { CanFrame, EXTENDED, FrameToSend, REMOTE } from './frames';

// Both firmwares have these. The blue cable for the controller has others, so the
// browser doesn't offer it.
export const SLCAN_DEVICES = [{ usbProductId: 0x117e, usbVendorId: 0x16d0 }];

// The first CANable and the CANtact, from src/usbd_desc.c and src/slcan.c of
// https://github.com/normaldotcom/canable-fw. Only used for the controller so far.
const SENDING_DEVICES = [
    ...SLCAN_DEVICES,
    { usbProductId: 0x60c4, usbVendorId: 0xad50 },
];

const isOneOf = (
    devices: typeof SLCAN_DEVICES,
    { usbProductId, usbVendorId }: SerialPortInfo
) =>
    devices.some(
        (x) => x.usbProductId === usbProductId && x.usbVendorId === usbVendorId
    );

export const isSlcanDevice = (info: SerialPortInfo) =>
    isOneOf(SLCAN_DEVICES, info);

export const isSendingSlcanDevice = (info: SerialPortInfo) =>
    isOneOf(SENDING_DEVICES, info);

export const SlcanCommand = {
    // Both only matter for frames that it sends, and it gets none while recording. Should
    // one be left from another program, it is not sent again and again. It stays that way
    // until it is turned on again, which is how it starts. SlcanAdapter needs it on.
    AUTO_RETRY_OFF: 'A0',
    AUTO_RETRY_ON: 'A1',
    // Also forgets all settings and filters
    CLOSE: 'C',
    // It confirms frames, and can send. A recording only does this with the first firmware.
    OPEN_NORMAL: 'O',
    // Listen-only, with no regard to other settings. The first firmware would take
    // it for "O".
    OPEN_SILENT: 'OS',
    // Says "#" when it was done or "#" with a code, reports errors, and says in which
    // mode it started
    REPORTS: 'MFED',
    // Refused with ADAPTER_IS_OPEN while it is open
    SILENT: 'M1',
    VERSION: 'V',
};

const hex = (value: number, digits: number) =>
    value.toString(16).toUpperCase().padStart(digits, '0');

const SPEEDS: Record<number, string> = {
    125: 'S4',
    250: 'S5',
    500: 'S6',
    1000: 'S8',
};

export const speedCommand = (kbit: number): string | undefined => SPEEDS[kbit];

// Ends whatever another program left in the adapter's memory for a command. That can
// be half of one that sends a frame, and any line would complete it. The memory has
// 155 bytes (SLCAN_MTU) in the first firmware, which then begins again at its start.
// So after this, no command is left there, and "?" isn't one. In CANable 2.5 (165
// bytes), the line is too long or has no valid ID.
export const CLEAR_LINE = '?'.repeat(160);

const ALLOWED = [
    CLEAR_LINE,
    ...Object.values(SlcanCommand),
    ...Object.values(SPEEDS),
];

// Every byte for the adapter while recording comes from here. There are only these commands, and
// none of them sends a frame. It can only be opened after it said that it will be
// silent, or once with the speed that the user has confirmed.
export class SlcanCommands {
    private _confirmed: string | null = null;
    private _isSilent = false;
    private _speed: string | null = null;

    // The user knows that it will not be silent, and that this speed is right.
    confirmNormal(kbit: number) {
        this._confirmed = speedCommand(kbit) ?? null;
    }

    // The adapter confirmed SILENT.
    confirmSilent() {
        this._isSilent = true;
    }

    bytes(...commands: string[]) {
        for (const command of commands) {
            if (
                !ALLOWED.includes(command) ||
                (command === SlcanCommand.OPEN_SILENT && !this._isSilent) ||
                (command === SlcanCommand.OPEN_NORMAL &&
                    (!this._confirmed || this._confirmed !== this._speed))
            ) {
                throw new Error(`REV_6601 Refused to send ${command}`);
            }

            if (Object.values(SPEEDS).includes(command)) {
                this._speed = command;
            } else if (command === SlcanCommand.CLOSE) {
                this._confirmed = null;
                this._isSilent = false;
                this._speed = null;
            } else if (command === SlcanCommand.OPEN_NORMAL) {
                this._confirmed = null;
            }
        }

        return new TextEncoder().encode(commands.map((x) => `${x}\r`).join(''));
    }
}

// For SlcanAdapter, never while recording: it is not silent when it is opened.
export const SEND_MODE = 'M0';

// Sends this frame.
export const frameCommand = ({ data, id }: Pick<FrameToSend, 'data' | 'id'>) =>
    [
        id >= EXTENDED ? `T${hex(id % EXTENDED, 8)}` : `t${hex(id, 3)}`,
        data.length,
        ...data.map((x) => hex(x, 2)),
    ].join('');

// The code after "#" for commands that need a closed adapter
export const ADAPTER_IS_OPEN = '4';
// What CANable 2.5 says when it started. It is the mode that it gave to the hardware.
export const LISTENING = '>Operation Mode: Monitoring';

export type SlcanMessage = { text: string } & (
    | { frame: CanFrame; kind: 'frame' }
    // The answer to a command. The code is empty when it was done.
    | { code: string; kind: 'answer' }
    // The adapter reports something about itself or the bus.
    | { busError: boolean; kind: 'error'; lost: boolean }
    // Text about the adapter
    | { kind: 'text' }
    // Also frames of CAN FD, because a recording has no place for them
    | { kind: 'damaged' }
);

const FRAME =
    /^(?:([tr])([0-7][\dA-F]{2})|([TR])([01][\dA-F]{7}))([\dA-F])((?:[\dA-F]{2})*)$/i;
const ERROR_REPORT = /^E([\dA-F]{2})([\dA-F]{2})[\dA-F]{4}$/;
// Lengths of CAN FD. For a frame with a length code above 8, CANable 2.5 sends that
// many bytes. Only the first 8 were on the bus.
const LONG_CODES = [12, 16, 20, 24, 32, 48, 64];
// APP_CanRxFail and APP_UsbInOverflow
const LOST_FLAGS = 0x01 | 0x08;
const DATA_BYTES = 8;

const parseFrame = (text: string): CanFrame | null => {
    const match = FRAME.exec(text);

    if (!match) {
        return null;
    }

    const [, short, shortId, long, longId, code, digits] = match;
    const isRemote = (short ?? long).toLowerCase() === 'r';
    const dlc = parseInt(code, 16);
    const count = digits.length / 2;
    const length = Math.min(dlc, DATA_BYTES);
    const isComplete =
        count === length || (dlc > DATA_BYTES && count === LONG_CODES[dlc - 9]);

    // The first firmware adds bytes to remote frames that mean nothing.
    if (!isComplete && !(isRemote && !count)) {
        return null;
    }

    return {
        data: Uint8Array.from({ length: isRemote ? 0 : length }, (_unused, i) =>
            parseInt(digits.slice(i * 2, i * 2 + 2), 16)
        ),
        dlc,
        id:
            (parseInt(shortId ?? longId, 16) |
                (long ? EXTENDED : 0) |
                (isRemote ? REMOTE : 0)) >>>
            0,
        time: 0,
    };
};

export const parseSlcanLine = (text: string): SlcanMessage => {
    const frame = parseFrame(text);

    if (frame) {
        return { frame, kind: 'frame', text };
    }

    if (text === '' || /^#.?$/.test(text)) {
        return { code: text.slice(1), kind: 'answer', text };
    }

    const report = ERROR_REPORT.exec(text);

    if (report) {
        return {
            busError: parseInt(report[1], 16) > 0,
            kind: 'error',
            lost: (parseInt(report[2], 16) & LOST_FLAGS) > 0,
            text,
        };
    }

    return { kind: /^[+>]/.test(text) ? 'text' : 'damaged', text };
};

// Longer than any message. The version is the longest one, with up to 200.
const MAX_LINE = 300;
const CR = 13;
// Says that a command failed, without CR
const BEL = 7;

// Makes messages from the bytes, however they are cut.
export class SlcanReader {
    private _isTooLong = false;
    private _line = '';

    add(bytes: Uint8Array) {
        const messages: SlcanMessage[] = [];

        for (const byte of bytes) {
            if (byte === CR) {
                messages.push(this._end());
            } else if (byte === BEL) {
                // What came before it wasn't finished.
                if (this._line || this._isTooLong) {
                    this._end();
                    messages.push({ kind: 'damaged', text: '' });
                }

                messages.push({ code: 'BEL', kind: 'answer', text: '' });
            } else if (this._line.length < MAX_LINE) {
                this._line += String.fromCharCode(byte);
            } else {
                this._isTooLong = true;
            }
        }

        return messages;
    }

    private _end(): SlcanMessage {
        const { _isTooLong: isTooLong, _line: text } = this;
        this._isTooLong = false;
        this._line = '';

        return isTooLong ? { kind: 'damaged', text } : parseSlcanLine(text);
    }
}

export type SlcanFirmware =
    // It can listen without disturbing the bus.
    | { kind: 'silent'; version: string }
    // The first firmware, in any version or copy. It doesn't say whether it only
    // listens, so it is used as if it can't, and the user is asked.
    | { kind: 'first'; version: string };

// "<commit or tag> <address of the source>". All versions in the source with these USB
// IDs have the commands that are used here. The address can be missing in a copy, but then
// there is still a space, which no frame has.
const FIRST_FIRMWARE =
    /^(?:(\S*[0-9a-f]{7}(?:-dirty)?) \S*|(\S+) \S*(?:github|canable)\S*)$/i;

// Finds the answer to VERSION. Null for everything else.
export const parseVersion = (text: string): SlcanFirmware | null => {
    const version = /^\+Board: .*\tSlcan: (\d{3,6})\t/.exec(text);

    if (version) {
        return { kind: 'silent', version: version[1] };
    }

    const first = FIRST_FIRMWARE.exec(text);

    return first ? { kind: 'first', version: first[1] ?? first[2] } : null;
};
