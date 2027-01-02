import { BaseComponent } from './shared/base-component';
import { Component, ControllerMetadata, css, di, html, metadata } from 'fudgel';
import { EditService } from './services/edit.service';
import { ShownField } from './controller/show-fields';

// These keys change a closed list right away, one choice at a time.
const isChoosing = (key: string) =>
    /^(Arrow|Page)|^(Home|End)$/.test(key) || (key.length === 1 && key !== ' ');

// One setting: its name with an icon, which opens the explanation, and a control
// to change it. What is typed is kept in SettingsService and not in here, so
// nothing that happens in the meantime can replace it. It is used when the user
// leaves the control or presses Enter.
@Component('setting-field', {
    prop: ['field'],
    style: css`
        :host {
            display: block;
        }

        .field {
            border-inline-start: 5px solid transparent;
            padding: 0 0.5rem 0 0.25rem;
        }

        .changed {
            border-inline-start-color: var(--link-color);
        }

        .main {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0 0.5rem;
            justify-content: flex-end;
        }

        .name {
            background: none;
            border: 0;
            border-radius: 0;
            /* The control goes below instead of cutting a long word. */
            flex: 1 1 min-content;
            gap: 0.4rem;
            justify-content: flex-start;
            max-width: 100%;
            min-width: min(6rem, 100%);
            padding: 0.125rem 0;
            position: relative;
            text-align: start;
        }

        .name:hover {
            background-color: var(--hover-background-color);
        }

        .name:focus-visible {
            outline-offset: -3px;
        }

        .title {
            line-height: 1.25;
            min-width: 0;
        }

        .below {
            display: block;
            font-size: 0.85em;
        }

        .control {
            align-items: center;
            display: flex;
            gap: 0.35rem;
            max-width: 100%;
            min-height: 48px;
        }

        .value {
            font-weight: bold;
            overflow-wrap: anywhere;
        }

        .number,
        .choice {
            background-color: var(--bg-color);
            border: 1px solid var(--button-border);
            border-radius: var(--radius);
            box-sizing: border-box;
            color: var(--fg-color);
            font: inherit;
            font-weight: bold;
            min-height: 44px;
            min-width: 44px;
            padding: 0 0.4rem;
        }

        .number {
            text-align: end;
            width: 5.5rem;
        }

        /*
         * A closed list shows one line and cuts the rest, and the ends of some
         * texts are the only difference between them. So this shows the chosen
         * text, and the list is on top of it, but can't be seen.
         */
        .choice {
            align-items: center;
            display: flex;
            gap: 0.5rem;
            position: relative;
        }

        .choice:hover {
            background-color: var(--hover-background-color);
        }

        .choice:has(:focus-visible) {
            outline: 3px solid var(--link-color);
            outline-offset: 2px;
        }

        .choice::after {
            /* Not the short form. Fudgel would lose it, because of var(). */
            border-color: var(--fg-color);
            border-style: solid;
            border-width: 0 2px 2px 0;
            content: '';
            flex: none;
            height: 0.35rem;
            pointer-events: none;
            transform: rotate(45deg) translate(-2px, -2px);
            width: 0.35rem;
        }

        .chosen {
            line-height: 1.25;
            min-width: 0;
            padding: 0.25rem 0;
        }

        select {
            cursor: pointer;
            font: inherit;
            height: 100%;
            inset: 0;
            opacity: 0;
            position: absolute;
            width: 100%;
        }

        .invalid {
            border: 2px solid var(--danger);
        }

        /* Also without a unit, so that all numbers are in line. */
        .unit {
            min-width: 1.6rem;
        }

        .switch {
            cursor: pointer;
            justify-content: flex-end;
            min-width: 5rem;
        }

        .switch input {
            height: 1.5rem;
            margin: 0;
            width: 1.5rem;
        }

        .state {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0 0.5rem;
            justify-content: space-between;
        }

        .problem {
            background-color: var(--danger-bg);
            padding: 0.25rem 0.4rem;
        }

        .remark {
            background-color: var(--info-bg);
            padding: 0.25rem 0.4rem;
        }

        .help {
            overflow-wrap: anywhere;
            padding: 0.25rem 0 0.5rem;
        }

        .careful {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            margin: 0.4rem 0;
            padding: 0.25rem 0.5rem;
        }

        .careful > b {
            align-items: center;
            display: flex;
            gap: 0.4rem;
        }

        .original {
            font-size: 0.9em;
        }
    `,
    template: html`
        <div class="field {{field.changed ? 'changed' : ''}}">
            <div class="main">
                <button
                    class="name"
                    aria-expanded="{{open ? 'true' : 'false'}}"
                    @click="toggle()"
                >
                    <info-icon .careful="field.careful.length > 0"></info-icon>
                    <span class="title"
                        ><span id="{{field.id}}-label">{{field.label}}</span
                        ><span
                            *if="field.range"
                            id="{{field.id}}-range"
                            class="below note"
                            >{{field.range}}</span
                        ><span
                            *if="field.note"
                            id="{{field.id}}-note"
                            class="below note"
                            >{{field.note}}</span
                        ></span
                    >
                    <span class="visually-hidden"
                        >{{text(field.careful.length ? 'info.careful' :
                        'info.plain')}}</span
                    >
                </button>
                <div *if="field.kind === 'number'" class="control" dir="ltr">
                    <input
                        type="text"
                        class="number {{error ? 'invalid' : ''}}"
                        autocomplete="off"
                        inputmode="{{field.keyboard}}"
                        aria-labelledby="{{field.id}}-label {{field.id}}-unit"
                        aria-describedby="{{described}}"
                        aria-invalid="{{error ? 'true' : 'false'}}"
                        .value="field.text"
                        @pointerdown="press($event.target)"
                        @click="tap($event.target)"
                        @input="type($event.target.value)"
                        @keydown.enter="commit()"
                        @blur="commit()"
                    />
                    <span id="{{field.id}}-unit" class="unit"
                        >{{field.unit}}</span
                    >
                </div>
                <div *if="field.kind === 'choice'" class="control">
                    <div class="choice">
                        <span class="chosen" aria-hidden="true"
                            >{{chosen}}</span
                        >
                        <select
                            aria-labelledby="{{field.id}}-label"
                            aria-describedby="{{described}}"
                            @pointerdown="point()"
                            @keydown="key($event.key)"
                            @change="choose($event.target.value)"
                            @blur="commit()"
                        >
                            <option
                                *for="choice of field.choices track choice.value"
                                value="{{choice.value}}"
                                .selected="choice.value === field.text"
                            >
                                {{choice.label}}
                            </option>
                            <optgroup
                                *if="field.unknownChoices.length"
                                label="{{text('ports.unknownGroup')}}"
                            >
                                <option
                                    *for="choice of field.unknownChoices track choice.value"
                                    value="{{choice.value}}"
                                    .selected="choice.value === field.text"
                                >
                                    {{choice.label}}
                                </option>
                            </optgroup>
                        </select>
                    </div>
                </div>
                <label *if="field.kind === 'switch'" class="control switch">
                    <input
                        type="checkbox"
                        aria-labelledby="{{field.id}}-label"
                        aria-describedby="{{described}}"
                        .checked="field.text === '1'"
                        @change="check($event.target.checked)"
                    />
                    <span class="value"
                        >{{text(field.text === '1' ? 'option.on' :
                        'option.off')}}</span
                    >
                </label>
                <div *if="field.kind === 'readOnly'" class="control">
                    <span class="value">{{field.value}}</span>
                </div>
            </div>
            <div *if="error" id="{{field.id}}-error" class="problem">
                <span role="alert">⚠ {{error}}</span>
            </div>
            <!-- Always there, because a new one may not be announced. -->
            <div
                id="{{field.id}}-remark"
                class="{{remark ? 'remark' : ''}}"
                role="status"
            >
                {{remark}}
            </div>
            <div *if="field.changed" class="state">
                <span id="{{field.id}}-was"
                    >✎ {{error ? field.still : field.was}}</span
                >
                <button
                    aria-label="{{text('edit.undoField', {field: field.label})}}"
                    @click="undo()"
                >
                    {{text('edit.undo')}}
                </button>
            </div>
            <div *if="open" id="{{field.id}}-help" class="help">
                <div>{{field.help}}</div>
                <div
                    *for="risk of field.careful track risk.text"
                    class="careful"
                >
                    <b
                        ><info-icon .careful="true"></info-icon
                        ><span>{{risk.title}}</span></b
                    >
                    {{risk.text}}
                </div>
                <div *if="full" class="note">{{full}}</div>
                <div *if="unlimited" class="note">
                    {{text('edit.unlimited')}}
                </div>
                <div class="note original">{{field.original}}</div>
                <div *if="field.raw" class="note original">{{field.raw}}</div>
            </div>
        </div>
    `,
})
export class SettingFieldComponent extends BaseComponent {
    // The text of the choice in the control
    chosen = '';
    // IDs of what explains the control. Some of them are only there sometimes.
    described = '';
    error = '';
    field!: ShownField;
    // The value also in the unit of the user, when that is another one
    full = '';
    open = false;
    remark = '';
    unlimited = false;
    [metadata]?: ControllerMetadata;
    private readonly _editService = di(EditService);
    private _isFirstPress = false;
    private _isKeyed = false;
    private _isTyping = false;
    // What the remark was about
    private _remarkFor = '';

    onInit() {
        this.described = ['range', 'note', 'error', 'remark', 'was', 'help']
            .map((x) => `${this.field.id}-${x}`)
            .join(' ');
        this._show();
    }

    onChange(name: string) {
        if (name === 'field' && this.field) {
            this._show();
        }
    }

    // Not every browser says that a field was left when it goes away, such as
    // with a tab or the back button.
    override onDestroy() {
        super.onDestroy();

        if (this.field) {
            this._editService.commit(this.field.id);
        }
    }

    check(checked: boolean) {
        this._enter(checked ? '1' : '0');
        this.commit();
    }

    // Keys can go through dangerous choices on their way to another one, so
    // then this waits until the user is there.
    choose(value: string) {
        this._enter(value);

        if (!this._isKeyed) {
            this.commit();
        }
    }

    async commit() {
        this._isTyping = false;
        this._show();
        const remark = await this._editService.commit(this.field.id);

        // The other times that this is called, there is nothing new.
        if (remark) {
            this.remark = remark;
            this._remarkFor = this._state();
        }

        // The question gave the focus back to the undo button, for example
        // after the Tab key, and then that button went away.
        if (remark === null && document.activeElement === document.body) {
            this._focusName();
        }
    }

    key(key: string) {
        this._isKeyed = isChoosing(key);

        if (key === 'Enter') {
            this.commit();
        }
    }

    point() {
        this._isKeyed = false;
    }

    // The first tap selects the number, so that typing replaces it. The browser
    // sets the cursor after the focus, so this waits for the end of the tap.
    press(input: HTMLInputElement) {
        this._isFirstPress = document.activeElement !== input;
    }

    tap(input: HTMLInputElement) {
        // Not when some of it was selected by dragging.
        if (this._isFirstPress && input.selectionStart === input.selectionEnd) {
            input.select();
        }

        this._isFirstPress = false;
    }

    toggle() {
        this.open = !this.open;
    }

    type(value: string) {
        this._isTyping = true;
        this._enter(value);
    }

    undo() {
        this.remark = '';
        this._isTyping = false;
        this._editService.undo(this.field.id);
        // The button is gone.
        this._focusName();
    }

    private _enter(value: string) {
        this.remark = '';
        this._editService.enter(this.field.id, value);
    }

    // This doesn't open the keyboard of a phone.
    private _focusName() {
        this[metadata]?.host.querySelector<HTMLElement>('.name')?.focus();
    }

    // An unfinished number isn't a mistake. But a message that is there already
    // stays until the number is right.
    private _show() {
        const { choices, converted, error, kind, range, text, value } =
            this.field;
        this.chosen =
            [...choices, ...this.field.unknownChoices].find(
                (x) => x.value === text
            )?.label ?? '';
        this.full = converted ? value : '';
        this.unlimited = kind === 'number' && !range;

        // Something else changed it, such as undoing everything.
        if (this.remark && this._remarkFor !== this._state()) {
            this.remark = '';
        }

        if (!this._isTyping || !error || this.error) {
            this.error = error;
        }
    }

    private _state() {
        const { text, was } = this.field;

        return `${was} ${text}`;
    }
}
