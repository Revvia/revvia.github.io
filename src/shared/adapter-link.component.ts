import { BaseComponent } from './base-component';
import { Component, css, html } from 'fudgel';

// Leads to the instructions for the homemade Bluetooth CAN adapter: what it is, how
// to build it, and its firmware.
@Component('adapter-link', {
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
    // In another tab, like docs-link
    template: html`
        <a
            href="https://github.com/Revvia/can-bridge"
            rel="noopener noreferrer"
            target="_blank"
            ><info-icon></info-icon>{{text('install.about')}}</a
        >
    `,
})
export class AdapterLinkComponent extends BaseComponent {}
