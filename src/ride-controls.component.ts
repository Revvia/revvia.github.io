import { BaseComponent } from './shared/base-component';
import { combineLatest } from 'rxjs';
import { Component, css, di, emit, html } from 'fudgel';
import {
    ControllerService,
    ControllerState,
    isConnected,
} from './services/controller.service';
import { cutOffNews, RideService, RideState } from './services/ride.service';
import { GpsService, GpsSignal } from './services/gps.service';
import { focusHeading } from './shared/focus-heading';
import { inUnit, units } from './ride/units';
import { passedTime } from './controller/time-text';
import { PreferenceService } from './services/preference.service';
import { showDecimal, withUnit } from './i18n/format';
import { steadyNow } from './controller/clock';

// Until the question goes away by itself, in ms. The ride goes on meanwhile.
const QUESTION_TIME = 20000;
// A second tap within this time belongs to the first one, in ms. The page can
// scroll, and then the other button is below the finger.
const TOO_FAST = 700;

// Starts and stops a ride, and says how it goes. Sends a "show" event with the ID
// of a ride. Stopping takes two buttons, so that rain or a glove can't do it. The
// first button is replaced by the one that changes nothing.
@Component('ride-controls', {
    style: css`
        :host {
            display: block;
        }

        p {
            margin: 0.25rem 0 0.5rem;
        }

        .main {
            font-size: 1.3em;
            min-height: 64px;
            width: 100%;
        }

        .numbers {
            display: grid;
            gap: 0.25rem 0.75rem;
            grid-template-columns: repeat(auto-fit, minmax(6rem, 1fr));
            margin: 0.5rem 0;
        }

        dt {
            color: var(--muted);
        }

        dd {
            font-size: 1.3em;
            font-variant-numeric: tabular-nums;
            font-weight: bold;
            margin: 0;
        }

        .notice {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            margin-bottom: 0.5rem;
            padding: 0.25rem 0.5rem;
        }

        /* The second button is not where a finger just was. */
        .main + p {
            margin: 0.75rem 0;
        }

        .error {
            background-color: var(--danger-bg);
            border-inline-start-color: var(--danger);
        }
    `,
    template: html`
        <div *if="error" class="notice error">
            <span role="alert">{{error}}</span>
            <div>
                <button @click="clearError()">{{text('action.close')}}</button>
            </div>
        </div>
        <div *if="cutOff" class="notice">
            <span>⚠ {{text('ride.cutOffNews')}}</span>
            <div>
                <button @click="clearCutOff()">{{text('action.close')}}</button>
            </div>
        </div>
        <button *if="phase === 'idle'" class="primary main" @click="start()">
            {{text('ride.start')}}
        </button>
        <button
            *if="phase === 'recording' && !isAsking"
            #ref="stopButton"
            class="main"
            @click="ask()"
        >
            ● {{text('ride.stop')}}
        </button>
        <div
            *if="phase === 'recording' && isAsking"
            #ref="question"
            role="group"
            aria-label="{{text('ride.stopQuestion')}}"
        >
            <button #ref="keepButton" class="main" @click="keep()">
                {{text('ride.keep')}}
            </button>
            <p>{{text('ride.stopQuestion')}}</p>
            <button #ref="storeButton" class="main" @click="stop()">
                {{text('ride.stopStore')}}
            </button>
        </div>
        <p *if="phase === 'stopping'" role="status">
            {{text('ride.stopping')}}
        </p>
        <dl *if="phase === 'recording'" class="numbers">
            <div *for="number of numbers track number.id">
                <dt>{{text('ride.' + number.id)}}</dt>
                <dd>{{number.value}}</dd>
            </div>
        </dl>
        <p #ref="resultText" role="status" tabindex="-1">{{result}}</p>
        <p *if="stored">
            <button @click="show()">{{text('ride.showStored')}}</button>
        </p>
        <p *if="hint" class="{{isNotice ? 'notice' : ''}}">{{hint}}</p>
        <p *if="phase === 'recording'">{{text('ride.keepOpen')}}</p>
    `,
})
export class RideControlsComponent extends BaseComponent {
    // One was cut off when the page was closed.
    cutOff = false;
    error = '';
    hint = '';
    isAsking = false;
    // The hint is about something that is missing.
    isNotice = false;
    // Set by the template, like the other elements
    keepButton?: HTMLElement;
    numbers: { id: string; value: string }[] = [];
    phase: RideState['phase'] = 'idle';
    question?: HTMLElement;
    result = '';
    resultText?: HTMLElement;
    stopButton?: HTMLElement;
    storeButton?: HTMLElement;
    // The ID of the ride that just ended. 0 for none.
    stored = 0;
    private readonly _preferenceService = di(PreferenceService);
    private readonly _rideService = di(RideService);
    private _isTooFast = false;
    private _timer: ReturnType<typeof setTimeout> | undefined;
    private _tooFastTimer: ReturnType<typeof setTimeout> | undefined;

    constructor() {
        super();
        const { controls } = this._rideService;
        controls.next(controls.value + 1);
        di(GpsService).check();
        this._watch(
            combineLatest([
                this._rideService.state(),
                di(ControllerService).status(),
                di(GpsService).state(),
            ]),
            ([state, { state: controller }, { signal }]) =>
                this._show(state, controller, signal)
        );
        this._watch(this._rideService.list(), (list) => {
            this.cutOff = cutOffNews(list).length > 0;

            if (!list.all?.some((x) => x.id === this.stored)) {
                this.stored = 0;
            }
        });
    }

    override onDestroy() {
        super.onDestroy();
        this._endQuestion();
        const { controls } = this._rideService;
        controls.next(controls.value - 1);
    }

    ask() {
        this.isAsking = true;
        this._isTooFast = true;
        this._tooFastTimer = setTimeout(
            () => (this._isTooFast = false),
            TOO_FAST
        );
        this._timer = setTimeout(() => {
            const { activeElement } = document;
            const isInside =
                !!activeElement &&
                [this.keepButton, this.storeButton].includes(
                    activeElement as HTMLElement
                );
            this.keep(isInside);
        }, QUESTION_TIME);
        // It isn't there yet.
        setTimeout(() => {
            this.keepButton?.focus({ preventScroll: true });
            this.question?.scrollIntoView({ block: 'nearest' });
        }, 0);
    }

    clearCutOff() {
        this._rideService.clearCutOff();
        // The button is gone.
        focusHeading();
    }

    clearError() {
        this._rideService.clearError();
    }

    // The ride goes on.
    keep(isFocused = true) {
        this._endQuestion();

        if (isFocused) {
            setTimeout(() => this.stopButton?.focus(), 0);
        }
    }

    show() {
        emit(this as any, 'show', this.stored);
    }

    start() {
        this.result = '';
        this.stored = 0;
        this._rideService.start();
    }

    async stop() {
        if (this._isTooFast) {
            return;
        }

        this._endQuestion();
        const id = await this._rideService.stop();
        this.stored = id ?? 0;

        // An error says more.
        if (!this._rideService.snapshot().error) {
            this.result = this.text(id === null ? 'ride.empty' : 'ride.stored');
        }

        // The button is gone.
        this.resultText?.focus({ preventScroll: true });
    }

    private _endQuestion() {
        clearTimeout(this._timer);
        clearTimeout(this._tooFastTimer);
        this.isAsking = false;
        this._isTooFast = false;
    }

    // The ID of the text, or null while nobody knows
    private _hint(
        { info }: RideState,
        controller: ControllerState,
        signal: GpsSignal
    ) {
        const hasController = isConnected(controller);
        const hasSignal = signal === 'good' || signal === 'weak';
        const isOn = hasSignal || signal === 'lost' || signal === 'waiting';

        // Something was recorded, but not now.
        if (info?.rows && controller !== 'live' && !hasSignal) {
            return 'ride.lost';
        }

        if (info && info.rows > info.fixes && !hasController) {
            return 'ride.lost.controller';
        }

        if (signal === 'checking') {
            return null;
        }

        if (hasController) {
            if (!isOn) {
                return 'ride.onlyController';
            }

            return info && !hasSignal ? 'ride.noSignal' : 'ride.withGps';
        }

        if (isOn && (!info || hasSignal)) {
            return 'ride.onlyGps';
        }

        return signal === 'off' ? 'ride.nothing' : `ride.nothing.${signal}`;
    }

    private _show(
        state: RideState,
        controller: ControllerState,
        signal: GpsSignal
    ) {
        const { error, info, phase } = state;
        const hint = this._hint(state, controller, signal);
        this.error = error ?? '';
        this.phase = phase;
        this.hint = hint ? this.text(hint) : '';
        this.isNotice = !!hint && /^ride\.(lost|nothing)/.test(hint);

        if (phase !== 'recording' && this.isAsking) {
            // It ended because of a problem.
            this._endQuestion();
        }

        if (info) {
            const unit = units[this._preferenceService.speedUnit()].distance;
            this.numbers = [
                { id: 'time', value: passedTime(steadyNow() - info.started) },
                {
                    id: 'distance',
                    value:
                        info.distance === null
                            ? '-'
                            : inUnit(info.distance, unit, 1),
                },
                {
                    id: 'energy',
                    value:
                        info.positive === null
                            ? '-'
                            : withUnit(showDecimal(info.positive, 0), 'Wh'),
                },
            ];
        }
    }
}
