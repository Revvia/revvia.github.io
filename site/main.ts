import { bootstrap, LANGUAGES } from '../src/index';

// Handle 404 redirections for hosting a single page app on GitHub.
// https://www.smashingmagazine.com/2016/08/sghpa-single-page-app-hack-github-pages/
const redirectKey = 'redirect';

try {
    const redirect = sessionStorage.getItem(redirectKey);
    sessionStorage.removeItem(redirectKey);

    if (redirect && redirect !== location.href) {
        history.pushState(null, '', redirect);
    }
} catch (_ignore) {
    // Storage is blocked. The app starts with its first page.
}

// Eruda is a developer console for mobile browsers. It is only for development:
// a production build removes this block, so a link can't load it.
if (import.meta.env.DEV && window.location.href.includes('eruda')) {
    try {
        const { default: eruda } = await import('eruda');
        eruda.init();
    } catch (error) {
        console.error('Unable to load Eruda', error);
    }
}

// Choose them in the app settings: the unfinished languages for their translators,
// and one to test the layout from right to left.
if (import.meta.env.DEV) {
    const { PSEUDO_LANGUAGE, pseudoLanguage } =
        await import('../src/i18n/pseudo');
    const { ALL_LANGUAGES } = await import('../src/i18n/languages');
    Object.assign(LANGUAGES, ALL_LANGUAGES, {
        [PSEUDO_LANGUAGE]: pseudoLanguage,
    });
}

await bootstrap();
