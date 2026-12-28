import { analyzeRide } from './ride/analysis';
import { BaseComponent } from './shared/base-component';
import type { Chart } from './controller/chart';
import {
    ChartAxis,
    commonRange,
    drawRide,
    pointPlace,
    RideFormat,
    lacksData,
    rideHelp,
    rideLength,
    rideNumbers,
    rideTitle,
    rideWarnings,
} from './ride/show-ride';
import { Component, css, di, emit, html } from 'fudgel';
import { inUnit, units } from './ride/units';
import { passedTime } from './controller/time-text';
import { PreferenceService } from './services/preference.service';
import { Ride, rideSettings } from './ride/ride';
import { RideService } from './services/ride.service';
import { showChanges, ShownChanges } from './controller/show-fields';

interface ComparedChart {
    charts: { chart: Chart | null; id: string; label: string; last: string }[];
    format: (value: number) => string;
    id: string;
    label: string;
}

// Two rides next to each other, the older one first. Sends a "back" event.
@Component('ride-compare', {
    prop: ['rides'],
    style: css`
        :host {
            display: block;
        }

        h2 {
            font-size: 1.3em;
            margin: 0.75rem 0 0.25rem;
        }

        h3 {
            font-size: 1.1em;
            margin: 1.25rem 0 0.25rem;
        }

        p {
            margin: 0.25rem 0 0.5rem;
        }

        .text {
            max-width: 45rem;
        }

        .notice {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            padding: 0.25rem 0.5rem;
        }

        .error {
            background-color: var(--danger-bg);
            border-inline-start-color: var(--danger);
        }

        /* Large text on a small phone scrolls instead of cutting words. */
        .table {
            overflow-wrap: normal;
            overflow-x: auto;
        }

        table {
            border-collapse: collapse;
            font-variant-numeric: tabular-nums;
            max-width: 45rem;
            width: 100%;
        }

        td,
        th {
            border-bottom: var(--table-border);
            padding: 0.25rem 0.4rem 0.25rem 0;
            text-align: start;
            vertical-align: top;
        }

        tbody th {
            font-weight: normal;
        }

        td {
            font-weight: bold;
        }

        .pair {
            display: grid;
            gap: 0.25rem 0.75rem;
            grid-template-columns: repeat(
                auto-fit,
                minmax(min(20rem, 100%), 1fr)
            );
        }
    `,
    template: html`
        <button @click="back()">{{text('ride.compareBack')}}</button>
        <p *if="error" class="notice error" role="alert">{{error}}</p>
        <p *if="!titles.length && !error" role="status">
            {{text('ride.loading')}}
        </p>
        <div *if="titles.length">
            <h2 #ref="heading" tabindex="-1">{{text('ride.compareTitle')}}</h2>
            <div *for="title of titles track title.id" class="text">
                <b>{{title.label}}:</b> {{title.text}}
                <p
                    *for="warning of title.warnings track warning"
                    class="notice"
                >
                    ⚠ {{title.label}}: {{warning}}
                </p>
            </div>
            <more-help .help="compareHelp"></more-help>
            <h3>{{text('ride.settings')}}</h3>
            <p *if="settingsText">{{settingsText}}</p>
            <div *if="changes.length" class="table">
                <table>
                    <thead>
                        <tr>
                            <th>{{text('ride.value')}}</th>
                            <th>{{text('ride.first')}}</th>
                            <th>{{text('ride.second')}}</th>
                        </tr>
                    </thead>
                    <tbody *for="tab of changes track tab.id">
                        <tr *for="row of tab.rows track row.id">
                            <th scope="row">{{row.label}}</th>
                            <td>{{row.from}}</td>
                            <td>{{row.to}}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <section *for="group of groups track group.id">
                <h3>{{group.label}}</h3>
                <div class="table">
                    <table>
                        <thead>
                            <tr>
                                <th>{{text('ride.value')}}</th>
                                <th>{{text('ride.first')}}</th>
                                <th>{{text('ride.second')}}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr *for="row of group.rows track row.id">
                                <th scope="row">{{row.label}}</th>
                                <td>{{row.first}}</td>
                                <td>{{row.second}}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p *if="group.lacksData" class="text">{{group.help}}</p>
                <more-help
                    *if="group.help && !group.lacksData"
                    .help="group.help"
                ></more-help>
            </section>
            <h3>{{text('ride.charts')}}</h3>
            <choice-buttons
                *if="axes.length > 1"
                label="{{text('ride.axis')}}"
                .choices="axes"
                .selected="axis"
                @choose="chooseAxis($event.detail)"
            ></choice-buttons>
            <section *for="card of charts track card.id">
                <h3>{{card.label}}</h3>
                <div class="pair">
                    <div *for="part of card.charts track part.id">
                        <b>{{part.label}}</b>
                        <history-chart
                            .format="card.format"
                            .last="part.last"
                            .label="part.label + ', ' + card.label"
                            .from-text="fromText"
                            .to-text="toText"
                            .where="wheres[part.id]"
                            .chart="part.chart"
                        ></history-chart>
                    </div>
                </div>
            </section>
            <more-help .help="text('dashboard.legend')"></more-help>
        </div>
    `,
})
export class RideCompareComponent extends BaseComponent {
    axes: { id: string; label: string }[] = [];
    axis: ChartAxis = 'time';
    changes: ShownChanges[] = [];
    readonly compareHelp = `${this.text('ride.compareFair')} ${this.text('ride.compareMissing')}`;
    charts: ComparedChart[] = [];
    error = '';
    fromText = '';
    groups: {
        help: string;
        id: string;
        label: string;
        lacksData: boolean;
        rows: { first: string; id: string; label: string; second: string }[];
    }[] = [];
    // Set by the template
    heading?: HTMLElement;
    // Their IDs
    rides: number[] = [];
    settingsText = '';
    titles: {
        id: string;
        label: string;
        text: string;
        warnings: string[];
    }[] = [];
    toText = '';
    wheres: Record<string, ReturnType<typeof pointPlace>> = {};
    private _data: { analysis: ReturnType<typeof analyzeRide>; ride: Ride }[] =
        [];
    private readonly _format: RideFormat;
    private readonly _names = [
        this.text('ride.first'),
        this.text('ride.second'),
    ];
    private readonly _rideService = di(RideService);

    constructor() {
        super();
        const preferences = di(PreferenceService);
        this._format = {
            speedUnit: preferences.speedUnit(),
            temperatureUnit: preferences.temperatureUnit(),
            text: this._text,
        };
        this._watch(this._rideService.state(), ({ error }) => {
            this.error = error ?? '';
        });
    }

    onChange(name: string) {
        if (name === 'rides' && this.rides.length) {
            this._load();
        }
    }

    back() {
        this._rideService.clearError();
        emit(this as any, 'back');
    }

    chooseAxis(axis: ChartAxis) {
        this.axis = axis;
        this._draw();
    }

    private _draw() {
        const { axis } = this;
        const { distance } = units[this._format.speedUnit];
        const draw = (range?: ReturnType<typeof commonRange>) =>
            this._data.map(({ analysis, ride }) =>
                drawRide(ride, analysis, axis, this._format, range)
            );
        const range = commonRange(
            draw(),
            this._data.map((x) => rideLength(x.ride, x.analysis, axis))
        );
        const both = draw(range);
        this.fromText = axis === 'time' ? passedTime(0) : inUnit(0, distance);
        this.toText =
            axis === 'time'
                ? passedTime(range.length)
                : inUnit(range.length, distance, 1);
        this.wheres = Object.fromEntries(
            this._data.map(({ ride }, i) => [
                i,
                pointPlace(ride, axis, range.length, this._format),
            ])
        );
        this.charts = both[0].flatMap((first) => {
            const second = both[1].find((x) => x.id === first.id);

            // One alone can't be compared.
            return second
                ? [
                      {
                          charts: [first, second].map(({ chart, last }, i) => ({
                              chart,
                              id: `${i}`,
                              label: this._names[i],
                              last,
                          })),
                          format: first.format,
                          id: first.id,
                          label: first.label,
                      },
                  ]
                : [];
        });
    }

    private async _load() {
        const loaded: Ride[] = [];

        for (const id of this.rides) {
            const ride = await this._rideService.load(id);

            if (!ride) {
                return;
            }

            loaded.push(ride);
        }

        loaded.sort((a, b) => a.info.started - b.info.started);
        this._data = loaded.map((ride) => ({
            analysis: analyzeRide(ride),
            ride,
        }));
        this.axes = (['time', 'distance'] as const)
            .filter((axis) =>
                this._data.every(
                    (x) => rideLength(x.ride, x.analysis, axis) > 0
                )
            )
            .map((id) => ({ id, label: this.text(`ride.axis.${id}`) }));
        this._showNumbers();
        this._showSettings();
        this._draw();
        this.titles = this._data.map(({ analysis, ride }, i) => ({
            id: `${i}`,
            label: this._names[i],
            text: [rideTitle(ride.info, this._text), ride.info.note]
                .filter(Boolean)
                .join(', '),
            warnings: rideWarnings(ride, analysis, this._text),
        }));
        // It isn't there yet.
        setTimeout(() => this.heading?.focus());
    }

    private _showNumbers() {
        const both = this._data.map(({ analysis, ride }) =>
            rideNumbers(ride, analysis, this._format)
        );
        const ids = [...new Set(both.flat().map((x) => x.id))];
        this.groups = ids.map((id) => {
            const groups = both.map((x) => x.find((group) => group.id === id));
            const all = groups.find((x) => x)!;

            return {
                help: rideHelp(
                    id,
                    this._data.map((x) => x.analysis),
                    this._format
                ),
                id,
                label: all.label,
                lacksData: lacksData(
                    id,
                    this._data.map((x) => x.analysis)
                ),
                rows: all.numbers.map((number) => {
                    const [first, second] = groups.map(
                        (x) =>
                            x?.numbers.find((y) => y.id === number.id)?.value ??
                            '-'
                    );

                    return {
                        first,
                        id: number.id,
                        label: number.label,
                        second,
                    };
                }),
            };
        });
    }

    // The settings at the start. A warning in the ride says when they changed.
    private _showSettings() {
        const [original, current] = this._data.map(
            ({ ride }) => [...rideSettings(ride.events).values()][0]
        );

        if (!original || !current) {
            this.settingsText = this.text('ride.settingsUnknown');

            return;
        }

        this.changes = showChanges(
            { current, entries: {}, original },
            this._format.temperatureUnit,
            this._text
        );
        this.settingsText = this.changes.length
            ? ''
            : this.text('ride.settingsSame');
    }
}
