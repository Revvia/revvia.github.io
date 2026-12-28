import { BaseComponent } from './shared/base-component';
import { Component, css, html } from 'fudgel';

// The menu on small screens. Its button is a part of the header.
@Component('flyout-menu', {
    style: css`
        :host {
            display: none;
            flex: none;
        }

        .wrapper {
            height: 100%;
        }

        button {
            background: var(--menu-bg-color);
            border: 0;
            border-radius: 0;
            border-inline-end: var(--menu-border);
            display: flex;
            flex-direction: column;
            gap: 5px;
            height: 100%;
            justify-content: center;
            padding: 0 12px;
            width: var(--header-height);
        }

        button:focus-visible {
            outline-offset: -4px;
        }

        /* Hamburger bars that morph into an X while the menu is open. */
        .bar {
            background: var(--fg-color);
            border-radius: 2px;
            height: 4px;
            transition: transform 0.2s ease-in-out;
            width: 100%;
        }

        .open .bar-top {
            transform: translateY(9px) rotate(135deg);
        }

        .open .bar-mid {
            transform: scale(0);
        }

        .open .bar-bot {
            transform: translateY(-9px) rotate(-135deg);
        }

        nav {
            background: var(--menu-bg-color);
            border-bottom: var(--menu-border);
            border-inline-end: var(--menu-border);
            border-end-end-radius: 10px;
            box-sizing: border-box;
            inset-inline-start: 0;
            max-height: calc(100% - var(--header-height));
            max-width: 90vw;
            min-width: var(--menu-width);
            overflow: auto;
            padding: 0.25rem;
            position: fixed;
            top: var(--header-height);
            transition: transform 0.2s ease-in-out;
            z-index: 10;
        }

        /* Nothing in it gets the focus while it's closed. */
        .closed {
            transform: translateX(calc(-100% * var(--forward)));
            visibility: hidden;
        }

        @media (max-width: 600px) {
            :host {
                display: block;
            }
        }
    `,
    template: html`
        <div
            class="wrapper"
            @click.outside="close()"
            @keydown.escape="closeWithKey()"
        >
            <button
                #ref="button"
                class="{{open ? 'open' : ''}}"
                aria-controls="flyout"
                aria-expanded="{{open ? 'true' : 'false'}}"
                aria-label="{{text('menu.title')}}"
                @click="toggle()"
            >
                <span class="bar bar-top"></span>
                <span class="bar bar-mid"></span>
                <span class="bar bar-bot"></span>
            </button>
            <nav
                id="flyout"
                class="{{open ? '' : 'closed'}}"
                aria-label="{{text('menu.title')}}"
                @click="close()"
            >
                <menu-items></menu-items>
            </nav>
        </div>
    `,
})
export class FlyoutMenuComponent extends BaseComponent {
    button: HTMLElement | null = null;
    open = false;

    close() {
        this.open = false;
    }

    closeWithKey() {
        if (this.open) {
            this.close();
            this.button?.focus();
        }
    }

    toggle() {
        this.open = !this.open;
    }
}
