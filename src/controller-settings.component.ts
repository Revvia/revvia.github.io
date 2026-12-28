import { BaseComponent } from './shared/base-component';
import { Component, css, di, html } from 'fudgel';
import { LayoutTab } from './controller/layout';
import { PreferenceService } from './services/preference.service';
import { SettingsService } from './services/settings.service';
import { showGroups, ShownGroup } from './controller/show-fields';

// Shows the groups of settings of one tab, to change them. Everything comes from
// the layout.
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
            border-radius: var(--radius);
            break-inside: avoid;
            margin-bottom: 1rem;
        }

        h2 {
            background-color: var(--heading-bg);
            border-radius: var(--radius) var(--radius) 0 0;
            font-size: 1.1em;
            margin: 0;
            padding: 0.25rem 0.5rem;
        }

        setting-field {
            border-top: var(--table-border);
        }

        .tool {
            border-top: var(--table-border);
            margin: 0;
            padding: 0.5rem;
        }

        .note {
            margin: 0 0 0.5rem;
        }
    `,
    template: html`
        <div class="groups">
            <section *for="group of groups track group.id">
                <h2>{{group.label}}</h2>
                <setting-field
                    *for="row of group.rows track row.id"
                    .field="row"
                ></setting-field>
                <p *if="group.id === 'throttle'" class="tool">
                    <a class="button" href="/throttle"
                        >{{text('throttle.open')}}</a
                    >
                </p>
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
                          viewed,
                          this.layout,
                          this._temperatureUnit,
                          this._text
                      )
                    : [];
        });
    }
}
