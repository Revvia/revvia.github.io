import { component, css, html } from 'fudgel';

component(
    'styled-link',
    {
        attr: ['href', 'target'],
        style: css`
            :host {
                display: inline;
            }

            a {
                color: var(--link-color);
                text-decoration: none;
            }
        `,
        // The spaces at the ends are important because this is an inline
        // element, but vite/esbuild doesn't treat it as such and will remove
        // surrounding spaces.
        template: html`
            {{ws}}<a href="{{href}}" target="{{target}}"><slot></slot></a
            >{{ws}}
        `,
        useShadow: true,
    },
    class {
        href = '#';
        target = '';
        ws = ' ';
    }
);
