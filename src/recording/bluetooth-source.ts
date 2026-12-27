import {
    ADAPTER_NAME,
    ADAPTER_SERVICE,
    AdapterStatus,
    assertCommand,
    COMMAND_CHARACTERISTIC,
    commands,
    FrameNumbers,
    FRAMES_CHARACTERISTIC,
    parsePacket,
    parseStatus,
    parseVersion,
    STATUS_CHARACTERISTIC,
} from './adapter-protocol';
import {
    bluetoothProblem,
    chooseBluetoothDevice,
} from '../services/bluetooth-chooser';
import { Problem } from '../controller/problem';
import { RecordingSource, SourceSink } from './source';
import { steadyNow } from '../controller/clock';
import { within } from '../controller/async';

const pause = (ms: number) =>
    new Promise<void>((resolve) => setTimeout(resolve, ms));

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

// The homemade adapter over Bluetooth. It is independent of BluetoothService,
// which is for adapters that talk to the controller.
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
    private _firmware = '';
    // The adapter's time when the recording began. After a reconnect, its memory
    // can have older frames. Null when it started again after that.
    private _from: number | null = null;
    // After a reconnect, the frames begin with the oldest one in memory.
    private _hasHistory = false;
    // The status from after the end was asked for
    private _last: AdapterStatus | null = null;
    // When the last packet of frames came
    private _lastPacket = 0;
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
    private _startingAgain = false;
    // How many frames the adapter had stored when the recording began. Null until
    // the first status after that.
    private _storedBefore: number | null = null;

    async finish() {
        if (this._live) {
            await this._drain(this._live);
        }

        await this.stop();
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
            this._device ??= await chooseBluetoothDevice({
                filters: [{ name: ADAPTER_NAME }],
                optionalServices: [ADAPTER_SERVICE],
            });

            if (cancelled() || !this._device) {
                return null;
            }

            await this._connect(bitRate, sink, cancelled, false);

            return cancelled()
                ? null
                : `Bluetooth adapter, firmware ${this._firmware}`;
        } catch (error) {
            if (cancelled()) {
                return null;
            }

            await this.stop();
            // Next time there is a list again, in case this was the wrong one.
            this._device = null;

            throw bluetoothProblem(error);
        }
    }

    async stop() {
        this._run += 1;
        this._live = null;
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
    }

    supported() {
        return 'bluetooth' in navigator;
    }

    // Another tab or program can use the same connection. What it changes would
    // look like a quiet bus otherwise.
    private _checkLive(status: AdapterStatus, bitRate: number, { sink }: Live) {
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
                this._startAgain(sink);
            }
        }
    }

    private _checkStatus(status: AdapterStatus, bitRate: number) {
        if (!status.silent) {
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

        if (this._isRestart(before, asked)) {
            this._restart(sink);
        }

        this._notice(before, bothClocks());
        await this._listen(command, signal, (value) => this._answer?.(value));
        this._command = command;
        const version = await this._readVersion();
        check();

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
        await this._send(commands.start(again));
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
            const value = parseStatus(await this._do(() => status.readValue()));
            check();

            try {
                if (!value) {
                    throw new Error('REV_6206 The status is empty');
                }

                this._checkStatus(value, bitRate);

                return value;
            } catch (error) {
                if (steadyNow() > end) {
                    throw error;
                }
            }

            await pause(this.timing.retry / 4);
            check();
        }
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
    // Never rejects.
    private async _drain({ signal, sink }: Live) {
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

            const missing = last && this._waiting(last);

            // Frames come in order. On a quiet bus, there is none that is newer.
            if (
                last &&
                (this._numbers.newest >= last.time || (isSilent && !missing))
            ) {
                break;
            }

            if (refused || time > end) {
                sink.lost(missing || null, null);

                break;
            }

            await pause(20);
        }

        this._pressed = null;
    }

    // If the adapter started again since the last status. What it says itself
    // counts: its clock and its counters never go back otherwise. Its clock is
    // also behind when it is lower than the time that passed here. That can only
    // look wrong when a clock here jumps, so both have to say it. A status that
    // was late makes the adapter look ahead, which means nothing.
    //
    // This misses one that started twice within about 2 seconds without frames.
    // With frames, FrameNumbers notices it.
    private _isRestart(status: AdapterStatus, asked: number[]) {
        if (!this._seen) {
            return false;
        }

        const { begin, received, status: last } = this._seen;

        return (
            status.time < last.time ||
            status.stored < last.stored ||
            status.busErrors < last.busErrors ||
            status.lostEarly < last.lostEarly ||
            asked.every((time, i) => {
                const drift = MAX_DRIFT * Math.max(0, time - received[i]);

                return status.time < time - begin[i] - drift - STATUS_AGE;
            })
        );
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

    // Its clock, its counters and its memory began again.
    private _noticeRestart(sink: SourceSink) {
        this._counted = { busErrors: 0, lostEarly: 0 };
        this._from = null;
        this._seen = null;
        this._storedBefore = 0;
        sink.restarted();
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

        this._firmware = version.firmware;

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
        const { known, missing, restarted } = this._numbers.add(
            packet.sequence,
            packet.frames.map((x) => x.time)
        );
        this._lastPacket = steadyNow();

        if (restarted) {
            this._noticeRestart(sink);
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

        this._notice(status, bothClocks());
        sink.clock(status.time, received, this._sent ?? undefined);

        if (this._pressed !== null && (this._sent ?? 0) >= this._pressed) {
            this._last = status;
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

        if (!status.silent) {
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
        this._hasHistory = true;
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

    private _restart(sink: SourceSink) {
        this._numbers.restart();
        this._noticeRestart(sink);
    }

    // Another program stopped the frames. The adapter's memory has what was missed.
    private async _startAgain(sink: SourceSink) {
        if (this._startingAgain) {
            return;
        }

        this._startingAgain = true;
        this._hasHistory = true;
        sink.interrupted();

        try {
            await this._send(commands.start(true));
            sink.resumed();
        } catch (_ignore) {
            // This connects again.
            this._device!.gatt!.disconnect();
        }

        this._startingAgain = false;
    }

    // At least this many frames got a number and did not arrive.
    private _waiting({ stored }: AdapterStatus) {
        const { next } = this._numbers;
        const arrived = next ?? this._storedBefore ?? stored;

        return Math.max(0, stored - arrived);
    }

    // Writes one command and waits for its answer. Rejects when it isn't ok.
    private _send(bytes: Uint8Array<ArrayBuffer>) {
        assertCommand(bytes);
        const command = this._command;

        return this._do(async () => {
            if (!command) {
                throw new Error('REV_6212 Not connected');
            }

            const sent = now();
            const answered = new Promise<DataView>((resolve) => {
                this._answer = (answer) => {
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
            const answer = await within(
                command.writeValueWithResponse(bytes).then(() => answered),
                this.timing.answer,
                () => new Error('REV_6213 The adapter did not answer')
            ).finally(() => (this._answer = null));

            if (answer.getUint8(1) !== 0) {
                throw new Problem(
                    'adapterSettings',
                    `REV_6214 Command ${bytes[0]} failed with ${answer.getUint8(1)}`
                );
            }

            return answer;
        });
    }
}
