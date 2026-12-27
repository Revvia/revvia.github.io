import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { LayoutTab } from './controller/layout';
import { PreferenceService } from './services/preference.service';
import { SettingsService } from './services/settings.service';
import { showGroups, ShownGroup } from './controller/show';

// Shows the groups of settings of one tab. Everything comes from the layout.
@Component('controller-settings', {
    prop: ['layout'],
    style: css`
        :host {
            display: block;
        }

        .groups {
            column-gap: 1rem;
            columns: 22rem;
        }

        section {
            border: var(--table-border);
            border-radius: 0.5rem;
            break-inside: avoid;
            margin-bottom: 1rem;
        }

        h2 {
            background-color: var(--active-background-color);
            border-radius: 0.5rem 0.5rem 0 0;
            font-size: 1.1em;
            margin: 0;
            padding: 0.25rem 0.5rem;
        }

        details {
            border-top: var(--table-border);
        }

        summary {
            align-items: center;
            display: flex;
            gap: 0.5rem;
            min-height: 44px;
            padding: 0 0.5rem;
        }

        summary:hover {
            background-color: var(--hover-background-color);
        }

        .label {
            flex: 1;
            min-width: 0;
        }

        .value {
            font-weight: bold;
            max-width: 50%;
            overflow-wrap: anywhere;
            text-align: right;
        }

        .help {
            padding: 0 0.5rem 0.5rem;
        }

        .note {
            margin: 0 0 0.5rem;
        }

        .original {
            font-size: 0.9em;
        }
    `,
    template: html`
        <p class="note">{{text('controller.readOnly')}}</p>
        <div class="groups">
            <section *for="group of groups track group.id">
                <h2>{{group.label}}</h2>
                <details *for="row of group.rows track row.id">
                    <summary>
                        <span class="label">{{row.label}}</span>
                        <span class="value">{{row.value}}</span>
                    </summary>
                    <div class="help">
                        <div>{{row.help}}</div>
                        <div class="note original">{{row.original}}</div>
                        <div class="note original">{{row.raw}}</div>
                    </div>
                </details>
            </section>
        </div>
    `,
})
export class ControllerSettingsComponent extends BaseComponent {
    groups: ShownGroup[] = [];
    layout: LayoutTab | null = null;
    private readonly _temperatureUnit = di(PreferenceService).temperatureUnit();
    private readonly _settingsService = di(SettingsService);

    onInit() {
        this._watch(this._settingsService.state(), ({ viewed }) => {
            this.groups =
                viewed && this.layout
                    ? showGroups(
                          viewed.current,
                          this.layout,
                          this._temperatureUnit,
                          this._text
                      )
                    : [];
        });
    }
}
