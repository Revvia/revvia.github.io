import { BehaviorSubject } from 'rxjs';
import { ConfirmService } from './confirm.service';
import {
    ControllerService,
    isConnected,
    isFree,
    RestartSession,
} from './controller.service';
import { di } from 'fudgel';
import { I18nService } from '../i18n/i18n.service';
import { isAnother, isLearning, writeTask } from '../controller/write-state';
import { mayRestart, startsLearning } from '../controller/write-plan';
import { Problem, problemText } from '../controller/problem';
import { ReportService } from './report.service';
import { SerialService } from './serial.service';
import { SettingsService } from './settings.service';
import { TabLockService } from './tab-lock.service';
import { TextValues } from '../i18n/fill-text';
import { WriteService } from './write.service';

// Restarts the controller or the blue adapter when the user wants that, also without a
// write before it. Afterwards, the settings are read again. There is no proof of a
// restart, so nothing is said about it.
export class RestartService {
    timing = {
        // The adapter says two things when it starts, the last one after 2.9 seconds.
        adapter: 3500,
        // The same as after a write
        controller: 4000,
        // Before that, a write may not be stored yet.
        store: 1000,
    };
    private readonly _confirmService = di(ConfirmService);
    private readonly _error = new BehaviorSubject<string | null>(null);
    private readonly _i18nService = di(I18nService);
    private readonly _reportService = di(ReportService);

    constructor(
        private readonly _controllerService = di(ControllerService),
        private readonly _settingsService = di(SettingsService),
        private readonly _writeService = di(WriteService),
        private readonly _tabLock = di(TabLockService),
        private readonly _serialService = di(SerialService)
    ) {
        // It was about that connection.
        this._controllerService.status().subscribe(({ state }) => {
            if (!isConnected(state)) {
                this.clearError();
            }
        });
    }

    clearError() {
        this._error.next(null);
    }

    // Why the last one didn't happen
    error() {
        return this._error.asObservable();
    }

    // Only the blue adapter has a command for it.
    get hasAdapter() {
        return this._serialService.isBlueAdapter();
    }

    async restartAdapter() {
        await this._run('adapter', async (session) => {
            await session.sendAdapterRestart();
            await session.pause(this.timing.adapter);
        });
    }

    async restartController() {
        if (!isFree(this._state)) {
            return;
        }

        const learns = this._mayLearn();
        let isSilent = this._state === 'noAnswer';
        let isAgreed = !isSilent && !learns;
        let mayBeSilent = false;

        // At first it asks about what is known already. After that, only about a silence
        // that the check found.
        do {
            if (!isAgreed) {
                const answer = await this._askAndListen(isSilent, learns);

                if (!answer.isAgreed) {
                    return;
                }

                // With live data meanwhile, the motor can be checked.
                mayBeSilent = isSilent && !answer.isHeard;
            }

            // A write waits for this. Then the settings are compared, too.
            if (!mayBeSilent && this._isForWrite()) {
                await this._restartAfterWrite();

                return;
            }

            // Silence that nobody agreed to is a reason to ask, and to try again.
            isSilent = !(await this._restartNow(learns, mayBeSilent));
            isAgreed = false;
        } while (isSilent);
    }

    private get _state() {
        return this._controllerService.snapshot().state;
    }

    private _ask(isSilent: boolean, learns: boolean) {
        return this._confirmService.ask(
            {
                action: this._text('write.after.restart'),
                question: this._text(
                    isSilent
                        ? 'dangerous.restartSilent'
                        : 'dangerous.restartHelp'
                ),
                title: this._text('write.restart.title'),
                ...(learns && {
                    warning: this._text('dangerous.restartLearning'),
                }),
            },
            () => isFree(this._state)
        );
    }

    private async _askAndListen(isSilent: boolean, learns: boolean) {
        let isHeard = false;
        const subscription = this._controllerService
            .live()
            .subscribe(() => (isHeard = true));

        try {
            const isAgreed = await this._ask(isSilent, learns);

            return { isAgreed, isHeard };
        } finally {
            subscription.unsubscribe();
        }
    }

    private _fail(text: string) {
        // Otherwise it says already why the connection ended.
        if (isConnected(this._state)) {
            this._error.next(text);
        }
    }

    private _isForWrite() {
        const { contact, record } = this._writeService.snapshot();

        return (
            !!record &&
            contact.id === record.id &&
            !!writeTask(record) &&
            mayRestart(null, record)
        );
    }

    // False when it sent no RESET, because the motor can't be checked and the user
    // didn't agree to that.
    private async _restartNow(learns: boolean, mayBeSilent: boolean) {
        let mayEnd = true;
        await this._run('controller', async (session) => {
            await session.pause(this.timing.store);
            const settings = await session.read();
            const live = settings && (await session.live());

            if (live && live.rpm !== 0) {
                throw new Problem(
                    'writeMotor',
                    `REV_4760 Motor at ${live.rpm} RPM`
                );
            }

            // The user didn't know that.
            if (settings && startsLearning(settings) && !learns) {
                throw new Problem('writeOnlyByHand', 'REV_4761 Self-learning');
            }

            if (!live && !mayBeSilent) {
                mayEnd = false;

                return;
            }

            await session.sendRestart(!live);
            await session.pause(this.timing.controller);

            if (settings) {
                await session.followChannel(settings);
            }
        });

        return mayEnd;
    }

    // What can be read isn't always what is stored. A write can hide that, so its record
    // counts, too.
    private _mayLearn() {
        const { controller, last } = this._settingsService.snapshot();
        const { contact, record } = this._writeService.snapshot();
        const settings = (controller ?? last)?.original;

        return (
            (!!settings && startsLearning(settings)) ||
            (!!record &&
                !isAnother(contact, record) &&
                (!!record.isByHand ||
                    isLearning(record) ||
                    (!record.isRestarted &&
                        !!record.base &&
                        startsLearning(record.base))))
        );
    }

    private async _restartAfterWrite() {
        this.clearError();
        await this._writeService.restart();
        const { failure } = this._writeService.snapshot();

        if (failure) {
            this._fail(failure.text);
        }
    }

    private async _run(
        target: 'adapter' | 'controller',
        task: (session: RestartSession) => Promise<void>
    ) {
        if (!isFree(this._state)) {
            return;
        }

        this.clearError();
        this._reportService.note(`RESTART ${target}`);

        try {
            await this._tabLock.write(() =>
                this._controllerService.whileRestarting(task)
            );
        } catch (error) {
            this._reportService.note(`RESTART failed: ${error}`);

            this._fail(
                problemText(error, (id, values) => this._text(id, values))
            );
        }
    }

    private _text(id: string, values?: TextValues) {
        return this._i18nService.get(id, values);
    }
}
