import {
    activeFlags,
    FaultRecord,
    isAboutWiring,
    knownFaultBits,
} from './faults';
import { canIdPorts, readPorts } from './ports';
import { describeField, readField, Settings } from './field-values';
import { displayUnit, TemperatureUnit } from './temperature';
import { FieldName, fields } from '../fields';
import { GetText } from '../i18n/fill-text';
import { History, Metric, Sample } from './history';
import { LayoutRow, LayoutTab } from './layout';
import { longTime, shortTime } from './time-text';
import { portFunctionNames } from './port-functions';
import { SettingsState } from '../services/settings.service';

// Turns data into the text of the screens. Everything here is a pure function,
// so the components only have to put it in the right place.

export interface ShownRow {
    help: string;
    id: string;
    label: string;
    original: string;
    raw: string;
    value: string;
}

export interface ShownGroup {
    id: string;
    label: string;
    rows: ShownRow[];
}

const withUnit = (value: string, unit: string) =>
    unit ? `${value} ${unit}` : value;

const showRow = (
    settings: Settings,
    { field, original }: LayoutRow,
    temperatureUnit: TemperatureUnit,
    text: GetText
): ShownRow => {
    const definition = fields[field];
    const shown = describeField(definition, readField(settings, definition));
    const { convert, unit } = displayUnit(shown.unit, temperatureUnit);
    let value = withUnit(shown.text, shown.unit);
    let raw = shown.stored === null ? '' : String(shown.stored);

    if (shown.option) {
        value = text(shown.option);
    } else if (definition.type !== 'number') {
        value = `${text('controller.unknownValue')} (${shown.text})`;
    } else if (unit !== shown.unit) {
        raw = value;
        value = withUnit(convert(+shown.text).toFixed(0), unit);
    }

    return {
        help: text(`fieldHelp.${field}`),
        id: field,
        label: text(`field.${field}`),
        original: `${text('controller.original')} ${original}`,
        raw: raw && `${text('controller.raw')} ${raw}`,
        value,
    };
};

export const showGroups = (
    settings: Settings,
    layout: LayoutTab,
    temperatureUnit: TemperatureUnit,
    text: GetText
): ShownGroup[] =>
    layout.groups.map(({ id, rows }) => ({
        id,
        label: text(`group.${id}`),
        rows: rows.map((row) => showRow(settings, row, temperatureUnit, text)),
    }));

// The names of fields for a message. Several settings of a port are one name.
export const showFieldNames = (names: FieldName[], text: GetText) => {
    const shown = names.map((name) => {
        const port = /^port([A-Z][a-z]*\d*)/.exec(name);

        return port ? port[1].toUpperCase() : text(`field.${name}`);
    });

    return [...new Set(shown)].join(', ');
};

export interface ShownPort {
    label: string;
    name: string;
    options: string;
    original: string;
    used: boolean;
}

// The ports that do something are first.
export const showPorts = (settings: Settings, text: GetText): ShownPort[] => {
    const ports = readPorts(settings).map((port) => {
        // The original software counts from 1.
        const number = port.function + 1;
        const name = portFunctionNames[port.function];

        return {
            label: name
                ? text(`portFunction.${port.function}`)
                : text('ports.unknown', { number }),
            name: port.name,
            options: [
                text(port.io ? 'ports.output' : 'ports.input'),
                port.sw && text('ports.momentary'),
                port.la && text('ports.activeLevel'),
                text('ports.variant', { mode: port.mode }),
            ]
                .filter(Boolean)
                .join(', '),
            original: `${number}: ${name || '?'}`,
            used: port.function !== 0,
        };
    });

    return [...ports.filter((x) => x.used), ...ports.filter((x) => !x.used)];
};

export const showCanId = (settings: Settings, text: GetText) =>
    canIdPorts(settings)
        .map(
            ({ channel, name }) =>
                `${channel}: ${text('dangerous.canIdPort', { name })}`
        )
        .join(', ') || text('dangerous.canIdNone');

export const faultName = (bit: number, text: GetText) =>
    knownFaultBits.includes(bit)
        ? text(`fault.${bit}`)
        : text('fault.unknown', { bit });

export interface ShownFault {
    active: boolean;
    bit: number;
    help: string;
    name: string;
    time: string;
    // Next to advice about something that can be dangerous to touch
    warning: string;
}

export const showFaults = (
    records: FaultRecord[],
    text: GetText
): ShownFault[] =>
    records.map(({ active, bit, first, last }) => ({
        active,
        bit,
        help: text(
            knownFaultBits.includes(bit)
                ? `faultHelp.${bit}`
                : 'faultHelp.unknown'
        ),
        name: faultName(bit, text),
        time: text(active ? 'faults.active' : 'faults.past', {
            first: longTime(first),
            last: longTime(last),
        }),
        warning: isAboutWiring(bit) ? text('safety.wiring') : '',
    }));

// The gear, the status and what else is on
export const showFlags = (
    { flags, gear, status }: Sample,
    text: GetText
): string[] => [
    `${text('dashboard.gear')}: ${text(`gear.${gear}`)}`,
    `${text('dashboard.status')}: ${status < 8 ? text(`status.${status}`) : status}`,
    ...activeFlags(flags).map((id) => text(`flag.${id}`)),
];

const AXES = [
    { id: 'qCurrent', unit: 'A' },
    { id: 'dCurrent', unit: 'A' },
    { id: 'qVoltage', unit: 'V' },
    { id: 'dVoltage', unit: 'V' },
] as const;

export const showAxes = (samples: Sample[], text: GetText) => {
    // Each of these is only in one of four replies.
    const recent = samples.slice(-8).reverse();

    return AXES.map(({ id, unit }) => {
        const value = recent.find((x) => x[id] !== null)?.[id];

        return {
            label: text(`metric.${id}`),
            value: value == null ? '-' : `${value.toFixed(1)} ${unit}`,
        };
    });
};

export interface ShownStatistics {
    average: string;
    highest: string;
    label: string;
    lowest: string;
}

// The chosen period, and everything. 0 minutes is everything too, so then there
// is only one.
export const showStatistics = (
    history: History,
    metric: Metric,
    minutes: number,
    from: number,
    format: (value: number) => string,
    text: GetText
): ShownStatistics[] => {
    const row = (label: string, start?: number) => {
        const statistics = history.statistics(metric, start);
        const show = (value?: number) =>
            value === undefined ? '-' : format(value);

        return {
            average: show(statistics?.average),
            highest: show(statistics?.highest),
            label: text(label, {
                minutes,
                time: statistics ? shortTime(statistics.since) : '-',
            }),
            lowest: show(statistics?.lowest),
        };
    };

    return [
        ...(minutes ? [row('dashboard.lastMinutes', from)] : []),
        row('dashboard.since'),
    ];
};

// Where the settings that are shown come from
export const sourceText = (
    { current, view, viewed }: SettingsState,
    text: GetText
) => {
    if (!view || !viewed) {
        return text('source.none');
    }

    const isOld = view === 'controller' && !current;

    return text(isOld ? 'source.expired' : `source.${view}`, {
        name: viewed.source.file ?? '',
        time: shortTime(viewed.source.time),
    });
};
