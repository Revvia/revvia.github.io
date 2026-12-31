import { BehaviorSubject } from 'rxjs';
import {
    ADAPTER_SERVICE,
    COMMAND_CHARACTERISTIC,
    parseStatus,
    parseVersion,
    STATUS_CHARACTERISTIC,
} from '../recording/adapter-protocol';
import {
    BIT_RATE,
    BridgeCommand,
    bridgeCommands,
    BridgeResult,
    secondsToWrite,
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
import { within } from '../controller/async';

// What the user has to do before the adapter goes on. The language file has
// "notice.bridge.<hint>".
export type BridgeHint =
    'otherAdapter' | 'pair' | 'read' | 'smallPackets' | 'vehicle' | 'write';

const pause = (ms: number) =>
    new Promise<void>((resolve) => setTimeout(resolve, ms));

// Live values are always as long as this. Zeros in place of missing ones would say
// that the motor stands still.
const LIVE_SIZE = 17;

// What has to be remembered when Bluetooth reconnects by itself
export interface BridgeMemory {
    // A write failed. Until a restart, the controller gives a mix of old and new
    // settings, and another write would store that.
    isMixed: boolean;
}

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

// One connection to the Revvia CAN Bridge. Everything else in this app talks like the
// usual blue adapter, and this translates it, so there is only one way to read, check,
// write and compare. It has no way to send anything else on the CAN bus.
export class Bridge {
    static timing = {
        // The adapter answers within 5 s, whatever the controller does.
        answer: 6000,
        // For the press on the button
        button: 60000,
        // Between questions, also for pairing
        retry: 1000,
        // After a write, before the controller may be restarted
        storing: 3600,
        // For the question of the phone, and the button
        pairing: 60000,
        // Reading works sooner than this with a paired phone.
        unpaired: 3000,
    };
    readonly hint = new BehaviorSubject<BridgeHint | null>(null);
    private _abort = new AbortController();
    private _answers = new Map<number, (answer: DataView) => void>();
    private _hasRead = false;
    // One operation at a time, because Android refuses more
    private _operations: Promise<unknown> = Promise.resolve();
    private _pages: number[] = [];
    private _permission: Promise<void> | null = null;
    private _written = -Infinity;

    private constructor(
        private _command: BluetoothRemoteGATTCharacteristic,
        private _status: BluetoothRemoteGATTCharacteristic,
        private _memory: BridgeMemory,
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
        memory: BridgeMemory,
        receive: (message: Uint8Array) => void,
        log: (text: string) => void
    ) {
        const service = await server.getPrimaryService(ADAPTER_SERVICE);

        return new Bridge(
            await service.getCharacteristic(COMMAND_CHARACTERISTIC),
            await service.getCharacteristic(STATUS_CHARACTERISTIC),
            memory,
            receive,
            log
        );
    }

    // Bluetooth disconnected, or it will now.
    close() {
        this._abort.abort(new Problem('disconnected', 'REV_6310 Disconnected'));
        this.hint.next(null);
    }

    // Pairs, and waits until the user allowed reading.
    async start() {
        const status = await this._firstStatus();
        await this._do(() => this._command.startNotifications());
        const version = parseVersion(await this._ask(bridgeCommands.version()));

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

        if (parseStatus(status)!.bitRate !== BIT_RATE) {
            this._check(await this._ask(bridgeCommands.bitRate()));
        }

        await this._permit('read');
    }

    // Asks for the press on the button that a write needs, if that is so.
    async prepareWrite() {
        if (!this._hasRead) {
            throw new Problem(
                'bridgeReadFirst',
                'REV_6313 Nothing was read on this connection'
            );
        }

        if (this._memory.isMixed) {
            throw new Problem('bridgeMixed', 'REV_6322 Not restarted yet');
        }

        // Pressing the button while writing is allowed would end everything.
        if (secondsToWrite(await this._readStatus())) {
            await this.finishWrite();
        }

        await this._permit('write');
    }

    // The next press on the button is for another write then.
    async finishWrite() {
        this._check(await this._ask(bridgeCommands.allowReading()));
    }

    // Resolves like with the blue adapter, before there is an answer. That comes later, or
    // never. But writing and restarting wait for the result, because the adapter knows
    // more about them.
    async send(message: Uint8Array<ArrayBuffer>) {
        const payload = message.slice(2, 22);

        if (isSame(payload, ldgetPayload())) {
            this._forward(bridgeCommands.read(), (answer) => {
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
            this._forward(bridgeCommands.live(payload[13]), (answer) => {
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

    // This waits for the result, unlike everything else, because the adapter knows more
    // than an answer or none.
    private async _write(pages: readonly number[]) {
        // Until the adapter says something else
        this._memory.isMixed = true;
        const result = await this._resultOf(
            bridgeCommands.write(canFromPages(pages))
        );
        this._written = steadyNow();

        if (result === BridgeResult.OK) {
            this._memory.isMixed = false;
            this._reply([0x0d, 0x50, 0x4e]);
        } else if (result === BridgeResult.REFUSED) {
            throw new Problem('bridgeRefused', 'REV_6324 Refused');
        } else if (
            result === BridgeResult.INCOMPLETE ||
            result === BridgeResult.OTHER_ADAPTER
        ) {
            throw new Problem('bridgeIncomplete', `REV_6325 Result ${result}`);
        } else if (result !== BridgeResult.NOT_ANSWERED) {
            this._memory.isMixed = false;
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
            this._memory.isMixed = false;
            this._reply([0x0d, 0xfe, 0xef]);
        } else if (result !== BridgeResult.NOT_ANSWERED) {
            throw new Problem(
                'bridgeNotRestarted',
                `REV_6327 Result ${result}`
            );
        }
    }

    // No answer of the adapter is the same as none of the controller.
    private _resultOf(bytes: readonly number[]): Promise<BridgeResult> {
        return this._ask(bytes).then(
            (answer) => answer.getUint8(1),
            (error) => {
                this._log(`Command ${bytes[0]}: ${error}`);

                return BridgeResult.NOT_ANSWERED;
            }
        );
    }

    // Writes a command, and waits for its answer
    private async _ask(bytes: readonly number[]) {
        const { signal } = this._abort;
        const [command] = bytes;
        let end = () => {};
        const answered = new Promise<DataView>((resolve, reject) => {
            const abort = () => reject(signal.reason);
            signal.addEventListener('abort', abort);
            this._answers.set(command, resolve);
            end = () => {
                signal.removeEventListener('abort', abort);

                // The same command can have been sent again meanwhile.
                if (this._answers.get(command) === resolve) {
                    this._answers.delete(command);
                }
            };
        });
        // It is only waited for after writing.
        answered.catch(() => {});

        try {
            await this._do(() =>
                this._command.writeValueWithResponse(Uint8Array.from(bytes))
            );

            return await within(
                answered,
                Bridge.timing.answer,
                () => new Error(`REV_6315 No answer to command ${command}`)
            );
        } finally {
            end();
        }
    }

    private _check(answer: DataView) {
        if (answer.getUint8(1) !== BridgeResult.OK) {
            throw new Problem(
                'adapterSettings',
                `REV_6316 Command ${answer.getUint8(0) & 0x7f} failed with ${answer.getUint8(1)}`
            );
        }
    }

    private _do<T>(operation: () => Promise<T>): Promise<T> {
        const result = this._operations.then(() => {
            this._abort.signal.throwIfAborted();

            return operation();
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
        } finally {
            clearTimeout(hint);
            this.hint.next(null);
        }
    }

    private async _pairedStatus(end: number) {
        for (;;) {
            const value = await within(
                this._readStatus(),
                Math.max(0, end - steadyNow()),
                () => new Error('REV_6317 Reading took too long')
            ).catch(() => null);

            if (value && parseStatus(value)) {
                return value;
            }

            if (value?.byteLength) {
                throw new Problem('adapterFormat', 'REV_6318 Unknown status');
            }

            if (this._abort.signal.aborted || steadyNow() > end) {
                throw new Problem('notPaired', 'REV_6319 Reading was refused');
            }

            await pause(Bridge.timing.retry);
        }
    }

    // Asks the controller. What happens then is the same as with the blue adapter:
    // there is an answer, or none.
    private _forward(
        bytes: readonly number[],
        answered: (answer: number[]) => void
    ) {
        this._ask(bytes)
            .then((answer) => {
                const result = answer.getUint8(1);

                if (result === BridgeResult.OK) {
                    this.hint.next(null);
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
                    this.hint.next('otherAdapter');
                } else if (result === BridgeResult.MTU_TOO_SMALL) {
                    this.hint.next('smallPackets');
                } else if (
                    result === BridgeResult.NEEDS_BUTTON &&
                    bytes[0] < BridgeCommand.WRITE &&
                    !this._permission
                ) {
                    // Somebody pressed the button while writing was allowed.
                    this._permit('read').catch((error) =>
                        this._log(`${error}`)
                    );
                }
            })
            .catch((error) => this._log(`Command ${bytes[0]}: ${error}`));
    }

    // Asks until the button was pressed. One question at a time.
    private async _permit(what: 'read' | 'write') {
        await this._permission?.catch(() => {});
        const permission = this._waitForButton(what);
        this._permission = permission;

        try {
            await permission;
        } finally {
            this._permission = null;
        }
    }

    private async _waitForButton(what: 'read' | 'write') {
        const end = steadyNow() + Bridge.timing.button;
        const command =
            what === 'read'
                ? bridgeCommands.allowReading()
                : bridgeCommands.allowWriting();

        try {
            for (;;) {
                const answer = await this._ask(command);
                const result = answer.getUint8(1);
                const isSilent = result === BridgeResult.NO_TRAFFIC;

                if (!isSilent && result !== BridgeResult.NEEDS_BUTTON) {
                    this._check(answer);

                    return;
                }

                this.hint.next(isSilent ? 'vehicle' : what);

                if (steadyNow() > end) {
                    throw isSilent
                        ? new Problem('bridgeSilent', 'REV_6320 No traffic')
                        : new Problem('bridgeButton', 'REV_6321 Not pressed');
                }

                await pause(Bridge.timing.retry);
            }
        } finally {
            this.hint.next(null);
        }
    }

    private _readStatus() {
        return this._do(() => this._status.readValue());
    }

    private _reply(payload: readonly number[]) {
        const full = [...payload, ...new Array(20 - payload.length).fill(0)];
        this._receive(envelope(full));
    }
}
