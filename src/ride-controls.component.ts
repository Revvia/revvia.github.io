import { BaseComponent } from './shared/base-component';
import { combineLatest } from 'rxjs';
import { Component, css, di, emit, html } from 'fudgel';
import { ControllerService, isConnected } from './services/controller.service';
import { GpsService } from './services/gps.service';
import { inUnit, units } from './ride/units';
import { passedTime } from './controller/time-text';
import { PreferenceService } from './services/preference.service';
import { RideService, RideState } from './services/ride.service';
import { steadyNow } from './controller/clock';

// Starts and stops a ride, and says how it goes. Sends a "stopped" event with the
// ID of the ride.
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
            border-left: 6px solid var(--warning);
            padding: 0.25rem 0.5rem;
        }

        .error {
            background-color: var(--danger-bg);
            border-left-color: var(--danger);
        }
    `,
    template: html`
        <div *if="error" class="notice error">
            <span role="alert">{{error}}</span>
            <div>
                <button @click="clearError()">{{text('action.close')}}</button>
            </div>
        </div>
        <button *if="phase === 'idle'" class="primary main" @click="start()">
            {{text('ride.start')}}
        </button>
        <button *if="phase === 'recording'" class="main" @click="stop()">
            ● {{text('ride.stop')}}
        </button>
        <p *if="phase === 'stopping'" role="status">
            {{text('ride.stopping')}}
        </p>
        <dl *if="phase === 'recording'" class="numbers">
            <div *for="number of numbers track number.id">
                <dt>{{text('ride.' + number.id)}}</dt>
                <dd>{{number.value}}</dd>
            </div>
        </dl>
        <p role="status">{{result}}</p>
        <p *if="hint" class="{{isMissing ? 'notice' : ''}}">{{hint}}</p>
        <p *if="phase === 'recording'">{{text('ride.keepOpen')}}</p>
    `,
})
export class RideControlsComponent extends BaseComponent {
    error = '';
    hint = '';
    // Neither the controller nor the GPS has data.
    isMissing = false;
    numbers: { id: string; value: string }[] = [];
    phase: RideState['phase'] = 'idle';
    result = '';
    private readonly _preferenceService = di(PreferenceService);
    private readonly _rideService = di(RideService);

    constructor() {
        super();
        this._watch(
            combineLatest([
                this._rideService.state(),
                di(ControllerService).status(),
                di(GpsService).state(),
            ]),
            ([state, { state: connection }, { signal }]) =>
                this._show(
                    state,
                    isConnected(connection),
                    !['off', 'denied', 'unsupported'].includes(signal)
                )
        );
    }

    clearError() {
        this._rideService.clearError();
    }

    start() {
        this.result = '';
        this._rideService.start();
    }

    async stop() {
        const id = await this._rideService.stop();

        if (id === null) {
            this.result = this.text('ride.empty');
        } else {
            emit(this as any, 'stopped', id);
        }
    }

    private _show(
        { error, info, phase }: RideState,
        hasController: boolean,
        hasGps: boolean
    ) {
        this.error = error ?? '';
        this.phase = phase;
        this.isMissing = !hasController && !hasGps;
        this.hint = '';

        if (this.isMissing) {
            this.hint = this.text('ride.nothing');
        } else if (!hasController) {
            this.hint = this.text('ride.onlyGps');
        } else if (!hasGps) {
            this.hint = this.text('ride.onlyController');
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
                            : `${info.positive.toFixed(0)} Wh`,
                },
            ];
        }
    }
}
