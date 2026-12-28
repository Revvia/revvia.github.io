import { BaseComponent } from './base-component';
import { Component, css, html } from 'fudgel';

// An explanation that opens, for text that is not needed to go on. Never for a
// warning.
@Component('more-help', {
    prop: ['help'],
    style: css`
        :host {
            display: block;
            max-width: 40rem;
        }

        summary {
            align-items: center;
            color: var(--link-color);
            cursor: pointer;
            display: flex;
            gap: 0.4rem;
            min-height: 44px;
        }

        summary::-webkit-details-marker {
            display: none;
        }

        p {
            margin: 0 0 0.5rem;
        }
    `,
    template: html`
        <details>
            <summary><info-icon></info-icon>{{text('info.more')}}</summary>
            <p>{{help}}</p>
        </details>
    `,
})
export class MoreHelpComponent extends BaseComponent {
    help = '';
}
