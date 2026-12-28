import { Component, css, html } from 'fudgel';

const ITEMS = [
    { href: '/connect', label: 'menu.connect' },
    { href: '/controller', label: 'menu.controller' },
    { href: '/ride', label: 'menu.ride' },
    { href: '/capture', label: 'menu.capture' },
    // The globe is for whoever looks for the language and can't read this one.
    { href: '/settings', icon: '🌐', label: 'menu.settings' },
    { href: '/about', label: 'menu.about' },
];

@Component('menu-items', {
    style: css`
        a {
            align-items: center;
            border-radius: var(--radius);
            color: var(--fg-color);
            display: flex;
            font-size: 1.1em;
            margin: 0.25rem;
            min-height: 44px;
            padding: 0 0.5em;
        }

        .icon {
            margin-inline-start: 0.5em;
        }

        a:hover {
            background-color: var(--hover-background-color);
        }

        [aria-current] {
            background-color: var(--active-background-color);
            box-shadow: inset calc(3px * var(--forward)) 0 var(--link-color);
            font-weight: bold;
        }
    `,
    template: html`
        <a
            *for="item of items track item.href"
            href="{{item.href}}"
            aria-current="{{item.href === path ? 'page' : null}}"
            ><i18n-label id="{{item.label}}"></i18n-label
            ><span *if="item.icon" class="icon" aria-hidden="true"
                >{{item.icon}}</span
            ></a
        >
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
