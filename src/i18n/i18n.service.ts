import { fillText, TextValues } from './fill-text';
import { languages, LanguageData } from './languages';

export class I18nService {
    private _data: LanguageData = languages[''];

    get(id: string, values?: TextValues) {
        const text = this._data[id] || id;

        return values ? fillText(text, values) : text;
    }

    set(language: string) {
        for (const lang of [language, language.split('-')[0], '']) {
            const data = languages[lang];

            if (data) {
                this._data = data;
                const html = document.getElementsByTagName('html')[0];

                if (html) {
                    html.setAttribute('lang', language);
                }

                const title = document.getElementsByTagName('title')[0];

                if (title) {
                    title.textContent = this.get('app.title');
                }

                return;
            }
        }
    }
}
