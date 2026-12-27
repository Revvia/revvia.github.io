import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { barText } from './controller/show-fields';
import { editedFields } from './controller/edits';
import { EditService } from './services/edit.service';
import { focusHeading } from './shared/focus-heading';
import {
    hiddenEdits,
    SettingsService,
    SettingsView,
} from './services/settings.service';

const REVIEW_PATH = '/changes';

// Below every page, as long as there are changes. It has its own place, so it
// never covers anything, and it takes no space without changes.
@Component('changes-bar', {
    style: css`
        :host {
            display: block;
            flex: none;
        }

        .bar {
            align-items: center;
            background-color: var(--info-bg);
            border-top: 2px solid var(--link-color);
            display: flex;
            flex-wrap: wrap;
            gap: 0.25rem;
            padding: 0.25rem 0.5rem;
        }

        /* Both fit in one row on a phone, also with large text. */
        .action {
            padding: 0.25rem 0.5rem;
        }

        .count {
            flex: 1 1 7rem;
            font-weight: bold;
            min-width: 0;
        }
    `,
    template: html`
        <div class="{{label ? 'bar' : ''}}">
            <span role="status" class="{{label ? 'count' : ''}}"
                >{{label}}</span
            >
            <a *if="canReview" class="button primary action" href="/changes"
                >{{text('changes.review')}}</a
            >
            <button *if="count" class="action" @click="discard()">
                {{text('changes.discard')}}
            </button>
            <button *if="hidden" class="action" @click="show()">
                {{text('changes.show')}}
            </button>
        </div>
    `,
})
export class ChangesBarComponent extends BaseComponent {
    canReview = false;
    count = 0;
    // Only when what is shown has no changes
    hidden: SettingsView | null = null;
    label = '';
    private readonly _editService = di(EditService);
    // Not on the page that it leads to
    private readonly _showReview = () => {
        this.canReview = this.count > 0 && location.pathname !== REVIEW_PATH;
    };
    private readonly _settingsService = di(SettingsService);

    constructor() {
        super();
        this._watch(this._settingsService.state(), (state) => {
            this.count = editedFields(state.viewed).length;
            this.hidden = this.count ? null : hiddenEdits(state);
            this.label = this.count
                ? barText(this.count, state.view === 'file', this._text)
                : '';

            if (this.hidden) {
                this.label = this.text(
                    this.hidden === 'file'
                        ? 'changes.inFile'
                        : 'changes.inController'
                );
            }

            this._showReview();
        });
        document.body.addEventListener('routeChange', this._showReview);
    }

    override onDestroy() {
        super.onDestroy();
        document.body.removeEventListener('routeChange', this._showReview);
    }

    async discard() {
        if (await this._editService.discardAll()) {
            // This button is gone.
            focusHeading();
        }
    }

    show() {
        if (this.hidden) {
            this._settingsService.show(this.hidden);
        }
    }
}
