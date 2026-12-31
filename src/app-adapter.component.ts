import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import {
    InstallService,
    InstallState,
    isInstalling,
} from './services/install.service';
import { problemText } from './controller/problem';

const BEFORE = ['unplug', 'plug', 'hold', 'choose'];
const AFTER = ['press', 'base', 'light'];

// Installs the firmware of the homemade Bluetooth CAN adapter over USB.
// InstallService does everything, so it continues on other pages.
@Component('app-adapter', {
    style: css`
        :host {
            box-sizing: border-box;
            display: block;
            max-width: 45rem;
            overflow-wrap: anywhere;
            padding: 0.5rem;
        }

        h2 {
            font-size: 1.2em;
            margin: 1.25rem 0 0.25rem;
        }

        p {
            margin: 0.25rem 0 0.5rem;
        }

        ol {
            margin: 0.25rem 0 0.5rem;
            padding-inline-start: 1.75rem;
        }

        li {
            margin: 0.4rem 0;
        }

        progress {
            height: 1.5rem;
            width: 100%;
        }

        .notice {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            margin: 0.5rem 0;
            padding: 0.25rem 0.5rem;
        }

        .error {
            background-color: var(--danger-bg);
            border-inline-start-color: var(--danger);
        }

        .result {
            background-color: var(--ok-bg);
            margin: 0.5rem 0;
            padding: 0.25rem 0.5rem;
        }

        .result h2 {
            margin-top: 0.25rem;
        }

        .main {
            font-size: min(1.2em, 9vw);
            margin: 0.5rem 0;
            min-height: 60px;
        }
    `,
    template: html`
        <page-title id="install.title"></page-title>
        <p>{{text('install.intro')}}</p>
        <p class="notice">⚠ {{text('install.warning')}}</p>
        <p *if="!supported" class="notice">{{text('install.unsupported')}}</p>
        <p *if="error" class="notice error" role="alert">{{error}}</p>
        <div *if="running">
            <p role="status">{{status}}</p>
            <progress
                max="100"
                aria-label="{{text('install.title')}}"
                .value="percent"
            ></progress>
            <p>{{text('install.keepConnected')}}</p>
        </div>
        <div *if="done" class="result">
            <h2 role="status">✓ {{text('install.done')}}</h2>
            <p>{{text('install.doneCheck')}}</p>
            <ol>
                <li *for="id of after track id">
                    {{text('install.after.' + id)}}
                </li>
            </ol>
        </div>
        <div *if="!running">
            <h2>{{text('install.before')}}</h2>
            <p>{{text('install.replaces')}}</p>
            <ol>
                <li *for="id of before track id">
                    {{text('install.step.' + id)}}
                </li>
            </ol>
            <button
                class="{{done ? '' : 'primary'}} main"
                .disabled="!supported"
                @click="start()"
            >
                {{text(done ? 'install.again' : 'install.start')}}
            </button>
        </div>
    `,
})
export class AppAdapterComponent extends BaseComponent {
    after = AFTER;
    before = BEFORE;
    done = false;
    error = '';
    percent = 0;
    running = false;
    status = '';
    supported: boolean;
    private readonly _installService = di(InstallService);

    constructor() {
        super();
        this.supported = this._installService.supported();
        this._watch(this._installService.state(), (state) => this._show(state));
    }

    start() {
        this._installService.install();
    }

    private _show(state: InstallState) {
        // Rounded down, so that 100 is only shown when everything is sent. The
        // comparison comes after that.
        const percent = Math.floor(state.progress * 100);
        const step =
            state.step === 'writing' && percent === 100
                ? 'verifying'
                : state.step;
        this.done = step === 'done';
        this.error = state.error ? problemText(state.error, this._text) : '';
        this.percent = percent;
        this.running = isInstalling(state);
        this.status = this.running
            ? this.text(`install.state.${step}`, { percent })
            : '';
    }
}
