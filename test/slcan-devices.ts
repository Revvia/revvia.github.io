// Simulated USB CAN adapters that are serial ports. They do what the sources of
// their firmware say, with the mistakes. See src/recording/slcan.ts for where they
// are from.

import type { CanFrame } from '../src/recording/frames';

const bytesOf = (text: string) => Uint8Array.from(text, (x) => x.charCodeAt(0));
const hex = (value: number, digits: number) =>
    value.toString(16).toUpperCase().padStart(digits, '0');

type Mode = 'normal' | 'silent';

export abstract class SimFirmware {
    // How it is on the bus. In the normal mode, it confirms frames.
    bus: Mode | null = null;
    // Every mode in which it was on the bus
    modes: Mode[] = [];
    // It sent these on the bus, or would when it is opened.
    sent: string[] = [];
    // These really were on the bus.
    transmitted: string[] = [];
    say = (_text: string) => {};
    // The main loop, which runs between packets
    loop() {}
    abstract take(byte: number): void;

    frameText({ data, dlc, id }: CanFrame) {
        const isExtended = id >= 0x80000000;
        const letter = id & 0x40000000 ? 'r' : 't';

        return [
            isExtended ? letter.toUpperCase() : letter,
            hex(id & 0x1fffffff, isExtended ? 8 : 3),
            hex(dlc, 1),
            ...[...data].map((x) => hex(x, 2)),
        ].join('');
    }

    receive(...frames: CanFrame[]) {
        if (this.bus) {
            this.say(frames.map((x) => `${this.frameText(x)}\r`).join(''));
        }
    }

    protected open(mode: Mode) {
        this.bus = mode;
        this.modes.push(mode);
    }
}

const SPEEDS: Record<string, number> = { 4: 125, 5: 250, 6: 500, 8: 1000 };

const FIRST_MTU = 138 + 1 + 16;

// The one that the CANable 2 is sold with, commit b158aa7. Line numbers are from it.
export class FirstFirmware extends SimFirmware {
    version = 'b158aa7 github.com/normaldotcom/canable2.git';
    // slcan_str and slcan_str_index in usbd_cdc_if.c. It is never cleared.
    private _index = 0;
    private _memory = new Array(FIRST_MTU).fill('\0');
    private _mode: Mode = 'normal';
    private _queue: string[] = [];
    autoRetry = true;
    speed = 125;

    // It adds what is left in its memory to remote frames.
    override frameText(frame: CanFrame) {
        const text = super.frameText(frame);

        return frame.id & 0x40000000 ? text + 'EE'.repeat(frame.dlc) : text;
    }

    // can_process(). The hardware takes nothing while it is closed.
    override loop() {
        const frames = this._queue.splice(0);

        if (this.bus) {
            this.transmitted.push(...frames);
        }
    }

    // cdc_process(), lines 211 to 237
    take(byte: number) {
        if (byte === 13) {
            this._run();
            this._index = 0;

            return;
        }

        if (this._index >= FIRST_MTU) {
            this._index = 0;
        }

        this._memory[this._index] = String.fromCharCode(byte);
        this._index += 1;
    }

    // slcan_parse_str(). Even with an empty line, it looks at the first letter.
    private _run() {
        const [command, value] = this._memory;

        if (command === 'O' && !this.bus) {
            // can_enable(), line 92 of can.c, forgets what M1 has set.
            this._mode = 'normal';
            this.open(this._mode);
        } else if (command === 'C') {
            this.bus = null;
        } else if (command === 'M' && !this.bus) {
            this._mode = value === '1' ? 'silent' : 'normal';
        } else if (command === 'S' && !this.bus) {
            this.speed = SPEEDS[value];
        } else if (command === 'A' && !this.bus) {
            this.autoRetry = value === '1';
        } else if (command === 'V') {
            this.say(`${this.version}\r`);
        } else if ('tTrRdDbB'.includes(command)) {
            // can_tx() keeps it until the bus is open.
            const text = this._memory.join('').replaceAll('\0', '');
            this.sent.push(text);
            this._queue.push(text);
        }
    }
}

// Slcan of CANable 2.5
export class NewFirmware extends SimFirmware {
    commands: string[] = [];
    onCommand = (_line: string) => {};
    // Gives this answer to a command instead of doing it. Null for none.
    broken: Record<string, string | null> = {};
    speed: number | null = null;
    // Also a program before this one could turn these on or off.
    reports = { debug: false, errors: false, feedback: false };
    private _line = '';
    private _mode: Mode = 'normal';

    take(byte: number) {
        if (byte !== 13) {
            this._line += String.fromCharCode(byte);

            return;
        }

        const line = this._line;
        this._line = '';
        this.commands.push(line);
        this.onCommand(line);
        const answer =
            line in this.broken ? this.broken[line] : this._run(line);

        if (answer === null) {
            return;
        }

        if (/^[+>]/.test(answer)) {
            this.say(`${answer}\r`);
        } else if (this.reports.feedback) {
            this.say(`#${answer}\r`);
        } else {
            this.say(answer ? '\x07' : '\r');
        }

        if (line.startsWith('O') && !answer && this.reports.debug) {
            // Not in the normal mode
            if (this.bus === 'silent') {
                this.say('>Operation Mode: Monitoring\r');
            }

            this.say('>Nominal: 250k baud, 75.0%\r');
        }
    }

    // USB is suspended.
    sleep() {
        this.bus = null;
        this.speed = null;
    }

    private _close() {
        this.sleep();
        this._mode = 'normal';
        this.reports = { debug: false, errors: false, feedback: false };

        return null;
    }

    private _open(name: string) {
        if (this.bus) {
            return '4';
        }

        if (this.speed === null) {
            return ':';
        }

        if (name) {
            this._mode = name === 'S' ? 'silent' : 'normal';
        }

        this.open(this._mode);

        return '';
    }

    private _run(line: string): string | null {
        const rest = line.slice(1);

        if (line.length > 165) {
            return '1';
        }

        switch (line[0]) {
            case undefined:
                return '';
            case 'C':
                return rest ? '2' : this._close();
            case 'M':
                return this._set(rest);
            case 'O':
                return this._open(rest);
            case 'S':
                if (this.bus) {
                    return '4';
                }

                this.speed = SPEEDS[rest] ?? null;

                return this.speed === null ? '2' : '';
            case 'V':
                return '+Board: Multiboard\tMCU: STM32G431\tDevID: 1128\tFirmware: 2467875\tSlcan: 107\tClock: 160\tChannels: 1\tQuartz: No\tLimits: 512,256,128,128,32,32,16,16\tHAL: 1.2.6\tSerial: 208B36A54D34';
        }

        if (/^([tr][\dA-F]{4}|[TR][\dA-F]{9})[\dA-F]*$/.test(line)) {
            this.sent.push(line);

            return this.bus === 'normal' ? '' : '9';
        }

        return '1';
    }

    private _set(letters: string) {
        for (const x of letters) {
            if ('01'.includes(x)) {
                if (this.bus) {
                    return '4';
                }

                this._mode = x === '1' ? 'silent' : 'normal';
            } else if (x === 'F') {
                this.reports.feedback = true;
            } else if (x === 'E') {
                this.reports.errors = true;
            } else if (x === 'D') {
                this.reports.debug = true;
            } else {
                return '2';
            }
        }

        return '';
    }
}

// The port in the browser, with its rules about locks and closing
export class SimPort extends EventTarget {
    // Another program has it.
    isBusy = false;
    closes = 0;
    // It takes everything, but nothing happens.
    isDead = false;
    // Never finishes opening until this is called
    isSlow = false;
    // It takes nothing more, so writing never ends.
    isStuck = false;
    finishOpening = () => {};
    opens = 0;
    options: any = null;
    readable: ReadableStream<Uint8Array> | null = null;
    usbProductId = 0x117e;
    usbVendorId = 0x16d0;
    writable: WritableStream<Uint8Array> | null = null;
    // Everything that arrived in the device
    written = '';
    private _controller: ReadableStreamDefaultController<Uint8Array> | null =
        null;
    private _isGone = false;
    // Not sent yet. Closing the port throws it away.
    private _queue: Uint8Array[] = [];

    constructor(public firmware: SimFirmware = new NewFirmware()) {
        super();
        firmware.say = (text) => this.say(text);
    }

    async close() {
        if (!this.readable && !this.writable) {
            throw new DOMException('Already closed.', 'InvalidStateError');
        }

        if (this.readable?.locked || this.writable?.locked) {
            throw new TypeError('Cannot close a locked port');
        }

        this.closes += 1;
        this._queue = [];
        this._controller = null;
        this.readable = null;
        this.writable = null;
    }

    getInfo() {
        const { usbProductId, usbVendorId } = this;

        return { usbProductId, usbVendorId };
    }

    get isOpen() {
        return !!this.readable || !!this.writable;
    }

    async open(options: any) {
        this.opens += 1;

        if (this.isOpen) {
            throw new DOMException('Already open.', 'InvalidStateError');
        }

        if (this.isBusy) {
            throw new DOMException(
                'Failed to open serial port.',
                'NetworkError'
            );
        }

        if (this.isSlow) {
            await new Promise<void>((done) => (this.finishOpening = done));
        }

        this._isGone = false;
        this.options = options;
        this._makeReadable();
        this.writable = new WritableStream({
            close: async () => this._send(),
            write: async (chunk) => {
                if (this._isGone) {
                    throw new DOMException('Lost', 'NetworkError');
                }

                if (this.isStuck) {
                    await new Promise(() => {});
                }

                this._queue.push(chunk);
                setTimeout(() => this._send());
            },
        });
    }

    // An error after which the browser makes another stream
    overrun() {
        const old = this._controller!;
        this._makeReadable();
        old.error(new DOMException('Buffer overrun', 'BufferOverrunError'));
    }

    say(text: string) {
        if (!this.isDead) {
            this._controller?.enqueue(bytesOf(text));
        }
    }

    unplug() {
        const controller = this._controller;
        this._controller = null;
        this._isGone = true;
        this._queue = [];
        this.readable = null;
        controller?.error(
            new DOMException('The device has been lost.', 'NetworkError')
        );
    }

    private _makeReadable() {
        this.readable = new ReadableStream({
            start: (controller) => void (this._controller = controller),
        });
    }

    private _send() {
        for (const chunk of this._queue.splice(0)) {
            this.written += String.fromCharCode(...chunk);

            if (!this.isDead) {
                chunk.forEach((x, i) => {
                    if (i % 64 === 0) {
                        this.firmware.loop();
                    }

                    this.firmware.take(x);
                });
                this.firmware.loop();
            }
        }
    }
}
