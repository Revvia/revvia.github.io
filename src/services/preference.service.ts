import { LightDarkMode } from '../datatypes/light-dark-mode';
import {
    LocalStorageInterface,
    LocalStorageService,
} from './local-storage.service';

export class PreferenceService {
    lightDarkMode: LocalStorageInterface<LightDarkMode>;

    constructor() {
        const preferenceVersion =
            LocalStorageService.number('preferenceVersion');

        if (preferenceVersion.getItem() !== 1) {
            preferenceVersion.setItem(1);
        }

        this.lightDarkMode = LocalStorageService.enum<LightDarkMode>(
            'lightDarkMode',
            LightDarkMode
        );
    }
}
