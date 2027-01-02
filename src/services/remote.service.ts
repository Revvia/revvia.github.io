import { BehaviorSubject } from 'rxjs';
import { BusyService } from '../pwa/busy.service';
import { ControllerService, RemoteSession } from './controller.service';
import { di } from 'fudgel';
import {
    Direction,
    RemoteControl,
    RemoteLimits,
    RemotePhase,
    RemoteReason,
    Unanswered,
} from '../controller/remote-control';
import { isSameSettings } from '../controller/write-order';
import { LiveData } from '../controller/protocol';
import { ReportService } from './report.service';
import { Settings } from '../controller/field-values';
import { WakeLockService } from './wake-lock.service';

export interface RemoteState {
    // The motor stands still, so the direction can change.
    isStanding: boolean;
    // The vehicle was in L or Sport, and stays in M now.
    changesGear: boolean;
    live: LiveData | null;
    // Nobody knows if the motor stands still.
    mayTurn: boolean;
    percent: number;
    phase: RemotePhase | 'idle' | 'reading';
    // Why it is over, or null when the user ended it
    reason: RemoteReason | null;
    // It had control, so the controller shows fault 7 now.
    wasInControl: boolean;
}

const IDLE: RemoteState = {
    changesGear: false,
    isStanding: false,
    live: null,
    mayTurn: false,
    percent: 0,
    phase: 'idle',
    reason: null,
    wasInControl: false,
};
const TICK = 20;
const READ_ATTEMPTS = 4;

export const isRemoteActive = ({ phase }: RemoteState) =>
    phase !== 'idle' && phase !== 'done';

// Lets the user turn the motor from the app. RemoteControl decides everything, and
// this connects it with the controller, the clocks and the page.
export class RemoteService {
    private readonly _busyService = di(BusyService);
    private _cleanUp = () => {};
    private _control: RemoteControl | null = null;
    private _isSending = false;
    private _pump = () => {};
    private readonly _reportService = di(ReportService);
    private readonly _state = new BehaviorSubject(IDLE);
    // Why it ended before there was a RemoteControl. Undefined when it didn't.
    private _stopped: RemoteReason | null | undefined = undefined;
    private readonly _wakeLockService = di(WakeLockService);

    constructor(private readonly _controllerService = di(ControllerService)) {}

    // Other limits from the next press on. Returns false when that isn't possible
    // now, such as while a button is held.
    changeLimits(limits: RemoteLimits) {
        const isChanged = !!this._control?.changeLimits(limits);

        if (isChanged) {
            this._reportService.note(`REMOTE now up to ${limits.throttle} %`);
        }

        return isChanged;
    }

    // Back to the first step, after it is over
    close() {
        if (this.snapshot().phase === 'done') {
            this._state.next(IDLE);
        }
    }

    // A button is held, until release(). Returns false when that isn't possible now.
    press(direction: Direction) {
        const isRunning = !!this._control?.press(direction, performance.now());
        this._showNow();

        return isRunning;
    }

    release() {
        this._control?.release(performance.now());
        this._showNow();
    }

    snapshot() {
        return this._state.getValue();
    }

    // Resolves when it is over. The state says why.
    async start(limits: RemoteLimits): Promise<void> {
        if (isRemoteActive(this.snapshot())) {
            return;
        }

        const release = this._busyService.begin();
        this._stopped = undefined;
        this._state.next({ ...IDLE, phase: 'reading' });
        this._reportService.note(`REMOTE up to ${limits.throttle} %`);
        this._wakeLockService.request('remote');
        this._listen(true);

        try {
            await this._controllerService.whileRemote((session) =>
                this._run(session, limits)
            );
        } catch (error) {
            this._reportService.note(
                `FAILED ${error instanceof Error ? error.message : error}`
            );
            const { reason, wasInControl } = this.snapshot();
            this._update({
                mayTurn: wasInControl,
                phase: 'done',
                // Why it stopped before that is more important.
                reason: reason ?? { id: 'lost' },
            });
        } finally {
            const { mayTurn, reason } = this.snapshot();
            this._reportService.note(
                `REMOTE ended: ${JSON.stringify(reason)}${mayTurn ? ', the wheel may turn' : ''}`
            );
            // After the connection ended, the task still waits. It has to end, because
            // it holds the lock for sending of all tabs.
            this._cleanUp();
            this._listen(false);
            this._wakeLockService.release('remote');
            release();
        }
    }

    state() {
        return this._state.asObservable();
    }

    // Gives the control back. Without a reason, the user wants it.
    stop(reason: RemoteReason | null = null) {
        if (this._control) {
            this._control.stop(reason, performance.now());
            // Not only with the timer, which is slow in a hidden page. When the last
            // message is too new, the controller may stop by itself before the next.
            this._showNow();
        } else if (this._stopped === undefined) {
            this._stopped = reason;
        }
    }

    // What takes the page away from the user
    private _listen(isOn: boolean) {
        const change = isOn ? 'addEventListener' : 'removeEventListener';
        document[change]('visibilitychange', this._onHidden);
        document[change]('freeze', this._onLeave);
        window[change]('beforeunload', this._onLeave);
        window[change]('pagehide', this._onLeave);
        // The key or the finger may be released without this page noticing it.
        window[change]('blur', this._onBlur);
    }

    private readonly _onBlur = () => this.release();

    private readonly _onHidden = () => {
        if (document.visibilityState !== 'visible') {
            this.stop({ id: 'hidden' });
        }
    };

    private readonly _onLeave = () => this.stop({ id: 'left' });

    // Two equal answers, because everything after this uses them
    private async _read(session: RemoteSession): Promise<Settings | null> {
        let last: Settings | null = null;

        for (let i = 0; i < READ_ATTEMPTS; i += 1) {
            const settings = await session.read();

            if (this._stopped !== undefined) {
                return null;
            }

            if (settings && last && isSameSettings(settings, last)) {
                return settings;
            }

            last = settings;
        }

        this._stopped = { id: 'unread' };

        return null;
    }

    private async _run(session: RemoteSession, limits: RemoteLimits) {
        const settings = await this._read(session);

        if (!settings) {
            this._update({ phase: 'done', reason: this._stopped ?? null });

            return;
        }

        const control = new RemoteControl(settings, limits, performance.now());
        this._control = control;
        this._isSending = false;
        const answers = session.answers.subscribe((live) => {
            control.answer(live, performance.now());
            this._show(control);
            this._pump();
        });
        const timer = setInterval(() => this._pump(), TICK);
        let end = () => {};
        this._cleanUp = () => {
            clearInterval(timer);
            answers.unsubscribe();
            this._control = null;
            this._pump = () => {};
            this._cleanUp = () => {};
            end();
        };

        await new Promise<void>((resolve, reject) => {
            end = resolve;
            this._pump = () => {
                try {
                    this._send(session, control, reject);
                } catch (error) {
                    reject(error);
                }

                if (control.phase === 'done') {
                    resolve();
                }
            };
            this._pump();
        });
    }

    // Sends what is due. One at a time, so that nothing waits behind another one.
    private _send(
        session: RemoteSession,
        control: RemoteControl,
        fail: (error: unknown) => void
    ) {
        if (this._isSending) {
            return;
        }

        const { phase } = control;
        const order = control.tick(performance.now(), Date.now());

        if (control.phase !== phase || control.phase === 'done') {
            this._show(control);
        }

        if (order) {
            this._isSending = true;
            session.send(order).then(
                () => {
                    this._isSending = false;
                    control.sent(performance.now());
                },
                (error) => {
                    if (error instanceof Unanswered) {
                        this._isSending = false;
                        this._reportService.note(error.message);
                        // Then it still watches until the motor stands still.
                        control.stop({ id: 'answer' }, performance.now());
                        this._show(control);
                    } else {
                        fail(error);
                    }
                }
            );
        }
    }

    private _show(control: RemoteControl) {
        const {
            changesGear,
            isStanding,
            live,
            mayTurn,
            percent,
            phase,
            reason,
        } = control;
        this._update({
            changesGear,
            isStanding,
            live,
            mayTurn,
            percent,
            phase,
            reason,
            wasInControl:
                this.snapshot().wasInControl ||
                ['ready', 'running', 'taking'].includes(phase),
        });
    }

    // After the user did something
    private _showNow() {
        if (this._control) {
            this._show(this._control);
            this._pump();
        }
    }

    private _update(changes: Partial<RemoteState>) {
        this._state.next({ ...this.snapshot(), ...changes });
    }
}
