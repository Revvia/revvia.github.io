import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { ConnectService } from './services/connect.service';
import { TermsService } from './services/terms.service';

@Component('app-welcome', {
    style: css`
        :host {
            box-sizing: border-box;
            display: block;
            padding: 0.5rem 1rem 1rem;
        }

        h1 {
            font-size: 1.3em;
            margin: 0.25rem 0;
        }

        h2 {
            font-size: 1.1em;
            margin: 0.75rem 0 0;
        }

        p {
            margin: 0.5rem 0;
        }

        .unsupported {
            background-color: var(--warning-bg);
            border-inline-start: 6px solid var(--warning);
            padding: 0.5rem;
        }

        button {
            font-size: 1.1em;
            width: 100%;
        }
    `,
    template: html`
        <h1>{{text('welcome.title')}}</h1>
        <language-choice></language-choice>
        <p>{{text('welcome.summary')}}</p>
        <p *if="!supported" class="unsupported">
            {{text('welcome.unsupported')}}
        </p>
        <div *if="bluetoothApps">
            {{text('connect.iphone')}}
            <docs-link page="guides/connecting"></docs-link>
        </div>
        <h2>{{text('welcome.terms')}}</h2>
        <terms-text></terms-text>
        <button class="primary" @click="accept()">
            {{text(supported ? 'welcome.accept' : 'welcome.acceptUnsupported')}}
        </button>
        <i18n-html id="welcome.moreHtml"></i18n-html>
    `,
})
export class AppWelcomeComponent extends BaseComponent {
    bluetoothApps = di(ConnectService).bluetoothApps;
    supported = di(ConnectService).supported;
    private readonly _termsService = di(TermsService);

    accept() {
        this._termsService.accept();
    }
}
