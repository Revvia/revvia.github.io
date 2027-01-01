import { claimAdapter, isBridgeElsewhere, releaseAdapter } from './adapter-use';
import {
    ADAPTER_NAME,
    ADAPTER_SERVICE,
    AdapterStatus,
    AdapterVersion,
    assertCommand,
    COMMAND_CHARACTERISTIC,
    commands,
    FrameNumbers,
    FRAMES_CHARACTERISTIC,
    HAS_HISTORY,
    parsePacket,
    parseStatus,
    parseVersion,
    STATUS_CHARACTERISTIC,
} from './adapter-protocol';
import {
    bluetoothProblem,
    chooseBluetoothDevice,
} from '../services/bluetooth-chooser';
import { errorName, Problem } from '../controller/problem';
import { RecordingSource, SourceSink } from './source';
import { steadyNow } from '../controller/clock';
import { pause, within } from '../controller/async';

// The result of a command with a value that the adapter doesn't know
const WRONG_VALUE = 3;

const now = () => steadyNow() * 1000;

// Both clocks of this phone or computer in microseconds. The first one jumps when
// it is set, and the second one can stop while the phone sleeps.
const bothClocks = () => [now(), performance.now() * 1000];

// How much later than the adapter's a status can be read
const STATUS_AGE = 1.5e6;
// Clocks differ by up to 0.05 % without a crystal.
const MAX_DRIFT = 5e-4;

const notListening = () =>
    new Problem(
        'notListening',
        'REV_6202 The adapter does not confirm that it only listens'
    );

interface Live {
    // Aborted when Bluetooth disconnects
    signal: AbortSignal;
    sink: SourceSink;
}

const chooseOverBluetooth = () =>
    chooseBluetoothDevice({
        filters: [{ name: ADAPTER_NAME }],
        optionalServices: [ADAPTER_SERVICE],
    });

// The homemade adapter over Bluetooth, or what looks the same over USB. It is
// independent of BluetoothService, which is for adapters that talk to the controller.
export class BluetoothSource implements RecordingSource {
    timing = {
        answer: 5000,
        connect: 20000,
        // To get what is in the adapter's memory at the end. It has room for some
        // seconds of a busy bus, and Bluetooth can be slower than the bus.
        drain: 10000,
        // Between measurements of the clock
        measure: 10000,
        // For the question of the phone and the button
        pairing: 60000,
        // Between attempts to read or connect
        retry: 1000,
        // Until the adapter confirms what was set
        settings: 5000,
        // Without frames for this long, there are no more.
        silence: 1000,
    };
    private _abort = new AbortController();
    private _answer: ((answer: DataView) => void) | null = null;
    // Only while commands can be sent
    private _command: BluetoothRemoteGATTCharacteristic | null = null;
    // When the bus was found closed
    private _closed: number | null = null;
    // Bus errors and losses that were counted already
    private _counted = { busErrors: 0, lostEarly: 0 };
    private _device: BluetoothDevice | null = null;
    // The adapter's time when the recording began. After a reconnect, its memory
    // can have older frames. Null when it started again after that.
    private _from: number | null = null;
    // The frames were asked for with those in the adapter's memory, so they begin
    // with the oldest one there. Only after an interruption.
    private _hasHistory = false;
    // The first status from after the end was asked for
    private _last: AdapterStatus | null = null;
    // When the last packet of frames came
    private _lastPacket = 0;
    private _isClaimed = false;
    // Since the frames were started, until Bluetooth disconnects
    private _live: Live | null = null;
    private _numbers = new FrameNumbers();
    // One operation at a time, because Android refuses more.
    private _queue: Promise<unknown> = Promise.resolve();
    // When the end was asked for
    private _pressed: number | null = null;
    private _run = 0;
    // The last status, when that was, and the latest time at which the adapter's
    // clock can have begun, on both clocks. A status that is late doesn't change
    // the last one. Not from frames, because old ones can come after a reconnect.
    private _seen: {
        begin: number[];
        received: number[];
        status: AdapterStatus;
    } | null = null;
    // When the last question was sent whose answer arrived. The next status is
    // from after that.
    private _sent: number | null = null;
    // If the memory is worth asking for, until the adapter disconnects
    private _sendsHistory = true;
    private _startingAgain = false;
    // How many frames the adapter had stored when the recording began. Null until
    // the first status after that.
    private _storedBefore: number | null = null;
    private _version: AdapterVersion | null = null;

    constructor(
        private _choose: () => Promise<BluetoothDevice | null> = chooseOverBluetooth,
        private _name = 'Bluetooth adapter'
    ) {}

    async finish() {
        const live = this._live;
        const isComplete = !live || (await this._drain(live));
        await this.stop();

        // Frames can still arrive until it has stopped.
        if (!isComplete) {
            this._reportRest(live.sink);
        }

        this._pressed = null;
    }

    async start(bitRate: number, sink: SourceSink) {
        const run = (this._run += 1);
        const cancelled = () => run !== this._run;
        this._closed = null;
        this._from = null;
        this._hasHistory = false;
        this._seen = null;
        this._sent = null;
        this._storedBefore = null;
        this._numbers.reset();

        try {
            this._device ??= await this._choose();

            if (cancelled() || !this._device) {
                return null;
            }

            claimAdapter('recording', this._device);
            this._isClaimed = true;

            try {
                await this._connect(bitRate, sink, cancelled, false);
            } catch (error) {
                // Right after it was plugged in again, the first attempt can fail.
                if (cancelled() || errorName(error) !== 'NetworkError') {
                    throw error;
                }

                this._device.gatt!.disconnect();
                await pause(this.timing.retry);

                if (cancelled()) {
                    return null;
                }

                await this._connect(bitRate, sink, cancelled, false);
            }

            return cancelled() ? null : this._describe(this._version!);
        } catch (error) {
            if (cancelled()) {
                return null;
            }

            const problem = bluetoothProblem(error, this._device);
            await this.stop();
            // Next time there is a list again, in case this was the wrong one.
            this._device = null;

            throw problem;
        }
    }

    async stop() {
        this._run += 1;
        this._live = null;

        // The device is remembered for the next time, and can have another use now.
        if (!this._isClaimed) {
            return;
        }

        const gatt = this._device?.gatt;

        if (gatt?.connected && this._command) {
            // It also stops when Bluetooth disconnects.
            await within(
                this._send(commands.stop()),
                this.timing.answer,
                () => new Error('REV_6215 The adapter did not stop')
            ).catch(() => {});
        }

        this._abort.abort();
        this._command = null;
        // This also ends an attempt to connect.
        gatt?.disconnect();
        this._isClaimed = false;
        releaseAdapter('recording', this._device);
    }

    supported() {
        return 'bluetooth' in navigator;
    }

    // Another tab or program can use the same connection. What it changes would
    // look like a quiet bus otherwise.
    private _checkLive(
        status: AdapterStatus,
        bitRate: number,
        { signal, sink }: Live
    ) {
        const changed = () => {
            sink.lost(null, null);
            sink.failed(
                new Problem(
                    'adapterChanged',
                    'REV_6217 The settings of the adapter changed'
                )
            );
        };

        // The rest would be recorded with a wrong description, or not at all.
        if (
            status.bitRate !== bitRate ||
            status.filtered ||
            status.mtuTooSmall
        ) {
            changed();
        } else if (!status.running) {
            // It is closed for a moment when somebody sets the same bit rate.
            if (this._closed === null) {
                this._closed = steadyNow();
                sink.lost(null, null);
            } else if (steadyNow() - this._closed > this.timing.settings) {
                changed();
            }
        } else {
            this._closed = null;

            if (!status.streaming) {
                this._startAgain({ signal, sink });
            }
        }
    }

    private _checkStatus(status: AdapterStatus, bitRate: number) {
        if (status.maySend) {
            throw notListening();
        }

        if (
            !status.running ||
            status.filtered ||
            status.mtuTooSmall ||
            status.bitRate !== bitRate
        ) {
            throw new Problem(
                'adapterSettings',
                'REV_6203 The adapter did not take the settings'
            );
        }
    }

    private async _connect(
        bitRate: number,
        sink: SourceSink,
        cancelled: () => boolean,
        again: boolean
    ) {
        const device = this._device!;
        this._abort.abort();
        const abort = (this._abort = new AbortController());
        const { signal } = abort;
        // What the last connection left behind never finishes.
        this._queue = Promise.resolve();
        const check = () => {
            if (cancelled() || signal.aborted) {
                throw new Error('REV_6204 Disconnected while connecting');
            }
        };
        const { command, frames, status } = await within(
            this._open(device),
            this.timing.connect,
            () => new Error('REV_6205 Connecting took too long')
        );
        // From here on, a drop is noticed.
        let started = false;
        device.addEventListener(
            'gattserverdisconnected',
            () => {
                abort.abort();
                this._live = null;

                if (started && !cancelled()) {
                    this._reconnect(bitRate, sink, cancelled);
                }
            },
            { signal }
        );
        check();
        // This also makes the phone pair.
        const { asked, status: before } = await this._readStatus(status);

        if (before.inUse) {
            throw new Problem(
                'bridgeInUse',
                'REV_6218 Another program uses the adapter'
            );
        }

        // Before anything changes for another tab that uses it
        if (before.maySend && (await isBridgeElsewhere())) {
            throw notListening();
        }

        const restart = this._findRestart(before, asked);

        if (restart) {
            const { newest } = this._numbers;

            // If it did not start again, it can still have older ones that were
            // lost on the way. They would come after newer ones.
            if (newest > (this._from ?? 0)) {
                this._from = newest;
            }

            this._numbers.restart();
            this._noticeRestart(sink, restart === 'certain');
        }

        this._notice(before, bothClocks());
        await this._listen(command, signal, (value) => this._answer?.(value));
        this._command = command;
        const version = await this._readVersion();
        check();

        // A tab that is closed left it like that. If it doesn't work, the status says so.
        if (before.maySend) {
            await this._send(commands.onlyListen()).catch(() => {});
        }

        // The bus closes for a moment when this changes.
        if (before.bitRate !== bitRate) {
            await this._send(commands.bitRate(bitRate));
        }

        if (before.filtered) {
            await this._send(commands.recordAllIds());
        }

        const confirmed = await this._confirm(status, bitRate, check);

        if (!again) {
            this._counted = confirmed;
            this._from = confirmed.time;
            this._numbers.reset(version.memory);
        }

        this._sent = null;
        await this._listen(status, signal, (value) =>
            this._receiveStatus(value, bitRate, sink)
        );
        await this._listen(frames, signal, (value) =>
            this._receiveFrames(value, sink)
        );
        // What was missed meanwhile may still be in the adapter's memory.
        await this._startFrames(again);
        check();
        started = true;
        this._closed = null;
        this._live = { signal, sink };
        this._measureClock(signal);
    }

    // Reads until the adapter has all settings.
    private async _confirm(
        status: BluetoothRemoteGATTCharacteristic,
        bitRate: number,
        check: () => void
    ) {
        const end = steadyNow() + this.timing.settings;

        for (;;) {
            // The page can stand still at any time, so there is always one more.
            const isLast = steadyNow() > end;
            const value = parseStatus(await this._do(() => status.readValue()));
            check();

            try {
                if (!value) {
                    throw new Error('REV_6206 The status is empty');
                }

                this._checkStatus(value, bitRate);

                return value;
            } catch (error) {
                if (isLast) {
                    throw error;
                }
            }

            await pause(this.timing.retry / 4);
            check();
        }
    }

    private _describe({ features, firmware }: AdapterVersion) {
        const more =
            features === null ? '' : `, features 0x${features.toString(16)}`;

        return `${this._name}, firmware ${firmware}${more}`;
    }

    private _do<T>(operation: () => Promise<T>): Promise<T> {
        // One that never ends must not keep the others waiting forever.
        const result = this._queue.then(() =>
            within(
                operation(),
                this.timing.pairing,
                () => new Error('REV_6216 Bluetooth did not answer')
            )
        );
        this._queue = result.catch(() => {});

        return result;
    }

    // Waits until the adapter has sent everything that it had when this began.
    // False when that took too long. Never rejects.
    private async _drain({ signal }: Live) {
        const pressed = now();
        const end = steadyNow() + this.timing.drain;
        let answered = steadyNow();
        let refused = false;
        this._last = null;
        this._pressed = pressed;
        // The status after the answer says how far the adapter is.
        this._send(commands.version()).then(
            () => (answered = steadyNow()),
            () => (refused = true)
        );

        while (!signal.aborted) {
            const last = this._last as AdapterStatus | null;
            const time = steadyNow();
            const isSilent =
                time - Math.max(answered, this._lastPacket) >
                this.timing.silence;

            // Frames come in order. On a quiet bus, there is none that is newer.
            if (
                last &&
                (this._numbers.newest >= last.time ||
                    (isSilent && this._waiting(last) === 0))
            ) {
                return true;
            }

            if (refused || time > end) {
                return false;
            }

            await pause(20);
        }

        // The interruption was reported.
        return true;
    }

    // If the adapter started again since the last status. What it says itself
    // counts: its clock and its counters never go back otherwise. Its clock is
    // also behind when it is lower than the time that passed here. A status that
    // was late makes the adapter look ahead, which means nothing.
    //
    // When only one of the clocks here says it, the other one can have stopped
    // while the phone slept, or this one was set. Nobody knows which, so that is
    // only a possible restart, until frames show more.
    //
    // This misses one that started twice within about 2 seconds without frames.
    // With frames, FrameNumbers usually notices it.
    private _findRestart(status: AdapterStatus, asked: number[]) {
        if (!this._seen) {
            return null;
        }

        const { begin, received, status: last } = this._seen;

        const behind = asked.filter((time, i) => {
            const drift = MAX_DRIFT * Math.max(0, time - received[i]);

            return status.time < time - begin[i] - drift - STATUS_AGE;
        });

        if (
            status.time < last.time ||
            status.stored < last.stored ||
            status.busErrors < last.busErrors ||
            status.lostEarly < last.lostEarly ||
            behind.length === asked.length
        ) {
            return 'certain';
        }

        return behind.length ? 'possible' : null;
    }

    private async _listen(
        characteristic: BluetoothRemoteGATTCharacteristic,
        signal: AbortSignal,
        receive: (value: DataView) => void
    ) {
        characteristic.addEventListener(
            'characteristicvaluechanged',
            () => {
                if (characteristic.value) {
                    receive(characteristic.value);
                }
            },
            { signal }
        );
        await this._do(() => characteristic.startNotifications());
    }

    // Asks for something, so that the status after it has a time that is certainly
    // later than the question.
    private async _measureClock(signal: AbortSignal) {
        while (!signal.aborted) {
            try {
                await this._send(commands.version());
            } catch (_ignore) {
                // Later is good enough. A drop is noticed elsewhere.
            }

            await pause(this.timing.measure);
        }
    }

    private _notice(status: AdapterStatus, received: number[]) {
        const last = this._seen;
        const begin = received.map((time, i) => {
            const latest = time - status.time;

            if (!last) {
                return latest;
            }

            const drift = MAX_DRIFT * Math.max(0, time - last.received[i]);

            return Math.min(latest, last.begin[i] + drift);
        });
        this._seen = { begin, received, status };
    }

    // Its clock, its counters and its memory began again. When that isn't certain,
    // it can still have older frames and what was counted already, so they stay out
    // until other frames confirm it. The unknown loss that this reports covers it.
    private _noticeRestart(sink: SourceSink, isCertain: boolean) {
        if (isCertain) {
            this._counted = { busErrors: 0, lostEarly: 0 };
            this._from = null;
        }

        this._seen = null;
        // The unknown loss is all that is known until the next status, or until the
        // memory was asked for.
        this._storedBefore = isCertain ? 0 : null;
        sink.restarted(isCertain);
    }

    private async _open(device: BluetoothDevice) {
        const server = await device.gatt!.connect();
        const service = await server
            .getPrimaryService(ADAPTER_SERVICE)
            .catch((error) => {
                throw error?.name === 'NotFoundError'
                    ? new Problem(
                          'notRecordingAdapter',
                          'REV_6207 The service is missing'
                      )
                    : error;
            });

        return {
            command: await service.getCharacteristic(COMMAND_CHARACTERISTIC),
            frames: await service.getCharacteristic(FRAMES_CHARACTERISTIC),
            status: await service.getCharacteristic(STATUS_CHARACTERISTIC),
        };
    }

    // The first answer can be empty, and fails while the phone still asks the
    // user. The adapter disconnects phones that it doesn't know.
    private async _readStatus(
        characteristic: BluetoothRemoteGATTCharacteristic
    ) {
        const end = steadyNow() + this.timing.pairing;

        for (;;) {
            let asked = bothClocks();
            let value: DataView | null = null;

            try {
                value = await within(
                    this._do(() => {
                        asked = bothClocks();

                        return characteristic.readValue();
                    }),
                    Math.max(0, end - steadyNow()),
                    () => new Error('REV_6208 Reading took too long')
                );
            } catch (_ignore) {
                // Below
            }

            const status = value && parseStatus(value);

            if (status) {
                return { asked, status };
            }

            if (value && value.byteLength) {
                throw new Problem(
                    'adapterFormat',
                    'REV_6209 Unknown format of the status'
                );
            }

            if (
                !characteristic.service.device.gatt!.connected ||
                steadyNow() > end
            ) {
                throw new Problem('notPaired', 'REV_6210 Reading was refused');
            }

            await pause(this.timing.retry);
        }
    }

    private async _readVersion() {
        const version = parseVersion(await this._send(commands.version()));

        if (!version) {
            throw new Problem(
                'adapterFormat',
                'REV_6211 Unknown format of the frames'
            );
        }

        this._version = version;
        // Unknown features are tried.
        this._sendsHistory = !!(
            (version.features ?? HAS_HISTORY) & HAS_HISTORY
        );

        return version;
    }

    private _receiveFrames(value: DataView, sink: SourceSink) {
        const received = now();
        const packet = parsePacket(value);

        if (!packet) {
            sink.damaged();

            return;
        }

        const isFirst = this._numbers.next === null;
        const { confirmed, known, missing, restarted } = this._numbers.add(
            packet.sequence,
            packet.frames.map((x) => x.time)
        );
        this._lastPacket = steadyNow();

        if (restarted) {
            this._noticeRestart(sink, true);
        } else if (confirmed) {
            this._from = null;
        }

        const added = packet.frames.slice(known);
        const frames = added.filter(({ time }) => time >= (this._from ?? 0));

        if (!frames.length) {
            return;
        }

        if (missing) {
            sink.lost(missing, frames[0].time);
        } else if (
            isFirst &&
            this._hasHistory &&
            this._from !== null &&
            packet.sequence > 0 &&
            frames.length === packet.frames.length
        ) {
            // The memory doesn't go back to the start of the recording.
            sink.lost(null, frames[0].time);
        } else if (
            isFirst &&
            !this._hasHistory &&
            packet.sequence > (this._storedBefore ?? Infinity)
        ) {
            // Lost on the way. Or another program cleared the memory before the
            // recording, because only the counter starts over then.
            sink.lost(null, frames[0].time);
        }

        sink.frames(frames, received);
    }

    private _receiveStatus(value: DataView, bitRate: number, sink: SourceSink) {
        const received = now();
        const status = parseStatus(value);

        if (!status) {
            sink.damaged();

            return;
        }

        if (status.stored < (this._seen?.status.stored ?? 0)) {
            // Another program cleared the memory. This can have been in it.
            sink.lost(null, null);
        }

        this._notice(status, bothClocks());
        sink.clock(status.time, received, this._sent ?? undefined);

        if (this._pressed !== null && (this._sent ?? 0) >= this._pressed) {
            // Not a later one, because the bus goes on.
            this._last ??= status;
        }

        this._sent = null;

        // It comes right after the start, and before any frame. This is more exact
        // than the status before that.
        if (
            status.streaming &&
            this._storedBefore === null &&
            this._numbers.next === null &&
            !this._hasHistory
        ) {
            this._storedBefore = status.stored;
            this._from = status.time;
        }

        const { busErrors, lostEarly } = status;
        // Another program can clear the counters.
        const newer = (value: number, counted: number) =>
            value < counted ? value : value - counted;
        const errors = newer(busErrors, this._counted.busErrors);
        const lost = newer(lostEarly, this._counted.lostEarly);
        this._counted = { busErrors, lostEarly };

        if (errors) {
            sink.busErrors(errors);
        }

        if (lost) {
            sink.lost(lost, status.time);
        }

        if (status.maySend) {
            sink.failed(notListening());
        } else if (this._live) {
            this._checkLive(status, bitRate, this._live);
        }
    }

    // Tries for as long as the recording runs, because the adapter gets its power
    // from the vehicle, and that can be switched off and on.
    private async _reconnect(
        bitRate: number,
        sink: SourceSink,
        cancelled: () => boolean
    ) {
        this._command = null;
        // It can have dropped before the first status.
        this._storedBefore ??= this._seen?.status.stored ?? null;
        sink.interrupted();

        while (!cancelled()) {
            try {
                await this._connect(bitRate, sink, cancelled, true);
                sink.resumed();

                return;
            } catch (error) {
                if (cancelled()) {
                    return;
                }

                // Never record with one that may send.
                if (error instanceof Problem && error.id === 'notListening') {
                    sink.failed(error);

                    return;
                }
            }

            this._abort.abort();
            this._command = null;
            this._device!.gatt!.disconnect();
            await pause(this.timing.retry);
        }
    }

    // For the end: what the adapter had and did not send
    private _reportRest(sink: SourceSink) {
        const last = this._last;
        const { newest, next } = this._numbers;

        if (last && (newest >= last.time || next === last.stored)) {
            return;
        }

        // After a reconnect without frames, the number is only a guess.
        const isKnown = last && !(next === null && this._hasHistory);
        sink.lost((isKnown && this._waiting(last)) || null, null);
    }

    // Another program stopped the frames. The adapter's memory has what was missed.
    private async _startAgain({ signal, sink }: Live) {
        if (this._startingAgain) {
            return;
        }

        this._startingAgain = true;
        sink.interrupted();

        try {
            await this._startFrames(true);
            sink.resumed();
        } catch (_ignore) {
            // This connects again, unless that happened already.
            if (!signal.aborted) {
                this._device!.gatt!.disconnect();
            }
        }

        this._startingAgain = false;
    }

    // With those in the adapter's memory, if it can send them
    private async _startFrames(history: boolean) {
        // Before the answer, because the frames come right after it.
        this._hasHistory = history && this._sendsHistory;

        if (this._hasHistory) {
            const answer = await this._send(commands.start(true), WRONG_VALUE);

            if (answer.getUint8(1) === 0) {
                // All of it can still come.
                this._storedBefore ??= 0;

                return;
            }

            // It didn't say that it can't.
            this._hasHistory = false;
            this._sendsHistory = false;
        }

        await this._send(commands.start(false));
    }

    // At least this many frames got a number and did not arrive. Null when nobody
    // knows: another program cleared the memory, so the count began again and the
    // numbers did not.
    private _waiting({ stored }: AdapterStatus) {
        const { next } = this._numbers;
        const arrived = next ?? this._storedBefore ?? stored;

        return stored < arrived ? null : stored - arrived;
    }

    // Writes one command and waits for its answer. Rejects when it isn't ok, or the
    // other result that is expected.
    private _send(bytes: Uint8Array<ArrayBuffer>, expected = 0) {
        assertCommand(bytes);
        const command = this._command;

        return this._do(async () => {
            if (!command) {
                throw new Error('REV_6212 Not connected');
            }

            const sent = now();
            let receive = (_answer: DataView) => {};
            const answered = new Promise<DataView>((resolve) => {
                receive = (answer) => {
                    if (
                        answer.byteLength > 1 &&
                        answer.getUint8(0) === (bytes[0] | 0x80)
                    ) {
                        // Not later, because the status comes right after it.
                        this._sent = sent;
                        resolve(answer);
                    }
                };
            });
            this._answer = receive;
            const answer = await within(
                command.writeValueWithResponse(bytes).then(() => answered),
                this.timing.answer,
                () => new Error('REV_6213 The adapter did not answer')
            ).finally(() => {
                // A new connection can have asked something else meanwhile.
                if (this._answer === receive) {
                    this._answer = null;
                }
            });

            if (![0, expected].includes(answer.getUint8(1))) {
                throw new Problem(
                    'adapterSettings',
                    `REV_6214 Command ${bytes[0]} failed with ${answer.getUint8(1)}`
                );
            }

            return answer;
        });
    }
}
