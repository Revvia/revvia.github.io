import { BaseComponent } from './base-component';
import { Component, css, html } from 'fudgel';

export const DOCS =
    'https://github.com/Revvia/revvia.github.io/blob/master/docs/';

// Why a controller keeps no settings, and how it is unlocked
export const REPAIR_PAGE = `${DOCS}read-only-settings.md`;

// Leads from a page of the app to one in docs/, where all the background is.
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
        <a href="{{docs}}{{page}}.md" rel="noopener noreferrer" target="_blank"
            ><info-icon></info-icon>{{text('info.start')}}</a
        >
    `,
})
export class DocsLinkComponent extends BaseComponent {
    readonly docs = DOCS;
    page = '';
}
