import { BaseComponent } from '../shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { DEFAULT_LANGUAGE, LANGUAGES } from './languages';
import { enUS } from '../lang/en-us';
import { I18nService } from './i18n.service';
import { TERMS_ID } from './terms';

// The terms of use, in one language at a time. The English ones are what counts,
// so they are always one tap away.
@Component('terms-text', {
    style: css`
        :host {
            display: block;
        }

        p {
            margin: 0.5rem 0;
        }
    `,
    template: html`
        <p *if="isForeign">{{text(note)}}</p>
        <button *if="hasTranslation" @click="toggle()">
            {{text(isEnglish ? 'welcome.termsShowTranslation' :
            'welcome.termsShowEnglish')}}
        </button>
        <div #ref="terms" lang="{{language}}" dir="{{direction}}"></div>
    `,
})
export class TermsTextComponent extends BaseComponent {
    direction = '';
    hasTranslation: boolean;
    isEnglish: boolean;
    isForeign: boolean;
    language = '';
    // About what is shown below it
    note = '';
    terms: HTMLElement | null = null;
    private readonly _languageService = di(I18nService);

    constructor() {
        super();
        this.isForeign = this._languageService.language !== DEFAULT_LANGUAGE;
        this.hasTranslation = this._languageService.terms() !== null;
        this.isEnglish = !this.hasTranslation;
    }

    onViewInit() {
        this._show();
    }

    toggle() {
        this.isEnglish = !this.isEnglish;
        this._show();
    }

    private _show() {
        const translated = this.isEnglish
            ? null
            : this._languageService.terms();
        this.language =
            translated === null
                ? DEFAULT_LANGUAGE
                : this._languageService.language;
        this.note = !this.isEnglish
            ? 'welcome.termsTranslated'
            : this.hasTranslation
              ? 'welcome.termsOriginal'
              : 'welcome.termsEnglish';
        this.direction = LANGUAGES[this.language].dir;

        if (this.terms) {
            this.terms.innerHTML = translated ?? enUS[TERMS_ID];
        }
    }
}
