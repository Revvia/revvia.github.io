import { analyzeRide, RideAnalysis } from './ride/analysis';
import { BaseComponent } from './shared/base-component';
import { Choice } from './shared/choice-buttons.component';
import {
    ChartAxis,
    drawRide,
    pointPlace,
    RideChart,
    rideDeleteDetails,
    RideFormat,
    RideGroup,
    lacksData,
    rideHelp,
    rideLength,
    rideNumbers,
    rideTitle,
    rideWarnings,
} from './ride/show-ride';
import type { ChartPoint } from './controller/chart';
import { Component, css, di, emit, html } from 'fudgel';
import { FileService } from './services/file.service';
import { hasHills, hasPositions, RidePlaces } from './ride/ride-file';
import { inUnit, units } from './ride/units';
import { NOTE_LENGTH, Ride } from './ride/ride';
import { parseTyped } from './controller/field-values';
import { passedTime } from './controller/time-text';
import { PreferenceService } from './services/preference.service';
import { RideService } from './services/ride.service';

// How long a new letter of a note waits until it is stored
const NOTE_DELAY = 500;
// In kg
const MIN_WEIGHT = 20;
const MAX_WEIGHT = 5000;

// "1,250" and "1.250" could be more than a ton or not much more than 1, so
// neither is used.
const typedWeight = (text: string) => {
    try {
        return parseTyped(text, 2);
    } catch (_ignore) {
        return NaN;
    }
};

// Everything about one ride. Sends "back", and "compare" with the ID of another
// ride.
@Component('ride-view', {
    prop: ['ride'],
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

        h4 {
            font-size: 1em;
            margin: 0;
        }

        p {
            margin: 0.25rem 0 0.5rem;
        }

        .text {
            max-width: 45rem;
        }

        .numbers {
            display: grid;
            gap: 0.25rem 0.75rem;
            grid-template-columns: repeat(
                auto-fill,
                minmax(min(9rem, 100%), 1fr)
            );
            margin: 0.25rem 0;
        }

        dt {
            color: var(--muted);
        }

        dd {
            font-size: 1.2em;
            font-variant-numeric: tabular-nums;
            font-weight: bold;
            margin: 0;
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

        .buttons {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem 0.5rem;
        }

        /* The motor begins a new row. */
        .motorTempHighest {
            grid-column-start: 1;
        }

        .field {
            display: block;
            margin: 0.5rem 0;
        }

        .input,
        select {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
            box-sizing: border-box;
            color: var(--fg-color);
            display: block;
            font: inherit;
            max-width: 100%;
            min-height: 44px;
            padding: 0 0.4rem;
        }

        .input::placeholder {
            color: var(--muted);
        }

        .note {
            width: 100%;
        }

        .weight {
            width: 8rem;
        }

        .check {
            align-items: center;
            display: flex;
            gap: 0.5rem;
            min-height: 44px;
        }

        .check input {
            flex: none;
            height: 1.4rem;
            width: 1.4rem;
        }

        .cards {
            display: grid;
            gap: 0.75rem;
            grid-template-columns: repeat(
                auto-fill,
                minmax(min(20rem, 100%), 1fr)
            );
            margin-top: 0.5rem;
        }

        .card {
            border: var(--table-border);
            border-radius: var(--radius);
            min-width: 0;
            padding: 0.5rem;
        }
    `,
    template: html`
        <button @click="back()">{{text('ride.back')}}</button>
        <p *if="error" class="notice error" role="alert">{{error}}</p>
        <p *if="!title && !error" role="status">{{text('ride.loading')}}</p>
        <div *if="title">
            <h2 #ref="heading" tabindex="-1">{{title}}</h2>
            <div class="text">
                <label class="field"
                    >{{text('ride.note')}}
                    <input
                        class="input note"
                        type="text"
                        maxlength="${NOTE_LENGTH}"
                        autocomplete="off"
                        placeholder="{{text('ride.notePlaceholder')}}"
                        .value="note"
                        @input="type($event.target.value)"
                        @change="storeNote()"
                    />
                </label>
                <p *for="warning of warnings track warning" class="notice">
                    ⚠ {{warning}}
                </p>
            </div>
            <section *for="group of groups track group.id">
                <h3>{{group.label}}</h3>
                <dl class="numbers">
                    <div
                        *for="number of group.numbers track number.id"
                        class="{{number.id}}"
                    >
                        <dt>{{number.label}}</dt>
                        <dd>{{number.value}}</dd>
                    </div>
                </dl>
                <div *if="group.id === 'hills'">
                    <label class="field"
                        >{{weightLabel}}
                        <input
                            class="input weight"
                            type="text"
                            dir="ltr"
                            inputmode="decimal"
                            autocomplete="off"
                            .value="weight"
                            @change="enterWeight($event.target.value)"
                        />
                    </label>
                    <p *if="weightError" class="notice error" role="alert">
                        {{weightError}}
                    </p>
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
            <div class="cards">
                <section *for="card of charts track card.id" class="card">
                    <h4>{{card.label}}</h4>
                    <history-chart
                        .format="card.format"
                        .last="card.last"
                        .label="card.label"
                        .from-text="fromText"
                        .to-text="toText"
                        .where="where"
                        .selected="selected"
                        .chart="card.chart"
                        @pick="pick($event.detail)"
                    ></history-chart>
                </section>
            </div>
            <more-help .help="chartHelp"></more-help>
            <div class="text">
                <h3>{{text('ride.compare')}}</h3>
                <p *if="!others.length">{{text('ride.compareNone')}}</p>
                <div *if="others.length" class="buttons">
                    <select
                        aria-label="{{text('ride.compareWith')}}"
                        @change="choose($event.target.value)"
                    >
                        <option
                            *for="choice of others track choice.id"
                            value="{{choice.id}}"
                            .selected="choice.id === other"
                        >
                            {{choice.label}}
                        </option>
                    </select>
                    <button @click="compare()">{{text('ride.compare')}}</button>
                </div>
                <h3>{{text('ride.file')}}</h3>
                <p id="places-help" class="notice">
                    ⚠ {{text('ride.placesHelp')}}
                </p>
                <label *if="hasHills" class="check"
                    ><input
                        type="checkbox"
                        aria-describedby="places-help"
                        .checked="places.hills"
                        @change="include('hills', $event.target.checked)"
                    />{{text('ride.includeHills')}}</label
                >
                <label *if="hasPlaces" class="check"
                    ><input
                        type="checkbox"
                        aria-describedby="places-help"
                        .checked="places.positions"
                        @change="include('positions', $event.target.checked)"
                    />{{text('ride.includePositions')}}</label
                >
                <div class="buttons">
                    <button .disabled="isSaving" @click="save()">
                        {{text('ride.save')}}
                    </button>
                    <confirm-button
                        label="ride.delete"
                        question="ride.deleteQuestion"
                        action="ride.delete"
                        .details="deleteDetails"
                        @confirm="remove()"
                    ></confirm-button>
                </div>
            </div>
        </div>
    `,
})
export class RideViewComponent extends BaseComponent {
    axes: Choice[] = [];
    axis: ChartAxis = 'time';
    readonly chartHelp = `${this.text('dashboard.legend')} ${this.text('ride.chartHelp')}`;
    charts: RideChart[] = [];
    deleteDetails = '';
    error = '';
    fromText = '';
    groups: (RideGroup & { help: string; lacksData: boolean })[] = [];
    hasHills = false;
    hasPlaces = false;
    // Set by the template
    heading?: HTMLElement;
    isSaving = false;
    note = '';
    other = '';
    // For comparing
    others: Choice[] = [];
    // Its ID
    ride = 0;
    // For the next file only
    places: RidePlaces = { hills: false, positions: false };
    // The moment that all graphs show
    selected: number | null = null;
    title = '';
    toText = '';
    warnings: string[] = [];
    weight = '';
    weightError = '';
    weightLabel: string;
    where = (_point: ChartPoint) => '';
    private _analysis: RideAnalysis | null = null;
    private _data: Ride | null = null;
    // The note that isn't stored yet
    private _draft: string | null = null;
    private _draftTimer: ReturnType<typeof setTimeout> | undefined;
    private readonly _fileService = di(FileService);
    private readonly _format: RideFormat;
    private readonly _rideService = di(RideService);
    private readonly _storeNow = () => this.storeNote();

    constructor() {
        super();
        const preferences = di(PreferenceService);
        this._format = {
            speedUnit: preferences.speedUnit(),
            temperatureUnit: preferences.temperatureUnit(),
            text: this._text,
        };
        this.weightLabel = this.text('ride.weight', {
            unit: this._weightUnit().unit,
        });
        this._watch(this._rideService.state(), ({ error }) => {
            this.error = error ?? '';
        });
        this._watch(this._rideService.list(), () => this._showOthers());
        window.addEventListener('pagehide', this._storeNow);
    }

    onChange(name: string) {
        if (name === 'ride' && this.ride) {
            this._load();
        }
    }

    override onDestroy() {
        this.storeNote();
        super.onDestroy();
        window.removeEventListener('pagehide', this._storeNow);
    }

    back() {
        this._rideService.clearError();
        emit(this as any, 'back');
    }

    choose(id: string) {
        this.other = id;
    }

    chooseAxis(axis: ChartAxis) {
        this.axis = axis;
        this._draw();
    }

    compare() {
        emit(this as any, 'compare', +this.other);
    }

    // In the unit of the user. Nothing removes it.
    async enterWeight(text: string) {
        const { factor, unit } = this._weightUnit();
        const isEmpty = !text.trim();
        const weight = typedWeight(text) / factor;

        if (!isEmpty && !(weight >= MIN_WEIGHT && weight <= MAX_WEIGHT)) {
            this.weightError = this.text('ride.weightInvalid', {
                max: Math.floor(MAX_WEIGHT * factor),
                min: Math.ceil(MIN_WEIGHT * factor),
                unit,
            });

            return;
        }

        this.weightError = '';
        const { info } = this._data!;
        this._data!.info = { ...info, weight: isEmpty ? null : weight };
        this._showNumbers();
        await this._rideService.setWeight(info.id, this._data!.info.weight);
    }

    include(place: keyof RidePlaces, isIncluded: boolean) {
        this.places = { ...this.places, [place]: isIncluded };
    }

    pick(time: number | null) {
        this.selected = time;
    }

    async remove() {
        // It must not come back.
        this._draft = null;
        await this._rideService.remove(this.ride);
        this.back();
    }

    async save() {
        // A long ride takes some seconds.
        this.isSaving = true;

        try {
            // It belongs into the file.
            await this.storeNote();
            const { places } = this;
            this._leaveOutPlaces();
            await this._fileService.saveRide(this.ride, places);
        } finally {
            this.isSaving = false;
        }
    }

    async storeNote() {
        clearTimeout(this._draftTimer);
        this._draftTimer = undefined;
        const note = this._draft;
        this._draft = null;

        if (note !== null && this._data && note !== this._data.info.note) {
            this._data.info = { ...this._data.info, note };
            await this._rideService.setNote(this._data.info.id, note);
        }
    }

    type(text: string) {
        this._draft = text.trim();
        this._draftTimer ??= setTimeout(() => this.storeNote(), NOTE_DELAY);
    }

    private _draw() {
        const ride = this._data!;
        const analysis = this._analysis!;
        const length = rideLength(ride, analysis, this.axis);
        const { distance } = units[this._format.speedUnit];
        this.selected = null;
        this.fromText =
            this.axis === 'time' ? passedTime(0) : inUnit(0, distance);
        this.toText =
            this.axis === 'time'
                ? passedTime(length)
                : inUnit(length, distance, 1);
        this.where = pointPlace(ride, this.axis, length, this._format);
        this.charts = drawRide(ride, analysis, this.axis, this._format);
    }

    private async _load() {
        const ride = await this._rideService.load(this.ride);

        if (!ride) {
            return;
        }

        const analysis = analyzeRide(ride);
        this._data = ride;
        this._analysis = analysis;
        this.axes = (['time', 'distance'] as const)
            .filter((x) => rideLength(ride, analysis, x) > 0)
            .map((id) => ({ id, label: this.text(`ride.axis.${id}`) }));
        this._leaveOutPlaces();
        this.hasHills = hasHills(ride.fixes);
        this.hasPlaces = hasPositions(ride.fixes);
        this.note = ride.info.note;
        this.warnings = rideWarnings(ride, analysis, this._text);
        this._showNumbers();
        this._showOthers();
        this._draw();
        this.title = rideTitle(ride.info, this._text);
        // It isn't there yet.
        setTimeout(() => this.heading?.focus());
    }

    private _leaveOutPlaces() {
        this.places = { hills: false, positions: false };
    }

    private _showNumbers() {
        const { weight } = this._data!.info;
        this.weight =
            weight === null
                ? ''
                : `${+(weight * this._weightUnit().factor).toFixed(1)}`;
        this.groups = rideNumbers(
            this._data!,
            this._analysis!,
            this._format
        ).map((x) => ({
            ...x,
            help: rideHelp(x.id, [this._analysis!], this._format),
            lacksData: lacksData(x.id, [this._analysis!]),
        }));
    }

    private _showOthers() {
        const { all, held } = this._rideService.listSnapshot();
        // If it is in a file changes too.
        const info =
            all?.find((x) => x.id === this.ride) ?? this._data?.info ?? null;
        this.deleteDetails = info ? rideDeleteDetails(info, this._format) : '';
        this.others = (all ?? [])
            .filter(
                ({ ended, id }) =>
                    ended !== null && id !== this.ride && !held.includes(id)
            )
            .map((x) => ({
                id: `${x.id}`,
                label: [rideTitle(x, this._text), x.note]
                    .filter(Boolean)
                    .join(', '),
            }));

        if (!this.others.some((x) => x.id === this.other)) {
            this.other = this.others[0]?.id ?? '';
        }
    }

    private _weightUnit() {
        return units[this._format.speedUnit].weight;
    }
}
