import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import {
    isSpread,
    parseReadings,
    readingProblem,
    Readings,
    throttleAdvice,
    VoltageAdvice,
} from './controller/throttle-calibration';
import { Settings } from './controller/field-values';
import { SettingsService } from './services/settings.service';
import { showDecimal, withUnit } from './i18n/format';
import { sourceText } from './controller/show';

const ROWS = 3;

interface ShownAdvice {
    id: string;
    isGood: boolean;
    label: string;
    now: string;
    suggested: string;
    verdict: string;
}

const volts = (value: number) => withUnit(showDecimal(value, 2), 'V');

// Finds the four throttle voltages. The controller doesn't tell the voltage of the
// throttle, so the user measures it.
@Component('app-throttle', {
    style: css`
        :host {
            box-sizing: border-box;
            display: block;
            max-width: 45rem;
            padding: 0.5rem;
        }

        h2 {
            background-color: var(--active-background-color);
            font-size: 1.1em;
            margin: 0;
            padding: 0.25rem 0.5rem;
        }

        p,
        ol {
            margin: 0.25rem 0 0.5rem;
            overflow-wrap: anywhere;
        }

        section {
            border: var(--table-border);
            margin-bottom: 1rem;
        }

        .body,
        .row {
            padding: 0.25rem 0.5rem;
        }

        .row {
            border-top: var(--table-border);
        }

        .notice {
            background-color: var(--warning-bg);
            padding: 0.25rem 0.5rem;
        }

        .readings {
            display: grid;
            gap: 0.5rem;
            grid-template-columns: 1fr 1fr;
        }

        label {
            display: block;
        }

        input {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: 0.25rem;
            box-sizing: border-box;
            color: var(--fg-color);
            font: inherit;
            max-width: 100%;
            min-height: 44px;
            padding: 0.25rem 0.5rem;
            width: 7rem;
        }

        .bad {
            background-color: var(--warning-bg);
        }
    `,
    template: html`
        <page-title id="throttle.title"></page-title>
        <p>{{text('throttle.intro')}}</p>
        <section>
            <h2>{{text('throttle.measure')}}</h2>
            <div class="body">
                <p class="notice">⚠ {{text('throttle.safety')}}</p>
                <ol>
                    <li>{{text('throttle.stepStand')}}</li>
                    <li>{{text('throttle.stepProbe')}}</li>
                    <li>{{text('throttle.stepClosed')}}</li>
                    <li>{{text('throttle.stepOpen')}}</li>
                </ol>
                <div class="readings">
                    <div>
                        <b>{{text('throttle.closed')}}</b>
                        <label *for="row of rows track row"
                            >{{text('throttle.reading', {number: row})}}<br />
                            <input
                                inputmode="decimal"
                                autocomplete="off"
                                @input="type('closed', row, $event.target.value)"
                        /></label>
                    </div>
                    <div>
                        <b>{{text('throttle.opened')}}</b>
                        <label *for="row of rows track row"
                            >{{text('throttle.reading', {number: row})}}<br />
                            <input
                                inputmode="decimal"
                                autocomplete="off"
                                @input="type('open', row, $event.target.value)"
                        /></label>
                    </div>
                </div>
                <label
                    >{{text('throttle.supply')}}<br />
                    <input
                        inputmode="decimal"
                        autocomplete="off"
                        @input="type('supply', 1, $event.target.value)"
                /></label>
            </div>
        </section>
        <div role="status">
            <p *if="problem" class="notice">{{problem}}</p>
            <p *if="spread" class="notice">⚠ {{spread}}</p>
        </div>
        <section *if="advice.length">
            <h2 class="result">{{text('throttle.result')}}</h2>
            <p class="body">{{source || text('throttle.noSettings')}}</p>
            <div
                *for="row of advice track row.id"
                class="row {{row.isGood ? '' : 'bad'}}"
            >
                <div>{{row.label}}</div>
                <div *if="row.now">
                    {{text('throttle.now', {value: row.now})}}
                    <b>{{row.verdict}}</b>
                </div>
                <div *if="row.suggested">
                    {{text('throttle.suggested', {value: row.suggested})}}
                </div>
            </div>
        </section>
        <p *if="advice.length && source">
            {{text(isGood ? 'throttle.allFit' : 'throttle.useHelp')}}
        </p>
        <p *if="advice.length && source && !isGood">
            <button class="primary" @click="use()">
                {{text('throttle.use')}}
            </button>
        </p>
        <a class="button" href="/controller">{{text('changes.back')}}</a>
    `,
})
export class AppThrottleComponent extends BaseComponent {
    advice: ShownAdvice[] = [];
    // The settings need no change.
    isGood = false;
    problem = '';
    readonly rows = Array.from({ length: ROWS }, (_, i) => i + 1);
    // Whose settings these are. Empty without settings.
    source = '';
    spread = '';
    private _settings: Settings | null = null;
    private readonly _settingsService = di(SettingsService);
    private _suggestions: VoltageAdvice[] = [];
    private readonly _texts: Record<'closed' | 'open' | 'supply', string[]> = {
        closed: new Array<string>(ROWS).fill(''),
        open: new Array<string>(ROWS).fill(''),
        supply: [''],
    };

    constructor() {
        super();
        this._watch(this._settingsService.state(), (state) => {
            this._settings = state.viewed?.current ?? null;
            this.source = state.viewed ? sourceText(state, this._text) : '';
            this._show();
        });
    }

    type(kind: 'closed' | 'open' | 'supply', row: number, text: string) {
        this._texts[kind][row - 1] = text;
        this._show();
    }

    // The same as typing them on the page for the settings. The next page shows
    // them, and nothing is written yet.
    use() {
        if (this._settings && this._suggestions.length) {
            for (const { field, suggested, verdict } of this._suggestions) {
                if (verdict !== 'fits') {
                    this._settingsService.setText(field, suggested.toFixed(2));
                }
            }

            history.pushState({}, '', '/changes');
        }
    }

    private _read(): Readings | null {
        try {
            const [closed, open, supply] = [
                this._texts.closed,
                this._texts.open,
                this._texts.supply,
            ].map(parseReadings);

            return { closed, open, supply: supply[0] ?? null };
        } catch {
            return null;
        }
    }

    private _show() {
        const readings = this._read();
        const problem = readings ? readingProblem(readings) : 'number';
        this._suggestions =
            readings && !problem
                ? throttleAdvice(readings, this._settings)
                : [];
        this.advice = this._suggestions.map(
            ({ field, now, suggested, verdict }) => ({
                id: field,
                isGood: !verdict || verdict === 'fits',
                label: this.text(`field.${field}`),
                now: now === null ? '' : volts(now),
                // There is no reason to change what fits.
                suggested: verdict === 'fits' ? '' : volts(suggested),
                verdict: verdict
                    ? this.text(`throttle.verdict.${verdict}`)
                    : '',
            })
        );
        this.isGood = this.advice.every((x) => x.isGood);
        this.problem =
            problem && problem !== 'missing'
                ? this.text(`throttle.problem.${problem}`)
                : '';
        this.spread =
            readings && (isSpread(readings.closed) || isSpread(readings.open))
                ? this.text('throttle.spread')
                : '';
    }
}
