import { changedFields, describeField, fieldOptions } from './field-values';
import { changeRisk, RiskId } from './risks';
import { displayUnit, TemperatureUnit } from './temperature';
import { Edited, editedFields, entryProblem, unusableFields } from './edits';
import { FieldDef, FieldName, fields } from '../fields';
import { fieldRange, readField, Settings } from './field-values';
import { GetText } from '../i18n/fill-text';
import { LayoutTab, settingsTabs } from './layout';
import { portFunctionNames, PortId, portIds } from './port-functions';
import { problemHint } from './problem';
import { readPorts } from './ports';

// Turns settings, and what the user changed in them, into the text of the
// screens. Everything here is a pure function.

export interface FieldChoice {
    label: string;
    // The number, as a text for writeText()
    value: string;
}

export interface ShownField {
    // The user changed it, or typed something that isn't used yet.
    changed: boolean;
    choices: FieldChoice[];
    // The same in °F, if the user wants that
    converted: string;
    // Why the text of the user can't be used
    error: string;
    help: string;
    id: FieldName;
    // The keyboard that a phone shows, for the attribute "inputmode"
    keyboard: 'decimal' | 'numeric' | 'text';
    kind: 'choice' | 'number' | 'readOnly' | 'switch';
    label: string;
    // Where it is in the original software
    original: string;
    // Only when there are known limits
    range: string;
    raw: string;
    // The value that is used as long as the text of the user can't be
    still: string;
    // What is in the control. For a choice, the number of it.
    text: string;
    unit: string;
    // How the setting is shown when it can't be changed
    value: string;
    // The value before the changes, with its unit
    was: string;
}

export interface ShownGroup {
    id: string;
    label: string;
    rows: ShownField[];
}

const withUnit = (value: string, unit: string) =>
    unit ? `${value} ${unit}` : value;

const inFahrenheit = (
    { text, unit }: { text: string; unit: string },
    temperatureUnit: TemperatureUnit
) => {
    const { convert, unit: other } = displayUnit(unit, temperatureUnit);

    return other === unit ? '' : withUnit(convert(+text).toFixed(0), other);
};

const optionText = (name: FieldName, value: number, text: GetText) => {
    const { option } = describeField(fields[name], value);

    if (option) {
        return text(option);
    }

    // The original software counts the functions of ports from 1.
    return name.endsWith('Program')
        ? text('ports.unknown', { number: value + 1 })
        : `${text('controller.unknownValue')} (${value})`;
};

// A value with its unit, such as "86.0 V" or "175 °C (347 °F)"
export const showValue = (
    settings: Settings,
    name: FieldName,
    temperatureUnit: TemperatureUnit,
    text: GetText
) => {
    const field = fields[name];
    const value = readField(settings, field);

    if (field.type !== 'number') {
        return optionText(name, value, text);
    }

    const shown = describeField(field, value);
    const converted = inFahrenheit(shown, temperatureUnit);

    return `${withUnit(shown.text, shown.unit)}${converted && ` (${converted})`}`;
};

const fieldKind = (field: FieldDef): ShownField['kind'] => {
    if (field.readOnly) {
        return 'readOnly';
    }

    if (field.type === 'number') {
        return 'number';
    }

    // Two texts of its own, such as "Forward" and "Reverse", need a choice.
    return field.type === 'boolean' && !field.options ? 'switch' : 'choice';
};

const fieldKeyboard = (field: FieldDef): ShownField['keyboard'] => {
    const { min } = fieldRange(field);

    // The keyboards for numbers have no minus on many phones.
    if (min < 0) {
        return 'text';
    }

    const hasPoint =
        field.type === 'number' && (field.decimals || field.format);

    return hasPoint && describeField(field, min).text.includes('.')
        ? 'decimal'
        : 'numeric';
};

// The known ones, and what is or was chosen when that isn't known. Otherwise
// the control would show another one than the controller has.
const fieldChoices = (
    { current, original }: Edited,
    name: FieldName,
    text: GetText
): FieldChoice[] => {
    const field = fields[name];
    const values = [
        ...Object.keys(fieldOptions(field) ?? {}).map(Number),
        readField(original, field),
        readField(current, field),
    ];

    return [...new Set(values)].map((value) => ({
        label: optionText(name, value, text),
        value: String(value),
    }));
};

const rangeText = (field: FieldDef, text: GetText) => {
    const { known, max, min } = fieldRange(field);

    if (!known || field.type !== 'number') {
        return '';
    }

    const highest = describeField(field, max);

    return withUnit(
        text('edit.range', {
            max: highest.text,
            min: describeField(field, min).text,
        }),
        highest.unit
    );
};

const errorText = (edited: Edited, name: FieldName, text: GetText) => {
    const problem = entryProblem(edited, name);

    if (!problem) {
        return '';
    }

    const hint = problemHint(problem, text);
    const isLimit = ['tooHigh', 'tooLow'].includes(
        (problem as { id?: string }).id ?? ''
    );

    return isLimit && !fieldRange(fields[name]).known
        ? `${hint} ${text('edit.onlyFits')}`
        : hint;
};

interface FieldTexts {
    help: string;
    label: string;
    original: string;
}

const showField = (
    edited: Edited,
    name: FieldName,
    { help, label, original }: FieldTexts,
    temperatureUnit: TemperatureUnit,
    text: GetText
): ShownField => {
    const field = fields[name];
    const { current, entries } = edited;
    const kind = fieldKind(field);
    const shown = describeField(field, readField(current, field));
    const value = showValue(current, name, temperatureUnit, text);

    return {
        changed:
            entries[name] !== undefined ||
            changedFields(edited.original, current).includes(name),
        choices: kind === 'choice' ? fieldChoices(edited, name, text) : [],
        converted: inFahrenheit(shown, temperatureUnit),
        error: errorText(edited, name, text),
        help,
        id: name,
        keyboard: fieldKeyboard(field),
        kind,
        label,
        original: `${text('controller.original')} ${original}`,
        range: rangeText(field, text),
        raw:
            shown.stored === null
                ? ''
                : `${text('controller.raw')} ${shown.stored}`,
        still: text('edit.still', { value }),
        text: entries[name] ?? shown.text,
        unit: shown.unit,
        value,
        was: text('edit.was', {
            value: showValue(edited.original, name, temperatureUnit, text),
        }),
    };
};

export const showGroups = (
    edited: Edited,
    layout: LayoutTab,
    temperatureUnit: TemperatureUnit,
    text: GetText
): ShownGroup[] =>
    layout.groups.map(({ id, rows }) => ({
        id,
        label: text(`group.${id}`),
        rows: rows.map(({ field, original }) =>
            showField(
                edited,
                field,
                {
                    help: text(`fieldHelp.${field}`),
                    label: text(`field.${field}`),
                    original,
                },
                temperatureUnit,
                text
            )
        ),
    }));

const splitPortField = (name: FieldName) => {
    const match = /^port(.*)(Fud|Io|La|Program|Sw)$/.exec(name);

    return match && { part: match[2], port: match[1].toUpperCase() };
};

// The names of fields for a message. Several settings of a port are one name.
export const showFieldNames = (names: FieldName[], text: GetText) =>
    [
        ...new Set(
            names.map(
                (name) => splitPortField(name)?.port ?? text(`field.${name}`)
            )
        ),
    ].join(', ');

export interface ShownPort {
    // Something other than the function is different
    changed: boolean;
    // The rest of its settings
    details: ShownField[];
    function: ShownField;
    id: PortId;
    // In plain words, of the function
    label: string;
    name: string;
    options: string;
    used: boolean;
}

// The ports that do something are first. The screen keeps the order that it
// started with, because a port must not jump away while it is edited.
export const portOrder = (settings: Settings): PortId[] => {
    const isUsed = new Map(readPorts(settings).map((x) => [x.id, x.function]));

    return [
        ...portIds.filter((x) => isUsed.get(x)),
        ...portIds.filter((x) => !isUsed.get(x)),
    ];
};

export const showPorts = (
    edited: Edited,
    order: PortId[],
    text: GetText
): ShownPort[] => {
    const ports = new Map(readPorts(edited.current).map((x) => [x.id, x]));
    const part = (
        id: PortId,
        name: 'Fud' | 'Io' | 'La' | 'Program' | 'Sw',
        texts: Partial<FieldTexts> = {}
    ) =>
        showField(
            edited,
            `port${id}${name}`,
            {
                help: text(`portPartHelp.${name}`),
                label: text(`portPart.${name}`),
                original: text(`portPartOriginal.${name}`),
                ...texts,
            },
            // Ports have no temperatures.
            TemperatureUnit.CELSIUS,
            text
        );

    return order.map((id) => {
        const port = ports.get(id)!;
        const details = (['Io', 'Sw', 'La', 'Fud'] as const).map((x) =>
            part(id, x)
        );

        return {
            changed: details.some((x) => x.changed),
            details,
            // The function is what a port is about, so it has the name of the
            // port. The original software counts from 1.
            function: part(id, 'Program', {
                label: port.name,
                original: text('portPartOriginal.Program', {
                    name: portFunctionNames[port.function] || '?',
                    number: port.function + 1,
                }),
            }),
            id,
            label: optionText(`port${id}Program`, port.function, text),
            name: port.name,
            options: [
                text(port.io ? 'ports.output' : 'ports.input'),
                port.sw && text('ports.momentary'),
                port.la && text('ports.activeLevel'),
                text('ports.variant', { mode: port.mode }),
            ]
                .filter(Boolean)
                .join(', '),
            used: port.function !== 0,
        };
    });
};

export const countText = (count: number, text: GetText) =>
    text(count === 1 ? 'changes.one' : 'changes.many', { count });

export interface ShownChange {
    from: string;
    id: FieldName;
    label: string;
    // Why this isn't a change yet. Then "to" is what the user typed.
    problem: string;
    // What can happen
    risk: string;
    to: string;
}

export interface ShownChanges {
    id: string;
    label: string;
    rows: ShownChange[];
}

const showChange = (
    edited: Edited,
    name: FieldName,
    temperatureUnit: TemperatureUnit,
    text: GetText
): ShownChange => {
    const { current, entries, original } = edited;
    const entry = entries[name];
    const port = splitPortField(name);
    const risk = changeRisk(original, current, name);

    return {
        from: showValue(original, name, temperatureUnit, text),
        id: name,
        label: port
            ? `${port.port}: ${text(`portPart.${port.part}`)}`
            : text(`field.${name}`),
        problem:
            entry === undefined
                ? ''
                : `${text('changes.unused')} ${errorText(edited, name, text)}`.trim(),
        risk: risk ? text(`risk.${risk}`) : '',
        to: entry ?? showValue(current, name, temperatureUnit, text),
    };
};

// Everything that is different, by tab, in the order of the tabs
export const showChanges = (
    edited: Edited,
    temperatureUnit: TemperatureUnit,
    text: GetText
): ShownChanges[] => {
    const edits = editedFields(edited);
    const tabs = [
        ...settingsTabs.map(({ groups, id }) => ({
            id,
            names: groups.flatMap((x) => x.rows.map((row) => row.field)),
        })),
        { id: 'ports', names: edits.filter((x) => x.startsWith('port')) },
    ];

    return tabs
        .map(({ id, names }) => ({
            id,
            label: text(`tab.${id}`),
            rows: names
                .filter((x) => edits.includes(x))
                .map((x) => showChange(edited, x, temperatureUnit, text)),
        }))
        .filter((x) => x.rows.length);
};

// The question before a change that can be dangerous
export const riskQuestion = (
    edited: Edited,
    next: Settings,
    name: FieldName,
    risk: RiskId,
    temperatureUnit: TemperatureUnit,
    text: GetText
) => {
    const { from, label } = showChange(edited, name, temperatureUnit, text);

    return {
        action: text('edit.riskAction'),
        details: `${from} → ${showValue(next, name, temperatureUnit, text)}`,
        question: text(`risk.${risk}`),
        title: `⚠ ${label}`,
    };
};

// Some numbers can't be stored exactly, such as 1.26 V, which becomes 1.27 V.
export const roundingText = (
    edited: Edited,
    name: FieldName,
    typed: string,
    text: GetText
) => {
    const field = fields[name];
    const shown = describeField(field, readField(edited.current, field));

    return field.type === 'number' && Number(typed) !== Number(shown.text)
        ? text('edit.rounded', {
              stored: withUnit(shown.text, shown.unit),
              typed: typed.trim(),
          })
        : '';
};

// The number of changes in a file, and a remark about what can't be in it
const fileTexts = (edited: Edited, text: GetText) => {
    const count = changedFields(edited.original, edited.current).length;
    const unused = unusableFields(edited);

    return {
        changes: count ? countText(count, text) : '',
        without: unused.length
            ? ` ${text('file.without', { fields: showFieldNames(unused, text) })}`
            : '',
    };
};

// Before saving a file: what of the user will be in it, and what won't
export const fileChangesText = (edited: Edited, text: GetText) => {
    const { changes, without } = fileTexts(edited, text);

    return `${changes && text('file.changes', { changes })}${without}`.trim();
};

// The same after saving it
export const savedText = (name: string, edited: Edited, text: GetText) => {
    const { changes, without } = fileTexts(edited, text);

    return `${text(changes ? 'file.savedChanges' : 'file.saved', { changes, name })}${without}`;
};
