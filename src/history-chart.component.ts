import { Chart, CHART_HEIGHT, CHART_WIDTH, ChartPoint } from './controller/chart';
import { Component, css, html } from 'fudgel';

// One graph. The numbers next to it belong to the dashboard.
@Component('history-chart', {
    prop: ['chart', 'decimals', 'unit', 'fromText', 'toText', 'label'],
    style: css`
        :host {
            display: block;
        }

        .plot {
            position: relative;
        }

        svg {
            border-bottom: 1px solid light-dark(#d9d9d9, #444444);
            display: block;
            height: 90px;
            touch-action: pan-y;
            width: 100%;
        }

        .line {
            fill: none;
            stroke: light-dark(#257de0, #338ced);
            stroke-linecap: round;
            stroke-linejoin: round;
            stroke-width: 2px;
            vector-effect: non-scaling-stroke;
        }

        .band {
            fill: light-dark(#257de0, #338ced);
            opacity: 0.2;
        }

        .cross {
            stroke: light-dark(#666666, #9c9c9c);
            stroke-width: 1px;
            vector-effect: non-scaling-stroke;
        }

        .axis {
            color: light-dark(#666666, #9c9c9c);
            display: flex;
            font-size: 0.8em;
            justify-content: space-between;
        }

        .high,
        .low {
            background-color: light-dark(#ffffffb0, #000000b0);
            color: light-dark(#666666, #9c9c9c);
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
        <div class="plot">
            <svg
                viewBox="${`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}"
                preserveAspectRatio="none"
                role="img"
                tabindex="0"
                aria-label="{{label}}"
                #ref="svg"
                @pointermove="point($event)"
                @pointerdown="point($event)"
                @pointerleave="leave()"
                @blur="leave()"
                @keydown="key($event)"
            >
                <path class="band" d="{{band}}"></path>
                <path class="line" d="{{line}}"></path>
                <path class="cross" d="{{cross}}"></path>
            </svg>
            <span class="high">{{high}}</span>
            <span class="low">{{low}}</span>
        </div>
        <div class="axis">
            <span>{{fromText}}</span>
            <span>{{readout}}</span>
            <span>{{toText}}</span>
        </div>
    `,
})
export class HistoryChartComponent {
    band = '';
    chart: Chart | null = null;
    cross = '';
    decimals = 0;
    fromText = '';
    high = '';
    label = '';
    line = '';
    low = '';
    readout = '';
    svg: SVGSVGElement | null = null;
    toText = '';
    unit = '';
    // The time of the selected point, because points move while recording
    private _selected: number | null = null;

    onChange(name: string) {
        if (name === 'chart') {
            this.band = this.chart?.band || '';
            this.line = this.chart?.line || '';
            this.high = this.chart ? this._format(this.chart.high) : '';
            this.low = this.chart ? this._format(this.chart.low) : '';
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
            this._selected =
                points[Math.max(0, Math.min(points.length - 1, index))].time;
            this._showSelected();
        }
    }

    leave() {
        this._selected = null;
        this._showSelected();
    }

    point(event: PointerEvent) {
        const box = this.svg?.getBoundingClientRect();
        const points = this.chart?.points || [];

        if (box?.width && points.length) {
            const x = ((event.clientX - box.left) / box.width) * CHART_WIDTH;
            this._selected = points.reduce((best, point) =>
                Math.abs(point.x - x) < Math.abs(best.x - x) ? point : best
            ).time;
            this._showSelected();
        }
    }

    _format(value: number) {
        return value.toFixed(this.decimals);
    }

    _selectedPoint(): ChartPoint | null {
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

    _showSelected() {
        const point = this._selectedPoint();
        this.cross = point ? `M${point.x} 0V${CHART_HEIGHT}` : '';
        this.readout = point
            ? `${this._format(point.average)} ${this.unit}, ${new Date(point.time).toLocaleTimeString()}`
            : '';
    }
}
