import { longTime } from './i18n/format';
import { BaseComponent } from './shared/base-component';
import {
    Chart,
    chartRange,
    DRAW_INTERVAL_MS,
    drawChart,
    drawInterval,
    isNewExtreme,
} from './controller/chart';
import { Component, css, di, html } from 'fudgel';
import { ControllerService } from './services/controller.service';
import { duration } from './controller/time-text';
import { HistoryService } from './services/history.service';
import { Metric, metrics, Sample } from './controller/history';
import { PreferenceService } from './services/preference.service';
import {
    metricText,
    showAxes,
    showFaults,
    showFlags,
    ShownFault,
    ShownStatistics,
    showStatistics,
} from './controller/show';
import { findZones } from './controller/zones';
import { SettingsService } from './services/settings.service';
import { steadyNow } from './controller/clock';

interface Card {
    chart: Chart | null;
    floating: string;
    format: (value: number) => string;
    id: string;
    label: string;
    last: string;
    lowest: boolean;
    statistics: ShownStatistics[];
}

const RANGES = ['1', '5', '30', '0'];

@Component('controller-dashboard', {
    style: css`
        :host {
            display: block;
        }

        .bar {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 0.5rem;
        }

        .flag {
            border: 1px solid;
            border-radius: 1em;
            padding: 0 0.75em;
        }

        .stale {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            margin: 0 0 0.5rem;
            padding: 0.25rem 0.5rem;
        }

        .faults {
            border: 2px solid var(--danger);
            border-radius: var(--radius);
            margin-bottom: 0.75rem;
            padding: 0.5rem;
        }

        .danger-note {
            background-color: var(--danger-bg);
            border-inline-start: 6px solid var(--danger);
            margin: 0.5rem 0;
            padding: 0.25rem 0.5rem;
        }

        h2 {
            font-size: 1.1em;
            margin: 0;
        }

        .fault {
            border-bottom: var(--table-border);
            margin-bottom: 0.5rem;
            padding-bottom: 0.5rem;
        }

        .cards {
            display: grid;
            gap: 0.75rem;
            grid-template-columns: repeat(
                auto-fill,
                minmax(min(20rem, 100%), 1fr)
            );
        }

        .card {
            background-color: var(--surface);
            border: var(--table-border);
            border-radius: var(--radius);
            min-width: 0;
            padding: 0.5rem;
        }

        .numbers {
            align-items: baseline;
            display: flex;
            flex-wrap: wrap;
            gap: 0 1rem;
        }

        .last {
            font-family: var(--mono);
            font-size: 2em;
            font-variant-numeric: tabular-nums;
            font-weight: bold;
            line-height: 1.2;
        }

        /* Old data must not look like it is from now. */
        .old .last,
        .old .flag {
            color: var(--muted);
            font-weight: normal;
        }

        table {
            border-collapse: collapse;
            font-variant-numeric: tabular-nums;
            margin-bottom: 0.25rem;
            width: 100%;
        }

        th {
            font-weight: normal;
            text-align: start;
        }

        thead th {
            color: var(--muted);
        }

        td,
        th {
            padding: 0;
        }

        th + th,
        th + td,
        td + td {
            padding-inline-start: 0.4rem;
        }

        /* Large text on a small phone. */
        .statistics {
            overflow-x: auto;
        }

        /*
         * From right to left, the start of the last number is what would be
         * cut, and "-2720 RPM" would look like "720 RPM".
         */
        .statistics table {
            font-size: min(1em, 6vw);
        }

        td {
            font-weight: bold;
            /* Only between a number and its unit, never inside of a number */
            overflow-wrap: normal;
        }

        .axes {
            align-items: center;
            display: inline-flex;
            gap: 0.5rem;
            min-height: 44px;
        }

        .axes input {
            height: 1.4rem;
            width: 1.4rem;
        }
    `,
    template: html`
        <div *if="hasData" class="{{live ? '' : 'old'}}">
            <p *if="!live" class="stale" role="status">{{lastData}}</p>
            <div class="bar">
                <span *for="flag of flags" class="flag">{{flag}}</span>
                <span *if="!faults.length"
                    >{{text(live ? 'faults.none' : 'faults.noneThen')}}</span
                >
            </div>
            <section *if="faults.length" class="faults">
                <h2>{{text('faults.title')}}</h2>
                <p *if="wiring" class="danger-note">
                    {{text('safety.highVoltage')}}
                </p>
                <div *for="fault of faults track fault.bit" class="fault">
                    <b>{{fault.active ? '⚠ ' : ''}}{{fault.name}}</b>
                    <div>{{fault.time}}</div>
                    <div>{{fault.help}}</div>
                    <div *if="fault.warning">⚠ {{fault.warning}}</div>
                </div>
                <confirm-button
                    label="faults.clear"
                    question="faults.clearQuestion"
                    action="faults.clear"
                    @confirm="clearFaults()"
                ></confirm-button>
            </section>
        </div>
        <controller-empty *if="!hasData"></controller-empty>
        <div class="bar">
            <button *if="running" @click="pause()">
                {{text('dashboard.pause')}}
            </button>
            <button *if="paused" class="primary" @click="start()">
                {{text('dashboard.start')}}
            </button>
            <choice-buttons
                *if="hasData"
                label="{{text('dashboard.range')}}"
                .choices="ranges"
                .selected="range"
                @choose="selectRange($event.detail)"
            ></choice-buttons>
        </div>
        <div *if="hasData" class="{{live ? '' : 'old'}}">
            <div class="cards">
                <section *for="card of cards track card.id" class="card">
                    <h2>{{card.label}}</h2>
                    <div class="numbers">
                        <span class="last">{{card.last}}</span>
                        <span
                            >{{text('dashboard.floating')}}
                            <b>{{card.floating}}</b></span
                        >
                    </div>
                    <div class="statistics">
                        <table>
                            <thead>
                                <tr>
                                    <th>{{text('dashboard.period')}}</th>
                                    <th>{{text('dashboard.highest')}}</th>
                                    <th *if="card.lowest">
                                        {{text('dashboard.lowest')}}
                                    </th>
                                    <th>{{text('dashboard.average')}}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr *for="row of card.statistics">
                                    <th scope="row">{{row.label}}</th>
                                    <td>{{row.highest}}</td>
                                    <td *if="card.lowest">{{row.lowest}}</td>
                                    <td>{{row.average}}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <history-chart
                        .chart="card.chart"
                        .format="card.format"
                        .last="card.last"
                        .label="card.label"
                        .from-text="fromText"
                        .to-text="toText"
                    ></history-chart>
                </section>
            </div>
            <label class="axes"
                ><input
                    type="checkbox"
                    .checked="showAxes"
                    @change="toggleAxes()"
                />{{text('dashboard.axes')}}</label
            >
            <div *if="showAxes" class="bar">
                <span *for="axis of axes"
                    >{{axis.label}}: <b>{{axis.value}}</b></span
                >
            </div>
            <more-help .help="graphHelp"></more-help>
        </div>
    `,
})
export class ControllerDashboardComponent extends BaseComponent {
    axes: { label: string; value: string }[] = [];
    cards: Card[] = [];
    faults: ShownFault[] = [];
    flags: string[] = [];
    fromText = '';
    graphHelp = '';
    hasData = false;
    lastData = '';
    // The numbers are from now.
    live = false;
    paused = false;
    range = RANGES[1];
    ranges = RANGES.map((id) => ({
        id,
        label: +id
            ? this.text('time.minutes', { count: id })
            : this.text('dashboard.all'),
    }));
    running = false;
    showAxes = false;
    toText = '';
    // A fault in the list is about wires, plugs or the relay.
    wiring = false;
    private readonly _controllerService = di(ControllerService);
    private readonly _historyService = di(HistoryService);
    private readonly _formats = new Map(
        metrics.map((metric) => [
            metric.id,
            metricText(metric, di(PreferenceService).temperatureUnit()),
        ])
    );
    private _lastDraw = 0;

    constructor() {
        super();
        this.showAxes = this._controllerService.showAxes;
        // The history service listens first, so it already has this data.
        this._watch(this._controllerService.status(), ({ state }) => {
            this.running = state === 'live';
            this.paused = state === 'paused';
            this._redraw();
        });
        this._watch(this._controllerService.live(), () => {
            // The first data after a while also changes the time of the graphs.
            if (this.live) {
                this._show();
            } else {
                this._redraw();
            }
        });
    }

    clearFaults() {
        this._historyService.clearFaults();
        this._redraw();
    }

    pause() {
        this._controllerService.pause();
    }

    selectRange(range: string) {
        this.range = range;
        this._redraw();
    }

    start() {
        this._controllerService.startLive();
    }

    toggleAxes() {
        this.showAxes = !this.showAxes;
        this._controllerService.showAxes = this.showAxes;
    }

    private _hasNewExtreme() {
        return this._shownMetrics().some((metric) => {
            const current = this._historyService.history.current(metric);
            const chart = this._findCard(metric)?.chart;

            return !!current && !!chart && isNewExtreme(chart, current.last);
        });
    }

    private _findCard(metric: Metric) {
        return this.cards.find((x) => x.id === metric.id);
    }

    private _shownMetrics() {
        const { history } = this._historyService;

        return metrics.filter((x) => !x.optional || history.statistics(x));
    }

    // Also the graphs, which are not always drawn otherwise
    private _redraw() {
        this._lastDraw = 0;
        this._show();
    }

    private _show() {
        const { faults, history, latest } = this._historyService;
        this.live = this._historyService.isLive();

        if (latest) {
            this.axes = showAxes(history.samples, this._text);
            this.faults = showFaults(faults.records(), this._text);
            this.wiring = this.faults.some((fault) => fault.warning);
            this.flags = showFlags(latest, this._text);
            this.lastData = this.text('dashboard.lastData', {
                time: longTime(latest.time),
            });
            this._showCards(history.samples);
        }

        this.hasData = !!latest;
    }

    private _showCards(samples: Sample[]) {
        const { history } = this._historyService;
        const range = chartRange(samples, +this.range);
        // The graphs and long statistics are more work than the numbers.
        const age = steadyNow() - this._lastDraw;
        const draw =
            age >= drawInterval(range) ||
            (age >= DRAW_INTERVAL_MS && this._hasNewExtreme());

        if (draw) {
            this._lastDraw = steadyNow();
            this.fromText = this.text('dashboard.ago', {
                time: duration(range.to - range.from, this._text),
            });
            // The last data is old when it's paused or disconnected.
            this.toText = this.live
                ? this.text('dashboard.now')
                : longTime(range.to);
        }

        const shown = this._shownMetrics();
        this.graphHelp = [
            'dashboard.legend',
            'dashboard.historyNote',
            ...(shown.some((x) => x.id === 'batteryLevel')
                ? ['dashboard.batteryLevelNote']
                : []),
        ]
            .map((id) => this.text(id))
            .join(' ');
        this.cards = shown.map((metric) => {
            // An old battery level would look like the one of now.
            const isGone =
                metric.optional &&
                metric.value(samples[samples.length - 1]) === null;
            const current = isGone ? null : history.current(metric);
            const format = this._formats.get(metric.id)!;
            const card = this._findCard(metric);

            return {
                ...(draw || !card
                    ? this._drawCard(metric, samples, range, format)
                    : card),
                floating: current ? format(current.floating) : '-',
                last: current ? format(current.last) : '-',
            };
        });
    }

    private _drawCard(
        metric: Metric,
        samples: Sample[],
        { from, to }: { from: number; to: number },
        format: Card['format']
    ) {
        const { controller, last } = di(SettingsService).snapshot();
        // What the controller really has, without changes that are only in the app
        const settings = (controller ?? last)?.original;

        return {
            chart: drawChart(samples, metric, from, to, {
                zones: findZones(metric.id, settings),
            }),
            format,
            id: metric.id,
            label: this.text(`metric.${metric.id}`),
            lowest: !!metric.lowest,
            statistics: showStatistics(
                this._historyService.history,
                metric,
                +this.range,
                from,
                format,
                this._text
            ),
        };
    }
}
