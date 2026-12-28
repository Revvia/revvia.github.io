import { BaseComponent } from '../shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { DEFAULT_LANGUAGE, LANGUAGES } from './languages';
import { I18nService } from './i18n.service';
import { ToastService } from '../services/toast.service';

const AUTO = 'auto';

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
            border-radius: 0.4rem;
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
    `,
})
export class LanguageChoiceComponent extends BaseComponent {
    isForeign: boolean;
    items: { id: string; lang: string; name: string }[];
    selected: string;
    private readonly _languageService = di(I18nService);
    private readonly _toastService = di(ToastService);

    constructor() {
        super();
        const service = this._languageService;
        this.isForeign = service.language !== DEFAULT_LANGUAGE;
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
        const { value } = select;
        const language = value === AUTO ? null : value;

        if (!(await this._languageService.choose(language))) {
            select.value = this.selected;
            this._toastService.popI18n('language.failed');
        }
    }
}
