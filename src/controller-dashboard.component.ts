import { Chart, drawChart } from './controller/chart';
import { Component, css, di, html } from 'fudgel';
import { ControllerService } from './services/controller.service';
import { downloadFile, fileTime } from './controller/download-file';
import { faultBits, flags } from './controller/faults';
import { HistoryService } from './services/history.service';
import { I18nService } from './i18n/i18n.service';
import { metrics, Sample } from './controller/history';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

interface Card {
    chart: Chart | null;
    decimals: number;
    id: string;
    label: string;
    last: string;
    statistics: { label: string; value: string }[];
    unit: string;
}

const AXES = [
    { id: 'qCurrent', unit: 'A' },
    { id: 'dCurrent', unit: 'A' },
    { id: 'qVoltage', unit: 'V' },
    { id: 'dVoltage', unit: 'V' },
] as const;
const RANGES = ['1', '5', '30', '0'];
const DRAW_INTERVAL = 1000;

@Component('controller-dashboard', {
    style: css`
        :host {
            display: block;
        }

        .bar {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0.5em;
            margin-bottom: 0.5em;
        }

        button {
            font-size: 1em;
            min-height: 2.5em;
            padding: 0.25em 0.75em;
        }

        .selected {
            font-weight: bold;
            outline: 3px solid var(--link-color);
        }

        label {
            align-items: center;
            display: inline-flex;
            gap: 0.25em;
            min-height: 2.5em;
        }

        .warning {
            background-color: #ff000040;
            padding: 0.5em;
        }

        .flag {
            border: 1px solid;
            border-radius: 1em;
            padding: 0 0.75em;
        }

        .fault {
            border: 2px solid #dc3c3d;
            font-weight: bold;
        }

        .cards {
            display: grid;
            gap: 0.75em;
            grid-template-columns: repeat(auto-fill, minmax(min(20em, 100%), 1fr));
        }

        .card {
            border: var(--table-border);
            border-radius: 0.5em;
            min-width: 0;
            padding: 0.5em;
        }

        .last {
            font-size: 2em;
            font-weight: bold;
            line-height: 1.2;
        }

        .statistics {
            display: flex;
            flex-wrap: wrap;
            gap: 0 1em;
            margin-bottom: 0.25em;
        }

        .statistic b {
            font-variant-numeric: tabular-nums;
        }

        .note {
            opacity: 0.75;
        }
    `,
    template: html`
        <div class="warning" role="alert" *if="silent">
            {{text('dashboard.silent')}}
        </div>
        <div class="bar">
            <button *if="connected && !live" .disabled="reading" @click="start()">
                {{text('dashboard.start')}}
            </button>
            <button *if="live" @click="pause()">
                {{text('dashboard.pause')}}
            </button>
            <button .disabled="!hasData" @click="saveHistory()">
                {{text('dashboard.csv')}}
            </button>
            <button .disabled="!hasData" @click="clear()">
                {{text(clearLabel)}}
            </button>
            <label
                ><input
                    type="checkbox"
                    .checked="showAxes"
                    @change="toggleAxes()"
                />{{text('dashboard.axes')}}</label
            >
        </div>
        <p *if="!hasData">{{text('dashboard.empty')}}</p>
        <div *if="hasData">
            <div class="bar">
                <span class="flag">{{gear}}</span>
                <span class="flag">{{status}}</span>
                <span *for="flag of activeFlags" class="flag">{{flag}}</span>
                <span *if="!faults.length">{{text('dashboard.noFaults')}}</span>
                <span *for="fault of faults" class="flag fault">⚠ {{fault}}</span>
            </div>
            <div class="bar" *if="showAxes">
                <span *for="axis of axes"
                    >{{axis.label}}: <b>{{axis.value}}</b></span
                >
            </div>
            <div class="bar">
                <button
                    *for="id of ranges"
                    class="{{id === range ? 'selected' : ''}}"
                    aria-pressed="{{id === range ? 'true' : 'false'}}"
                    @click="selectRange(id)"
                >
                    {{text('dashboard.range.' + id)}}
                </button>
            </div>
            <div class="cards">
                <div *for="card of cards" class="card">
                    <div>{{card.label}}</div>
                    <div class="last">{{card.last}} {{card.unit}}</div>
                    <div class="statistics">
                        <span *for="item of card.statistics" class="statistic"
                            >{{item.label}} <b>{{item.value}}</b></span
                        >
                    </div>
                    <history-chart
                        .chart="card.chart"
                        .decimals="card.decimals"
                        .unit="card.unit"
                        .label="card.label"
                        .from-text="fromText"
                        .to-text="toText"
                    ></history-chart>
                </div>
            </div>
            <p class="note">
                {{text('dashboard.legend')}} {{text('dashboard.historyNote')}}
            </p>
        </div>
    `,
})
export class ControllerDashboardComponent {
    activeFlags: string[] = [];
    axes: { label: string; value: string }[] = [];
    cards: Card[] = [];
    clearLabel = 'dashboard.clear';
    connected = false;
    faults: string[] = [];
    fromText = '';
    gear = '';
    hasData = false;
    live = false;
    range = RANGES[1];
    ranges = RANGES;
    reading = false;
    showAxes = false;
    silent = false;
    status = '';
    toText = '';
    private readonly _controllerService = di(ControllerService);
    private readonly _historyService = di(HistoryService);
    private readonly _i18nService = di(I18nService);
    private readonly _terminationSubject = new Subject<void>();
    private _lastDraw = 0;

    constructor() {
        this.showAxes = this._controllerService.showAxes;
        this._controllerService
            .status()
            .pipe(takeUntil(this._terminationSubject))
            .subscribe(({ connected, live, liveSilent, reading }) => {
                this.connected = connected;
                this.live = live;
                this.reading = reading;
                this.silent = liveSilent;
            });
        // The history service listens first, so it already has this data.
        this._controllerService
            .live()
            .pipe(takeUntil(this._terminationSubject))
            .subscribe(() => this._show());
        this._show();
    }

    onDestroy() {
        this._terminationSubject.next();
        this._terminationSubject.complete();
    }

    clear() {
        if (this.clearLabel === 'dashboard.clear') {
            this.clearLabel = 'dashboard.clearConfirm';

            return;
        }

        this.clearLabel = 'dashboard.clear';
        this._historyService.history.clear();
        this._lastDraw = 0;
        this._show();
    }

    pause() {
        this._controllerService.stopLive();
    }

    saveHistory() {
        downloadFile(
            `revvia-history-${fileTime()}.csv`,
            this._historyService.history.toCsv(),
            'text/csv'
        );
    }

    selectRange(range: string) {
        this.range = range;
        this._lastDraw = 0;
        this._show();
    }

    start() {
        this._controllerService.startLive();
    }

    text(id: string) {
        return this._i18nService.get(id);
    }

    toggleAxes() {
        this.showAxes = !this.showAxes;
        this._controllerService.showAxes = this.showAxes;
    }

    _show() {
        const { samples } = this._historyService.history;
        const latest = samples[samples.length - 1];
        this.hasData = !!latest;

        if (latest) {
            this._showState(latest, samples);
            this._showCards(samples, latest.time);
        }
    }

    _showCards(samples: Sample[], to: number) {
        // The graphs are more work than the numbers.
        const draw = Math.abs(Date.now() - this._lastDraw) >= DRAW_INTERVAL;
        const minutes = +this.range;
        const from = minutes
            ? to - minutes * 60000
            : Math.min(samples[0].time, to - 10000);

        if (draw) {
            this._lastDraw = Date.now();
            const seconds = Math.round((to - from) / 1000);
            this.fromText =
                (seconds < 120
                    ? `${seconds} s `
                    : `${Math.round(seconds / 60)} min `) +
                this.text('dashboard.ago');
            // The last data is old when it's paused or disconnected.
            this.toText = this.live
                ? this.text('dashboard.now')
                : new Date(to).toLocaleTimeString();
        }

        this.cards = metrics.map((metric, i) => {
            const values = this._historyService.history.statistics(metric);
            const show = (value?: number) =>
                value === undefined ? '-' : value.toFixed(metric.decimals);

            return {
                chart: draw
                    ? drawChart(samples, metric, from, to)
                    : this.cards[i]?.chart || null,
                decimals: metric.decimals,
                id: metric.id,
                label: this.text(`metric.${metric.id}`),
                last: show(values?.last),
                statistics: [
                    { id: 'highest', value: values?.highest },
                    ...(metric.lowest
                        ? [{ id: 'lowest', value: values?.lowest }]
                        : []),
                    { id: 'average', value: values?.average },
                    { id: 'floating', value: values?.floating },
                ].map(({ id, value }) => ({
                    label: this.text(`dashboard.${id}`),
                    value: show(value),
                })),
                unit: metric.unit,
            };
        });
    }

    _showState(latest: Sample, samples: Sample[]) {
        this.gear = `${this.text('dashboard.gear')}: ${this.text(`gear.${latest.gear}`)}`;
        const statusId = `status.${latest.status}`;
        const status = this.text(statusId);
        this.status = `${this.text('dashboard.status')}: ${status === statusId ? latest.status : status}`;
        this.activeFlags = flags
            .filter(({ bit }) => latest.flags & bit)
            .map(({ id }) => this.text(`flag.${id}`));
        this.faults = faultBits(latest.faults).map((bit) => {
            const id = `fault.${bit}`;
            const label = this.text(id);

            return label === id ? `${this.text('fault.unknown')} ${bit}` : label;
        });
        this.axes = AXES.map(({ id, unit }) => {
            // Each of these is only in one of four replies.
            const sample = [...samples.slice(-8)]
                .reverse()
                .find((x) => x[id] !== null);

            return {
                label: this.text(`metric.${id}`),
                value: sample ? `${sample[id]!.toFixed(1)} ${unit}` : '-',
            };
        });
    }
}
