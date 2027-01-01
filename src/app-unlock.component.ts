import { BaseComponent } from './shared/base-component';
import { combineLatest } from 'rxjs';
import { checkLimit, limitRange } from './controller/unlock';
import { Component, ControllerMetadata, css, di, html, metadata } from 'fudgel';
import { ConfirmService } from './services/confirm.service';
import { focusHeading, focusNew } from './shared/focus-heading';
import { hasEdits, SettingsService } from './services/settings.service';
import { HistoryService } from './services/history.service';
import { parseTyped, Settings } from './controller/field-values';
import { problemHint } from './controller/problem';
import { REPAIR_PAGE } from './shared/docs-link.component';
import { WriteService, WriteState } from './services/write.service';

type View = 'done' | 'form' | 'progress';

const viewOf = ({ unlock }: WriteState): View =>
    !unlock ? 'form' : unlock.result ? 'done' : 'progress';

// Ends the factory mode of a controller. WriteService does everything, and goes on when
// the user opens another page.
@Component('app-unlock', {
    style: css`
        :host {
            box-sizing: border-box;
            display: block;
            max-width: 40rem;
            padding: 0.5rem;
        }

        p {
            margin: 0.5rem 0;
            overflow-wrap: anywhere;
        }

        .box {
            border: 2px solid var(--danger);
            margin-bottom: 0.75rem;
            padding: 0 0.5rem;
        }

        .notice {
            background-color: var(--warning-bg);
            padding: 0.25rem 0.5rem;
        }

        .problem {
            background-color: var(--danger-bg);
        }

        label {
            display: block;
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

        progress {
            width: 100%;
        }
    `,
    template: html`
        <page-title id="unlock.title"></page-title>
        <page-notices page="unlock"></page-notices>
        <div *if="view === 'form'">
            <p *if="cannot" class="notice" role="status">{{cannot}}</p>
            <p *if="needsPage">
                <button @click="showWrite()">
                    {{text('unlock.showWrite')}}
                </button>
            </p>
            <div *if="!cannot">
                <p>{{text('unlock.intro')}}</p>
                <p>{{text('unlock.what')}}</p>
                <div class="box">
                    <p>⚠ {{text('unlock.limitRisk')}}</p>
                    <p>{{text('unlock.others')}}</p>
                    <p>{{text('unlock.tested')}}</p>
                </div>
                <label
                    >{{text('unlock.limit')}}<br />
                    <input
                        inputmode="numeric"
                        autocomplete="off"
                        aria-describedby="range"
                        .value="typed"
                        @input="type($event.target.value)"
                        @change="finish()"
                /></label>
                <div id="range">{{range}}</div>
                <div role="status">
                    <p *if="problem" class="notice">{{problem}}</p>
                </div>
                <p>
                    <button
                        class="danger"
                        .disabled="limit === null"
                        @click="start()"
                    >
                        {{text('unlock.start')}}
                    </button>
                </p>
            </div>
        </div>
        <div *if="view === 'progress'">
            <div role="status">
                <p>
                    <b>{{step}}</b>
                </p>
                <p>{{phase}}</p>
            </div>
            <progress></progress>
            <p>{{text('unlock.keep')}}</p>
        </div>
        <div *if="view === 'done'">
            <div role="alert" class="ended {{isUnlocked ? '' : 'box problem'}}">
                <p><b>{{result}}</b></p>
                <p *if="mayHaveMagic">{{text('unlock.undervoltageRisk')}}</p>
                <p *if="error">{{error}}</p>
            </div>
            <p *if="!isUnlocked">
                <a class="button" href="/write">{{text('unlock.showWrite')}}</a>
            </p>
        </div>
        <p *if="view !== 'progress'">
            <a class="button" href="/controller">{{text('changes.back')}}</a>
        </p>
        <p>
            <a href="{{repairPage}}" rel="noopener noreferrer" target="_blank"
                >{{text('write.repairLink')}}</a
            >
        </p>
    `,
})
export class AppUnlockComponent extends BaseComponent {
    // Why there is nothing to start. Empty when there is.
    cannot = '';
    error = '';
    isUnlocked = false;
    // Null until the user typed one that can be used
    limit: number | null = null;
    [metadata]!: ControllerMetadata;
    // It may have an undervoltage of 2.1 V.
    mayHaveMagic = false;
    // The page for writing is where that is solved.
    needsPage = false;
    phase = '';
    problem = '';
    range = '';
    readonly repairPage = REPAIR_PAGE;
    result = '';
    step = '';
    typed = '';
    view: View;
    // What the controller has, when it can be unlocked
    private _before: Settings | null = null;
    private readonly _confirmService = di(ConfirmService);
    private readonly _settingsService = di(SettingsService);
    private readonly _writeService = di(WriteService);

    constructor() {
        super();
        // Set first, so nothing takes the focus while the page opens
        this.view = viewOf(this._writeService.snapshot());
        this._watch(
            combineLatest([
                this._settingsService.state(),
                this._writeService.state(),
                di(HistoryService).activeFaults(),
            ]),
            ([, write, faults]) => {
                this._showForm(faults);
                this._showState(write);
            }
        );
    }

    override onDestroy() {
        this._writeService.closeUnlock();
        super.onDestroy();
    }

    type(text: string) {
        this.typed = text;
        this.problem = '';
        this.limit = this._read();
    }

    // The user left the field, or pressed Enter.
    finish() {
        this.limit = this._read((error) => {
            this.problem = problemHint(error, this._text);
        });
    }

    showWrite() {
        const { controller } = this._settingsService.snapshot();

        if (controller) {
            this._writeService.showObstacle(controller.original);
        }

        history.pushState({}, '', '/write');
    }

    async start() {
        const { _before: before, limit } = this;

        if (!before || limit === null) {
            return;
        }

        const isSure = await this._confirmService.ask({
            action: this.text('unlock.start'),
            question: this.text('unlock.question', { limit }),
            title: this.text('unlock.title'),
            warning: this.text('unlock.keep'),
        });

        // Other settings or another limit take another press.
        if (isSure && this._before === before && this.limit === limit) {
            await this._writeService.unlock(before, limit);
        }
    }

    private _read(fail: (error: unknown) => void = () => {}) {
        if (!this._before || !this.typed.trim()) {
            return null;
        }

        try {
            const limit = parseTyped(this.typed, 0);
            checkLimit(this._before, limit);

            return limit;
        } catch (error) {
            fail(error);

            return null;
        }
    }

    private _showForm(faults: readonly number[]) {
        const settings = this._settingsService.snapshot();
        const { controller, current } = settings;
        const before = (current && controller?.original) || null;
        const cannot =
            before &&
            (this._writeService.cannotUnlock(before, faults) ??
                (hasEdits(settings) ? 'edits' : null));
        this.cannot = before
            ? cannot
                ? this.text(`unlock.cannot.${cannot}`)
                : ''
            : this.text('write.offline');
        this.needsPage = cannot === 'restart' || cannot === 'which';
        this._before = this.cannot ? null : before;
        this.range = this._before
            ? this.text('unlock.range', { ...limitRange(this._before) })
            : '';
        const limit = this._read();

        // Another range. What was wrong before may be right now.
        if (limit !== this.limit) {
            this.problem = '';
        }

        this.limit = limit;
    }

    private _showState(state: WriteState) {
        const { failure, phase, unlock } = state;
        const before = this.view;
        this.view = viewOf(state);
        this.isUnlocked = unlock?.result === 'unlocked';
        this.mayHaveMagic =
            ['failed', 'notRestarted'].includes(unlock?.result ?? '') &&
            ['restore', 'undervoltage'].includes(unlock?.step ?? '');
        this.error = failure?.text ?? '';
        this.step = unlock?.step ? this.text(`unlock.step.${unlock.step}`) : '';
        this.phase = phase === 'idle' ? '' : this.text(`write.phase.${phase}`);
        this.result = unlock?.result
            ? this.text(`unlock.result.${unlock.result}`)
            : '';

        if (this.view === before) {
            return;
        }

        // The button that was used is gone.
        if (this.view === 'done') {
            focusNew(this[metadata].host, '.ended');
        } else {
            focusHeading(this[metadata].host);
        }
    }
}
