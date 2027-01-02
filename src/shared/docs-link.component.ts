import { BaseComponent } from './base-component';
import { Component, css, html } from 'fudgel';

// The documentation is a site of its own, see docs/README.md. The whole address is
// needed for the development server, which has no documentation. Only English so far.
export const DOCS = 'https://revvia.github.io/docs/en/';

// Why a controller keeps no settings, and how it is unlocked
export const REPAIR_PAGE = `${DOCS}settings/locked/`;

// Leads from a page of the app to one of the documentation, where all the background is.
@Component('docs-link', {
    attr: ['page'],
    style: css`
        :host {
            display: block;
        }

        a {
            align-items: center;
            display: inline-flex;
            gap: 0.4rem;
            min-height: 44px;
        }
    `,
    // In another tab, because the live data is gone when Revvia is left.
    template: html`
        <a href="{{docs}}{{page}}/" rel="noopener noreferrer" target="_blank"
            ><info-icon></info-icon>{{text('info.start')}}</a
        >
    `,
})
export class DocsLinkComponent extends BaseComponent {
    readonly docs = DOCS;
    page = '';
}
