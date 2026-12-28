import { ControllerService } from './services/controller.service';
import { di } from 'fudgel';
import { focusHeading } from './shared/focus-heading';
import { HistoryService } from './services/history.service';
import { I18nService } from './i18n/i18n.module';
import { InstallPwaService, UpdatePwaService } from './pwa/pwa.module';
import { showLightDarkMode } from './datatypes/light-dark-mode';
import { PreferenceService } from './services/preference.service';
import { UnsavedService } from './services/unsaved.service';

// Everything that is shown gets its texts when it is made. So for another
// language all of it is made again. Connections, changed settings, recordings and
// rides are in services, which stay as they are.
const showApp = () => {
    document.querySelector('app-root')?.remove();
    document.body.append(document.createElement('app-root'));
};

export const bootstrap = async () => {
    showLightDarkMode(di(PreferenceService).lightDarkMode.getItem());

    // These listen from the start, no matter which page is shown.
    di(ControllerService);
    di(HistoryService);
    di(InstallPwaService).listenForEvents();
    di(UnsavedService).listenForEvents();
    di(UpdatePwaService).listenForEvents();

    // Not shown before that, so the first page has the right language already.
    const { language, languages } = navigator;
    const i18nService = di(I18nService);
    await i18nService.init(languages?.length ? languages : [language || '']);
    showApp();
    i18nService.changed().subscribe(() => {
        showApp();
        // The list of languages is gone, and the title says the new language.
        setTimeout(() => focusHeading());
    });
};
