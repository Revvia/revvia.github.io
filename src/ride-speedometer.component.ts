import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { ControllerService } from './services/controller.service';
import { focusHeading } from './shared/focus-heading';
import { GpsService, GpsSignal, GpsState } from './services/gps.service';
import { HistoryService } from './services/history.service';
import { inUnit, units } from './ride/units';
import { metrics } from './controller/history';
import { metricText } from './controller/show';
import { PreferenceService } from './services/preference.service';
import { showDecimal } from './i18n/format';
import { WakeLockService } from './services/wake-lock.service';

const USER = 'speedometer';
const CONTROLLER_VALUES = ['rpm', 'power', 'controllerTemp', 'motorTemp'];

// The speed that the GPS measures. It is never calculated from the RPM, so it can
// be used to check the display of the vehicle.
@Component('ride-speedometer', {
    style: css`
        :host {
            container-type: inline-size;
            display: block;
            margin: 0 auto;
            max-width: 60rem;
        }

        h2 {
            font-size: 1.2em;
            margin: 0.5rem 0 0.25rem;
        }

        .dial {
            text-align: center;
        }

        /* Three digits fit next to each other, also in the largest text. The
           height is the one of the page, without the bars below it. */
        .speed {
            font-size: min(50cqw, 42cqh);
            font-variant-numeric: tabular-nums;
            font-weight: bold;
            line-height: 1;
        }

        .below {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0 0.5rem;
            justify-content: center;
        }

        .unit {
            font-size: min(12cqw, 2.5rem);
            font-weight: bold;
            line-height: 1.1;
        }

        .signal {
            border-radius: 1em;
            margin: 0.25rem 0;
            padding: 0 0.75em;
        }

        .weak {
            background-color: var(--warning-bg);
        }

        .none {
            background-color: var(--danger-bg);
            /* Long words still fit with large text. */
            font-size: min(1.3em, 6.5vw);
            font-weight: bold;
        }

        .numbers {
            display: grid;
            gap: 0.25rem 0.75rem;
            grid-template-columns: repeat(auto-fit, minmax(7.5rem, 1fr));
            margin: 0.5rem 0;
        }

        dt {
            color: var(--muted);
        }

        dd {
            font-size: 1.6em;
            font-variant-numeric: tabular-nums;
            font-weight: bold;
            line-height: 1.2;
            margin: 0;
        }

        p {
            margin: 0.5rem 0;
        }

        /* A phone on its side */
        @media (max-height: 500px) and (min-width: 600px) {
            .screen {
                display: grid;
                gap: 0 1rem;
                grid-template-columns: 1.2fr 1fr;
            }

            /* With the unit below the digits. If that leaves too little, then only
               the digits fit below the tabs. */
            .speed {
                font-size: min(
                    26cqw,
                    max(100cqh - 8.5rem, min(100cqh - 82px, 3rem))
                );
            }
        }
    `,
    template: html`
        <div *if="signal === 'off'">
            <h2>{{text('gps.title')}}</h2>
            <i18n-html id="gps.explainHtml"></i18n-html>
            <p>
                <button class="primary" @click="turnOn()">
                    {{text('gps.turnOn')}}
                </button>
            </p>
        </div>
        <div class="visually-hidden" role="status">{{announcement}}</div>
        <div class="screen">
            <div *if="signal !== 'off'" class="dial">
                <div *if="hasDial" class="speed">{{speed}}</div>
                <div class="below">
                    <div *if="hasDial" class="unit">{{unit}}</div>
                    <div class="signal {{signalClass}}">
                        <span>{{signalText}}</span>
                        <span *if="accuracy">({{accuracy}})</span>
                    </div>
                </div>
                <p *if="derived">{{text('gps.derived')}}</p>
                <button *if="signal === 'denied'" @click="turnOn()">
                    {{text('gps.retry')}}
                </button>
            </div>
            <div>
                <dl *if="numbers.length" class="numbers">
                    <div *for="number of numbers track number.id">
                        <dt>{{number.label}}</dt>
                        <dd>{{number.value}}</dd>
                    </div>
                </dl>
                <ride-controls></ride-controls>
            </div>
        </div>
        <p>⚠ {{text('gps.notice')}}</p>
        <p class="note">{{text('gps.units')}}</p>
        <button
            *if="signal !== 'off' && signal !== 'unsupported'"
            @click="turnOff()"
        >
            {{text('gps.turnOff')}}
        </button>
    `,
})
export class RideSpeedometerComponent extends BaseComponent {
    accuracy = '';
    // For screen readers. Not each time that the signal is a bit weaker.
    announcement = '';
    // The speed is calculated from positions.
    derived = false;
    // There is a place for the speed, also when it isn't known.
    hasDial = false;
    // From the controller, if it is connected
    numbers: { id: string; label: string; value: string }[] = [];
    signal: GpsSignal = 'off';
    signalClass = '';
    signalText = '';
    speed = '';
    unit: string;
    private readonly _controllerService = di(ControllerService);
    private readonly _gpsService = di(GpsService);
    private readonly _historyService = di(HistoryService);
    private _isAwake = false;
    private readonly _preferenceService = di(PreferenceService);
    private readonly _units = units[this._preferenceService.speedUnit()];
    private readonly _wakeLockService = di(WakeLockService);

    constructor() {
        super();
        this.unit = this._units.speed.unit;
        this._gpsService.use(USER);
        this._watch(this._gpsService.state(), (state) => this._show(state));
        this._watch(this._controllerService.live(), () => this._showNumbers());
        this._watch(this._controllerService.status(), () =>
            this._showNumbers()
        );
    }

    override onDestroy() {
        super.onDestroy();
        this._gpsService.release(USER);
        this._keepAwake(false);
    }

    turnOff() {
        this._gpsService.setEnabled(false);
        // The button is gone.
        focusHeading();
    }

    turnOn() {
        this._gpsService.setEnabled(true);
        focusHeading();
    }

    private _keepAwake(isAwake: boolean) {
        if (isAwake !== this._isAwake) {
            this._isAwake = isAwake;

            if (isAwake) {
                this._wakeLockService.request(USER);
            } else {
                this._wakeLockService.release(USER);
            }
        }
    }

    private _show({ fix, signal, speed }: GpsState) {
        const isKnown = signal === 'good' || signal === 'weak';
        this.signal = signal;
        this.hasDial =
            isKnown || ['checking', 'lost', 'waiting'].includes(signal);
        this._keepAwake(this.hasDial);
        this.speed =
            speed === null
                ? '–'
                : showDecimal(speed * this._units.speed.factor, 0);
        this.accuracy =
            isKnown && fix
                ? this.text('gps.accuracy', {
                      accuracy: inUnit(fix.accuracy, this._units.height),
                  })
                : '';
        this.derived = isKnown && speed !== null && !!fix?.derived;
        this.announcement = this.text(
            `gps.signal.${isKnown ? 'good' : signal}`
        );
        this.signalClass = isKnown ? (signal === 'weak' ? 'weak' : '') : 'none';
        this.signalText =
            this.text(`gps.signal.${signal}`) +
            (isKnown && speed === null
                ? `. ${this.text('gps.unknownSpeed')}`
                : '');
    }

    private _showNumbers() {
        const temperatureUnit = this._preferenceService.temperatureUnit();
        const { history } = this._historyService;
        this.numbers = this._historyService.isLive()
            ? metrics
                  .filter((x) => CONTROLLER_VALUES.includes(x.id))
                  .map((metric) => {
                      const last = history.current(metric)?.last;

                      return {
                          id: metric.id,
                          label: this.text(`metric.${metric.id}`),
                          value:
                              last === undefined
                                  ? '-'
                                  : metricText(metric, temperatureUnit)(last),
                      };
                  })
            : [];
    }
}
