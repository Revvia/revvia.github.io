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

const notListening = () =>
    new Problem(
        'notListening',
        'REV_6202 The adapter does not confirm that it only listens'
    );

// The homemade adapter over Bluetooth. It is independent of BluetoothService,
// which is for adapters that talk to the controller.
export class BluetoothSource implements RecordingSource {
    timing = {
        answer: 5000,
        connect: 20000,
        // How far off the adapter's clock can be when it is still the same one
        clock: 3000,
        // Between measurements of the clock
        measure: 10000,
        // For the question of the phone and the button
        pairing: 60000,
        // Between attempts to read or connect
        retry: 1000,
        // Until the adapter confirms what was set
        settings: 5000,
    };
    private _abort = new AbortController();
    private _answer: ((answer: DataView) => void) | null = null;
    // Only while commands can be sent
    private _command: BluetoothRemoteGATTCharacteristic | null = null;
    // Bus errors and losses that were counted already
    private _counted = { busErrors: 0, lostEarly: 0 };
    private _device: BluetoothDevice | null = null;
    private _firmware = '';
    // The last time in a status, and when that was. Not from frames, because old
    // ones can come after a reconnect.
    private _last: { device: number; received: number } | null = null;
    private _numbers = new FrameNumbers();
    // One operation at a time, because Android refuses more.
    private _queue: Promise<unknown> = Promise.resolve();
    private _run = 0;
    // When the last question was sent whose answer arrived. The next status is
    // from after that.
    private _sent: number | null = null;

    async start(bitRate: number, sink: SourceSink) {
        const run = (this._run += 1);
        const cancelled = () => run !== this._run;
        this._last = null;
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
        const gatt = this._device?.gatt;

        if (gatt?.connected && this._command) {
            // It also stops when Bluetooth disconnects.
            await this._send(commands.stop()).catch(() => {});
        }

        this._abort.abort();
        this._command = null;
        // This also ends an attempt to connect.
        gatt?.disconnect();
    }

    supported() {
        return 'bluetooth' in navigator;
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

                if (started && !cancelled()) {
                    this._reconnect(bitRate, sink, cancelled);
                }
            },
            { signal }
        );
        check();
        // This also makes the phone pair.
        const before = await this._readStatus(status);
        this._compareClock(before, sink);
        await this._listen(command, signal, (value) => this._answer?.(value));
        this._command = command;
        await this._readVersion();
        check();

        // The bus closes for a moment when this changes.
        if (before.bitRate !== bitRate) {
            await this._send(commands.bitRate(bitRate));
        }

        if (before.filtered) {
            await this._send(commands.recordAllIds());
        }

        await this._confirm(status, bitRate, check);
        this._sent = null;
        await this._listen(status, signal, (value) =>
            this._receiveStatus(value, sink)
        );
        await this._listen(frames, signal, (value) =>
            this._receiveFrames(value, sink)
        );
        // What was missed meanwhile may still be in the adapter's memory.
        await this._send(commands.start(again));
        check();
        started = true;
        this._measureClock(signal);
    }

    // The adapter may have been switched off and on while there was no
    // connection.
    private _compareClock(
        { busErrors, lostEarly, time }: AdapterStatus,
        sink: SourceSink
    ) {
        const received = now();
        const passed = this._last && received - this._last.received;
        const isSame =
            this._last !== null &&
            time >= this._last.device - 1e6 &&
            Math.abs(time - this._last.device - passed!) <
                this.timing.clock * 1000;

        if (!this._last) {
            this._counted = { busErrors, lostEarly };
        } else if (!isSame) {
            // Its counters started over as well.
            this._counted = { busErrors: 0, lostEarly: 0 };
            this._numbers.reset();
            sink.restarted();
        }

        this._last = { device: time, received };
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

                return this._checkStatus(value, bitRate);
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
        const result = this._queue.then(operation);
        this._queue = result.catch(() => {});

        return result;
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
            let value: DataView | null = null;

            try {
                value = await within(
                    this._do(() => characteristic.readValue()),
                    Math.max(0, end - steadyNow()),
                    () => new Error('REV_6208 Reading took too long')
                );
            } catch (_ignore) {
                // Below
            }

            const status = value && parseStatus(value);

            if (status) {
                return status;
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
        const firmware = parseVersion(await this._send(commands.version()));

        if (!firmware) {
            throw new Problem(
                'adapterFormat',
                'REV_6211 Unknown format of the frames'
            );
        }

        this._firmware = firmware;
    }

    private _receiveFrames(value: DataView, sink: SourceSink) {
        const received = now();
        const packet = parsePacket(value);

        if (!packet) {
            sink.damaged();

            return;
        }

        const { known, missing } = this._numbers.add(
            packet.sequence,
            packet.frames.length
        );
        const frames = packet.frames.slice(known);

        if (!frames.length) {
            return;
        }

        if (missing) {
            sink.lost(missing, frames[0].time);
        }

        sink.frames(frames, received);
    }

    private _receiveStatus(value: DataView, sink: SourceSink) {
        const received = now();
        const status = parseStatus(value);

        if (!status) {
            sink.damaged();

            return;
        }

        this._last = { device: status.time, received };
        sink.clock(status.time, received, this._sent ?? undefined);
        this._sent = null;
        const { busErrors, lostEarly } = status;

        if (busErrors > this._counted.busErrors) {
            sink.busErrors(busErrors - this._counted.busErrors);
        }

        if (lostEarly > this._counted.lostEarly) {
            sink.lost(lostEarly - this._counted.lostEarly, status.time);
        }

        this._counted = { busErrors, lostEarly };

        if (!status.silent) {
            sink.failed(notListening());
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
