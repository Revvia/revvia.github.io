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
    // How the last recording of the CAN bus was started
    captureBitRate = LocalStorageService.number('captureBitRate');
    captureSource = LocalStorageService.string('captureSource');
    lightDarkMode: LocalStorageInterface<LightDarkMode>;
    // The last total weight that was entered, in kg
    weight = LocalStorageService.number('rideWeight');
    private _afterWriting: AfterWriting;
    private _afterWritingStorage = LocalStorageService.enum<AfterWriting>(
        'afterWriting',
        AfterWriting
    );
    // The user knows what a wrong speed does. One for each speed.
    private _agreedBitRates = new Set<number>();
    private _captureGps: boolean;
    private _captureGpsStorage = LocalStorageService.list('captureGps', [
        true,
        false,
    ]);
    private _captureOwnScript: string;
    private _captureOwnScriptStorage =
        LocalStorageService.string('captureOwnScript');
    private _captureScript: string;
    private _captureScriptStorage = LocalStorageService.string('captureScript');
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
        this._captureGps = this._captureGpsStorage.getItem() ?? false;
        this.readGps();
        this._captureOwnScript = this._captureOwnScriptStorage.getItem() ?? '';
        this._captureScript = this._captureScriptStorage.getItem() ?? '';
        this._afterWriting =
            this._afterWritingStorage.getItem() ?? AfterWriting.RESTART;
        this._needsProof = this._proofStorage.getItem() ?? false;
        this._speedUnit =
            this._speedStorage.getItem() ?? defaultSpeedUnit(language);
    }

    afterWriting() {
        return this._afterWriting;
    }

    // The user continued after the warning about this speed.
    agreeBitRate(bitRate: number) {
        this._agreedBitRates.add(bitRate);
        this._agreedStorage(bitRate).setItem(true);
    }

    // Recordings of the CAN bus get positions. They also need gps().
    captureGps() {
        return this._captureGps;
    }

    captureOwnScript() {
        return this._captureOwnScript;
    }

    captureScript() {
        return this._captureScript;
    }

    // The user turned it on.
    gps() {
        return this._gps;
    }

    hasAgreedBitRate(bitRate: number) {
        return (
            this._agreedBitRates.has(bitRate) ||
            !!this._agreedStorage(bitRate).getItem()
        );
    }

    // Settings only count as kept when something proves that the controller has
    // restarted.
    needsProof() {
        return this._needsProof;
    }

    // Another tab can change it.
    readGps() {
        this._gps = this._gpsStorage.getItem() ?? false;
        this._captureGps &&= this._gps;
    }

    setAfterWriting(value: AfterWriting) {
        this._afterWriting = value;
        this._afterWritingStorage.setItem(value);
    }

    setCaptureGps(enabled: boolean) {
        this._captureGps = enabled;
        this._captureGpsStorage.setItem(enabled);
    }

    setCaptureOwnScript(text: string) {
        this._captureOwnScript = text;
        this._captureOwnScriptStorage.setItem(text);
    }

    setCaptureScript(id: string) {
        this._captureScript = id;
        this._captureScriptStorage.setItem(id);
    }

    // Turning it off is for recordings too. Turning it on for something else must
    // not bring their positions back.
    setGps(enabled: boolean) {
        this._gps = enabled;
        this._gpsStorage.setItem(enabled);

        if (!enabled) {
            this.setCaptureGps(false);
        }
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

    private _agreedStorage(bitRate: number) {
        return LocalStorageService.list(`captureAgreed${bitRate}`, [true]);
    }
}
