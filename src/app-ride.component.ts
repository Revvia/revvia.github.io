import { BaseComponent } from './shared/base-component';
import { Component, ControllerMetadata, css, di, html, metadata } from 'fudgel';
import { RideService } from './services/ride.service';

const TABS = ['speedometer', 'rides'];
// Remembered when going to another page and back
let lastTab = TABS[0];

// The speedometer and the saved rides. RideService records, so that it continues
// on other pages.
@Component('app-ride', {
    style: css`
        :host {
            display: block;
        }

        .body {
            overflow-wrap: anywhere;
            padding: 0.5rem;
        }
    `,
    template: html`
        <h1 class="visually-hidden">{{text('ride.page')}}</h1>
        <page-notices page="ride"></page-notices>
        <tab-bar
            label="ride.page"
            .tabs="tabs"
            .selected="tab"
            @choose="select($event.detail)"
        ></tab-bar>
        <div
            id="tab-panel"
            class="body"
            role="tabpanel"
            aria-labelledby="tab-{{tab}}"
        >
            <ride-speedometer
                *if="tab === 'speedometer'"
                @show="show($event.detail)"
            ></ride-speedometer>
            <ride-list
                *if="tab === 'rides' && !ride"
                .from="from"
                @show="show($event.detail)"
            ></ride-list>
            <ride-view
                *if="tab === 'rides' && ride && !other"
                .ride="ride"
                @back="back()"
                @compare="compare($event.detail)"
            ></ride-view>
            <ride-compare
                *if="tab === 'rides' && ride && other"
                .rides="rides"
                @back="compare(0)"
            ></ride-compare>
        </div>
    `,
})
export class AppRideComponent extends BaseComponent {
    // The ride that was shown before the list, to give the focus back
    from = 0;
    // To compare with. 0 for none.
    other = 0;
    // The one that is shown. 0 for the list.
    ride = 0;
    rides: number[] = [];
    tab = lastTab;
    tabs = TABS;
    [metadata]!: ControllerMetadata;

    constructor() {
        super();
        this._watch(di(RideService).controlsWanted, () => this.select(TABS[0]));
    }

    back() {
        this.from = this.ride;
        this.ride = 0;
        this._scrollUp();
    }

    compare(other: number) {
        // The comparison is still there, and would look for a ride 0.
        if (other) {
            this.rides = [this.ride, other];
        }

        this.other = other;
        this._scrollUp();
    }

    select(id: string) {
        lastTab = id;
        this.from = 0;
        this.other = 0;
        this.ride = 0;
        this.tab = id;
        this._scrollUp();
    }

    show(ride: number) {
        this.select('rides');
        this.ride = ride;
    }

    // See app-root.
    private _scrollUp() {
        this[metadata]?.host.parentElement?.scrollTo(0, 0);
    }
}
