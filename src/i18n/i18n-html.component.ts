import { Component, ControllerMetadata, di, metadata } from 'fudgel';
import { I18nService } from './i18n.service';
import { LANGUAGES } from './languages';

@Component('i18n-html', {
    attr: ['id'],
    template: '',
})
export class I18nHtmlComponent {
    private _i18nService = di(I18nService);
    id: string = '';
    [metadata]!: ControllerMetadata;

    onViewInit() {
        const { host, root } = this[metadata];

        if (root) {
            root.innerHTML = this._i18nService.get(this.id);
            const language = this._i18nService.languageOf(this.id);

            // It isn't translated yet.
            if (language !== this._i18nService.language) {
                host.setAttribute('lang', language);
                host.setAttribute('dir', LANGUAGES[language].dir);
            }
        }
    }
}
