import { longTime } from './i18n/format';
import { BaseComponent } from './shared/base-component';
import {
    Chart,
    CHART_HEIGHT,
    CHART_WIDTH,
    ChartPoint,
    zoneOf,
} from './controller/chart';
import { Component, css, emit, html } from 'fudgel';

// One graph. The numbers next to it belong to the page that has it. Sends a
// "pick" event with the time of the selected point, or null. A page that gives
// it to all of its graphs as "selected" shows the same moment in each.
@Component('history-chart', {
    prop: [
        'format',
        'label',
        'last',
        'fromText',
        'toText',
        'where',
        'selected',
        'chart',
    ],
    style: css`
        :host {
            display: block;
        }

        .plot {
            position: relative;
        }

        svg {
            border-bottom: 1px solid var(--grid);
            display: block;
            height: 90px;
            touch-action: pan-y;
            width: 100%;
        }

        .line {
            fill: none;
            stroke: var(--chart);
            stroke-linecap: round;
            stroke-linejoin: round;
            stroke-width: 2px;
            vector-effect: non-scaling-stroke;
        }

        .band {
            fill: var(--chart);
            opacity: 0.35;
        }

        .danger,
        .warning {
            fill: var(--danger);
            opacity: 0.45;
        }

        .warning {
            fill: light-dark(#ffc400, #ffb020);
            opacity: 0.4;
        }

        .cross {
            stroke: var(--muted);
            stroke-width: 1px;
            vector-effect: non-scaling-stroke;
        }

        .axis {
            color: var(--muted);
            display: flex;
            font-size: 0.8em;
            justify-content: space-between;
        }

        .high,
        .low {
            background-color: var(--chart-label-bg);
            color: var(--muted);
            font-size: 0.8em;
            left: 0;
            line-height: 1.2;
            pointer-events: none;
            position: absolute;
        }

        .high {
            top: 0;
        }

        .low {
            bottom: 2px;
        }
    `,
    template: html`
        <!-- Time goes from left to right in every language. -->
        <div class="plot" dir="ltr">
            <svg
                viewBox="${`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}"
                preserveAspectRatio="none"
                role="img"
                tabindex="0"
                aria-label="{{description}}"
                #ref="svg"
                @pointermove="point($event)"
                @pointerdown="point($event)"
                @pointerleave="leave()"
                @blur="leave()"
                @keydown="key($event)"
            >
                <path class="warning" d="{{warning}}"></path>
                <path class="danger" d="{{danger}}"></path>
                <path class="band" d="{{band}}"></path>
                <path class="line" d="{{line}}"></path>
                <path class="cross" d="{{cross}}"></path>
            </svg>
            <span class="high">{{high}}</span>
            <span class="low">{{low}}</span>
        </div>
        <div class="axis" dir="ltr">
            <span dir="auto">{{fromText}}</span>
            <span aria-live="{{isActive ? 'polite' : 'off'}}" dir="auto"
                >{{readout}}</span
            >
            <span dir="auto">{{toText}}</span>
        </div>
    `,
})
export class HistoryChartComponent extends BaseComponent {
    band = '';
    chart: Chart | null = null;
    cross = '';
    danger = '';
    description = '';
    format = (value: number) => String(value);
    fromText = '';
    high = '';
    // The user points at this one, and not at another one of the page.
    isActive = false;
    label = '';
    last = '';
    line = '';
    low = '';
    readout = '';
    selected: number | null = null;
    svg: SVGSVGElement | null = null;
    toText = '';
    warning = '';
    // Where a point is, for its text
    where = ({ time }: ChartPoint) => longTime(time);
    // The time of the selected point, because points move while recording
    private _selected: number | null = null;

    onChange(name: string) {
        const { chart, format } = this;

        if (name === 'selected') {
            this._selected = this.selected;
            this._showSelected();
        }

        // This one is last, so the others are up to date.
        if (name === 'chart') {
            this.band = chart?.band || '';
            this.line = chart?.line || '';
            this.danger = chart?.danger || '';
            this.warning = chart?.warning || '';
            this.high = chart ? format(chart.high) : '';
            this.low = chart ? format(chart.low) : '';
            this.description = chart
                ? `${this.text('chart.description', {
                      highest: format(chart.highest),
                      label: this.label,
                      last: this.last,
                      lowest: format(chart.lowest),
                  })} ${this._worstZone(chart)}`.trim()
                : this.label;
            this._showSelected();
        }
    }

    key(event: KeyboardEvent) {
        const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
        const points = this.chart?.points || [];

        if (step && points.length) {
            event.preventDefault();
            const now = this._selectedPoint();
            const index = now ? points.indexOf(now) + step : points.length - 1;
            this._select(
                points[Math.max(0, Math.min(points.length - 1, index))].time
            );
        }
    }

    leave() {
        this._select(null);
    }

    point(event: PointerEvent) {
        const box = this.svg?.getBoundingClientRect();
        const points = this.chart?.points || [];

        if (box?.width && points.length) {
            const x = ((event.clientX - box.left) / box.width) * CHART_WIDTH;
            this._select(
                points.reduce((best, point) =>
                    Math.abs(point.x - x) < Math.abs(best.x - x) ? point : best
                ).time
            );
        }
    }

    private _select(time: number | null) {
        this.isActive = time !== null;
        this._selected = time;
        this._showSelected();
        emit(this as any, 'pick', time);
    }

    private _selectedPoint(): ChartPoint | null {
        const time = this._selected;
        const points = this.chart?.points || [];

        return time === null || !points.length
            ? null
            : points.reduce((best, point) =>
                  Math.abs(point.time - time) < Math.abs(best.time - time)
                      ? point
                      : best
              );
    }

    // In words, for everybody who can't tell the colors apart
    private _worstZone(chart: Chart) {
        const levels = [chart.highest, chart.lowest].map((x) =>
            zoneOf(chart, x)
        );
        const level = levels.includes('danger')
            ? 'danger'
            : levels.find((x) => x);

        return level ? this.text(`chart.${level}Reached`) : '';
    }

    private _zoneText(level: 'danger' | 'warning' | null) {
        return level ? `⚠ ${this.text(`chart.${level}`)}` : '';
    }

    private _showSelected() {
        const point = this._selectedPoint();
        this.cross = point ? `M${point.x} 0V${CHART_HEIGHT}` : '';
        this.readout = point
            ? [
                  this.format(point.average),
                  this.where(point),
                  this._zoneText(zoneOf(this.chart!, point.average)),
              ]
                  .filter((x) => x)
                  .join(', ')
            : '';
    }
}
