import type { LanguageInfo } from '../../i18n/languages';

export const info: LanguageInfo = {
    dir: 'ltr',
    // Delete this line when everything is translated and checked.
    isUnfinished: true,
    load: () => import('./index'),
    name: 'Bahasa Indonesia',
};
