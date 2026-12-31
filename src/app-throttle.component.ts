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
import { reviewPage, SettingsService } from './services/settings.service';
import { showDecimal, withUnit } from './i18n/format';
import { sourceText } from './controller/show';

const ROWS = 3;

type Kind = 'closed' | 'open' | 'supply';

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
            background-color: var(--heading-bg);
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

        summary {
            align-items: center;
            color: var(--link-color);
            display: flex;
            min-height: 44px;
        }

        input {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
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
        <section>
            <h2>{{text('throttle.measure')}}</h2>
            <div class="body">
                <div class="notice">
                    <p>
                        <b>⚠ {{text('throttle.untested')}}</b>
                    </p>
                    <p>{{text('throttle.safety')}}</p>
                    <p>{{text('throttle.wires')}}</p>
                </div>
                <details>
                    <summary>{{text('throttle.how')}}</summary>
                    <ol>
                        <li>{{text('throttle.stepStand')}}</li>
                        <li>{{text('throttle.stepProbe')}}</li>
                        <li>{{text('throttle.stepSupply')}}</li>
                        <li>{{text('throttle.stepClosed')}}</li>
                        <li>{{text('throttle.stepOpen')}}</li>
                    </ol>
                </details>
                <label
                    >{{text('throttle.supply')}}<br />
                    <input
                        inputmode="decimal"
                        autocomplete="off"
                        @input="type('supply', 1, $event.target.value)"
                        @change="finish()"
                /></label>
                <div class="readings">
                    <div
                        *for="column of columns track column.id"
                        role="group"
                        aria-label="{{column.label}}"
                    >
                        <b aria-hidden="true">{{column.label}}</b>
                        <label *for="row of rows track row"
                            >{{text('throttle.reading', {number: row})}}<br />
                            <input
                                inputmode="decimal"
                                autocomplete="off"
                                @input="type(column.id, row, $event.target.value)"
                                @change="finish()"
                        /></label>
                    </div>
                </div>
            </div>
        </section>
        <div role="status">
            <p *if="problem" class="notice">{{problem}}</p>
            <p *if="spread" class="notice">⚠ {{spread}}</p>
            <p *if="conclusion">{{conclusion}}</p>
        </div>
        <section *if="advice.length">
            <h2>{{text('throttle.result')}}</h2>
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
        <div *if="canUse">
            <p>{{text('throttle.useHelp')}}</p>
            <p>
                <button class="primary" @click="use()">
                    {{text('throttle.use')}}
                </button>
            </p>
        </div>
        <a class="button" href="/controller">{{text('changes.back')}}</a>
    `,
})
export class AppThrottleComponent extends BaseComponent {
    advice: ShownAdvice[] = [];
    // Something doesn't fit, and the readings are good enough to change it.
    canUse = false;
    readonly columns: { id: Kind; label: string }[] = [
        { id: 'closed', label: this.text('throttle.closed') },
        { id: 'open', label: this.text('throttle.opened') },
    ];
    conclusion = '';
    problem = '';
    readonly rows = Array.from({ length: ROWS }, (_, i) => i + 1);
    // Whose settings these are. Empty without settings.
    source = '';
    spread = '';
    private _isTyping = false;
    private _settings: Settings | null = null;
    private readonly _settingsService = di(SettingsService);
    private _suggestions: VoltageAdvice[] = [];
    private readonly _texts: Record<Kind, string[]> = {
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

    type(kind: Kind, row: number, text: string) {
        this._texts[kind][row - 1] = text;
        // "4" isn't wrong yet, when it will be "4.95".
        this._isTyping = true;
        this._show();
    }

    // The user left the field, or pressed Enter.
    finish() {
        this._isTyping = false;
        this._show();
    }

    // Changes them in the app. The next page shows them with their risks, and the page
    // for writing asks about each. So there is no question here, unlike in the
    // settings.
    use() {
        if (this.canUse) {
            for (const { field, suggested, verdict } of this._suggestions) {
                if (verdict !== 'fits') {
                    this._settingsService.setText(field, suggested.toFixed(2));
                }
            }

            history.pushState(
                {},
                '',
                reviewPage(this._settingsService.snapshot())
            );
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
        this.spread =
            readings && (isSpread(readings.closed) || isSpread(readings.open))
                ? this.text('throttle.spread')
                : '';
        const wrong = this.advice.filter((x) => !x.isGood).length;
        const isUsable = !!this._settings && !this.spread;
        this.canUse = isUsable && wrong > 0;
        this.problem =
            problem && problem !== 'missing' && !this._isTyping
                ? this.text(`throttle.problem.${problem}`)
                : '';
        this.conclusion =
            problem === 'missing'
                ? this.text('throttle.needed')
                : !this.advice.length || !isUsable
                  ? ''
                  : wrong
                    ? this.text('throttle.someWrong', { count: wrong })
                    : this.text('throttle.allFit');
    }
}
