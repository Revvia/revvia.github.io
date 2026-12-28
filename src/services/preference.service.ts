import { AfterWriting } from '../datatypes/after-writing';
import {
    defaultTemperatureUnit,
    TemperatureUnit,
} from '../controller/temperature';
import { defaultSpeedUnit, SpeedUnit } from '../ride/units';
import { LightDarkMode } from '../datatypes/light-dark-mode';
import {
    LocalStorageInterface,
    LocalStorageService,
} from './local-storage.service';

export class PreferenceService {
    lightDarkMode: LocalStorageInterface<LightDarkMode>;
    // The last total weight that was entered, in kg
    weight = LocalStorageService.number('rideWeight');
    private _afterWriting: AfterWriting;
    private _afterWritingStorage = LocalStorageService.enum<AfterWriting>(
        'afterWriting',
        AfterWriting
    );
    private _gps = false;
    private _gpsStorage = LocalStorageService.list('gps', [true, false]);
    private _needsProof: boolean;
    private _proofStorage = LocalStorageService.list('restartProof', [
        true,
        false,
    ]);
    private _speedStorage = LocalStorageService.enum<SpeedUnit>(
        'speedUnit',
        SpeedUnit
    );
    private _speedUnit: SpeedUnit;
    private _temperatureStorage: LocalStorageInterface<TemperatureUnit>;
    // Also kept here, for when it can't be saved
    private _temperatureUnit: TemperatureUnit;

    constructor(language = globalThis.navigator?.language || '') {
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
        this.readGps();
        this._afterWriting =
            this._afterWritingStorage.getItem() ?? AfterWriting.RESTART;
        this._needsProof = this._proofStorage.getItem() ?? true;
        this._speedUnit =
            this._speedStorage.getItem() ?? defaultSpeedUnit(language);
    }

    afterWriting() {
        return this._afterWriting;
    }

    // The user turned it on.
    gps() {
        return this._gps;
    }

    // Settings only count as kept when something proves that the controller has
    // restarted.
    needsProof() {
        return this._needsProof;
    }

    // Another tab can change it.
    readGps() {
        this._gps = this._gpsStorage.getItem() ?? false;
    }

    setAfterWriting(value: AfterWriting) {
        this._afterWriting = value;
        this._afterWritingStorage.setItem(value);
    }

    setGps(enabled: boolean) {
        this._gps = enabled;
        this._gpsStorage.setItem(enabled);
    }

    setNeedsProof(needsProof: boolean) {
        this._needsProof = needsProof;
        this._proofStorage.setItem(needsProof);
    }

    // Also for distances, heights and weights
    setSpeedUnit(unit: SpeedUnit) {
        this._speedUnit = unit;
        this._speedStorage.setItem(unit);
    }

    setTemperatureUnit(unit: TemperatureUnit) {
        this._temperatureUnit = unit;
        this._temperatureStorage.setItem(unit);
    }

    speedUnit() {
        return this._speedUnit;
    }

    temperatureUnit() {
        return this._temperatureUnit;
    }
}
