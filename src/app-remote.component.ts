import { BaseComponent } from './shared/base-component';
import { Choice } from './shared/choice-buttons.component';
import { Component, ControllerMetadata, css, di, html, metadata } from 'fudgel';
import { ControllerService, isConnected } from './services/controller.service';
import { Direction, REMOTE_LEVELS } from './controller/remote-control';
import { focusHeading, focusNew } from './shared/focus-heading';
import { isRemoteActive, RemoteService } from './services/remote.service';
import { showRemote, ShownRemote } from './controller/show-remote';

const DEFAULT_LEVEL = '10';
// A key that is held repeats much faster than this, once it does.
const KEY_SILENCE = 1000;

const findLimits = (level: string) =>
    REMOTE_LEVELS.find((x) => `${x.throttle}` === level);

// Turns the motor for as long as a button is held. RemoteService does everything,
// and stops when the user leaves this page.
@Component('app-remote', {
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

        .problem {
            background-color: var(--danger-bg);
        }

        .check {
            align-items: center;
            display: flex;
            gap: 0.5rem;
            margin: 0.5rem 0;
            min-height: 44px;
        }

        .check input {
            flex: none;
            height: 1.4rem;
            width: 1.4rem;
        }

        .values {
            display: grid;
            gap: 0.25rem;
            grid-template-columns: repeat(3, 1fr);
            margin: 0 0 0.5rem;
            text-align: center;
        }

        dt {
            color: var(--muted);
            font-size: 0.9em;
        }

        dd {
            font-size: 1.4em;
            font-variant-numeric: tabular-nums;
            font-weight: bold;
            margin: 0;
        }

        .hint {
            min-height: 2.8em;
        }

        .stop {
            font-size: 1.4em;
            font-weight: bold;
            min-height: 72px;
            width: 100%;
        }

        .level {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem 0.75rem;
            margin-bottom: 0.75rem;
        }

        .directions {
            display: grid;
            gap: 0.75rem;
            grid-template-columns: 1fr 1fr;
            margin-top: 0.75rem;
        }

        /* The finger stays on it, so nothing else may happen: no scrolling, no menu
           and no selected text. */
        .hold {
            font-size: 1.2em;
            min-height: 120px;
            padding: 0.25rem;
            touch-action: none;
            user-select: none;
            -webkit-touch-callout: none;
            -webkit-user-select: none;
        }

        .held {
            background-color: var(--active-background-color);
            border-color: var(--link-color);
            box-shadow: inset 0 0 0 4px var(--link-color);
        }

        /* A phone on its side. Everything stays in view. */
        @media (max-height: 500px) {
            .hint {
                min-height: 0;
            }

            /* The buttons for the throttle are next to STOP, and say "%". */
            .top {
                align-items: center;
                display: flex;
                gap: 0.75rem;
            }

            .level {
                flex: none;
                margin: 0;
            }

            .level-label {
                display: none;
            }

            .stop {
                flex: 1;
                min-height: 52px;
                width: auto;
            }

            .hold {
                min-height: 72px;
            }
        }
    `,
    template: html`
        <page-title id="remote.title"></page-title>
        <page-notices page="remote"></page-notices>
        <div *if="shown.view === 'form'">
            <div class="box">
                <h2>⚠ {{text('remote.dangerTitle')}}</h2>
                <p>
                    <b>{{text('remote.untested')}}</b>
                </p>
                <ul>
                    <li>{{text('remote.dangerWheel')}}</li>
                    <li>{{text('remote.dangerSwitch')}}</li>
                    <li>{{text('remote.dangerIgnored')}}</li>
                </ul>
                <label class="check"
                    ><input
                        type="checkbox"
                        .checked="isReady"
                        @change="setReady($event.target.checked)"
                    />{{text('remote.confirm')}}</label
                >
            </div>
            <h2>{{text('remote.level')}}</h2>
            <choice-buttons
                label="{{text('remote.level')}}"
                .choices="levels"
                .selected="level"
                @choose="setLevel($event.detail)"
            ></choice-buttons>
            <p *if="!connected">{{text('remote.offline')}}</p>
            <p>
                <button
                    class="danger"
                    .disabled="!connected || !isReady"
                    @click="start()"
                >
                    {{text('remote.start')}}
                </button>
            </p>
        </div>
        <div *if="shown.view === 'control'">
            <p class="hint" role="status">{{hint || shown.status}}</p>
            <dl class="values">
                <div *for="value of shown.values track value.id">
                    <dt>{{value.label}}</dt>
                    <dd>{{value.value}}</dd>
                </div>
            </dl>
            <div class="top">
                <div class="level">
                    <span class="level-label" aria-hidden="true"
                        >{{text('remote.level')}}</span
                    >
                    <choice-buttons
                        label="{{text('remote.level')}}"
                        .choices="levels"
                        .disabled="!shown.canChangeLevel"
                        .selected="level"
                        @choose="setLevel($event.detail)"
                    ></choice-buttons>
                </div>
                <button
                    class="danger stop"
                    @pointerdown="stop()"
                    @click="stop()"
                >
                    {{text('remote.stop')}}
                </button>
            </div>
            <div *if="shown.hasButtons" class="directions">
                <button
                    *for="button of directions track button.id"
                    class="hold {{held === button.id ? 'held' : ''}}"
                    .disabled="!shown.canPress"
                    @pointerdown="point(button.id, $event)"
                    @pointerup="release()"
                    @pointercancel="release()"
                    @lostpointercapture="release()"
                    @pointermove="move($event)"
                    @mouseup="release()"
                    @keydown="pressKey(button.id, $event)"
                    @keyup="release()"
                    @blur="blur(button.id)"
                    @contextmenu.prevent="ignore()"
                >
                    {{button.label}}
                </button>
            </div>
        </div>
        <div *if="shown.view === 'done'">
            <div role="alert">
                <p *if="shown.mayTurn" class="box problem">
                    <b>⚠ {{text('remote.mayTurn')}}</b>
                </p>
                <p class="ended">{{shown.status}}</p>
            </div>
            <p *if="shown.hasOldFault">{{text('remote.oldFault')}}</p>
            <p *if="shown.changesGear">{{text('remote.gear')}}</p>
            <button @click="again()">{{text('remote.again')}}</button>
        </div>
        <p *if="shown.view !== 'control'">
            <a class="button" href="/controller">{{text('changes.back')}}</a>
        </p>
    `,
})
export class AppRemoteComponent extends BaseComponent {
    connected = false;
    readonly directions: { id: Direction; label: string }[] = [
        { id: 'reverse', label: this.text('remote.reverse') },
        { id: 'forward', label: this.text('remote.forward') },
    ];
    held: Direction | '' = '';
    // Why nothing happened after a button was pressed
    hint = '';
    isReady = false;
    level = DEFAULT_LEVEL;
    readonly levels: Choice[] = REMOTE_LEVELS.map(({ throttle }) => ({
        id: `${throttle}`,
        label: this.text('remote.percent', { percent: throttle }),
    }));
    [metadata]!: ControllerMetadata;
    shown: ShownRemote;
    private _keyTimer?: ReturnType<typeof setTimeout>;
    private readonly _onKey = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
            this.stop();
        }
    };
    private readonly _remoteService = di(RemoteService);

    constructor() {
        super();
        this.shown = showRemote(this._remoteService.snapshot(), this._text);
        this._watch(this._remoteService.state(), (state) => {
            const { view } = this.shown;
            this.shown = showRemote(state, this._text);

            if (state.phase !== 'running') {
                this.held = '';
            }

            if (state.isStanding) {
                this.hint = '';
            }

            if (view !== this.shown.view && this.shown.view === 'done') {
                this.isReady = false;
                focusNew(this[metadata].host, '.ended');
            } else if (view !== this.shown.view) {
                // The button that was used is gone.
                focusHeading(this[metadata].host);
            }
        });
        this._watch(di(ControllerService).status(), ({ state }) => {
            this.connected = isConnected(state);
        });
        document.addEventListener('keydown', this._onKey);
    }

    // Another page was opened, so there is no button for stopping any more.
    override onDestroy() {
        document.removeEventListener('keydown', this._onKey);
        clearTimeout(this._keyTimer);

        if (isRemoteActive(this._remoteService.snapshot())) {
            this._remoteService.stop({ id: 'left' });
        } else {
            this._remoteService.close();
        }

        super.onDestroy();
    }

    again() {
        this._remoteService.close();
    }

    // The focus moves to the button that was just pressed. That is no reason to
    // release that one.
    blur(direction: Direction) {
        if (this.held === direction) {
            this.release();
        }
    }

    ignore() {
        // A long press opens no menu.
    }

    // Holding the key repeats it. The name can not be "key", because that is the index
    // inside of *for.
    pressKey(direction: Direction, event: KeyboardEvent) {
        if (event.key !== ' ' && event.key !== 'Enter') {
            return;
        }

        event.preventDefault();

        if (!event.repeat) {
            this._press(direction);
        }

        // Nothing else ends a press when the browser never tells that the key is up.
        // Not every keyboard repeats, so only after it did.
        clearTimeout(this._keyTimer);

        if (event.repeat && this.held) {
            this._keyTimer = setTimeout(() => this.release(), KEY_SILENCE);
        }
    }

    // Without this, a mouse only tells that its left button is up after the other
    // buttons are up too.
    move(event: PointerEvent) {
        if (this.held && !(event.buttons & 1)) {
            this.release();
        }
    }

    point(direction: Direction, event: PointerEvent) {
        if (event.button !== 0) {
            return;
        }

        // The end is noticed here, also when the finger moves away from the button.
        (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
        this._press(direction);
    }

    release() {
        clearTimeout(this._keyTimer);
        this.held = '';
        this._remoteService.release();
    }

    // Before the start, and between two presses. The next press uses it.
    setLevel(level: string) {
        const limits = findLimits(level);

        if (
            limits &&
            (this.shown.view === 'form' ||
                this._remoteService.changeLimits(limits))
        ) {
            this.level = level;
        }
    }

    setReady(isReady: boolean) {
        this.isReady = isReady;
    }

    start() {
        const limits = findLimits(this.level);

        if (this.isReady && limits) {
            this.hint = '';
            void this._remoteService.start(limits);
        }
    }

    stop() {
        this._remoteService.stop();
    }

    private _press(direction: Direction) {
        const isRunning = this._remoteService.press(direction);
        const { phase } = this._remoteService.snapshot();

        // A second finger on the same button changes nothing.
        if (isRunning || phase !== 'running') {
            this.held = isRunning ? direction : '';
        }

        this.hint =
            !isRunning && phase === 'ready'
                ? this.text('remote.stillTurning')
                : '';
    }
}
