import { Component, css, di, html } from 'fudgel';
import { describeField, readField, Settings } from './controller/field-values';
import { fields } from './fields';
import { I18nService } from './i18n/i18n.service';
import { LayoutRow, LayoutTab } from './controller/layout';
import { SettingsService } from './services/settings.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

interface ShownRow {
    help: string;
    label: string;
    original: string;
    raw: string;
    unit: string;
    value: string;
}

// Shows the groups of settings of one tab. Everything comes from the layout.
@Component('controller-settings', {
    prop: ['layout'],
    style: css`
        :host {
            display: block;
        }

        .groups {
            columns: 22em;
            column-gap: 1em;
        }

        section {
            border: var(--table-border);
            border-radius: 0.5em;
            break-inside: avoid;
            margin-bottom: 1em;
        }

        h3 {
            background-color: var(--active-background-color);
            border-radius: 0.5em 0.5em 0 0;
            margin: 0;
            padding: 0.25em 0.5em;
        }

        details {
            border-top: var(--table-border);
        }

        summary {
            align-items: center;
            cursor: pointer;
            display: flex;
            gap: 1em;
            justify-content: space-between;
            min-height: 2.5em;
            padding: 0 0.5em;
        }

        summary:hover {
            background-color: var(--hover-background-color);
        }

        .value {
            flex: none;
            font-weight: bold;
            max-width: 50%;
            text-align: right;
        }

        .help {
            padding: 0 0.5em 0.5em;
        }

        .original {
            font-size: 0.9em;
            opacity: 0.75;
        }
    `,
    template: html`
        <div class="groups">
            <section *for="group of groups">
                <h3>{{group.label}}</h3>
                <details *for="row of group.rows">
                    <summary>
                        <span>{{row.label}}</span>
                        <span class="value">{{row.value}} {{row.unit}}</span>
                    </summary>
                    <div class="help">
                        <div>{{row.help}}</div>
                        <div class="original">{{row.original}}</div>
                        <div class="original">{{row.raw}}</div>
                    </div>
                </details>
            </section>
        </div>
    `,
})
export class ControllerSettingsComponent {
    groups: { label: string; rows: ShownRow[] }[] = [];
    layout: LayoutTab | null = null;
    private readonly _i18nService = di(I18nService);
    private readonly _settingsService = di(SettingsService);
    private readonly _terminationSubject = new Subject<void>();

    onInit() {
        this._settingsService
            .state()
            .pipe(takeUntil(this._terminationSubject))
            .subscribe(() => this._show());
    }

    onChange() {
        this._show();
    }

    onDestroy() {
        this._terminationSubject.next();
        this._terminationSubject.complete();
    }

    _row(settings: Settings, { field, original }: LayoutRow): ShownRow {
        const definition = fields[field];
        const text = (id: string) => this._i18nService.get(id);
        const shown = describeField(
            definition,
            readField(settings, definition)
        );
        let value = shown.text;

        if (shown.option) {
            value = text(shown.option);
        } else if (definition.type !== 'number') {
            value = `${text('controller.unknownValue')} (${shown.text})`;
        }

        return {
            help: text(`fieldHelp.${field}`),
            label: text(`field.${field}`),
            original: `${text('controller.original')} ${original}`,
            raw:
                shown.stored === null
                    ? ''
                    : `${text('controller.raw')} ${shown.stored}`,
            unit: shown.unit,
            value,
        };
    }

    _show() {
        const settings = this._settingsService.snapshot().viewed?.current;
        this.groups =
            settings && this.layout
                ? this.layout.groups.map((group) => ({
                      label: this._i18nService.get(`group.${group.id}`),
                      rows: group.rows.map((row) => this._row(settings, row)),
                  }))
                : [];
    }
}
