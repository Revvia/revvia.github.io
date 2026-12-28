import { BaseComponent } from './shared/base-component';
import {
    Component,
    ControllerMetadata,
    css,
    emit,
    html,
    metadata,
} from 'fudgel';
import { isRightToLeft } from './i18n/format';
import { tabForKey } from './controller/tabs';

// One row of tabs, which scrolls sideways when it doesn't fit. Sends a "choose"
// event with the ID. The content of the tabs has the ID "tab-panel".
@Component('tab-bar', {
    attr: ['label'],
    prop: ['tabs', 'selected'],
    style: css`
        :host {
            border-bottom: var(--table-border);
            display: block;
        }

        .tabs {
            display: flex;
            /* The fade at the end shows that there is more. */
            mask-image: linear-gradient(
                var(--to-end),
                black calc(100% - 1.5rem),
                transparent
            );
            overflow-x: auto;
            overscroll-behavior-x: contain;
            padding-inline-end: 1.5rem;
            scrollbar-width: none;
        }

        button {
            background: none;
            border: 0;
            border-bottom: 4px solid transparent;
            border-radius: 0;
            flex: none;
            min-height: 46px;
            padding: 0.25rem 0.7rem;
        }

        button:hover {
            background-color: var(--hover-background-color);
        }

        button:focus-visible {
            outline-offset: -3px;
        }

        .selected {
            border-bottom-color: var(--link-color);
            font-weight: bold;
        }
    `,
    template: html`
        <div
            class="tabs"
            role="tablist"
            aria-label="{{text(label)}}"
            @keydown="key($event)"
        >
            <button
                *for="id of tabs"
                id="tab-{{id}}"
                class="{{id === selected ? 'selected' : ''}}"
                role="tab"
                aria-controls="tab-panel"
                aria-selected="{{id === selected ? 'true' : 'false'}}"
                tabindex="{{id === selected ? '0' : '-1'}}"
                @click="choose(id)"
            >
                {{text('tab.' + id)}}
            </button>
        </div>
    `,
})
export class TabBarComponent extends BaseComponent {
    // An ID in the language file
    label = 'controller.title';
    selected = '';
    tabs: string[] = [];
    [metadata]!: ControllerMetadata;

    onChange(name: string) {
        if (name === 'selected') {
            this._showSelected();
        }
    }

    onViewInit() {
        this._showSelected();
    }

    choose(id: string) {
        emit(this as any, 'choose', id);
    }

    key(event: KeyboardEvent) {
        const id = tabForKey(
            this.tabs,
            this.selected,
            event.key,
            isRightToLeft()
        );

        if (id) {
            event.preventDefault();
            this.choose(id);
            this._button(id)?.focus({ preventScroll: true });
        }
    }

    private _button(id: string) {
        return this[metadata].host.querySelector<HTMLElement>(`#tab-${id}`);
    }

    // Puts the tab in the middle. This doesn't scroll anything else, which
    // scrollIntoView() would.
    private _showSelected() {
        const button = this._button(this.selected);
        const bar = button?.parentElement;

        if (button && bar) {
            bar.scrollLeft =
                button.offsetLeft -
                bar.offsetLeft -
                (bar.clientWidth - button.offsetWidth) / 2;
        }
    }
}
