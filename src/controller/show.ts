import {
    activeFlags,
    FaultRecord,
    isAboutWiring,
    knownFaultBits,
} from './faults';
import { canIdPorts } from './ports';
import { displayUnit, TemperatureUnit } from './temperature';
import { GetText } from '../i18n/fill-text';
import { History, Metric, Sample } from './history';
import { longTime, shortTime } from './time-text';
import { Settings } from './field-values';
import { showDecimal, withUnit } from '../i18n/format';
import { SettingsState } from '../services/settings.service';

// Turns data into the text of the screens. Everything here is a pure function,
// so the components only have to put it in the right place. The settings are in
// show-fields.ts.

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

// How a value of the controller is shown
export const metricText = (
    metric: Metric,
    temperatureUnit: TemperatureUnit
) => {
    const { convert, unit } = displayUnit(metric.unit, temperatureUnit);

    return (value: number) =>
        withUnit(showDecimal(convert(value), metric.decimals), unit);
};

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
            value: value == null ? '-' : withUnit(showDecimal(value, 1), unit),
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
