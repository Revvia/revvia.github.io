import { selectedChannel } from '../controller/can-channel';
import { USUAL_CHANNEL } from '../controller/channels';
import { BehaviorSubject } from 'rxjs';
import { BLUE_ADAPTER } from '../controller/can-setting';
import { ControllerService, UpdateSession } from './controller.service';
import { di } from 'fudgel';
import { differences } from '../controller/write-order';
import { FileService } from './file.service';
import { FirmwareImage } from '../firmware/image';
import { FirmwareOrder, storeInAdapter } from '../firmware/upload';
import { I18nService } from '../i18n/i18n.service';
import { Problem, problemText } from '../controller/problem';
import { ReportService } from './report.service';
import type { Settings } from '../controller/field-values';
import { steadyNow } from '../controller/clock';
import { WakeLockService } from './wake-lock.service';

export type FirmwarePhase =
    | 'idle'
    | 'reading'
    // To the adapter. The controller isn't involved, and the user can cancel it.
    | 'storing'
    // The adapter gets the end of the file, and updates the controller. Nothing can stop
    // that.
    | 'installing'
    // To the controller itself, with an adapter for CAN frames. Stopping would leave it
    // without firmware.
    | 'sending'
    // Asks the controller until it answers
    | 'checking'
    | 'done';

export type FirmwareResult =
    // The controller got nothing. "error" says why, if the user didn't cancel it. With
    // the other results, it says what else was unusual.
    | 'cancelled'
    | 'notStarted'
    // It answers, and has the same settings, others, or nobody knows what it had.
    | 'same'
    | 'different'
    | 'answers'
    // It may be without a program that works.
    | 'silent'
    | 'interrupted';

export interface FirmwareState {
    error: string | null;
    // The controller said that it has the whole file. The blue adapter never tells.
    isConfirmed: boolean;
    // Without the blue adapter, which would update the controller by itself
    isDirect: boolean;
    phase: FirmwarePhase;
    // To the adapter or the controller, from 0 to 1
    progress: number;
    result: FirmwareResult | null;
}

const IDLE: FirmwareState = {
    error: null,
    isConfirmed: false,
    isDirect: false,
    phase: 'idle',
    progress: 0,
    result: null,
};
const READ_ATTEMPTS = 3;

// The controller may have no program that works.
export const isBroken = (result: FirmwareResult | null) =>
    result === 'interrupted' || result === 'silent';

export const isUpdating = ({ phase }: FirmwareState) =>
    phase !== 'idle' && phase !== 'done';

// Updates the firmware of the controller, through the blue adapter or one that only passes
// on CAN frames. From top to bottom: _run().
export class FirmwareService {
    timing = {
        // For each answer of the adapter. In a recorded update, all took 0.1 seconds,
        // and the first one half a second.
        answer: 3000,
        // The adapter doesn't tell when it is finished. In a recorded update, the
        // controller was back after 7.6 seconds. Nothing is sent until then.
        install: 15000,
        // After the controller confirmed the file itself. In the recorded update, it was
        // back after one second.
        restart: 1500,
        // How long to ask the controller after that
        check: 60000,
        checkInterval: 1000,
        // Late messages could look like answers to the file.
        settle: 300,
    };
    private readonly _fileService = di(FileService);
    private readonly _i18nService = di(I18nService);
    private _hasNotBegun = false;
    private _isCancelled = false;
    // The controller may have no working firmware until this ends well.
    private _isCommitted = false;
    private readonly _reportService = di(ReportService);
    private readonly _state = new BehaviorSubject(IDLE);
    private readonly _wakeLockService = di(WakeLockService);

    constructor(private readonly _controllerService = di(ControllerService)) {
        this._controllerService.status().subscribe(({ state }) => {
            // It works again, such as after switching it off and on. Nobody can tell if
            // it is the same one.
            const { error, result } = this.snapshot();

            if ((state === 'live' || state === 'paused') && isBroken(result)) {
                this._note('it answers again');

                // It never asked for the file, so it still has its firmware.
                if (this._hasNotBegun) {
                    this._end('notStarted');

                    return;
                }

                this._update({
                    // That the adapter didn't confirm the file is still true.
                    error: result === 'silent' ? error : null,
                    result: 'answers',
                });
            }
        });
    }

    // Only until the last piece of the file for the blue adapter, or the first message to the
    // controller
    cancel() {
        this._isCancelled = true;
    }

    // Back to the first step, after it is over
    close() {
        if (this.snapshot().phase === 'done') {
            this._state.next(IDLE);
        }
    }

    snapshot() {
        return this._state.getValue();
    }

    // Resolves when it is over. The state says how it ended. "isSilent" is for a
    // controller that doesn't answer, which is normal after an interrupted update.
    async start(image: FirmwareImage, isSilent: boolean): Promise<void> {
        if (isUpdating(this.snapshot())) {
            return;
        }

        this._hasNotBegun = false;
        this._isCancelled = false;
        this._isCommitted = false;
        this._state.next({
            ...IDLE,
            isDirect: this._controllerService.isBridge,
            phase: 'reading',
        });
        this._note(`started with ${image.hash}`);
        this._wakeLockService.request('firmware');

        try {
            await this._controllerService.whileUpdating((session) =>
                this._run(session, image, isSilent)
            );
        } catch (error) {
            this._note(`failed: ${error}`);
            const id = error instanceof Problem ? error.id : null;
            this._hasNotBegun = id === 'firmwareNoStart';
            this._update({
                error: this._textOf(error),
                phase: 'done',
                result:
                    this._isCommitted && id !== 'firmwareNotSent'
                        ? 'interrupted'
                        : 'notStarted',
            });
        } finally {
            this._note(`ended: ${this.snapshot().result}`);
            this._wakeLockService.release('firmware');
        }
    }

    state() {
        return this._state.asObservable();
    }

    private _end(result: FirmwareResult) {
        this._update({ phase: 'done', result });
    }

    private _note(text: string) {
        this._reportService.note(`FIRMWARE ${text}`);
    }

    // What the controller has now, or null when it is silent
    private async _prepare(session: UpdateSession, isSilent: boolean) {
        let settings: Settings | null = null;

        for (let i = 0; i < READ_ATTEMPTS && !settings; i += 1) {
            settings = await session.read();
        }

        if (!settings) {
            if (isSilent) {
                return null;
            }

            throw new Problem('writeNoRead', 'REV_4809 No settings');
        }

        // The program that receives the firmware starts on this channel, and the adapter
        // would send the file on the one that the controller still uses.
        if (selectedChannel(settings) !== USUAL_CHANNEL) {
            throw new Problem('firmwareChannel', 'REV_4747 Selected channel');
        }

        if (
            !this.snapshot().isDirect &&
            BLUE_ADAPTER.some(([i, value]) => settings[i] !== value)
        ) {
            throw new Problem('firmwareAdapter', 'REV_4810 Other settings');
        }

        const live = await session.live();

        if (!live) {
            throw new Problem('writeNoLive', 'REV_4811 No live data');
        }

        if (live.rpm !== 0) {
            throw new Problem(
                'writeMotor',
                `REV_4812 Motor at ${live.rpm} RPM`
            );
        }

        return settings;
    }

    private async _run(
        session: UpdateSession,
        image: FirmwareImage,
        isSilent: boolean
    ) {
        const before = await this._prepare(session, isSilent);

        if (this._isCancelled) {
            this._end('cancelled');

            return;
        }

        if (before) {
            this._fileService.saveBackup(before, new Date());
        }

        await session.quiet(this.timing.settle);

        if (before) {
            session.checkAwake();
        }

        if (this.snapshot().isDirect) {
            // The page has the button until now.
            if (this._isCancelled) {
                this._end('cancelled');

                return;
            }

            await this._send(session, image);
        } else if (!(await this._store(session, new FirmwareOrder(image)))) {
            this._end('cancelled');

            return;
        }

        this._update({ phase: 'checking' });
        const after = await this._waitForAnswer(session);

        if (!after) {
            this._end('silent');
        } else if (!before) {
            this._end('answers');
        } else {
            const { bytes, fields } = differences(before, after);
            this._end(bytes.length || fields.length ? 'different' : 'same');
        }
    }

    // To the controller, until it restarts
    private async _send(session: UpdateSession, image: FirmwareImage) {
        this._update({ phase: 'sending' });
        const isConfirmed = await session.updateOverCan(image, {
            progress: (progress) => this._update({ progress }),
            started: () => (this._isCommitted = true),
        });
        this._note(`confirmed: ${isConfirmed}`);
        this._update({ isConfirmed });
        await session.pause(this.timing.restart);
    }

    // To the blue adapter, until it has updated the controller. Resolves to false when the
    // user cancelled it.
    private async _store(session: UpdateSession, order: FirmwareOrder) {
        this._update({ phase: 'storing' });
        const isStored = await this._storeFile(session, order);

        if (isStored) {
            await session.pause(this.timing.install);
        }

        return isStored;
    }

    private async _storeFile(session: UpdateSession, order: FirmwareOrder) {
        try {
            const isStored = await storeInAdapter(order, session, {
                committed: () => {
                    this._isCommitted = true;
                    this._update({ phase: 'installing' });
                },
                isCancelled: () => this._isCancelled,
                progress: (progress) => this._update({ progress }),
                timeout: this.timing.answer,
            });

            if (isStored) {
                this._note('the adapter has it');
            }

            return isStored;
        } catch (error) {
            if (
                order.isCommitted &&
                error instanceof Problem &&
                error.id === 'firmwareRefused'
            ) {
                // It may be updating the controller now, so nothing else is sent, and the
                // controller gets the time that it takes.
                this._note(`no confirmation: ${error}`);
                this._update({
                    error: this._textOf(
                        new Problem(
                            'firmwareUnsure',
                            `REV_4814 ${error.message}`
                        )
                    ),
                });

                return true;
            }

            throw error;
        }
    }

    private _textOf(error: unknown) {
        return problemText(error, (id, values) =>
            this._i18nService.get(id, values)
        );
    }

    private _update(changes: Partial<FirmwareState>) {
        this._state.next({ ...this.snapshot(), ...changes });
    }

    private async _waitForAnswer(session: UpdateSession) {
        const end = steadyNow() + this.timing.check;

        for (;;) {
            const settings = await session.read();

            if (settings || steadyNow() > end) {
                return settings;
            }

            await session.pause(this.timing.checkInterval);
        }
    }
}
