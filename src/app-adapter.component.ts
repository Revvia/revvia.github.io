import { BaseComponent } from './shared/base-component';
import { Component, ControllerMetadata, css, di, html, metadata } from 'fudgel';
import { showTop } from './shared/focus-heading';
import {
    InstallService,
    InstallState,
    isInstalling,
} from './services/install.service';
import { problemText } from './controller/problem';

const ADAPTER_PATH = '/adapter';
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

        figure {
            margin: 0.75rem 0;
            max-width: 22rem;
        }

        img {
            display: block;
            height: auto;
            width: 100%;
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
        <p>{{text('install.board')}}</p>
        <adapter-link></adapter-link>
        <p class="notice">⚠ {{text('install.warning')}}</p>
        <p *if="!supported" class="notice">{{text('install.unsupported')}}</p>
        <p *if="error" class="notice error" role="alert">{{error}}</p>
        <p *if="cancelled" class="notice" role="alert">
            {{text('install.cancelled')}}
        </p>
        <p role="status">{{status}}</p>
        <div *if="running">
            <progress
                max="100"
                aria-label="{{text('install.title')}}"
                .value="percent"
            ></progress>
            <p aria-hidden="true">{{percent}} %</p>
            <p>{{text('install.keepConnected')}}</p>
        </div>
        <div *if="done" class="result">
            <h2>✓ {{text('install.done')}}</h2>
            <ol>
                <li *for="id of after track id">
                    {{text('install.after.' + id)}}
                </li>
            </ol>
            <docs-link page="guides/recording"></docs-link>
        </div>
        <div *if="!running">
            <h2>{{text('install.before')}}</h2>
            <p>{{text('install.replaces')}}</p>
            <figure>
                <img src="/adapter.jpg" alt="" width="720" height="540" />
                <figcaption>{{text('install.picture')}}</figcaption>
            </figure>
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
            <docs-link *if="!done" page="guides/recording"></docs-link>
        </div>
    `,
})
export class AppAdapterComponent extends BaseComponent {
    after: string[] = [];
    before = BEFORE;
    cancelled = false;
    done = false;
    error = '';
    percent = 0;
    running = false;
    status = '';
    supported: boolean;
    [metadata]!: ControllerMetadata;
    private readonly _installService = di(InstallService);

    constructor() {
        super();
        this.supported = this._installService.supported();
        this._watch(this._installService.state(), (state) => this._show(state));
    }

    // On another page, the user has seen how it went. In another language, this page
    // is made again and still has to say it.
    override onDestroy() {
        super.onDestroy();

        if (location.pathname !== ADAPTER_PATH) {
            this._installService.clear();
        }
    }

    start() {
        this._installService.install();
    }

    private _show(state: InstallState) {
        // Rounded down, so that 100 is only reached when everything is sent. The
        // comparison comes after that.
        const percent = Math.floor(state.progress * 100);
        const step =
            state.step === 'writing' && percent === 100
                ? 'verifying'
                : state.step;
        const wasRunning = this.running;
        this.after = [...AFTER, state.isPaired ? 'paired' : 'pair', 'use'];
        this.cancelled = state.isCancelled;
        this.done = step === 'done';
        this.error = state.error ? problemText(state.error, this._text) : '';
        this.percent = percent;
        this.running = isInstalling(state);
        // Without the number, because a screen reader says every change.
        this.status =
            this.running || this.done ? this.text(`install.state.${step}`) : '';

        if (this.running !== wasRunning) {
            // The button is gone, or a new one.
            setTimeout(() => showTop(this[metadata]?.host));
        } else if (this.error || this.cancelled) {
            // It is above the button, maybe out of view.
            setTimeout(() =>
                this[metadata]?.host
                    .querySelector('[role="alert"]')
                    ?.scrollIntoView({ block: 'nearest' })
            );
        }
    }
}
