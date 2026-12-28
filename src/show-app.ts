import { focusHeading } from './shared/focus-heading';

// Everything that is shown gets its texts when it is made. So for another
// language all of it is made again. Connections, changed settings, recordings and
// rides are in services, which stay as they are.
export const showApp = () => {
    document.querySelector('app-root')?.remove();
    document.body.append(document.createElement('app-root'));
};

// In another language
export const showAppAgain = () => {
    showApp();
    // The list of languages is a new one. With the focus on it, arrow keys go on,
    // and a screen reader says the new language.
    setTimeout(() => {
        const list = document.querySelector<HTMLElement>(
            'language-choice select'
        );

        if (list) {
            list.focus();
        } else {
            focusHeading();
        }
    });
};
