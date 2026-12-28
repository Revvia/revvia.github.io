import type { LanguageInfo } from '../../i18n/languages';

export const info: LanguageInfo = {
    dir: 'rtl',
    load: () => import('./index'),
    name: 'العربية',
};
