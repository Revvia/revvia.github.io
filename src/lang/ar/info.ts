import type { LanguageInfo } from '../../i18n/languages';

export const info: LanguageInfo = {
    dir: 'rtl',
    // Delete this line when everything is translated and checked.
    isUnfinished: true,
    load: () => import('./index'),
    name: 'العربية',
};
