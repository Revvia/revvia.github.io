import type { LanguageInfo } from '../../i18n/languages';

export const info: LanguageInfo = {
    dir: 'ltr',
    load: () => import('./index'),
    name: 'Bahasa Indonesia',
};
