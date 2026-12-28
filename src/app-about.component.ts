import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { ToastService } from './services/toast.service';
import { versionText } from './controller/version';

@Component('app-about', {
    style: css`
        :host {
            display: block;
            padding: 0.5rem;
        }

        .version {
            align-items: center;
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }

        .commit {
            align-items: center;
            display: inline-flex;
            min-height: 44px;
        }
    `,
    template: html`
        <page-title id="about.title"></page-title>
        <div class="version">
            <b>{{text('about.version', values)}}</b>
            <button @click="copy()">{{text('about.copy')}}</button>
        </div>
        <i18n-html id="about.html"></i18n-html>
        <i18n-html id="language.helpHtml"></i18n-html>
        <a
            class="commit"
            href="https://github.com/Revvia/revvia.github.io/commit/{{commit}}"
            target="_blank"
            >{{text('about.changes')}}</a
        >
        <div>{{build}}</div>
    `,
})
export class AppAboutComponent extends BaseComponent {
    build = this.text('about.build', {
        date: __BUILD_DATE__,
        node: __NODE_VERSION__,
        system: `${__HOST_PLATFORM__} ${__HOST_ARCH__}`,
    });
    commit = __REVVIA_VERSION__;
    values = { version: versionText(__BUILD_DATE__, __REVVIA_VERSION__) };
    private readonly _toastService = di(ToastService);

    async copy() {
        const text = `Revvia ${this.values.version}`;
        const copied = await navigator.clipboard.writeText(text).then(
            () => true,
            () => false
        );
        this._toastService.popI18n(copied ? 'about.copied' : 'about.notCopied');
    }
}
