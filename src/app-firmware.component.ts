import { BaseComponent } from './shared/base-component';
import { checkFirmware, FirmwareImage } from './firmware/image';
import { combineLatest } from 'rxjs';
import { Component, ControllerMetadata, css, di, html, metadata } from 'fudgel';
import { ConfirmService } from './services/confirm.service';
import { ControllerService, isConnected } from './services/controller.service';
import { FileService } from './services/file.service';
import {
    FirmwareResult,
    FirmwareService,
    FirmwareState,
    isBroken,
} from './services/firmware.service';
import { focusHeading, focusNew } from './shared/focus-heading';
import { problemText } from './controller/problem';
import { SerialService } from './services/serial.service';

type View = 'done' | 'form' | 'progress';

const ANSWERS: (FirmwareResult | null)[] = ['answers', 'different', 'same'];

const viewOf = ({ phase }: FirmwareState): View =>
    phase === 'idle' ? 'form' : phase === 'done' ? 'done' : 'progress';

const canCancel = ({ phase }: FirmwareState) =>
    phase === 'reading' || phase === 'storing';

// Uploads the user's own firmware file. FirmwareService does everything, and goes on
// when the user opens another page.
@Component('app-firmware', {
    style: css`
        :host {
            box-sizing: border-box;
            display: block;
            max-width: 40rem;
            padding: 0.5rem;
        }

        h2 {
            font-size: 1.1em;
            margin: 0;
        }

        p,
        ul {
            margin: 0.5rem 0;
            overflow-wrap: anywhere;
        }

        .box {
            border: 2px solid var(--danger);
            margin-bottom: 0.75rem;
            padding: 0.5rem;
        }

        .notice {
            background-color: var(--warning-bg);
            padding: 0.25rem 0.5rem;
        }

        .problem {
            background-color: var(--danger-bg);
        }

        .file {
            font-weight: bold;
        }

        progress {
            width: 100%;
        }
    `,
    template: html`
        <page-title id="firmware.title"></page-title>
        <page-notices page="firmware"></page-notices>
        <div *if="view === 'form'">
            <div class="box">
                <h2>⚠ {{text('firmware.dangerTitle')}}</h2>
                <ul>
                    <li>{{text('firmware.dangerFile')}}</li>
                    <li>{{text('firmware.dangerFail')}}</li>
                    <li>{{text('firmware.dangerReady')}}</li>
                </ul>
            </div>
            <p>
                <button @click="choose()">{{text('firmware.choose')}}</button>
            </p>
            <div role="status">
                <p *if="file" class="file">{{file}}</p>
                <p *if="fileError" class="notice">⚠ {{fileError}}</p>
            </div>
            <p *if="!hasAdapter">
                <a href="/connect">{{text('firmware.needAdapter')}}</a>
            </p>
            <p *if="hasAdapter && !isReady" role="status">
                {{text('firmware.waiting')}}
            </p>
            <p *if="hasAdapter && isSilent" class="notice">
                ⚠ {{text('firmware.silent')}}
            </p>
            <p>
                <button class="danger" .disabled="!canStart" @click="start()">
                    {{text('firmware.start')}}
                </button>
            </p>
        </div>
        <div *if="view === 'progress'">
            <p role="status">{{status}}</p>
            <progress *if="hasProgress" max="1" value="{{progress}}"></progress>
            <progress *if="!hasProgress"></progress>
            <p *if="hasSignals">{{text('firmware.signals')}}</p>
            <p *if="canCancel">
                <button @click="cancel()">{{text('action.cancel')}}</button>
            </p>
        </div>
        <div *if="view === 'done'">
            <div role="alert" class="ended {{isBroken ? 'box problem' : ''}}">
                <p><b>{{status}}</b></p>
                <p *if="error">{{error}}</p>
                <p *if="isConfirmed">{{text('firmware.confirmed')}}</p>
                <p *if="isBroken">
                    {{text(isDirect ? 'firmware.retryDirect' :
                    'firmware.retry')}}
                </p>
            </div>
            <p *if="hasSignals">{{text('firmware.signals')}}</p>
            <button @click="again()">
                {{text(isBroken ? 'action.tryAgain' : 'firmware.again')}}
            </button>
        </div>
        <p *if="view !== 'progress'">
            <a class="button" href="/controller">{{text('changes.back')}}</a>
        </p>
        <docs-link page="guides/firmware-upload"></docs-link>
    `,
})
export class AppFirmwareComponent extends BaseComponent {
    canCancel = false;
    canStart = false;
    error = '';
    // What the chosen file is
    file = '';
    fileError = '';
    // An adapter that can do this is connected.
    hasAdapter = false;
    hasProgress = false;
    // What the beeps of the blue adapter mean. When it is broken, firmware.retry says what to
    // do instead.
    hasSignals = false;
    isBroken = false;
    isConfirmed = false;
    isDirect = false;
    isReady = false;
    isSilent = false;
    [metadata]!: ControllerMetadata;
    progress = 0;
    status = '';
    view: View;
    private readonly _confirmService = di(ConfirmService);
    private readonly _controllerService = di(ControllerService);
    private readonly _fileService = di(FileService);
    private readonly _firmwareService = di(FirmwareService);
    // Counts how often there was no connection
    private _ended = 0;
    private _image: FirmwareImage | null = null;
    private readonly _serialService = di(SerialService);

    constructor() {
        super();
        // Set first, so nothing takes the focus while the page opens
        const state = this._firmwareService.snapshot();
        this.view = viewOf(state);
        this.canCancel = canCancel(state);
        this._watch(this._firmwareService.state(), (state) =>
            this._show(state)
        );
        this._watch(
            combineLatest([
                this._controllerService.status(),
                this._serialService.state(),
            ]),
            ([{ state }]) => {
                this._ended += isConnected(state) ? 0 : 1;
                this.hasAdapter =
                    isConnected(state) &&
                    (this._controllerService.isBridge ||
                        this._serialService.isBlueAdapter());
                this.isSilent = state === 'noAnswer';
                // Until the first answer, nobody knows if it is silent.
                this.isReady =
                    this.hasAdapter &&
                    !['reading', 'searching'].includes(state);
                this._showStart();
            }
        );
    }

    override onDestroy() {
        // What to do about a broken controller stays until the user closes it.
        if (!this.isBroken) {
            this._firmwareService.close();
        }

        super.onDestroy();
    }

    again() {
        this._firmwareService.close();
    }

    cancel() {
        this._firmwareService.cancel();
    }

    async choose() {
        const file = await this._fileService.openFirmware();
        this._image = null;
        this.file = '';
        this.fileError = '';
        this._showStart();

        try {
            const image = await checkFirmware(file);
            this._image = image;
            this.file = image.known
                ? this.text('firmware.known', { ...image.known })
                : this.text('firmware.unknown');
        } catch (error) {
            this.fileError = problemText(error, this._text);
        }

        this._showStart();
    }

    async start() {
        const { _ended: ended, _image: image, isSilent } = this;

        if (!image || !this.canStart) {
            return;
        }

        // Without an answer, nothing else shows what is connected.
        const isSure =
            (!!image.known && !isSilent) ||
            (await this._confirmService.ask({
                action: this.text('firmware.start'),
                question: this.text(
                    isSilent
                        ? this._controllerService.isBridge
                            ? 'firmware.silentQuestionDirect'
                            : 'firmware.silentQuestion'
                        : 'firmware.unknownQuestion'
                ),
                title: this.text('firmware.title'),
            }));

        // Another file or connection takes another press.
        if (
            isSure &&
            this.canStart &&
            this._ended === ended &&
            this._image === image &&
            this.isSilent === isSilent
        ) {
            await this._firmwareService.start(image, isSilent);
        }
    }

    private _show(state: FirmwareState) {
        const { error, isConfirmed, isDirect, phase, progress, result } = state;
        const before = this.view;
        const couldCancel = this.canCancel;
        this.view = viewOf(state);
        this.canCancel = canCancel(state);
        this.error = error ?? '';
        this.isBroken = isBroken(result);
        this.isConfirmed = isConfirmed;
        this.isDirect = isDirect;
        this.hasProgress = phase === 'storing' || phase === 'sending';
        this.hasSignals =
            !isDirect &&
            (phase === 'installing' ||
                phase === 'checking' ||
                ANSWERS.includes(result));
        this.progress = progress;
        this.status = result
            ? this.text(`firmware.result.${result}`)
            : phase === 'idle' || phase === 'done'
              ? ''
              : this.text(`firmware.phase.${phase}`);

        if (this.view === before && this.canCancel === couldCancel) {
            return;
        }

        // The button that was used is gone.
        if (this.view === 'done') {
            focusNew(this[metadata].host, '.ended');
        } else {
            focusHeading(this[metadata].host);
        }
    }

    private _showStart() {
        this.canStart = !!this._image && this.isReady;
    }
}
