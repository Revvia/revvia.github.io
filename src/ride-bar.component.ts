import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { passedTime } from './controller/time-text';
import { RideService } from './services/ride.service';
import { steadyNow } from './controller/clock';

const RIDE_PATH = '/ride';

// Below the other pages while a ride is recorded, or when that ended because of a
// problem. The page itself says more.
@Component('ride-bar', {
    style: css`
        :host {
            display: block;
            flex: none;
        }

        a {
            align-items: center;
            background-color: var(--info-bg);
            border-top: 2px solid var(--link-color);
            color: var(--fg-color);
            display: flex;
            flex-wrap: wrap;
            font-weight: bold;
            gap: 0 0.5rem;
            min-height: 44px;
            padding: 0 0.5rem;
        }

        .problem {
            background-color: var(--warning-bg);
            border-top-color: var(--warning);
        }

        .dot {
            color: var(--danger);
        }

        .show {
            text-decoration: underline;
        }
    `,
    template: html`
        <a *if="label" class="{{isProblem ? 'problem' : ''}}" href="/ride"
            ><span
                ><span class="dot" aria-hidden="true"
                    >{{isProblem ? '⚠' : '●'}}</span
                >
                {{label}}</span
            ><span *if="time">{{time}}</span
            ><span class="show">{{text('capture.bar.show')}}</span></a
        >
    `,
})
export class RideBarComponent extends BaseComponent {
    isProblem = false;
    // Empty when there is no bar
    label = '';
    time = '';
    private readonly _rideService = di(RideService);

    constructor() {
        super();
        this._watch(this._rideService.state(), () => this._show());
        document.body.addEventListener('routeChange', this._show);
    }

    override onDestroy() {
        super.onDestroy();
        document.body.removeEventListener('routeChange', this._show);
    }

    private readonly _show = () => {
        const { error, info } = this._rideService.snapshot();
        const isElsewhere = location.pathname !== RIDE_PATH;
        this.isProblem = !!error;
        this.time = info ? passedTime(steadyNow() - info.started) : '';
        this.label = '';

        if (isElsewhere && error) {
            this.label = this.text('ride.bar.problem');
        } else if (isElsewhere && info) {
            this.label = this.text('ride.bar');
        }
    };
}
