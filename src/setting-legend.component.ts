import { BaseComponent } from './shared/base-component';
import { Component, css, html } from 'fudgel';

// What the icons next to the settings mean. Once above the settings of a tab.
@Component('setting-legend', {
    style: css`
        :host {
            display: block;
            margin: 0 0 0.5rem;
        }

        div {
            align-items: center;
            display: flex;
            gap: 0.4rem;
            padding: 0.125rem 0;
        }
    `,
    template: html`
        <div><info-icon></info-icon><span>{{text('info.plain')}}</span></div>
        <div>
            <info-icon .careful="true"></info-icon
            ><span>{{text('info.careful')}}</span>
        </div>
    `,
})
export class SettingLegendComponent extends BaseComponent {}
