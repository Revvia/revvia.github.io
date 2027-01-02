import { changedFields, describeField, fieldOptions } from './field-values';
import { changeRisks, RiskId, standingRisks, unknownRisks } from './risks';
import { displayUnit, TemperatureUnit } from './temperature';
import { hasVersions, isKnownByte, VERSIONS } from './can-setting';
import { Edited, editedFields, entryProblem, unusedFields } from './edits';
import { FieldDef, FieldName, fieldNames, fields } from '../fields';
import { fieldRange, parseNumber, readField, Settings } from './field-values';
import { arrow, isolate, leftToRight, withUnit } from '../i18n/format';
import { GetText } from '../i18n/fill-text';
import { LayoutTab, settingsTabs } from './layout';
import {
    DRIVING_OPTIONS,
    explainedBy,
    isUnknownFunction,
    nothingIn,
    portFunctionNames,
    PortId,
    portIds,
    shownFunctionNumber,
} from './port-functions';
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
    // What can go wrong with this setting, whatever its value is. The icon is a
    // warning when there is something.
    careful: { text: string; title: string }[];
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
    // A fact about the chosen value, shown all the time
    note: string;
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
    // Functions of ports that nobody knows. They are after the others.
    unknownChoices: FieldChoice[];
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

const inFahrenheit = (
    { text, unit }: { text: string; unit: string },
    temperatureUnit: TemperatureUnit
) => {
    const { convert, unit: other } = displayUnit(unit, temperatureUnit);

    return other === unit ? '' : withUnit(convert(+text).toFixed(0), other);
};

// Not all of their numbers have a known name, so the number is always shown.
const WITH_NUMBER: FieldName[] = ['brand', 'model'];

export const optionText = (name: FieldName, value: number, text: GetText) => {
    const { option } = describeField(fields[name], value);

    // Such as "15: Cruise control button"
    if (name.endsWith('Program')) {
        return isolate(
            `${shownFunctionNumber(value)}: ${text(option || 'ports.unknown')}`
        );
    }

    if (option) {
        const label = text(option);

        // Such as "72 V", also in a list
        return isolate(
            WITH_NUMBER.includes(name) ? `${label} (${value})` : label
        );
    }

    return `${text('controller.unknownValue')} (${value})`;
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

    if (!isKnownByte(settings, settings, field.byte)) {
        return text('controller.unknownValue');
    }

    if (field.type !== 'number') {
        return optionText(name, value, text);
    }

    const shown = describeField(field, value);
    const converted = inFahrenheit(shown, temperatureUnit);

    const main = withUnit(shown.text, shown.unit);

    return converted ? leftToRight(`${main} (${converted})`) : main;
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
): Pick<ShownField, 'choices' | 'unknownChoices'> => {
    const field = fields[name];
    const values = [
        ...Object.keys(fieldOptions(field) ?? {}).map(Number),
        readField(original, field),
        readField(current, field),
    ];

    const isUnknown = (value: number) =>
        name.endsWith('Program') && isUnknownFunction(value);
    const toChoice = (value: number) => ({
        label: optionText(name, value, text),
        value: String(value),
    });
    const all = [...new Set(values)];

    return {
        choices: all.filter((x) => !isUnknown(x)).map(toChoice),
        unknownChoices: all.filter(isUnknown).map(toChoice),
    };
};

const rangeText = (field: FieldDef, text: GetText) => {
    const { known, max, min } = fieldRange(field);

    if (!known || field.type !== 'number') {
        return '';
    }

    const highest = describeField(field, max);

    const range = text('edit.range', {
        max: highest.text,
        min: describeField(field, min).text,
    });

    return highest.unit ? `${range} ${isolate(highest.unit)}` : range;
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
    note?: string;
    original: string;
}

const showField = (
    edited: Edited,
    name: FieldName,
    { help, label, note = '', original }: FieldTexts,
    temperatureUnit: TemperatureUnit,
    text: GetText
): ShownField => {
    const field = fields[name];
    const { current, entries } = edited;
    const kind = fieldKind(field);
    const shown = describeField(field, readField(current, field));
    const value = showValue(current, name, temperatureUnit, text);

    return {
        careful: standingRisks(current, name).map(({ risk, when }) => ({
            text: text(`risk.${risk}`),
            title: text(`careful.${when}`),
        })),
        changed:
            entries[name] !== undefined ||
            changedFields(edited.original, current).includes(name),
        ...(kind === 'choice'
            ? fieldChoices(edited, name, text)
            : { choices: [], unknownChoices: [] }),
        converted: inFahrenheit(shown, temperatureUnit),
        error: errorText(edited, name, text),
        help,
        id: name,
        keyboard: fieldKeyboard(field),
        kind,
        label,
        note,
        original: `${text('controller.original')} ${leftToRight(original)}`,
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
        rows: rows
            .filter(
                ({ field }) =>
                    !VERSIONS.includes(field) || hasVersions(edited.current)
            )
            .map(({ field, original }) =>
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
export const showFieldNames = (names: readonly FieldName[], text: GetText) =>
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
        const explained = explainedBy(port.function);
        const nothing = nothingIn(port.function);
        const details = (['Io', 'Sw', 'La', 'Fud'] as const).map((x) =>
            part(
                id,
                x,
                explained === DRIVING_OPTIONS && (x === 'Sw' || x === 'La')
                    ? { help: text(`portFunctionHelp.${explained}`) }
                    : {}
            )
        );

        return {
            changed: details.some((x) => x.changed),
            details,
            // The function is what a port is about, so it has the name of the
            // port.
            function: part(id, 'Program', {
                help: [
                    text('portPartHelp.Program'),
                    explained && text(`portFunctionHelp.${explained}`),
                ]
                    .filter(Boolean)
                    .join(' '),
                label: port.name,
                note: nothing ? text(`ports.nothing.${nothing}`) : '',
                original: text('portPartOriginal.Program', {
                    name: portFunctionNames[port.function] || '?',
                    number: shownFunctionNumber(port.function),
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

// Such as "Overvoltage" or "PA11: Function"
export const fieldLabel = (name: FieldName, text: GetText) => {
    const port = splitPortField(name);

    return port
        ? `${port.port}: ${text(`portPart.${port.part}`)}`
        : text(`field.${name}`);
};

export const countText = (count: number, text: GetText) =>
    text(count === 1 ? 'changes.one' : 'changes.many', { count });

// For the bar below every page, where nothing else says it. The original of a
// file isn't in the controller either, so there this would be misleading. After a
// write that was interrupted, nobody knows.
export const barText = (
    count: number,
    isFile: boolean,
    isUnknown: boolean,
    text: GetText
) => {
    const changes = countText(count, text);

    return isFile
        ? changes
        : text(
              isUnknown
                  ? 'changes.maybeInController'
                  : 'changes.notInController',
              { changes }
          );
};

export interface ShownChange {
    // Empty when it isn't known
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

const riskText = (risks: RiskId[], text: GetText) =>
    risks.map((x) => text(`risk.${x}`)).join('\n\n');

export const showChange = (
    edited: Edited,
    name: FieldName,
    temperatureUnit: TemperatureUnit,
    text: GetText
): ShownChange => {
    const { current, entries, original } = edited;
    const entry = entries[name];
    const from = showValue(original, name, temperatureUnit, text);
    const to = showValue(current, name, temperatureUnit, text);
    // Different numbers can be the same percentage. Then the numbers are needed.
    const withNumber = (shown: string, settings: Settings) =>
        from === to && changedFields(original, current).includes(name)
            ? `${shown} [${readField(settings, fields[name])}]`
            : shown;

    return {
        from: withNumber(from, original),
        id: name,
        label: fieldLabel(name, text),
        problem:
            entry === undefined
                ? ''
                : `${text('changes.unused')} ${errorText(edited, name, text)}`.trim(),
        risk: riskText(changeRisks(original, current, name), text),
        to: entry ?? withNumber(to, current),
    };
};

// These fields by tab, in the order of the tabs
const byTab = (
    wanted: FieldName[],
    show: (name: FieldName) => ShownChange,
    text: GetText
): ShownChanges[] => {
    const tabs = [
        ...settingsTabs.map(({ groups, id }) => ({
            id,
            names: groups.flatMap((x) => x.rows.map((row) => row.field)),
        })),
        { id: 'ports', names: wanted.filter((x) => x.startsWith('port')) },
    ];

    return tabs
        .map(({ id, names }) => ({
            id,
            label: text(`tab.${id}`),
            rows: names.filter((x) => wanted.includes(x)).map(show),
        }))
        .filter((x) => x.rows.length);
};

// Everything that is different
export const showChanges = (
    edited: Edited,
    temperatureUnit: TemperatureUnit,
    text: GetText
) =>
    byTab(
        editedFields(edited),
        (x) => showChange(edited, x, temperatureUnit, text),
        text
    );

// Everything that can be written, for when nobody knows what is different
export const showAllValues = (
    settings: Settings,
    temperatureUnit: TemperatureUnit,
    text: GetText
) =>
    byTab(
        fieldNames.filter((x) => !fields[x].readOnly),
        (x) => ({
            from: '',
            id: x,
            label: fieldLabel(x, text),
            problem: '',
            risk: riskText(unknownRisks(settings, x), text),
            to: showValue(settings, x, temperatureUnit, text),
        }),
        text
    );

// The question before a change that can be dangerous
export const riskQuestion = (
    edited: Edited,
    next: Settings,
    name: FieldName,
    risks: RiskId[],
    temperatureUnit: TemperatureUnit,
    text: GetText
) => {
    const { from, label } = showChange(edited, name, temperatureUnit, text);

    return {
        action: text('edit.riskAction'),
        details: `${isolate(from)} ${arrow()} ${isolate(showValue(next, name, temperatureUnit, text))}`,
        note: text('edit.riskNote'),
        question: riskText(risks, text),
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

    return field.type === 'number' &&
        parseNumber(field, typed) !== Number(shown.text)
        ? text('edit.rounded', {
              stored: withUnit(shown.text, shown.unit),
              typed: typed.trim(),
          })
        : '';
};

// The number of changes in a file, and a remark about what can't be in it
const fileTexts = (edited: Edited, text: GetText) => {
    const count = changedFields(edited.original, edited.current).length;
    // The bar shows this number.
    const total = editedFields(edited).length;
    const { unfinished, unusable } = unusedFields(edited);
    const without = (id: string, names: FieldName[]) =>
        names.length
            ? ` ${text(id, { fields: showFieldNames(names, text) })}`
            : '';
    const all = countText(count, text);

    return {
        changes: count < total ? text('changes.some', { count, total }) : all,
        count,
        total,
        without:
            without('file.unfinished', unfinished) +
            without('file.without', unusable),
    };
};

// Before saving a file: what of the user will be in it, and what won't
export const fileChangesText = (edited: Edited, text: GetText) => {
    const { changes, count, without } = fileTexts(edited, text);

    return `${count ? text('file.changes', { changes }) : ''}${without}`.trim();
};

// What won't be in it, for the page that has all changes
export const missingText = (edited: Edited, text: GetText) =>
    fileTexts(edited, text).without.trim();

// After saving it. This covers a part of the screen, so it has to be short. The
// pages with the button say what is missing.
export const savedText = (name: string, edited: Edited, text: GetText) => {
    const { changes, total } = fileTexts(edited, text);

    return text(total ? 'file.savedChanges' : 'file.saved', { changes, name });
};
