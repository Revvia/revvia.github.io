import { AfterWriting } from './datatypes/after-writing';
import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { LightDarkMode, showLightDarkMode } from './datatypes/light-dark-mode';
import { PreferenceService } from './services/preference.service';
import { SpeedUnit } from './ride/units';
import { TemperatureUnit } from './controller/temperature';

const SYSTEM = 'SYSTEM';

@Component('app-settings', {
    style: css`
        :host {
            display: block;
            padding: 0.5rem;
        }

        h2 {
            font-size: 1.1em;
            margin: 1rem 0 0.25rem;
        }

        p {
            margin: 0.25rem 0 0;
        }
    `,
    template: html`
        <page-title id="settings.title"></page-title>
        <language-choice></language-choice>
        <i18n-html id="language.helpHtml"></i18n-html>
        <h2>{{text('settings.colors')}}</h2>
        <choice-buttons
            label="{{text('settings.colors')}}"
            .choices="modes"
            .selected="mode"
            @choose="chooseMode($event.detail)"
        ></choice-buttons>
        <p>{{text('settings.colorsHelp')}}</p>
        <h2>{{text('settings.speed')}}</h2>
        <choice-buttons
            label="{{text('settings.speed')}}"
            .choices="speedUnits"
            .selected="speedUnit"
            @choose="chooseSpeedUnit($event.detail)"
        ></choice-buttons>
        <p>{{text('settings.speedHelp')}}</p>
        <h2>{{text('settings.temperature')}}</h2>
        <choice-buttons
            label="{{text('settings.temperature')}}"
            .choices="units"
            .selected="unit"
            @choose="chooseUnit($event.detail)"
        ></choice-buttons>
        <p>{{text('settings.temperatureHelp')}}</p>
        <h2>{{text('settings.afterWriting')}}</h2>
        <choice-buttons
            label="{{text('settings.afterWriting')}}"
            .choices="afterWritings"
            .selected="afterWriting"
            @choose="chooseAfterWriting($event.detail)"
        ></choice-buttons>
        <p>{{text('settings.afterWritingHelp')}}</p>
        <h2>{{text('settings.restartProof')}}</h2>
        <choice-buttons
            label="{{text('settings.restartProof')}}"
            .choices="proofs"
            .selected="proof"
            @choose="chooseProof($event.detail)"
        ></choice-buttons>
        <p>{{text('settings.restartProofHelp')}}</p>
    `,
})
export class AppSettingsComponent extends BaseComponent {
    afterWriting: AfterWriting;
    afterWritings = [AfterWriting.RESTART, AfterWriting.ASK].map((id) => ({
        id,
        label: this.text(`settings.afterWriting.${id}`),
    }));
    mode: string;
    modes = [
        { id: SYSTEM, label: this.text('settings.colors.system') },
        { id: LightDarkMode.LIGHT, label: this.text('settings.colors.light') },
        { id: LightDarkMode.DARK, label: this.text('settings.colors.dark') },
    ];
    proof: string;
    proofs = ['on', 'off'].map((id) => ({
        id,
        label: this.text(`option.${id}`),
    }));
    speedUnit: SpeedUnit;
    speedUnits = [
        { id: SpeedUnit.KMH, label: 'km/h' },
        { id: SpeedUnit.MPH, label: 'mph' },
    ];
    unit: TemperatureUnit;
    units = [
        { id: TemperatureUnit.CELSIUS, label: '°C' },
        { id: TemperatureUnit.FAHRENHEIT, label: '°F' },
    ];
    private readonly _preferenceService = di(PreferenceService);

    constructor() {
        super();
        this.afterWriting = this._preferenceService.afterWriting();
        this.mode = this._preferenceService.lightDarkMode.getItem() ?? SYSTEM;
        this.proof = this._preferenceService.needsProof() ? 'on' : 'off';
        this.speedUnit = this._preferenceService.speedUnit();
        this.unit = this._preferenceService.temperatureUnit();
    }

    chooseAfterWriting(id: AfterWriting) {
        this.afterWriting = id;
        this._preferenceService.setAfterWriting(id);
    }

    chooseMode(id: string) {
        const { lightDarkMode } = this._preferenceService;
        const mode = id === SYSTEM ? null : (id as LightDarkMode);
        this.mode = id;
        showLightDarkMode(mode);

        if (mode) {
            lightDarkMode.setItem(mode);
        } else {
            lightDarkMode.reset();
        }
    }

    chooseProof(id: string) {
        this.proof = id;
        this._preferenceService.setNeedsProof(id === 'on');
    }

    chooseSpeedUnit(unit: SpeedUnit) {
        this.speedUnit = unit;
        this._preferenceService.setSpeedUnit(unit);
    }

    chooseUnit(unit: TemperatureUnit) {
        this.unit = unit;
        this._preferenceService.setTemperatureUnit(unit);
    }
}
