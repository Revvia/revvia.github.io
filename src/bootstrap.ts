import { ControllerService } from './services/controller.service';
import { di } from 'fudgel';
import { HistoryService } from './services/history.service';
import { I18nService } from './i18n/i18n.module';
import { InstallPwaService, UpdatePwaService } from './pwa/pwa.module';
import { showLightDarkMode } from './datatypes/light-dark-mode';
import { PreferenceService } from './services/preference.service';
import { UnsavedService } from './services/unsaved.service';

export const bootstrap = () => {
    showLightDarkMode(di(PreferenceService).lightDarkMode.getItem());

    setTimeout(() => {
        document.body.classList.add('transition');
    });

    di(I18nService).set(navigator.language || '');
    // These listen from the start, no matter which page is shown.
    di(ControllerService);
    di(HistoryService);
    di(InstallPwaService).listenForEvents();
    di(UnsavedService).listenForEvents();
    di(UpdatePwaService).listenForEvents();
};
