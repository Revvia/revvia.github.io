import { BaseComponent } from '../shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { DEFAULT_LANGUAGE, LANGUAGES } from './languages';
import { I18nService } from './i18n.service';
import { ToastService } from '../services/toast.service';

const AUTO = 'auto';
// In ms, until it says that it is loading
const LOADING_DELAY = 300;

// The list of languages. Whoever can't read the present one has to find it too,
// so there is a globe, the English word, and every language has its own name.
@Component('language-choice', {
    style: css`
        :host {
            display: block;
        }

        label {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            font-weight: bold;
            gap: 0.25rem 0.5rem;
        }

        select {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
            box-sizing: border-box;
            color: var(--fg-color);
            font: inherit;
            max-width: 100%;
            min-height: 44px;
            padding: 0 0.4rem;
        }
    `,
    template: html`
        <label
            ><span
                ><span aria-hidden="true">🌐</span> {{text('language.title')}}
                <span *if="isForeign" lang="en">(Language)</span></span
            >
            <select @change="choose($event.target)">
                <option
                    *for="item of items track item.id"
                    value="{{item.id}}"
                    lang="{{item.lang}}"
                    .selected="item.id === selected"
                >
                    {{item.name}}
                </option>
            </select>
        </label>
        <!-- Always there, because a new one may not be announced. -->
        <div role="status">
            <span *if="isLoading">{{text('language.loading')}}</span>
        </div>
        <div *if="isMissing && !isLoading">
            <p>⚠ {{text('language.failed')}}</p>
            <button @click="retry()">{{text('action.tryAgain')}}</button>
        </div>
    `,
})
export class LanguageChoiceComponent extends BaseComponent {
    isForeign: boolean;
    isLoading = false;
    // The wanted language could not be loaded when the app started.
    isMissing: boolean;
    items: { id: string; lang: string; name: string }[];
    selected: string;
    private _attempt = 0;
    private readonly _languageService = di(I18nService);
    private _timer?: ReturnType<typeof setTimeout>;
    private readonly _toastService = di(ToastService);

    constructor() {
        super();
        const service = this._languageService;
        this.isForeign = service.language !== DEFAULT_LANGUAGE;
        this.isMissing = !service.isLoaded();
        this.selected = service.chosen() ?? AUTO;
        this.items = [
            {
                id: AUTO,
                lang: service.languageOf('language.auto'),
                name: this.text('language.auto', {
                    name: LANGUAGES[service.browserLanguage()].name,
                }),
            },
            ...Object.entries(LANGUAGES).map(([id, { name }]) => ({
                id,
                lang: id,
                name,
            })),
        ];
    }

    // When it works, this component is replaced with everything else.
    async choose(select: HTMLSelectElement) {
        if (!(await this._load(select.value))) {
            select.value = this.selected;
        }
    }

    // Leaving this page means that the user goes on in the present language.
    override onDestroy() {
        super.onDestroy();
        this._languageService.cancel();
        clearTimeout(this._timer);
    }

    // Choosing what is chosen already does nothing in a list.
    async retry() {
        await this._load(this.selected);
    }

    private async _load(id: string) {
        const attempt = (this._attempt += 1);
        clearTimeout(this._timer);
        // Usually it is there at once.
        this._timer = setTimeout(() => (this.isLoading = true), LOADING_DELAY);
        const isDone = await this._languageService.choose(
            id === AUTO ? null : id
        );

        if (attempt === this._attempt) {
            clearTimeout(this._timer);
            this.isLoading = false;
        }

        if (!isDone) {
            this._toastService.popI18n('language.failed');
        }

        return isDone;
    }
}
