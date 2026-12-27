import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { pageTitleId } from './controller/pages';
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
    // False until the first page is there. A page that just loaded must not take
    // the focus, but every page after it does.
    private _hasPage = false;
    private readonly _routeListener = (event: Event) =>
        this._showPage((event as CustomEvent<string>).detail);

    constructor() {
        super();
        this._watch(di(TermsService).accepted(), (accepted) => {
            this.accepted = accepted;

            if (!accepted) {
                // This is a page as well.
                this._hasPage = true;
                document.title = this.text('welcome.title');
            }
        });
        document.body.addEventListener('routeChange', this._routeListener);
    }

    override onDestroy() {
        super.onDestroy();
        document.body.removeEventListener('routeChange', this._routeListener);
    }

    // Tells people who can't see it that there is another page. Otherwise the
    // focus gets lost with the link or button that was used.
    private _showPage(path: string) {
        this.router?.scrollTo(0, 0);
        const id = pageTitleId(path);

        if (!id) {
            return;
        }

        document.title = this.text('app.pageTitle', { page: this.text(id) });

        if (this._hasPage) {
            // The page isn't complete yet.
            setTimeout(() => this._focusHeading());
        }

        this._hasPage = true;
    }

    private _focusHeading() {
        const heading = this.router?.querySelector('h1');

        if (heading) {
            // Only for this. The Tab key skips it.
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
        }
    }
}
