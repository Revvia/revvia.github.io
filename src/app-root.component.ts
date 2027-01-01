import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { focusHeading } from './shared/focus-heading';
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
            background-color: var(--surface);
            border-bottom: 2px solid var(--link-color);
            display: flex;
            flex: none;
            min-height: var(--header-height);
        }

        .logo {
            align-self: center;
            border-radius: 50%;
            height: 32px;
            margin-inline-start: 0.5rem;
            width: 32px;
        }

        .title {
            align-self: center;
            container-type: inline-size;
            flex: 1;
            /* Large text still fits next to most states on a phone. */
            font-size: min(1.4em, 10vw);
            min-width: 0;
            padding: 0 0.4em;
        }

        .name {
            display: block;
            font-family: var(--mono);
            font-weight: bold;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        /* No title is better than "R...". The state is more important. */
        @container (max-width: 3.2em) {
            .name {
                visibility: hidden;
            }
        }

        .content {
            display: flex;
            flex: 1;
            min-height: 0;
        }

        .menu {
            background-color: var(--menu-bg-color);
            border-inline-end: var(--menu-border);
            box-sizing: border-box;
            flex: none;
            overflow: auto;
            width: var(--menu-width);
        }

        /* Everything below the header scrolls in here. */
        .page {
            flex: 1;
            min-width: 0;
            /* The speedometer uses the height that is left. */
            container-type: size;
            overflow: auto;
            position: relative;
        }

        .bars {
            flex: none;
        }

        /* On a phone on its side, bars below each other would leave no page. */
        @media (max-height: 500px) {
            .bars {
                background-color: var(--info-bg);
                display: flex;
                max-height: 40vh;
                overflow-y: auto;
            }

            .bar:has(a, button) {
                flex: 1 1 0;
                min-width: 0;
            }
        }

        @media (max-width: 600px) {
            .extended,
            .logo,
            .menu {
                display: none;
            }
        }
    `,
    template: html`
        <header>
            <flyout-menu *if="accepted"></flyout-menu>
            <img class="logo" src="/pwa-64x64.png" alt="" />
            <span class="title"
                ><span class="name"
                    >{{text('app.title')}}<span class="extended"
                        >{{text('app.subtitle')}}</span
                    ></span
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
                <div path="/adapter" component="app-adapter"></div>
                <div path="/capture" component="app-capture"></div>
                <div path="/changes" component="app-changes"></div>
                <div path="/connect" component="app-connect"></div>
                <div path="/controller" component="app-controller"></div>
                <div path="/firmware" component="app-firmware"></div>
                <div path="/remote" component="app-remote"></div>
                <div path="/ride" component="app-ride"></div>
                <div path="/saved" component="app-saved"></div>
                <div path="/settings" component="app-settings"></div>
                <div path="/throttle" component="app-throttle"></div>
                <div path="/unlock" component="app-unlock"></div>
                <div path="/write" component="app-write"></div>
                <div path="**" component="app-redirect"></div>
            </app-router>
        </div>
        <div *if="accepted" class="bars">
            <changes-bar class="bar"></changes-bar>
            <ride-bar class="bar"></ride-bar>
            <recording-bar class="bar"></recording-bar>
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
            setTimeout(() => focusHeading(this.router));
        }

        this._hasPage = true;
    }
}
