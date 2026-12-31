import { CAN_BYTE, canText } from './can-setting';
import { dayTime } from './time-text';
import { differences, NOT_COMPARED } from './write-order';
import { GetText } from '../i18n/fill-text';
import type { SavedSettings } from '../services/saved-settings.service';
import { Settings } from './field-values';
import { SettingsState } from '../services/settings.service';
import { showBackups } from './show-write';
import { showChanges, ShownChange } from './show-fields';
import { TemperatureUnit } from './temperature';
import type { Backup } from '../services/write-store';

// Compares settings that are saved, opened, read or a backup, and turns that into
// text. Nothing here is for writing. Everything here is a pure function.

export interface ComparedSettings {
    id: string;
    label: string;
    settings: Settings;
}

type ComparedRow = Pick<ShownChange, 'from' | 'label' | 'to'> & { id: string };

export interface Comparison {
    count: number;
    // Bytes that are different, but that the controller changes by itself
    ignored: number[];
    // By tab, and then the data without a known meaning
    tabs: { id: string; label: string; rows: ComparedRow[] }[];
}

// As read, without the changes of the user. It can be from before.
const readSettings = ({ controller, last }: SettingsState) =>
    controller ?? last;

// Everything that can be compared
export const comparable = (
    state: SettingsState,
    saved: SavedSettings[],
    backups: Backup[],
    temperatureUnit: TemperatureUnit,
    text: GetText
): ComparedSettings[] => {
    const read = readSettings(state);
    const { file } = state;

    return [
        ...(read
            ? [
                  {
                      id: 'controller',
                      label: text('saved.controller', {
                          time: dayTime(read.source.time.getTime()),
                      }),
                      settings: read.original,
                  },
              ]
            : []),
        ...(file
            ? [
                  {
                      id: 'file',
                      label: text('saved.file', {
                          name: file.source.file ?? '',
                      }),
                      settings: file.original,
                  },
              ]
            : []),
        ...saved.map((x) => ({
            id: `saved-${x.id}`,
            label: x.name,
            settings: x.settings,
        })),
        ...showBackups(backups, temperatureUnit, text).map(({ id, label }) => ({
            id: `backup-${id}`,
            label: text('saved.backup', { name: label }),
            settings: backups.find((x) => x.id === id)!.before!,
        })),
    ];
};

const countDifferences = (a: Settings, b: Settings) => {
    const { bytes, fields } = differences(a, b);

    return bytes.length + fields.length;
};

export const compareSettings = (
    original: Settings,
    current: Settings,
    temperatureUnit: TemperatureUnit,
    text: GetText
): Comparison => {
    const { bytes } = differences(original, current);
    const showByte = (settings: Settings, byte: number) =>
        byte === CAN_BYTE ? canText(settings, text) : `${settings[byte]}`;
    const others = {
        id: 'unknown',
        label: text('saved.unknownData'),
        rows: bytes.map((x) => ({
            from: showByte(original, x),
            id: `byte-${x}`,
            label: text('saved.byte', { number: x }),
            to: showByte(current, x),
        })),
    };

    return {
        count: countDifferences(original, current),
        ignored: NOT_COMPARED.filter((x) => original[x] !== current[x]),
        tabs: [
            ...showChanges(
                { current, entries: {}, original },
                temperatureUnit,
                text
            ),
            ...(bytes.length ? [others] : []),
        ],
    };
};

// Only while the controller answers. After that, such as after new firmware, nobody
// knows if it still has them.
const knownSettings = ({ controller, current }: SettingsState) =>
    current ? controller : null;

// How saved settings are different from the ones that were read
export const controllerText = (
    state: SettingsState,
    { settings }: SavedSettings,
    text: GetText
) => {
    const read = knownSettings(state);

    if (!read) {
        return '';
    }

    const count = countDifferences(read.original, settings);

    return count
        ? text('saved.different', { count })
        : text('saved.sameAsController');
};

// Which saved settings the controller has. When it has none of them, how many are
// different from the last ones that were saved.
export const matchText = (
    state: SettingsState,
    saved: SavedSettings[],
    text: GetText
) => {
    const read = knownSettings(state);

    if (!read || !saved.length) {
        return '';
    }

    const same = saved.filter(
        (x) => !countDifferences(read.original, x.settings)
    );

    return same.length
        ? text('saved.same', { name: same.map((x) => x.name).join(', ') })
        : text('saved.differentFrom', {
              count: countDifferences(read.original, saved[0].settings),
              name: saved[0].name,
          });
};
