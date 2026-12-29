import { BaseComponent } from './shared/base-component';
import { Choice } from './shared/choice-buttons.component';
import { Component, css, di, html } from 'fudgel';
import { ControllerService, isConnected } from './services/controller.service';
import { GpsService } from './services/gps.service';
import { NO_SCRIPT, OWN_SCRIPT, scripts } from './recording/scripts';
import { PreferenceService } from './services/preference.service';
import { RecordingService } from './services/recording.service';

// With this, the browser asks before the recording, and the signal is there from
// its start.
const GPS_USER = 'capture page';

// What is recorded with the CAN bus, and what the marks are for. Can be changed
// before and while recording.
@Component('capture-options', {
    style: css`
        :host {
            display: block;
        }

        h2 {
            font-size: 1.2em;
            margin: 1.25rem 0 0.25rem;
        }

        p {
            margin: 0.25rem 0 0.5rem;
        }

        .check {
            align-items: center;
            display: flex;
            gap: 0.5rem;
            min-height: 44px;
        }

        select,
        textarea {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
            box-sizing: border-box;
            color: var(--fg-color);
            font: inherit;
            max-width: 100%;
            min-height: 44px;
            padding: 0.4rem;
        }

        textarea {
            display: block;
            margin-top: 0.25rem;
            width: 100%;
        }
    `,
    template: html`
        <h2 id="script-title">{{text('capture.script')}}</h2>
        <select
            aria-labelledby="script-title"
            @change="chooseScript($event.target.value)"
        >
            <option
                *for="choice of scripts track choice.id"
                value="{{choice.id}}"
                .selected="choice.id === script"
            >
                {{choice.label}}
            </option>
        </select>
        <textarea
            *if="isOwn"
            rows="5"
            aria-label="{{text('capture.ownScript')}}"
            placeholder="{{text('capture.ownScript')}}"
            .value="ownScript"
            @input="writeScript($event.target.value)"
            @change="useScript()"
        ></textarea>
        <p *if="isOwn || hasLines">{{text('capture.scriptHelp')}}</p>
        <label class="check"
            ><input
                type="checkbox"
                .checked="hasGps"
                @change="setGps($event.target.checked)"
            />{{text('capture.gps')}}</label
        >
        <p *if="signal" role="status">{{signal}}</p>
        <p *if="!connected">
            <a href="/connect">{{text('capture.connect')}}</a>
        </p>
    `,
})
export class CaptureOptionsComponent extends BaseComponent {
    connected = false;
    // Positions are recorded.
    hasGps = false;
    hasLines = false;
    // The user writes the script. The text below the field is there from the
    // beginning. Otherwise it would come when the field is left, and move the
    // button that the user is about to press.
    isOwn = false;
    ownScript = '';
    script = NO_SCRIPT;
    scripts: Choice[] = [
        NO_SCRIPT,
        ...scripts.map((x) => x.id),
        OWN_SCRIPT,
    ].map((id) => ({ id, label: this.text(`capture.script.${id}`) }));
    // What the GPS says. Empty without it.
    signal = '';
    private readonly _gpsService = di(GpsService);
    private readonly _preferenceService = di(PreferenceService);
    private readonly _recordingService = di(RecordingService);

    constructor() {
        super();
        this.ownScript = this._preferenceService.captureOwnScript();
        this._watch(this._recordingService.state(), ({ script }) => {
            this.script = script.id;
            this.isOwn = script.id === OWN_SCRIPT;
            this.hasLines = script.lines.length > 0;
        });
        this._watch(di(ControllerService).status(), ({ state }) => {
            this.connected = isConnected(state);
        });
        this._useGps();
        this._watch(this._gpsService.state(), ({ signal }) => {
            this.hasGps = this._recordingService.wantsGps();
            // While it is off, the browser asks when the recording starts.
            this.signal =
                this.hasGps && signal !== 'off'
                    ? this.text(`gps.signal.${signal}`)
                    : '';
        });
    }

    override onDestroy() {
        super.onDestroy();

        // The page can go away while the user is still in the field.
        if (this.isOwn) {
            this.useScript();
        }

        this._gpsService.release(GPS_USER);
    }

    chooseScript(id: string) {
        this._recordingService.chooseScript(id);
    }

    setGps(enabled: boolean) {
        this._recordingService.setGps(enabled);
        this._useGps();
        // The state of the GPS can stay the same, such as while a ride uses it.
        this.hasGps = this._recordingService.wantsGps();

        if (!this.hasGps) {
            this.signal = '';
        }
    }

    writeScript(text: string) {
        this.ownScript = text;
        this._preferenceService.setCaptureOwnScript(text);
    }

    // Not for each letter: a line that is empty for a moment is still a line.
    useScript() {
        this._recordingService.setOwnScript(this.ownScript);
    }

    private _useGps() {
        if (this._recordingService.wantsGps()) {
            this._gpsService.use(GPS_USER);
        } else {
            this._gpsService.release(GPS_USER);
        }
    }
}
