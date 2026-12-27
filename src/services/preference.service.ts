import {
    defaultTemperatureUnit,
    TemperatureUnit,
} from '../controller/temperature';
import { LightDarkMode } from '../datatypes/light-dark-mode';
import {
    LocalStorageInterface,
    LocalStorageService,
} from './local-storage.service';

export class PreferenceService {
    lightDarkMode: LocalStorageInterface<LightDarkMode>;
    private _temperatureStorage: LocalStorageInterface<TemperatureUnit>;
    // Also kept here, for when it can't be saved
    private _temperatureUnit: TemperatureUnit;

    constructor(language = globalThis.navigator?.language || '') {
        const preferenceVersion =
            LocalStorageService.number('preferenceVersion');

        if (preferenceVersion.getItem() !== 1) {
            preferenceVersion.setItem(1);
        }

        this.lightDarkMode = LocalStorageService.enum<LightDarkMode>(
            'lightDarkMode',
            LightDarkMode
        );
        this._temperatureStorage = LocalStorageService.enum<TemperatureUnit>(
            'temperatureUnit',
            TemperatureUnit
        );
        this._temperatureUnit =
            this._temperatureStorage.getItem() ??
            defaultTemperatureUnit(language);
    }

    setTemperatureUnit(unit: TemperatureUnit) {
        this._temperatureUnit = unit;
        this._temperatureStorage.setItem(unit);
    }

    temperatureUnit() {
        return this._temperatureUnit;
    }
}
