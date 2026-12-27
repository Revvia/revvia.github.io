import { Component, css, di, html } from 'fudgel';
import { ControllerService } from './services/controller.service';
import { fields, formatField } from './fields';
import { I18nService } from './i18n/i18n.service';
import { LayoutRow, LayoutTab } from './controller/layout';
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
    private readonly _controllerService = di(ControllerService);
    private readonly _i18nService = di(I18nService);
    private readonly _terminationSubject = new Subject<void>();

    onInit() {
        this._controllerService
            .settings()
            .getObservable()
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

    _row({ field, original, options }: LayoutRow): ShownRow {
        const definition = fields[field];
        const number = this._controllerService.settings().getField(definition);
        const text = (id: string) => this._i18nService.get(id);
        const texts =
            options ||
            (definition.type === 'boolean'
                ? { 0: 'option.off', 1: 'option.on' }
                : null);
        let value = formatField(definition, number);

        if (texts) {
            value = texts[number as 0]
                ? text(texts[number as 0])
                : `${text('controller.unknownValue')} (${number})`;
        }

        return {
            help: text(`fieldHelp.${field}`),
            label: text(`field.${field}`),
            original: `${text('controller.original')} ${original}`,
            raw: definition.format ? `${text('controller.raw')} ${number}` : '',
            unit: definition.unit || '',
            value,
        };
    }

    _show() {
        let loaded = false;
        this._controllerService
            .settings()
            .getObservable()
            .subscribe((state) => (loaded = !!state))
            .unsubscribe();

        this.groups =
            loaded && this.layout
                ? this.layout.groups.map((group) => ({
                      label: this._i18nService.get(`group.${group.id}`),
                      rows: group.rows.map((row) => this._row(row)),
                  }))
                : [];
    }
}
