import { BehaviorSubject, Subject } from 'rxjs';
import {
    ADAPTER_SERVICE,
    AdapterStatus,
    COMMAND_CHARACTERISTIC,
    commands,
    FRAMES_CHARACTERISTIC,
    parsePacket,
    parseStatus,
    parseVersion,
    STATUS_CHARACTERISTIC,
} from '../recording/adapter-protocol';
import {
    bridgeCommands,
    BridgeResult,
    SENDS_FRAMES,
} from '../controller/bridge-protocol';
import {
    BridgeHint,
    CanAdapter,
    CanPacket,
    FEW_FRAMES,
    MIN_FRAMES,
    Sending,
} from './can-adapter';
import type { FrameToSend, IdRange } from '../recording/frames';
import { isBridgeElsewhere, markChanged } from '../recording/adapter-use';
import { Problem } from '../controller/problem';
import { restartNotifications } from './bluetooth-chooser';
import { steadyNow } from '../controller/clock';
import { pause, unlessAborted, within } from '../controller/async';

// In bridgeCommands.send(), with an ID of 11 bits and 8 bytes of data
const SENT_FRAME_BYTES = 12;
// The most in one command
const SENT_FRAMES = 20;
const MAX_ERROR_SHARE = 0.1;
// How often it tries to change what the adapter passes on
const FILTER_ATTEMPTS = 5;

interface Question {
    answer: Promise<DataView>;
    // The adapter has it.
    written: Promise<void>;
}

// The adapter says so before it sends anything.
const NOTHING_SENT = [
    BridgeResult.BUSY,
    BridgeResult.IN_USE,
    BridgeResult.NOT_ALLOWED,
    BridgeResult.UNKNOWN_COMMAND,
    BridgeResult.WRONG_LENGTH,
    BridgeResult.WRONG_VALUE,
];

const inUseProblem = () =>
    new Problem('bridgeInUse', 'REV_6334 Another program uses it');

// One connection to the Revvia CAN Bridge, over Bluetooth or USB
export class Bridge implements CanAdapter {
    static timing = {
        // The adapter gives up sooner than this when it can't send.
        answer: 6000,
        // A command with many frames that takes longer than this was held back, and then this
        // waits for what else was.
        late: 500,
        afterLate: 100,
        // For turning everything off before disconnecting
        leave: 1000,
        // For one operation of Bluetooth or USB
        operation: 5000,
        // Between attempts to read while pairing, or to change the filter
        retry: 1000,
        // Until the status must say that Bluetooth has large packets
        packets: 5000,
        // For the question of the phone, and holding the button
        pairing: 60000,
        // Reading works sooner than this with a paired phone.
        unpaired: 3000,
        // Between looks at the bus. The status changes every second.
        traffic: 250,
        // For turning the vehicle on
        vehicle: 60000,
        // A bus that is on has enough frames sooner than this.
        silence: 2500,
    };
    readonly hint = new BehaviorSubject<BridgeHint | null>(null);
    readonly packets = new Subject<CanPacket>();
    private _abort = new AbortController();
    private _answers = new Map<number, (answer: DataView) => void>();
    // While start() waits for frames
    private _bus: {
        // When something was heard, right or wrong
        changed: number;
        // Since when there are more errors than frames
        failing: number | null;
        status: AdapterStatus;
    } | null = null;
    // Since too many errors on the bus. It says so until this disconnects.
    private _busFailed = false;
    // One change of the filter after the other. Never fails.
    private _filtering: Promise<unknown> = Promise.resolve();
    // Since this changes something in the adapter
    private _hasChanged = false;
    // If the adapter passes on everything. Null while nobody knows.
    private _hearsAll: boolean | null = null;
    // The number of the next frame
    private _next: number | null = null;
    // One operation at a time, because Android refuses more
    private _operations: Promise<unknown> = Promise.resolve();
    // The last operation, also when nobody waits for it anymore
    private _running: Promise<unknown> = Promise.resolve();
    // It can send, and confirms the frames of others.
    private _takesPart = false;
    // Null before start() gets there
    private _wanted: readonly IdRange[] | null = null;
    private _wantsAll = false;

    private constructor(
        private _command: BluetoothRemoteGATTCharacteristic,
        private _frames: BluetoothRemoteGATTCharacteristic,
        private _status: BluetoothRemoteGATTCharacteristic,
        private _log: (text: string) => void
    ) {
        _command.addEventListener(
            'characteristicvaluechanged',
            () => {
                const { value } = _command;

                if (value && value.byteLength > 1) {
                    this._answers.get(value.getUint8(0) & 0x7f)?.(value);
                }
            },
            { signal: this._abort.signal }
        );
        _frames.addEventListener(
            'characteristicvaluechanged',
            () => this._receive(_frames.value!),
            { signal: this._abort.signal }
        );
    }

    static async open(
        server: BluetoothRemoteGATTServer,
        log: (text: string) => void
    ) {
        const service = await server.getPrimaryService(ADAPTER_SERVICE);

        return new Bridge(
            await service.getCharacteristic(COMMAND_CHARACTERISTIC),
            await service.getCharacteristic(FRAMES_CHARACTERISTIC),
            await service.getCharacteristic(STATUS_CHARACTERISTIC),
            log
        );
    }

    get signal() {
        return this._abort.signal;
    }

    close() {
        this._abort.abort(new Problem('disconnected', 'REV_6310 Disconnected'));
        this.hint.next(null);
    }

    // Before this disconnects. Some systems keep the connection of a paired device, and then
    // the adapter would go on with what this turned on. What it already has, it still sends.
    // It does these two in order, and nobody could do anything about another answer.
    async leave() {
        const isConnected = !this._abort.signal.aborted;
        this.close();

        // Somebody else can use it.
        if (!isConnected || !this._hasChanged) {
            return;
        }

        try {
            await within(
                (async () => {
                    await this._running;

                    for (const command of [
                        commands.onlyListen(),
                        commands.stop(),
                    ]) {
                        await this._command.writeValueWithResponse(command);
                    }

                    markChanged(false);
                })(),
                Bridge.timing.leave,
                () => new Error('REV_6336 It did not end in time')
            );
        } catch (error) {
            this._log(`${error}`);
        }
    }

    // Pairs, and waits until the vehicle is on. Without hearAll(), it passes on nothing else
    // than the wanted frames, because they would only slow Bluetooth down.
    async start(bitRate: number, wanted: readonly IdRange[]) {
        const status = await this._firstStatus();
        const { detecting, inUse, maySend, streaming } = status;

        const isElsewhere = streaming && (await isBridgeElsewhere('settings'));

        // Another tab can use the same adapter, also for the settings.
        if (inUse || (isElsewhere && maySend)) {
            throw inUseProblem();
        }

        // A recording must only listen.
        if (isElsewhere) {
            throw new Problem('bridgeRecords', 'REV_6331 It is recording');
        }

        this._hasChanged = true;
        markChanged(true);
        await this._do(() => restartNotifications(this._command));
        const version = parseVersion(
            await this._ask([...commands.version()]).answer
        );

        if (!version) {
            throw new Problem('adapterFormat', 'REV_6311 Unknown version');
        }

        this._log(
            `Revvia CAN Bridge ${version.firmware}, features ${version.features}`
        );

        if (!((version.features ?? 0) & SENDS_FRAMES)) {
            throw new Problem(
                'bridgeTooOld',
                'REV_6312 It can not send frames'
            );
        }

        // A tab that is closed left it like that, and it keeps the bit rate meanwhile.
        if (maySend) {
            await this._set(commands.onlyListen());
        }

        // The search of an earlier program goes on without it.
        if (detecting || status.bitRate !== bitRate) {
            await this._set(commands.bitRate(bitRate));
        }

        this._wanted = wanted;
        await this._useFilter();

        await this._do(() => restartNotifications(this._frames));
        await this._set(commands.start(false));
        // Sending at a wrong bit rate would disturb the bus.
        await this._waitForTraffic(bitRate);

        if (!this._takesPart) {
            await this._takePart(true);
        }
    }

    hearAll(wantsAll: boolean) {
        this._wantsAll = wantsAll;

        // Otherwise start() does it.
        if (this._wanted) {
            void this._changeFilter();
        }
    }

    async checkSend(count: number) {
        if (this._busFailed) {
            throw new Problem(
                'bridgeBusFailed',
                'REV_6330 Too many bus errors'
            );
        }

        // Smaller packets are enough for reading, but this is one command, and the adapter
        // takes no long writes. So try one of the same size, which it only refuses.
        try {
            await this._ask([
                ...commands.version(),
                ...Array(Math.min(count, SENT_FRAMES) * SENT_FRAME_BYTES).fill(
                    0
                ),
            ]).answer;
        } catch (error) {
            this.signal.throwIfAborted();
            this._log(`${error}`);
            throw new Problem(
                'bridgeSmallPackets',
                'REV_6335 A write does not fit'
            );
        }
    }

    send(frames: readonly FrameToSend[], goesOn = () => true): Sending {
        const first = this._sendSome(frames.slice(0, SENT_FRAMES));

        if (frames.length <= SENT_FRAMES) {
            return first;
        }

        let count = 0;
        const written = (async () => {
            let begin = steadyNow();

            for (let i = SENT_FRAMES, sending = first; ; i += SENT_FRAMES) {
                await sending.written;
                const reached = await sending.reached;
                count += reached;
                const isComplete = reached === SENT_FRAMES;

                // After a pause of Bluetooth, what the controller said meanwhile arrives right
                // after this. "goesOn" should know it.
                if (steadyNow() > begin + Bridge.timing.late) {
                    await pause(Bridge.timing.afterLate);
                }

                if (i >= frames.length || !isComplete || !goesOn()) {
                    return;
                }

                begin = steadyNow();
                sending = this._sendSome(frames.slice(i, i + SENT_FRAMES));
            }
        })();

        return {
            reached: written.then(
                () => count,
                () => count
            ),
            written,
        };
    }

    // In one command
    private _sendSome(frames: readonly FrameToSend[]): Sending {
        if (this._busFailed) {
            return { reached: Promise.resolve(0), written: Promise.resolve() };
        }

        const { answer, written } = this._ask(bridgeCommands.send(frames));
        const reached = answer.then(
            (x) => {
                const result = x.getUint8(1);
                const hasCount = x.byteLength > 2;

                if (result !== BridgeResult.OK) {
                    this._log(`The adapter did not send: ${result}`);
                }

                // Going on would disturb the bus again and again.
                if (result === BridgeResult.BUS_FAILED) {
                    this._stopSending();
                }

                if (
                    NOTHING_SENT.includes(result) ||
                    (result === BridgeResult.BUS_FAILED && !hasCount)
                ) {
                    return 0;
                }

                // The one that nobody confirmed can have arrived, too.
                return hasCount
                    ? Math.min(x.getUint8(2) + 1, frames.length)
                    : frames.length;
            },
            (error) => {
                this._log(`${error}`);

                return frames.length;
            }
        );

        return { reached, written };
    }

    private _receive(value: DataView) {
        const received = steadyNow() * 1000;
        const packet = parsePacket(value);

        if (!packet) {
            this._log('CAN Bridge: damaged frames');

            return;
        }

        const { frames, sequence } = packet;
        // They start over after 32 bits. It only goes back when another program cleared
        // the memory of the adapter.
        const ahead = (sequence - (this._next ?? sequence)) >>> 0;
        this._next = (sequence + frames.length) >>> 0;
        this.packets.next({
            frames,
            lost: ahead < 2 ** 31 ? ahead : 0,
            received,
        });
    }

    // Nothing waits for this, so it has to try again by itself. Never fails.
    private async _changeFilter() {
        for (let left = FILTER_ATTEMPTS; left > 0; left -= 1) {
            try {
                return await this._useFilter();
            } catch (error) {
                if (this._abort.signal.aborted) {
                    return;
                }

                this._log(`CAN Bridge, filter: ${error}`);
                await pause(Bridge.timing.retry);
            }
        }
    }

    private _useFilter() {
        const result = this._filtering.then(async () => {
            // While this waits, what is wanted can change again.
            while (this._hearsAll !== this._wantsAll) {
                const all = this._wantsAll;
                this._hearsAll = null;

                for (const command of all
                    ? [commands.recordAllIds()]
                    : bridgeCommands.filter(this._wanted!)) {
                    await this._set(command);
                }

                this._hearsAll = all;
            }
        });
        this._filtering = result.catch(() => {});

        return result;
    }

    private _stopSending() {
        this._busFailed = true;
        this.hint.next('busFailed');
        this._set(commands.onlyListen()).catch((error) =>
            this._log(`${error}`)
        );
    }

    // Asks the adapter to change something.
    private async _set(command: Iterable<number>) {
        const answer = await this._ask([...command]).answer;
        const result = answer.getUint8(1);

        if (result === BridgeResult.IN_USE) {
            throw inUseProblem();
        }

        if (result !== BridgeResult.OK) {
            throw new Problem(
                'adapterSettings',
                `REV_6316 Command ${answer.getUint8(0) & 0x7f} failed with ${result}`
            );
        }
    }

    // Until the vehicle is on, and its frames arrive without many errors
    private async _waitForTraffic(bitRate: number) {
        const begin = steadyNow();
        let from: AdapterStatus | null = null;

        try {
            for (;;) {
                const status = parseStatus(await this._readStatus());
                const now = steadyNow();

                if (status?.mtuTooSmall) {
                    if (now > begin + Bridge.timing.packets) {
                        throw new Problem(
                            'bridgeSmallPackets',
                            'REV_6323 The MTU is too small'
                        );
                    }
                } else if (status?.running && status.bitRate === bitRate) {
                    from ??= status;

                    if (await this._watchSilence(status, now)) {
                        from = status;
                    }

                    const frames = status.received - from.received;
                    const errors = status.busErrors - from.busErrors;

                    const enough =
                        now > begin + Bridge.timing.silence
                            ? FEW_FRAMES
                            : MIN_FRAMES;

                    if (frames >= enough) {
                        if (errors <= frames * MAX_ERROR_SHARE) {
                            return;
                        }

                        from = status;
                    }
                }

                if (now > begin + Bridge.timing.silence) {
                    this.hint.next('vehicle');
                }

                if (now > begin + Bridge.timing.vehicle) {
                    throw new Problem('bridgeSilent', 'REV_6320 No traffic');
                }

                await pause(Bridge.timing.traffic);
            }
        } finally {
            this.hint.next(null);
        }
    }

    private async _takePart(takesPart: boolean) {
        await this._set(
            takesPart ? bridgeCommands.allowSending() : commands.onlyListen()
        );
        this._takesPart = takesPart;
    }

    // A controller that waits for its firmware looks for the bit rate when it gets power, and
    // uses one where somebody confirms its frames. When it is alone, that must be this adapter.
    // So this takes part in the bus while nobody is there, as other CAN adapters always do. With
    // errors, it only listens again. Resolves to true when it changed that.
    private async _watchSilence(status: AdapterStatus, now: number) {
        const bus = (this._bus ??= { changed: now, failing: null, status });
        const frames = status.received - bus.status.received;
        const errors = status.busErrors - bus.status.busErrors;
        bus.status = status;

        if (frames || errors) {
            bus.changed = now;
        }

        if (errors > frames) {
            bus.failing ??= now;
        } else if (frames) {
            bus.failing = null;
        }

        const since = this._takesPart ? bus.failing : bus.changed;

        if (since === null || now <= since + Bridge.timing.silence) {
            return false;
        }

        this._bus = null;
        await this._takePart(!this._takesPart);

        return true;
    }

    // Writes a command. Nobody asks the same again before the answer to the first, because
    // an answer only says which command it is for.
    private _ask(bytes: readonly number[]): Question {
        const { signal } = this._abort;
        const [command] = bytes;
        const arriving = new Promise<DataView>((resolve) =>
            this._answers.set(command, resolve)
        );
        const written = this._do(() =>
            this._command.writeValueWithResponse(Uint8Array.from(bytes))
        );
        const answer = written
            .then(() =>
                within(
                    unlessAborted(signal, arriving),
                    Bridge.timing.answer,
                    () => new Error(`REV_6315 No answer to command ${command}`)
                )
            )
            .finally(() => this._answers.delete(command));
        // Not everybody waits for both.
        answer.catch(() => {});
        written.catch(() => {});

        return { answer, written };
    }

    // One that never ends must not keep the others waiting forever.
    private _do<T>(
        operation: () => Promise<T>,
        limit = Bridge.timing.operation
    ): Promise<T> {
        const { signal } = this._abort;
        const result = this._operations.then(() => {
            signal.throwIfAborted();
            const running = operation();
            this._running = running.catch(() => {});

            return within(
                unlessAborted(signal, running),
                limit,
                () => new Error('REV_6328 An operation did not end')
            );
        });
        this._operations = result.catch(() => {});

        return result;
    }

    // Empty until pairing is finished. Some systems only pair because of this.
    private async _firstStatus() {
        const end = steadyNow() + Bridge.timing.pairing;
        const hint = setTimeout(
            () => this.hint.next('pair'),
            Bridge.timing.unpaired
        );

        try {
            return await this._pairedStatus(end);
        } catch (error) {
            // It disconnects a phone that it doesn't know, and every phone when somebody
            // holds its button to pair one.
            throw this._abort.signal.aborted
                ? new Problem(
                      'notPaired',
                      'REV_6329 Disconnected before pairing'
                  )
                : error;
        } finally {
            clearTimeout(hint);
            this.hint.next(null);
        }
    }

    private async _pairedStatus(end: number) {
        for (;;) {
            // The user may have to answer the phone while this reads.
            const value = await this._readStatus(
                Math.max(0, end - steadyNow())
            ).catch(() => null);
            this._abort.signal.throwIfAborted();

            const status = value && parseStatus(value);

            if (status) {
                return status;
            }

            if (value?.byteLength) {
                throw new Problem('adapterFormat', 'REV_6318 Unknown status');
            }

            if (steadyNow() > end) {
                throw new Problem('notPaired', 'REV_6319 Reading was refused');
            }

            await pause(Bridge.timing.retry);
        }
    }

    private _readStatus(limit?: number) {
        return this._do(() => this._status.readValue(), limit);
    }
}
