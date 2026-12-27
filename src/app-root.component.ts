import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { TermsService } from './services/terms.service';

@Component('app-root', {
    style: css`
        :host {
            display: flex;
            flex-direction: column;
            height: 100%;
        }

        /* The button for the menu is as high as this. */
        header {
            align-items: stretch;
            background-color: var(--active-background-color);
            display: flex;
            flex: none;
            min-height: var(--header-height);
        }

        .title {
            align-self: center;
            flex: 1;
            font-size: 1.4em;
            min-width: 0;
            overflow: hidden;
            padding: 0 0.4em;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .content {
            display: flex;
            flex: 1;
            min-height: 0;
        }

        .menu {
            background-color: var(--menu-bg-color);
            box-sizing: border-box;
            flex: none;
            overflow: auto;
            width: var(--menu-width);
        }

        /* Everything below the header scrolls in here. */
        .page {
            flex: 1;
            min-width: 0;
            overflow: auto;
            position: relative;
        }

        @media (max-width: 600px) {
            .extended,
            .menu {
                display: none;
            }
        }
    `,
    template: html`
        <header>
            <flyout-menu *if="accepted"></flyout-menu>
            <span class="title"
                >{{text('app.title')}}<span class="extended"
                    >{{text('app.subtitle')}}</span
                ></span
            >
            <connection-state *if="accepted"></connection-state>
        </header>
        <div class="content">
            <nav
                *if="accepted"
                class="menu"
                aria-label="{{text('menu.title')}}"
            >
                <menu-items></menu-items>
            </nav>
            <app-welcome *if="!accepted" class="page"></app-welcome>
            <app-router *if="accepted" #ref="router" class="page">
                <div path="/about" component="app-about"></div>
                <div path="/connect" component="app-connect"></div>
                <div path="/controller" component="app-controller"></div>
                <div path="/settings" component="app-settings"></div>
                <div path="**" component="app-redirect"></div>
            </app-router>
        </div>
    `,
})
export class AppRootComponent extends BaseComponent {
    accepted = false;
    router: HTMLElement | null = null;
    private readonly _routeListener = () => this.router?.scrollTo(0, 0);

    constructor() {
        super();
        this._watch(di(TermsService).accepted(), (accepted) => {
            this.accepted = accepted;
        });
        document.body.addEventListener('routeChange', this._routeListener);
    }

    override onDestroy() {
        super.onDestroy();
        document.body.removeEventListener('routeChange', this._routeListener);
    }
}
