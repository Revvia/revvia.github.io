import { Component, css, html } from 'fudgel';

const ITEMS = [
    { href: '/connect', label: 'menu.connect' },
    { href: '/controller', label: 'menu.controller' },
    { href: '/ride', label: 'menu.ride' },
    { href: '/capture', label: 'menu.capture' },
    { href: '/settings', label: 'menu.settings' },
    { href: '/about', label: 'menu.about' },
];

@Component('menu-items', {
    style: css`
        a {
            align-items: center;
            border-radius: 0.5em;
            color: var(--fg-color);
            display: flex;
            font-size: 1.1em;
            margin: 0.25rem;
            min-height: 44px;
            padding: 0 0.5em;
        }

        a:hover {
            background-color: var(--hover-background-color);
        }

        [aria-current] {
            background-color: var(--active-background-color);
            font-weight: bold;
        }
    `,
    template: html`
        <a
            *for="item of items track item.href"
            href="{{item.href}}"
            aria-current="{{item.href === path ? 'page' : null}}"
            ><i18n-label id="{{item.label}}"></i18n-label
        ></a>
    `,
})
export class MenuItemsComponent {
    items = ITEMS;
    path = location.pathname;
    private readonly _listener = (event: Event) => {
        this.path = (event as CustomEvent<string>).detail;
    };

    onInit() {
        document.body.addEventListener('routeChange', this._listener);
    }

    onDestroy() {
        document.body.removeEventListener('routeChange', this._listener);
    }
}
