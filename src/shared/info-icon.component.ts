import { Component, css, html } from 'fudgel';

const CIRCLE = 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 11v5.5M12 7.5v.01';
const TRIANGLE = 'M12 3 2 20.5h20ZM12 13v4M12 9.5v.01';

// An i in a circle, or in a warning triangle when there is something to be
// careful about. It is only a picture: whatever has it says the same in words.
@Component('info-icon', {
    prop: ['careful'],
    style: css`
        :host {
            display: inline-flex;
            flex: none;
        }

        svg {
            fill: none;
            height: 1.5rem;
            stroke: var(--link-color);
            stroke-linecap: round;
            stroke-linejoin: round;
            stroke-width: 2;
            width: 1.5rem;
        }

        .careful {
            fill: var(--warning-bg);
            stroke: var(--warning);
        }
    `,
    template: html`
        <svg
            class="{{careful ? 'careful' : ''}}"
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path d="{{careful ? triangle : circle}}"></path>
        </svg>
    `,
})
export class InfoIconComponent {
    careful = false;
    circle = CIRCLE;
    triangle = TRIANGLE;
}
