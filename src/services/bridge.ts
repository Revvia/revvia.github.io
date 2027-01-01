import { BehaviorSubject } from 'rxjs';
import {
    ADAPTER_SERVICE,
    COMMAND_CHARACTERISTIC,
    commands,
    parseStatus,
    parseVersion,
    STATUS_CHARACTERISTIC,
} from '../recording/adapter-protocol';
import {
    BIT_RATE,
    bridgeCommands,
    BridgeResult,
    TALKS_TO_VOTOL,
} from '../controller/bridge-protocol';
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
import { Problem } from '../controller/problem';
import { steadyNow } from '../controller/clock';
import { pause, unlessAborted, within } from '../controller/async';

// What the user has to do before the adapter goes on. The language file has
// "notice.bridge.<hint>".
export type BridgeHint =
    'busFailed' | 'otherAdapter' | 'pair' | 'smallPackets' | 'vehicle';

// Live values are always as long as this. Zeros in place of missing ones would say
// that the motor stands still.
const LIVE_SIZE = 17;

interface Question {
    answer: Promise<DataView>;
    bytes: readonly number[];
    // The adapter has it.
    written: Promise<void>;
}

// The adapter says so before it sends anything. WriteService counts every other result
// that it doesn't know like no answer.
const NOTHING_SENT = [
    BridgeResult.BUS_FAILED,
    BridgeResult.BUSY,
    BridgeResult.IN_USE,
    BridgeResult.NOT_ALLOWED,
    BridgeResult.NO_TRAFFIC,
    BridgeResult.READ_FIRST,
    BridgeResult.MTU_TOO_SMALL,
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

// One connection to the Revvia CAN Bridge, over Bluetooth or USB. Everything else in this app talks like the
// usual blue adapter, and this translates it, so there is only one way to read, check,
// write and compare. It has no way to send anything else on the CAN bus.
export class Bridge {
    static timing = {
        // The adapter answers within 5 s, whatever the controller does.
        answer: 6000,
        // For one operation of Bluetooth or USB
        operation: 5000,
        // Between questions, also for pairing
        retry: 1000,
        // After a write, before the controller may be restarted
        storing: 3600,
        // For the question of the phone, and holding the button
        pairing: 60000,
        // Reading works sooner than this with a paired phone.
        unpaired: 3000,
        // For turning the vehicle on
        vehicle: 60000,
    };
    readonly hint = new BehaviorSubject<BridgeHint | null>(null);
    private _abort = new AbortController();
    private _answers = new Map<number, (answer: DataView) => void>();
    private _hasRead = false;
    // One operation at a time, because Android refuses more
    private _operations: Promise<unknown> = Promise.resolve();
    private _pages: number[] = [];
    private _permission: Promise<void> | null = null;
    private _questions = new Map<number, Question>();
    private _written = -Infinity;

    private constructor(
        private _command: BluetoothRemoteGATTCharacteristic,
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
    }

    static async open(
        server: BluetoothRemoteGATTServer,
        receive: (message: Uint8Array) => void,
        log: (text: string) => void
    ) {
        const service = await server.getPrimaryService(ADAPTER_SERVICE);

        return new Bridge(
            await service.getCharacteristic(COMMAND_CHARACTERISTIC),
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

    // Pairs, and waits until the vehicle is on.
    async start() {
        const status = await this._firstStatus();
        const { bitRate, inUse, streaming } = parseStatus(status)!;

        if (inUse) {
            throw inUseProblem();
        }

        // Another tab can use the same adapter, and a recording must only listen.
        if (streaming) {
            throw new Problem('bridgeRecords', 'REV_6331 It is recording');
        }

        await this._do(() => this._command.startNotifications());
        const version = parseVersion(
            await this._ask([...commands.version()]).answer
        );

        if (!version) {
            throw new Problem('adapterFormat', 'REV_6311 Unknown version');
        }

        this._log(
            `Revvia CAN Bridge ${version.firmware}, features ${version.features}`
        );

        if (!((version.features ?? 0) & TALKS_TO_VOTOL)) {
            throw new Problem(
                'bridgeOnlyListens',
                'REV_6312 It can not talk to a controller'
            );
        }

        if (bitRate !== BIT_RATE) {
            this._check(
                await this._ask([...commands.bitRate(BIT_RATE)]).answer
            );
        }

        await this._permit('read');
    }

    // Writing is only allowed for a minute, so ask right before it.
    async prepareWrite() {
        if (!this._hasRead) {
            throw new Problem(
                'bridgeReadFirst',
                'REV_6313 Nothing was read on this connection'
            );
        }

        await this._permit('write');
    }

    // Reading stays allowed.
    async finishWrite() {
        this._check(await this._ask(bridgeCommands.allowReading()).answer);
    }

    // Resolves like with the blue adapter, when the adapter has it. An answer comes later,
    // or never. But writing and restarting wait for the result, because the adapter knows
    // more about them.
    async send(message: Uint8Array<ArrayBuffer>) {
        const payload = message.slice(2, 22);

        if (isSame(payload, ldgetPayload())) {
            await this._forward(bridgeCommands.read(), (answer) => {
                const settings = settingsFromCan(answer);
                this._hasRead = true;

                for (let page = PAGES; page > 0; page -= 1) {
                    const start = (page - 1) * PAGE_BYTES;
                    this._reply([
                        ...[0x05, 0x52, page],
                        ...settings.slice(start, start + PAGE_BYTES),
                    ]);
                }
            });
        } else if (isReadRequest(payload)) {
            // It has its own calibration for this, from the same settings.
            await this._forward(bridgeCommands.live(payload[13]), (answer) => {
                if (answer.length < LIVE_SIZE) {
                    throw new Error('REV_6323 Not all live values');
                }

                this._reply([0x0d, 0x59, 0x42, ...answer.slice(0, LIVE_SIZE)]);
            });
        } else if (isSame(payload, resetPayload())) {
            // It refuses this while the controller may still be storing.
            await pause(
                Math.max(0, this._written + Bridge.timing.storing - steadyNow())
            );
            await this._restart();
        } else {
            await this._addPage(payload);
        }
    }

    // The adapter only takes all pages at once, so nothing is sent before the last one.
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

    // This waits for the result, because the adapter knows more than an answer or none.
    private async _write(pages: readonly number[]) {
        const result = await this._resultOf(
            bridgeCommands.write(canFromPages(pages))
        );
        this._written = steadyNow();

        if (result === BridgeResult.OK) {
            this._reply([0x0d, 0x50, 0x4e]);
        } else if (result === BridgeResult.REFUSED) {
            throw new Problem('bridgeRefused', 'REV_6324 Refused');
        } else if (
            result === BridgeResult.INCOMPLETE ||
            result === BridgeResult.OTHER_ADAPTER
        ) {
            throw new Problem('bridgeIncomplete', `REV_6325 Result ${result}`);
        } else if (NOTHING_SENT.includes(result)) {
            throw new Problem('bridgeNotSent', `REV_6326 Result ${result}`);
        }
    }

    private async _restart() {
        let result = await this._resultOf(bridgeCommands.restart());

        // Another message was on its way, or it still waits for the controller to store.
        for (let i = 0; i < 2 && result === BridgeResult.BUSY; i += 1) {
            await pause(Bridge.timing.retry);
            result = await this._resultOf(bridgeCommands.restart());
        }

        if (result === BridgeResult.OK) {
            this._reply([0x0d, 0xfe, 0xef]);
        } else if (result !== BridgeResult.NOT_ANSWERED) {
            throw new Problem(
                'bridgeNotRestarted',
                `REV_6327 Result ${result}`
            );
        }
    }

    // No answer of the adapter is the same as none of the controller. When it could not
    // even be sent, this fails like with the blue adapter.
    private async _resultOf(bytes: readonly number[]): Promise<BridgeResult> {
        const { answer, written } = this._ask(bytes);
        await written;

        return answer.then(
            (x) => x.getUint8(1),
            (error) => {
                this._log(`Command ${bytes[0]}: ${error}`);

                return BridgeResult.NOT_ANSWERED;
            }
        );
    }

    // Writes a command. When the same one still waits for its answer, this waits for that
    // first, because an answer only says which command it is for.
    private _ask(bytes: readonly number[]): Question {
        const { signal } = this._abort;
        const [command] = bytes;
        const earlier = this._questions.get(command)?.answer;
        let arrived = (_answer: DataView) => {};
        const arriving = new Promise<DataView>(
            (resolve) => (arrived = resolve)
        );
        const written = Promise.resolve(earlier?.catch(() => {})).then(() => {
            this._answers.set(command, arrived);

            return this._do(() =>
                this._command.writeValueWithResponse(Uint8Array.from(bytes))
            );
        });
        const answer = written
            .then(() =>
                within(
                    unlessAborted(signal, arriving),
                    Bridge.timing.answer,
                    () => new Error(`REV_6315 No answer to command ${command}`)
                )
            )
            .finally(() => {
                if (this._questions.get(command) === question) {
                    this._answers.delete(command);
                    this._questions.delete(command);
                }
            });
        // Not everybody waits for both.
        answer.catch(() => {});
        written.catch(() => {});
        const question = { answer, bytes, written };
        this._questions.set(command, question);

        return question;
    }

    private _check(answer: DataView) {
        if (answer.getUint8(1) === BridgeResult.BUS_FAILED) {
            throw new Problem(
                'bridgeBusFailed',
                'REV_6330 Too many bus errors'
            );
        }

        if (answer.getUint8(1) === BridgeResult.IN_USE) {
            throw inUseProblem();
        }

        if (answer.getUint8(1) !== BridgeResult.OK) {
            throw new Problem(
                'adapterSettings',
                `REV_6316 Command ${answer.getUint8(0) & 0x7f} failed with ${answer.getUint8(1)}`
            );
        }
    }

    // One that never ends must not keep the others waiting forever.
    private _do<T>(
        operation: () => Promise<T>,
        limit = Bridge.timing.operation
    ): Promise<T> {
        const { signal } = this._abort;
        const result = this._operations.then(() => {
            signal.throwIfAborted();

            return within(
                unlessAborted(signal, operation()),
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

            if (value && parseStatus(value)) {
                return value;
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

    // Asks the controller. What happens then is the same as with the blue adapter:
    // there is an answer, or none.
    private async _forward(
        bytes: readonly number[],
        answered: (answer: number[]) => void
    ) {
        const earlier = this._questions.get(bytes[0]);

        // Its answer is for both.
        if (earlier && earlier.bytes.join() === bytes.join()) {
            return earlier.written;
        }

        const question = this._ask(bytes);
        question.answer
            .then((answer) => {
                const result = answer.getUint8(1);

                if (result === BridgeResult.OK) {
                    this._hintUnlessAsking(null);
                    answered(
                        [
                            ...new Uint8Array(
                                answer.buffer,
                                answer.byteOffset,
                                answer.byteLength
                            ),
                        ].slice(2)
                    );

                    return;
                }

                this._log(`Command ${bytes[0]} failed with ${result}`);

                if (result === BridgeResult.OTHER_ADAPTER) {
                    this._hintUnlessAsking('otherAdapter');
                } else if (result === BridgeResult.MTU_TOO_SMALL) {
                    this._hintUnlessAsking('smallPackets');
                } else if (result === BridgeResult.BUS_FAILED) {
                    this._hintUnlessAsking('busFailed');
                }
            })
            .catch((error) => this._log(`Command ${bytes[0]}: ${error}`));

        return question.written;
    }

    // While it waits for the vehicle, that hint is more important.
    private _hintUnlessAsking(hint: BridgeHint | null) {
        if (!this._permission) {
            this.hint.next(hint);
        }
    }

    // Asks until the vehicle is on. One question at a time.
    private async _permit(what: 'read' | 'write') {
        await this._permission?.catch(() => {});
        const permission = this._allow(what);
        this._permission = permission;

        try {
            await permission;
        } finally {
            this._permission = null;
        }
    }

    private async _allow(what: 'read' | 'write') {
        const end = steadyNow() + Bridge.timing.vehicle;
        const command =
            what === 'read'
                ? bridgeCommands.allowReading()
                : bridgeCommands.allowWriting();

        try {
            for (;;) {
                const { answer: asked } = this._ask(command);
                const answer = await asked;

                if (answer.getUint8(1) !== BridgeResult.NO_TRAFFIC) {
                    this._check(answer);

                    return;
                }

                this.hint.next('vehicle');

                if (steadyNow() > end) {
                    throw new Problem('bridgeSilent', 'REV_6320 No traffic');
                }

                await pause(Bridge.timing.retry);
            }
        } finally {
            this.hint.next(null);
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
