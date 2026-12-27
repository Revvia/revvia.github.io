import { BaseComponent } from './shared/base-component';
import { combineLatest } from 'rxjs';
import { Component, css, di, html } from 'fudgel';
import { cutOffNews, RideService } from './services/ride.service';
import { passedTime } from './controller/time-text';
import { steadyNow } from './controller/clock';

// Below the page while a ride is recorded, or when that ended because of a
// problem. Not next to the controls, which say more.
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
        <a
            *if="label"
            class="{{isProblem ? 'problem' : ''}}"
            href="/ride"
            @click="show()"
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
        this._watch(
            combineLatest([
                this._rideService.state(),
                this._rideService.list(),
                this._rideService.controls,
            ]),
            ([{ error, info }, list, controls]) => {
                let id = '';

                if (error) {
                    id = 'ride.bar.problem';
                } else if (info) {
                    id = 'ride.bar';
                } else if (cutOffNews(list).length) {
                    id = 'ride.bar.cutOff';
                }

                this.isProblem = !!error || !info;
                this.time = info ? passedTime(steadyNow() - info.started) : '';
                this.label = id && !controls ? this.text(id) : '';
            }
        );
        // One can be left from before the page was closed or crashed.
        this._rideService.refresh();
    }

    // The link does nothing when another ride is shown on the same page.
    show() {
        this._rideService.controlsWanted.next();
    }
}
