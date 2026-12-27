import { Component, css, html } from 'fudgel';

@Component('page-title', {
    attr: ['id'],
    style: css`
        h1 {
            font-size: 1.5em;
            margin: 0 0 0.5rem;
        }
    `,
    template: html`<h1><i18n-label id="{{id}}"></i18n-label></h1>`,
})
export class PageTitleComponent {
    id = '';
}
