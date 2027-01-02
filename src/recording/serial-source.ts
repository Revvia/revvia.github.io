import { CanFrame } from './frames';
import { errorName, Problem } from '../controller/problem';
import {
    ADAPTER_IS_OPEN,
    CLEAR_LINE,
    isSlcanDevice,
    LISTENING,
    parseVersion,
    SLCAN_DEVICES,
    SlcanCommand,
    SlcanCommands,
    SlcanFirmware,
    SlcanMessage,
    SlcanReader,
    speedCommand,
} from './slcan';
import { BluetoothSource } from './bluetooth-source';
import {
    BRIDGE_DEVICE,
    CHIP_DEVICE,
    isBridgePort,
    isChipPort,
    usbBridge,
} from '../services/usb-bridge';
import { claimAdapter, releaseAdapter } from './adapter-use';
import { AskToAgree, RecordingSource, SourceSink } from './source';
import { steadyNow } from '../controller/clock';
import { usbId } from '../services/usb-serial-port';
import { usbSlcan } from '../services/usb-slcan';
import { within } from '../controller/async';

// So many questions without an answer or a frame mean that the adapter hangs.
const MAX_UNANSWERED = 3;
// The browser only has room for 255 bytes otherwise, which is 11 frames.
const BUFFER_BYTES = 65536;

const refuse: AskToAgree = () =>
    Promise.reject(
        new Problem('serialNotSilent', 'REV_6619 There is nobody to ask')
    );

interface Opened {
    // What to send at the end
    closing: string[];
    commands: SlcanCommands;
    port: SerialPort;
    reader: ReadableStreamDefaultReader<Uint8Array> | null;
    // The loop that reads. Never rejects.
    reading: Promise<void>;
    // Where frames go. Null until it is told to listen.
    sink: SourceSink | null;
    writer: WritableStreamDefaultWriter<Uint8Array>;
}

interface Waiting {
    // Takes the message, or throws, or returns false when it is something else.
    accept(message: SlcanMessage): boolean;
    done(error?: unknown): void;
}

// USB CAN adapters that look like a serial port, over Web Serial. See slcan.ts.
// The software has to say after it started that it only listens. The first one of the
// CANable 2 can't do that, so the user is asked before each start with it, whatever its
// version is. All others are refused. The Revvia CAN Bridge is in the same list, but
// BluetoothSource records from it. This has its own port and doesn't know the one of the
// controller. adapter-use.ts sees to it that an adapter has only one use.
export class SerialSource implements RecordingSource {
    timing = {
        // For each command
        answer: 1000,
        // How long nothing arrives until this asks whether the adapter still works
        check: 10000,
        close: 3000,
        // For frames that are on their way at the end
        drain: 100,
        open: 15000,
    };
    // When the Revvia CAN Bridge was chosen
    private _bridge: BluetoothSource | null = null;
    private _closing: Promise<void> = Promise.resolve();
    // While this has the adapter, so that it isn't used for the settings
    private _claimed: BluetoothDevice | null = null;
    // When something arrived last
    private _heard = 0;
    // The one that the user allowed before did not work.
    private _needsList = false;
    private _opened: Opened | null = null;
    // Resolves to why it failed, or null
    private _opening: Promise<unknown> = Promise.resolve(null);
    private _port: SerialPort | null = null;
    private _run = 0;
    private _waiting: Waiting | null = null;

    constructor() {
        if (this.supported()) {
            // Also for other ports, such as the one of the controller
            navigator.serial.addEventListener('disconnect', ({ target }) => {
                if (target && target === this._port) {
                    this._lose('REV_6602 The adapter was unplugged');
                }
            });
            // The browser closes the port, but the adapter would go on.
            window.addEventListener('pagehide', () => {
                const opened = this._opened;

                if (opened?.closing.length) {
                    this._write(opened, ...opened.closing).catch(() => {});
                }
            });
        }
    }

    get isBridge() {
        return !!this._bridge;
    }

    async finish() {
        await this._bridge?.finish();

        if (this._opened) {
            await new Promise((resolve) =>
                setTimeout(resolve, this.timing.drain)
            );
        }

        await this.stop();
    }

    async start(bitRate: number, sink: SourceSink, agree = refuse) {
        const run = (this._run += 1);
        const cancelled = () => run !== this._run;

        try {
            // It finds its port again by itself.
            if (this._bridge) {
                return await this._bridge.start(bitRate, sink);
            }

            this._port ??= await this._choose();

            if (cancelled() || !this._port) {
                return null;
            }

            const port = this._port;

            if (isBridgePort(port)) {
                this._bridge = new BluetoothSource(
                    async () => usbBridge(port),
                    'USB adapter'
                );

                return await this._bridge.start(bitRate, sink);
            }

            if (isChipPort(port)) {
                throw new Problem(
                    'bridgeNoUsb',
                    'REV_6621 The chip without our firmware for USB'
                );
            }

            // Nothing is sent to another device, whatever the browser offers.
            if (!isSlcanDevice(port.getInfo())) {
                throw new Problem(
                    'serialUnknown',
                    'REV_6603 This is another USB device'
                );
            }

            // It still has the adapter until then.
            await this._closing;

            if (cancelled()) {
                return null;
            }

            const device = usbSlcan(port);
            claimAdapter('recording', device);
            this._claimed = device;
            const opened = await this._open(port, cancelled);

            if (!opened) {
                return null;
            }

            const firmware = await this._identify(opened);

            if (firmware.kind === 'silent') {
                await this._listen(opened, bitRate, sink);
            } else {
                await this._openNormal(opened, bitRate, sink, agree);
            }

            if (cancelled()) {
                await this._close();

                return null;
            }

            this._watch(opened, firmware);

            return [
                `CAN adapter ${usbId(SLCAN_DEVICES[0].usbVendorId, SLCAN_DEVICES[0].usbProductId)}, slcan protocol`,
                ...(firmware.kind === 'silent'
                    ? [
                          `CANable 2.5 software with version ${firmware.version}`,
                          'sample point 75.0 %',
                          'it may not report every loss',
                      ]
                    : [
                          `first CANable 2 software ${firmware.version}`,
                          'it does not only listen but confirms frames',
                          'sample point probably 88.2 %',
                          'it reports no losses and no errors',
                      ]),
                'times from when frames arrived',
            ].join(', ');
        } catch (error) {
            const wasCancelled = cancelled();

            if (wasCancelled) {
                await this._closing;

                return null;
            }

            await this._close();
            // Next time there is a list again, in case this was the wrong one.
            this._bridge = null;
            this._port = null;
            this._needsList = true;

            throw error instanceof Problem
                ? error
                : new Problem('usbSetup', `REV_6604 ${error}`);
        }
    }

    async stop() {
        this._run += 1;
        await this._bridge?.stop();
        await this._opening;
        await this._close();
    }

    supported() {
        return 'serial' in navigator;
    }

    // Sends commands, and waits for the message that "accept" takes.
    private _ask(
        opened: Opened,
        commands: string[],
        accept: Waiting['accept'],
        problem: () => Error
    ) {
        const answer = new Promise<void>((resolve, reject) => {
            this._waiting = {
                accept,
                done: (error) => (error ? reject(error) : resolve()),
            };
        });
        // It can fail while the commands are still being written.
        answer.catch(() => {});

        return within(
            this._write(opened, ...commands).then(() => answer),
            this.timing.answer,
            problem
        ).finally(() => (this._waiting = null));
    }

    // Null when the user closed the list without choosing
    private async _choose() {
        const known = this._needsList ? null : await this._known();

        if (known) {
            return known;
        }

        try {
            return await navigator.serial.requestPort({
                filters: [...SLCAN_DEVICES, BRIDGE_DEVICE, CHIP_DEVICE],
            });
        } catch (error) {
            if (errorName(error) === 'NotFoundError') {
                return null;
            }

            throw new Problem('blocked', `REV_6605 ${error}`);
        }
    }

    // The adapter that the user allowed before, if it is plugged in and there is
    // only one
    private async _known() {
        const ports = (
            await Promise.resolve(navigator.serial.getPorts?.()).catch(() => [])
        )?.filter(
            (x) =>
                (isSlcanDevice(x.getInfo()) || isBridgePort(x)) &&
                (x as { connected?: boolean }).connected !== false
        );

        return ports?.length === 1 ? ports[0] : null;
    }

    // Can be called more than once. All wait until it is closed.
    private _close() {
        const claimed = this._claimed;
        const opened = this._opened;
        this._claimed = null;

        if (opened) {
            this._opened = null;
            this._waiting?.done(new Error('REV_6606 The port was closed'));
            this._closing = this._shut(opened);
        }

        this._closing.then(() => releaseAdapter('recording', claimed));

        return this._closing;
    }

    private async _command(opened: Opened, command: string) {
        await this._ask(
            opened,
            [command],
            (message) => this._isDone(command, message),
            () => new Error(`REV_6607 No answer to ${command}`)
        );
    }

    // Finds out what it is, while it is off the bus. Everything that is sent before
    // that is harmless: a line that is no command, "close", and the question.
    private async _identify(opened: Opened) {
        let found: SlcanFirmware | null = null;
        await this._ask(
            opened,
            [CLEAR_LINE, SlcanCommand.CLOSE, SlcanCommand.VERSION],
            ({ text }) => {
                found = parseVersion(text);

                return !!found;
            },
            () =>
                new Problem(
                    'serialUnknown',
                    'REV_6609 It did not say a version that is known'
                )
        );

        return found!;
    }

    private _isDone(command: string, { kind, text }: SlcanMessage) {
        if (kind === 'answer' && text !== '#') {
            throw new Error(`REV_6610 ${command} failed: "${text}"`);
        }

        return kind === 'answer';
    }

    private async _listen(opened: Opened, bitRate: number, sink: SourceSink) {
        const speed = this._speed(bitRate);
        await this._command(opened, SlcanCommand.REPORTS);
        await this._command(opened, speed);
        await this._command(opened, SlcanCommand.SILENT);
        opened.commands.confirmSilent();
        // The first frames can arrive before the answer.
        opened.sink = sink;
        opened.closing = [SlcanCommand.CLOSE];
        await this._ask(
            opened,
            [SlcanCommand.OPEN_SILENT],
            (message) => {
                this._isDone(SlcanCommand.OPEN_SILENT, message);

                // It says the mode first, unless it is the normal one.
                if (
                    message.text.startsWith('>') &&
                    message.text !== LISTENING
                ) {
                    throw new Problem(
                        'serialNotSilent',
                        `REV_6612 It does not only listen: ${message.text}`
                    );
                }

                return message.text === LISTENING;
            },
            () =>
                new Problem(
                    'serialNotSilent',
                    'REV_6613 It did not say that it only listens'
                )
        );
    }

    // Ends a recording that can't continue. Only reports it once.
    private _lose(message: string) {
        const opened = this._opened;
        this._port = null;

        if (opened) {
            const error = new Problem('usbLost', message);

            this._waiting?.done(new Problem('usbUnplugged', message));

            const { sink } = opened;
            opened.sink = null;
            sink?.failed(error);
        }
    }

    // Null when it was cancelled meanwhile
    private async _open(port: SerialPort, cancelled: () => boolean) {
        const opening = port.open({
            baudRate: 115200,
            bufferSize: BUFFER_BYTES,
        });
        this._opening = within(
            opening,
            this.timing.open,
            () => new Error('Opening took too long')
        ).then(
            () => null,
            (error) => {
                // If it opens later anyway, nothing uses it.
                opening.then(() => port.close()).catch(() => {});

                return error;
            }
        );
        const error = await this._opening;

        if (error) {
            throw new Problem(
                'serialAccess',
                `REV_6614 Opening the port failed: ${error}`
            );
        }

        if (cancelled()) {
            this._closing = port.close().catch(() => {});
            await this._closing;

            return null;
        }

        const opened: Opened = {
            closing: [],
            commands: new SlcanCommands(),
            port,
            reader: null,
            reading: Promise.resolve(),
            sink: null,
            writer: port.writable!.getWriter(),
        };
        // Reading also ends when it is unplugged, and says why.
        opened.writer.closed.catch(() => {});
        this._opened = opened;
        opened.reading = this._read(opened);

        return opened;
    }

    // For the first firmware. It answers nothing but the question for its version.
    private async _openNormal(
        opened: Opened,
        bitRate: number,
        sink: SourceSink,
        agree: AskToAgree
    ) {
        const speed = this._speed(bitRate);
        // It is closed already. This is for when the user cancels it.
        opened.closing = [SlcanCommand.CLOSE];
        const confirmed = await this._untilLost(agree(bitRate));
        opened.closing = [SlcanCommand.CLOSE, SlcanCommand.AUTO_RETRY_ON];
        // The answer means that it took what was before the question. A later version
        // may take SILENT too.
        await this._ask(
            opened,
            [
                SlcanCommand.CLOSE,
                SlcanCommand.AUTO_RETRY_OFF,
                speed,
                SlcanCommand.SILENT,
                SlcanCommand.VERSION,
            ],
            ({ text }) => parseVersion(text)?.kind === 'first',
            () => new Error('REV_6620 No answer before opening')
        );
        opened.commands.confirmNormal(confirmed);
        opened.sink = sink;
        await this._write(opened, SlcanCommand.OPEN_NORMAL);
    }

    private async _read(opened: Opened) {
        const { port } = opened;
        const lines = new SlcanReader();
        let reason: unknown = 'the port is closed';

        // After some errors, such as a buffer that is full, there is a new stream.
        while (this._opened === opened && port.readable) {
            const reader = port.readable.getReader();
            opened.reader = reader;

            try {
                for (;;) {
                    const { done, value } = await reader.read();

                    if (done) {
                        break;
                    }

                    // All frames in it get the same time, and stay in their order.
                    this._receive(opened, lines.add(value), steadyNow() * 1000);
                }

                break;
            } catch (error) {
                reason = error;

                if (port.readable) {
                    opened.sink?.lost(null, null);
                }
            } finally {
                opened.reader = null;
                reader.releaseLock();
            }
        }

        if (this._opened === opened) {
            this._lose(`REV_6615 Reading failed: ${reason}`);
        }
    }

    private _receive(
        opened: Opened,
        messages: SlcanMessage[],
        received: number
    ) {
        let frames: CanFrame[] = [];
        const flush = () => {
            if (frames.length) {
                opened.sink?.frames(frames, received);
                frames = [];
            }
        };
        this._heard = steadyNow();

        for (const message of messages) {
            if (this._takeAnswer(message)) {
                continue;
            }

            if (message.kind === 'frame') {
                frames.push({ ...message.frame, time: received });
                continue;
            }

            // An answer that came too late
            if (parseVersion(message.text)) {
                continue;
            }

            flush();

            if (message.kind === 'damaged') {
                opened.sink?.damaged();
            } else if (message.kind === 'error') {
                if (message.lost) {
                    opened.sink?.lost(null, null);
                }

                if (message.busError) {
                    opened.sink?.busErrors(1);
                }
            }
        }

        flush();
    }

    // Nothing in here can wait forever, and it never rejects.
    private async _shut({ closing, port, reading, writer, ...opened }: Opened) {
        const { close } = this.timing;
        const limit = (action: Promise<unknown>) =>
            within(action, close, () => new Error('Too long')).catch(() => {});

        if (closing.length) {
            // Closing the port alone would throw away what wasn't sent yet. Closing
            // the writer waits for it.
            await limit(
                writer
                    .write(opened.commands.bytes(...closing))
                    .then(() => writer.close())
            );
        }

        writer.releaseLock();
        await limit(opened.reader?.cancel() ?? Promise.resolve());
        await limit(reading);
        await limit(port.close());
    }

    private _speed(bitRate: number) {
        const speed = speedCommand(bitRate);

        if (!speed) {
            throw new Problem(
                'usbBitRate',
                `REV_6611 No command for ${bitRate} kbit/s`
            );
        }

        return speed;
    }

    private _takeAnswer(message: SlcanMessage) {
        const waiting = this._waiting;

        if (!waiting) {
            return false;
        }

        try {
            if (!waiting.accept(message)) {
                return false;
            }

            waiting.done();
        } catch (error) {
            waiting.done(error);
        }

        this._waiting = null;

        return true;
    }

    // Waits for something that isn't from the adapter. Fails when that is unplugged or
    // closed meanwhile.
    private _untilLost<T>(action: Promise<T>) {
        return new Promise<T>((resolve, reject) => {
            this._waiting = { accept: () => false, done: reject };
            action.then(resolve, reject);
        }).finally(() => (this._waiting = null));
    }

    // An adapter that hangs, or that left the bus because the computer slept, would
    // look like a quiet bus.
    private async _watch(opened: Opened, { kind }: SlcanFirmware) {
        const canSayIfOpen = kind === 'silent';
        let unanswered = 0;

        for (;;) {
            await new Promise((resolve) =>
                setTimeout(resolve, this.timing.check)
            );

            if (this._opened !== opened || !opened.sink) {
                return;
            }

            if (steadyNow() - this._heard < this.timing.check) {
                unanswered = 0;
                continue;
            }

            let code = '';

            try {
                // Nothing changes while it is open. It only says that it is. The
                // first firmware only says that it still works.
                await this._ask(
                    opened,
                    [canSayIfOpen ? SlcanCommand.SILENT : SlcanCommand.VERSION],
                    (message) => {
                        if (!canSayIfOpen) {
                            return !!parseVersion(message.text);
                        }

                        code = message.kind === 'answer' ? message.code : '';

                        return message.kind === 'answer';
                    },
                    () => new Error('REV_6616 No answer')
                );
                unanswered = 0;
            } catch (_ignore) {
                unanswered += 1;
            }

            const isClosed =
                canSayIfOpen && !unanswered && code !== ADAPTER_IS_OPEN;

            if (
                (isClosed || unanswered >= MAX_UNANSWERED) &&
                this._opened === opened
            ) {
                opened.sink?.lost(null, null);
                this._lose(
                    isClosed
                        ? 'REV_6617 The adapter left the bus'
                        : 'REV_6618 The adapter does not answer any more'
                );

                return;
            }
        }
    }

    private async _write({ commands, writer }: Opened, ...list: string[]) {
        await writer.write(commands.bytes(...list));
    }
}
