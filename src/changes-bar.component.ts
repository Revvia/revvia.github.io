import { BaseComponent } from './shared/base-component';
import { barText } from './controller/show-fields';
import { combineLatest } from 'rxjs';
import { Component, css, di, html } from 'fudgel';
import { editedFields } from './controller/edits';
import { EditService } from './services/edit.service';
import { focusHeading } from './shared/focus-heading';
import {
    hiddenEdits,
    reviewPage,
    SettingsService,
    SettingsView,
} from './services/settings.service';
import { WriteService } from './services/write.service';
import { writeVerdict } from './controller/write-state';

// The pages that it leads to
const NO_REVIEW = ['/changes', '/write'];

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
            <a
                *if="canReview"
                class="button primary action"
                href="{{reviewUrl}}"
                >{{text('changes.review')}}</a
            >
            <button *if="canDiscard" class="action" @click="discard()">
                {{text('changes.discard')}}
            </button>
            <button *if="hidden" class="action" @click="show()">
                {{text('changes.show')}}
            </button>
        </div>
    `,
})
export class ChangesBarComponent extends BaseComponent {
    canDiscard = false;
    canReview = false;
    count = 0;
    // Only when what is shown has no changes
    hidden: SettingsView | null = null;
    label = '';
    reviewUrl = '';
    private readonly _editService = di(EditService);
    private readonly _showReview = () => {
        this.canReview =
            this.canDiscard && !NO_REVIEW.includes(location.pathname);
    };
    private readonly _settingsService = di(SettingsService);

    constructor() {
        super();
        this._watch(
            combineLatest([
                this._settingsService.state(),
                di(WriteService).state(),
            ]),
            ([state, { phase, records }]) => {
                const isUnknown = records.some(
                    (x) => writeVerdict(x) === 'unknown'
                );
                this.reviewUrl = reviewPage(state);
                this.count = editedFields(state.viewed).length;
                // While they are written, it is too late for these.
                this.canDiscard = this.count > 0 && phase === 'idle';
                this.hidden = this.count ? null : hiddenEdits(state);
                this.label = this.count
                    ? barText(
                          this.count,
                          state.view === 'file',
                          isUnknown,
                          this._text
                      )
                    : '';

                if (this.hidden) {
                    this.label = this.text(
                        this.hidden === 'file'
                            ? 'changes.inFile'
                            : isUnknown
                              ? 'changes.inControllerMaybe'
                              : 'changes.inController'
                    );
                }

                this._showReview();
            }
        );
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
