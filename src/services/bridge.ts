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
    FrameToSend,
    IdRange,
    SENDS_FRAMES,
} from '../controller/bridge-protocol';
import { BATTERY_ID, BatteryLevel } from '../controller/battery-level';
import { ANSWER_ID, BIT_RATE, REQUEST_ID } from '../controller/votol-can';
import type { CanFrame } from '../recording/frames';
import { canFromPages, settingsFromCan } from '../controller/can-block';
import {
    isReadRequest,
    ldgetPayload,
    PAGE_BYTES,
    PAGES,
    programPayload,
    resetPayload,
    toHex,
} from '../controller/protocol';
import { isBridgeElsewhere, markChanged } from '../recording/adapter-use';
import { Problem } from '../controller/problem';
import { restartNotifications } from './bluetooth-chooser';
import { steadyNow } from '../controller/clock';
import { pause, unlessAborted, within } from '../controller/async';
import { VotolReply, VotolRequest, VotolTalk } from '../controller/votol-talk';

// What the user has to do before the adapter goes on. The language file has
// "notice.bridge.<hint>".
export type BridgeHint = 'busFailed' | 'otherAdapter' | 'pair' | 'vehicle';

// What the adapter passes on. Everything else would only slow Bluetooth down.
const WANTED_IDS: readonly IdRange[] = [
    { first: ANSWER_ID, last: ANSWER_ID },
    { first: REQUEST_ID, last: REQUEST_ID },
    { first: BATTERY_ID, last: BATTERY_ID },
];

// The command with a whole write, which has 17 frames. That is the longest one.
const WRITE_COMMAND_BYTES = 1 + 17 * 12;
// A bus at another bit rate has more errors than frames.
const MIN_FRAMES = 50;
const MAX_ERROR_SHARE = 0.1;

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

const isSame = (a: Uint8Array, b: Uint8Array) => toHex(a) === toHex(b);

// With the envelope that MessageService expects
const envelope = (payload: readonly number[]) => {
    const message = [0xc0, 0x14, ...payload];

    return Uint8Array.of(
        ...message,
        message.reduce((sum, x) => sum ^ x, 0),
        0x0d
    );
};

const inUseProblem = () =>
    new Problem('bridgeInUse', 'REV_6334 Another program uses it');

// One connection to the Revvia CAN Bridge, over Bluetooth or USB. Everything else in this
// app talks like the usual blue adapter, and this translates it, so there is only one way
// to read, check, write and compare. VotolTalk makes everything that it sends.
export class Bridge {
    static timing = {
        // The adapter gives up sooner than this when it can't send.
        answer: 6000,
        // For turning everything off before disconnecting
        leave: 1000,
        // For one operation of Bluetooth or USB
        operation: 5000,
        // Between attempts to read while pairing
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
    // Frames of WANTED_IDS that aren't from the controller or for it
    readonly frames = new Subject<CanFrame>();
    readonly hint = new BehaviorSubject<BridgeHint | null>(null);
    private _abort = new AbortController();
    private _batteryLevel = new BatteryLevel();
    private _answers = new Map<number, (answer: DataView) => void>();
    // Since too many errors on the bus. It says so until this disconnects.
    private _busFailed = false;
    // Questions whose answer is passed on already
    private _forwarded = new WeakSet<Promise<VotolReply>>();
    // Since this changes something in the adapter
    private _hasChanged = false;
    // One operation at a time, because Android refuses more
    private _operations: Promise<unknown> = Promise.resolve();
    private _pages: number[] = [];
    // The last operation, also when nobody waits for it anymore
    private _running: Promise<unknown> = Promise.resolve();
    private _talk = new VotolTalk((frames) => this._sendFrames(frames));

    private constructor(
        private _command: BluetoothRemoteGATTCharacteristic,
        private _frames: BluetoothRemoteGATTCharacteristic,
        private _status: BluetoothRemoteGATTCharacteristic,
        private _receive: (message: Uint8Array) => void,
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
            () => this._receiveFrames(_frames.value!),
            { signal: this._abort.signal }
        );
    }

    static async open(
        server: BluetoothRemoteGATTServer,
        receive: (message: Uint8Array) => void,
        log: (text: string) => void
    ) {
        const service = await server.getPrimaryService(ADAPTER_SERVICE);

        return new Bridge(
            await service.getCharacteristic(COMMAND_CHARACTERISTIC),
            await service.getCharacteristic(FRAMES_CHARACTERISTIC),
            await service.getCharacteristic(STATUS_CHARACTERISTIC),
            receive,
            log
        );
    }

    // It disconnected, or it will now.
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

    // Pairs, and waits until the vehicle is on.
    async start() {
        const status = await this._firstStatus();
        const { bitRate, detecting, inUse, maySend, streaming } = status;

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
        if (detecting || bitRate !== BIT_RATE) {
            await this._set(commands.bitRate(BIT_RATE));
        }

        for (const command of bridgeCommands.filter(WANTED_IDS)) {
            await this._set(command);
        }

        await this._do(() => restartNotifications(this._frames));
        await this._set(commands.start(false));
        // Sending at a wrong bit rate would disturb the bus.
        await this._waitForTraffic();
        await this._set(bridgeCommands.allowSending());
    }

    // In %, or null when the battery doesn't send it
    get batteryLevel() {
        return this._batteryLevel.value(steadyNow());
    }

    // Before a write, while nothing has changed yet
    async checkWrite() {
        if (this._busFailed) {
            throw new Problem(
                'bridgeBusFailed',
                'REV_6330 Too many bus errors'
            );
        }

        if (!this._talk.canWrite) {
            throw new Problem(
                'bridgeReadFirst',
                'REV_6313 Nothing was read on this connection'
            );
        }

        // Reading also works with small packets, but this is one command, and the adapter takes
        // no long writes. So try one of the same size, which it only refuses.
        try {
            await this._ask([
                ...commands.version(),
                ...Array(WRITE_COMMAND_BYTES - 1).fill(0),
            ]).answer;
        } catch (error) {
            this._abort.signal.throwIfAborted();
            this._log(`${error}`);
            throw new Problem(
                'bridgeSmallPackets',
                'REV_6335 A write does not fit'
            );
        }
    }

    // Resolves like with the blue adapter, when the adapter has it. An answer comes later,
    // or never. But writing and restarting wait for the result, because the adapter knows
    // more about them.
    async send(message: Uint8Array<ArrayBuffer>) {
        const payload = message.slice(2, 22);

        if (isSame(payload, ldgetPayload())) {
            await this._forward({ kind: 'read' }, (answer) => {
                const settings = settingsFromCan(answer);

                for (let page = PAGES; page > 0; page -= 1) {
                    const start = (page - 1) * PAGE_BYTES;
                    this._reply([
                        ...[0x05, 0x52, page],
                        ...settings.slice(start, start + PAGE_BYTES),
                    ]);
                }
            });
        } else if (isReadRequest(payload)) {
            // VotolTalk has its own calibration for this, from the same settings.
            await this._forward(
                { kind: 'live', value: payload[13] },
                (answer) => this._reply([0x0d, 0x59, 0x42, ...answer])
            );
        } else if (isSame(payload, resetPayload())) {
            await this._restart();
        } else {
            await this._addPage(payload);
        }
    }

    // The controller only takes all pages at once here, so nothing is sent before the last one.
    private async _addPage(payload: Uint8Array) {
        const page = payload[2];
        const bytes = [...payload.slice(3)];
        const start = (page - 1) * PAGE_BYTES;
        const all = [...this._pages.slice(0, start), ...bytes];

        if (
            page < 1 ||
            page > PAGES ||
            // Pages are missing before it. The comparison refuses that too.
            all.length !== start + PAGE_BYTES ||
            !isSame(payload, programPayload(all, page))
        ) {
            throw new Problem(
                'bridgeUnsupported',
                `REV_6314 Not possible with this adapter: ${toHex(payload)}`
            );
        }

        this._pages = page === PAGES ? [] : all;

        if (page === PAGES) {
            await this._write(all);
        }
    }

    // This waits for the result, because it says more than an answer or none.
    private async _write(pages: readonly number[]) {
        const result = await this._resultOf({
            kind: 'write',
            settings: canFromPages(pages),
        });

        if (result === 'ok') {
            this._reply([0x0d, 0x50, 0x4e]);
        } else if (result === 'refused') {
            throw new Problem('bridgeRefused', 'REV_6324 Refused');
        } else if (result === 'incomplete') {
            throw new Problem('bridgeIncomplete', 'REV_6325 Incomplete');
        } else if (result !== 'notAnswered') {
            throw new Problem('bridgeNotSent', `REV_6326 Result ${result}`);
        }
    }

    private async _restart() {
        const result = await this._resultOf({ kind: 'restart' });

        if (result === 'ok') {
            this._reply([0x0d, 0xfe, 0xef]);
        } else if (result !== 'notAnswered') {
            throw new Problem(
                'bridgeNotRestarted',
                `REV_6327 Result ${result}`
            );
        }
    }

    // When it could not even be sent, this fails like with the blue adapter.
    private async _resultOf(
        request: VotolRequest
    ): Promise<VotolReply['result']> {
        const { result } = await this._talk.ask(request).answer;
        this._notice(request, result);

        return result;
    }

    // Asks the controller. What happens then is the same as with the blue adapter:
    // there is an answer, or none.
    private async _forward(
        request: VotolRequest,
        answered: (answer: number[]) => void
    ) {
        const { answer, written } = this._talk.ask(request);

        // Its answer is for both.
        if (!this._forwarded.has(answer)) {
            this._forwarded.add(answer);
            answer
                .then(({ data, result }) => {
                    this._notice(request, result);

                    if (result === 'ok') {
                        answered(data);
                    }
                })
                .catch((error) => this._log(`${request.kind}: ${error}`));
        }

        return written;
    }

    private _notice({ kind }: VotolRequest, result: VotolReply['result']) {
        if (result !== 'ok') {
            this._log(`CAN Bridge, ${kind}: ${result}`);
        }

        if (this._busFailed || this._abort.signal.aborted) {
            return;
        }

        if (result === 'otherAdapter') {
            this.hint.next('otherAdapter');
        } else if (result === 'ok') {
            this.hint.next(null);
        }
    }

    private _receiveFrames(packet: DataView) {
        const frames = parsePacket(packet)?.frames;

        if (!frames) {
            this._log('CAN Bridge: damaged frames');
        }

        for (const frame of frames ?? []) {
            if (frame.id === ANSWER_ID || frame.id === REQUEST_ID) {
                this._talk.receive(frame);
            } else {
                this._batteryLevel.receive(frame, steadyNow());
                this.frames.next(frame);
            }
        }
    }

    private _sendFrames(frames: readonly FrameToSend[]) {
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
    private async _waitForTraffic() {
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
                } else if (status?.running && status.bitRate === BIT_RATE) {
                    from ??= status;
                    const frames = status.received - from.received;
                    const errors = status.busErrors - from.busErrors;

                    if (frames >= MIN_FRAMES) {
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

    private _reply(payload: readonly number[]) {
        const full = [...payload, ...new Array(20 - payload.length).fill(0)];
        this._receive(envelope(full));
    }
}
