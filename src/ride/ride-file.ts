import { FieldName, fieldNames, fields } from '../fields';
import {
    Fix,
    NOTE_LENGTH,
    Ride,
    RideCan,
    RideEvent,
    RideInfo,
    RideMessage,
    RIDE_PLACES,
    RidePlace,
    rideSettings,
} from './ride';
import { analyzeRide } from './analysis';
import { MAX_CLOCKS } from '../recording/clock-relation';
import { PAGE_BYTES, PAGES } from '../controller/protocol';
import { Problem } from '../controller/problem';
import { readField } from '../controller/field-values';
import type { Sample } from '../controller/history';

// The format is described in docs/ride-format.md. Change both together.

const FORMAT = 'revvia-ride';
const VERSION = 1;
const DESCRIPTION =
    'https://github.com/Revvia/revvia.github.io/blob/master/docs/ride-format.md';

// More than a day of everything. A file is read into memory as a whole.
export const MAX_FILE_SIZE = 200e6;
const MAX_ROWS = 1e6;
// There are about 12 in a second.
const MAX_MESSAGES = 5e6;
// More than a day with 200 in a second
const MAX_FRAMES = 2e7;
// For one delivery, which is much less
const MAX_MESSAGE = 2000;
const MAX_EVENTS = 1e5;
// From 1970, where a wrong clock can begin, to 2100. When a clock is corrected
// while riding, a ride can look as if it took years.
const LAST_TIME = 4102444800000;

interface Column<Row> {
    // Digits after the point
    decimals: number;
    max: number;
    min: number;
    name: string;
    // It can be null.
    optional?: boolean;
    property: keyof Row;
    // Older rows and files have a tenth of the value here, under this name.
    tenths?: keyof Row & string;
}

const live = (property: keyof Sample, max: number): Column<Sample> => ({
    decimals: 1,
    max,
    min: -max,
    name: property,
    optional: true,
    property,
});
const whole = (
    property: keyof Sample,
    min: number,
    max: number
): Column<Sample> => ({ decimals: 0, max, min, name: property, property });
const axis = (
    tenths: 'qCurrent' | 'dCurrent' | 'qVoltage' | 'dVoltage'
): Column<Sample> => ({
    ...whole(`${tenths}Raw`, -32768, 32767),
    optional: true,
    tenths,
});

// Everything that the controller can send fits.
const SAMPLE_COLUMNS: Column<Sample>[] = [
    whole('connection', 0, 1e6),
    live('voltage', 3276.8),
    live('current', 3276.8),
    axis('qCurrent'),
    axis('dCurrent'),
    axis('qVoltage'),
    axis('dVoltage'),
    whole('rpm', -32768, 32767),
    whole('controllerTemp', -50, 205),
    whole('motorTemp', -50, 205),
    whole('gear', 0, 3),
    whole('flags', 0, 255),
    whole('status', 0, 255),
    whole('faults', 0, 0xffffffff),
    { ...whole('batteryLevel', 0, 100), optional: true },
];

// Where somebody was. With the speed, the directions show the way as well.
const PLACE_COLUMNS: Column<Fix>[] = [
    {
        decimals: 7,
        max: 90,
        min: -90,
        name: 'latitude',
        optional: true,
        property: 'latitude',
    },
    {
        decimals: 7,
        max: 180,
        min: -180,
        name: 'longitude',
        optional: true,
        property: 'longitude',
    },
    {
        decimals: 1,
        max: 360,
        min: 0,
        name: 'heading',
        optional: true,
        property: 'heading',
    },
];

const HILL_COLUMNS: Column<Fix>[] = [
    {
        decimals: 1,
        max: 21000,
        min: -21000,
        name: 'elevation',
        optional: true,
        property: 'altitude',
    },
    {
        decimals: 1,
        max: 1e5,
        min: 0,
        name: 'elevationAccuracy',
        optional: true,
        property: 'altitudeAccuracy',
    },
];

// These are in every file.
const FIX_COLUMNS: Column<Fix>[] = [
    { decimals: 1, max: 1e7, min: 0, name: 'accuracy', property: 'accuracy' },
    {
        decimals: 3,
        max: 200,
        min: 0,
        name: 'speed',
        optional: true,
        property: 'speed',
    },
];

const round = (value: number, decimals: number) => +value.toFixed(decimals);

const readCell = <Row>(
    row: Row,
    { decimals, property, tenths }: Column<Row>
) => {
    // Older rides and recordings have samples without the battery level, and with
    // a tenth of the axis values.
    const value = (row[property] ?? null) as number | null;
    const tenth = ((tenths && row[tenths]) ?? null) as number | null;

    if (value !== null) {
        return round(value, decimals);
    }

    return tenth === null ? null : round(tenth * 10, decimals);
};

// "name=value" for everything that is known, for recordings of the CAN bus. The
// names and units are the same as in a ride file.
const rowText = <Row>(row: Row, columns: Column<Row>[]) =>
    columns
        .flatMap((column) => {
            const value = readCell(row, column);

            return value === null ? [] : [`${column.name}=${value}`];
        })
        .join(' ');

export const sampleText = (sample: Sample) => rowText(sample, SAMPLE_COLUMNS);

// Hills can show where somebody was, so they are only there with the position.
export const fixText = (fix: Fix, withPosition: boolean) =>
    [
        rowText(fix, [
            ...(withPosition ? [...PLACE_COLUMNS, ...HILL_COLUMNS] : []),
            ...FIX_COLUMNS,
        ]),
        ...(fix.derived ? ['calculated=1'] : []),
    ].join(' ');

const table = <Row extends { time: number }>(
    rows: Row[],
    columns: Column<Row>[],
    started: number,
    more: { name: string; value: (row: Row) => number | string | null }[] = []
) => ({
    columns: [
        'seconds',
        ...columns.map((x) => x.name),
        ...more.map((x) => x.name),
    ],
    rows: rows.map((row) => [
        round((row.time - started) / 1000, 3),
        ...columns.map((column) => readCell(row, column)),
        ...more.map((x) => x.value(row)),
    ]),
});

// One row in a line, so that people can read it too
const json = (value: Record<string, unknown>) => {
    const isTable = (x: any): x is { columns: string[]; rows: unknown[] } =>
        !!x?.rows;
    const parts = Object.entries(value).map(([name, x]) => {
        const contents = isTable(x)
            ? `{"columns": ${JSON.stringify(x.columns)}, "rows": [${x.rows
                  .map((row) => `\n${JSON.stringify(row)}`)
                  .join(',')}\n]}`
            : JSON.stringify(x);

        return `${JSON.stringify(name)}: ${contents}`;
    });

    return `{\n${parts.join(',\n')}\n}\n`;
};

const summary = (ride: Ride) => {
    const analysis = analyzeRide(ride);
    const { hills, perDistance, rpmPerSpeed } = analysis;
    const number = (value: number | null | undefined, decimals: number) =>
        value === null || value === undefined ? null : round(value, decimals);

    return {
        distanceMeters: number(analysis.distance, 0),
        distanceSeconds: number(analysis.distanceTime / 1000, 0),
        highestMetersPerSecond: number(analysis.highestSpeed, 2),
        positiveCurrentWh: number(analysis.positive, 1),
        negativeCurrentWh: number(analysis.negative, 1),
        energySeconds: number(analysis.energyTime / 1000, 0),
        positiveCurrentWhPerKm: number(
            perDistance && perDistance.positive * 1000,
            2
        ),
        negativeCurrentWhPerKm: number(
            perDistance && perDistance.negative * 1000,
            2
        ),
        climbLowMeters: number(hills?.climb?.low, 0),
        climbHighMeters: number(hills?.climb?.high, 0),
        descentLowMeters: number(hills?.descent?.low, 0),
        descentHighMeters: number(hills?.descent?.high, 0),
        rpmPerKmh: number(rpmPerSpeed && rpmPerSpeed.middle / 3.6, 3),
        rpmPerKmhLow: number(rpmPerSpeed && rpmPerSpeed.low / 3.6, 3),
        rpmPerKmhHigh: number(rpmPerSpeed && rpmPerSpeed.high / 3.6, 3),
    };
};

// Without positions, elevations are only the difference to the first one. The
// real ones would say more about where it was.
const withoutPlace = (fixes: Fix[]) => {
    const first = fixes.find((x) => x.altitude !== null)?.altitude ?? 0;

    return fixes.map((fix) => ({
        ...fix,
        altitude: fix.altitude === null ? null : round(fix.altitude - first, 1),
        heading: null,
        latitude: null,
        longitude: null,
    }));
};

export const hasPositions = (fixes: Fix[]) =>
    fixes.some((x) => x.latitude !== null);

export const hasHills = (fixes: Fix[]) =>
    fixes.some((x) => x.altitude !== null);

export type RidePlaces = Record<RidePlace, boolean>;

// What isn't in the file because somebody chose that, now or when the ride was
// saved before. Null when nobody knows.
const leftOut = ({ fixes, info }: Ride, places: RidePlaces) => {
    const has = { hills: hasHills(fixes), positions: hasPositions(fixes) };

    return info.imported && !info.leftOut
        ? null
        : RIDE_PLACES.filter((x) =>
              has[x] ? !places[x] : info.leftOut?.includes(x)
          );
};

export const rideToText = (ride: Ride, places: RidePlaces) => {
    const { events, info, raw, samples } = ride;
    const { started } = info;
    const isExact = places.positions && hasPositions(ride.fixes);
    const hills = places.hills && hasHills(ride.fixes);
    const relative = withoutPlace(ride.fixes);
    const seconds = (time: number) => round((time - started) / 1000, 3);
    const length = seconds(info.ended ?? info.saved);
    // What is noticed while storing the end can be a bit later.
    const inRide = (time: number) => Math.min(length, seconds(time));

    return json({
        format: FORMAT,
        version: VERSION,
        description: DESCRIPTION,
        app: info.app,
        started: new Date(started).toISOString(),
        seconds: length,
        cutOff: info.unfinished,
        note: info.note,
        weightKg: info.weight === null ? null : round(info.weight, 2),
        positions: isExact,
        hills,
        leftOut: leftOut(ride, places),
        elevationFrom: hills ? (isExact ? 'sea level' : 'first value') : null,
        // The same wherever it was, and without hills when they are left out
        summary: summary({
            ...ride,
            fixes: hills
                ? relative
                : relative.map((x) => ({ ...x, altitude: null })),
        }),
        settings: [...rideSettings(events)].map(([connection, bytes]) => ({
            connection,
            bytes,
            values: Object.fromEntries(
                fieldNames.map((x: FieldName) => [
                    x,
                    readField(bytes, fields[x]),
                ])
            ),
        })),
        events: events.flatMap(({ kind, time }) =>
            kind === 'settings' || kind === 'lost'
                ? []
                : [{ seconds: inRide(time), kind }]
        ),
        controller: table(samples, SAMPLE_COLUMNS, started),
        gps: table(
            isExact ? ride.fixes : relative,
            [
                ...(isExact ? PLACE_COLUMNS : []),
                ...(hills ? HILL_COLUMNS : []),
                ...FIX_COLUMNS,
            ],
            started,
            [
                { name: 'calculated', value: (x) => +x.derived },
                {
                    name: 'measured',
                    value: ({ measured }) =>
                        measured == null ? null : seconds(measured),
                },
            ]
        ),
        ...(raw && {
            messages: table(raw.messages, [], started, [
                {
                    name: 'kind',
                    value: (x) => (x.isSent ? 'sent' : 'received'),
                },
                { name: 'bytes', value: (x) => x.bytes },
            ]),
        }),
        ...(raw?.can && {
            can: {
                clocks: raw.can.clocks,
                count: raw.can.count,
                lost: events.flatMap((x) =>
                    x.kind === 'lost'
                        ? [{ seconds: inRide(x.time), count: x.count }]
                        : []
                ),
                packed: raw.can.packed,
            },
        }),
    });
};

const invalid = (what: string) =>
    new Problem('rideFile', `REV_6501 Not valid in this file: ${what}`);

const isObject = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null && !Array.isArray(value);

const checkNumber = (
    value: unknown,
    min: number,
    max: number,
    what: string
) => {
    if (typeof value !== 'number' || !(value >= min && value <= max)) {
        throw invalid(what);
    }

    return value;
};

const checkText = (value: unknown, length: number, what: string) => {
    if (typeof value !== 'string') {
        throw invalid(what);
    }

    return value.slice(0, length);
};

const checkList = (value: unknown, length: number, what: string) => {
    if (!Array.isArray(value) || value.length > length) {
        throw invalid(what);
    }

    return value as unknown[];
};

// Other columns are ignored, and optional ones can be missing.
const readTable = <Row>(
    value: unknown,
    columns: Column<Row>[],
    started: number,
    seconds: number,
    what: string,
    limit = MAX_ROWS
) => {
    if (!isObject(value)) {
        throw invalid(what);
    }

    const names = checkList(value.columns, 100, `${what} columns`);
    const time = names.indexOf('seconds');
    const places = columns.map((column) => {
        const { name, tenths } = column;
        const isTenth = !!tenths && !names.includes(name);
        const index = names.indexOf(isTenth ? tenths : name);

        if (index < 0 && !column.optional) {
            throw invalid(`${what} without ${name}`);
        }

        return { ...column, factor: isTenth ? 10 : 1, index };
    });
    let last = 0;

    return checkList(value.rows, limit, `${what} rows`).map((x, i) => {
        const cells = checkList(x, 100, `${what} row ${i + 1}`);
        // Never back, because all calculations need that.
        last = checkNumber(
            cells[time],
            last,
            seconds,
            `${what} row ${i + 1}, seconds`
        );
        const row = Object.fromEntries(
            places.map(
                ({
                    decimals,
                    factor,
                    index,
                    max,
                    min,
                    name,
                    optional,
                    property,
                }) => {
                    const cell = cells[index] ?? null;
                    const where = `${what} row ${i + 1}, ${name}`;

                    if (cell === null && optional) {
                        return [property, null];
                    }

                    const found = checkNumber(
                        cell,
                        min / factor,
                        max / factor,
                        where
                    );
                    const number =
                        factor === 1 ? found : round(found * factor, decimals);

                    if (!decimals && !Number.isInteger(number)) {
                        throw invalid(where);
                    }

                    return [property, number];
                }
            )
        );

        return {
            cells,
            names,
            row: {
                ...row,
                time: started + Math.round(last * 1000),
            } as Row & { time: number },
        };
    });
};

const readSettings = (value: unknown, time: number, n: number): RideEvent => {
    if (!isObject(value)) {
        throw invalid('settings');
    }

    const bytes = checkList(value.bytes, PAGES * PAGE_BYTES, 'settings');

    if (
        bytes.length !== PAGES * PAGE_BYTES ||
        bytes.some((x) => !Number.isInteger(x) || +x! < 0 || +x! > 255)
    ) {
        throw invalid('settings');
    }

    return {
        connection: checkNumber(value.connection, 0, 1e6, 'connection'),
        kind: 'settings',
        n,
        settings: bytes as number[],
        time,
    };
};

const readMessages = (
    value: unknown,
    started: number,
    seconds: number
): RideMessage[] | null =>
    value === undefined
        ? null
        : readTable<RideMessage>(
              value,
              [],
              started,
              seconds,
              'messages',
              MAX_MESSAGES
          ).map(({ cells, names, row }, i) => {
              const where = `messages row ${i + 1}`;
              const bytes = checkText(
                  cells[names.indexOf('bytes')],
                  2 * MAX_MESSAGE,
                  where
              );
              const kind = cells[names.indexOf('kind')];

              if (
                  !/^([0-9a-f]{2})*$/.test(bytes) ||
                  (kind !== 'sent' && kind !== 'received')
              ) {
                  throw invalid(where);
              }

              return { bytes, isSent: kind === 'sent', time: row.time };
          });

// Without looking at the CAN messages themselves, see packed-frames.ts
const readCan = (value: unknown, maxSeconds: number) => {
    if (value === undefined) {
        return null;
    }

    if (!isObject(value) || typeof value.packed !== 'string') {
        throw invalid('can');
    }

    const can: RideCan = {
        clocks: checkList(value.clocks, MAX_CLOCKS, 'clocks').map((x) => {
            if (!isObject(x)) {
                throw invalid('clocks');
            }

            const number = (name: string, limit: number) =>
                checkNumber(x[name], -limit, limit, `clocks, ${name}`);

            return {
                accuracy:
                    x.accuracy === null
                        ? null
                        : number('accuracy', Number.MAX_SAFE_INTEGER),
                drift: number('drift', 1),
                offset: number('offset', Number.MAX_SAFE_INTEGER),
            };
        }),
        count: checkNumber(value.count, 1, MAX_FRAMES, 'can count'),
        packed: value.packed,
    };
    const lost = checkList(value.lost, MAX_EVENTS, 'lost').map((x) => {
        if (!isObject(x)) {
            throw invalid('lost');
        }

        return {
            count: checkNumber(x.count, 1, Number.MAX_SAFE_INTEGER, 'lost'),
            seconds: checkNumber(x.seconds, 0, maxSeconds, 'lost'),
        };
    });

    return { can, lost };
};

const isKind = (x: unknown): x is 'clock' | 'hidden' | 'shown' =>
    ['clock', 'hidden', 'shown'].includes(x as string);

// Reads a file that can be from anybody. Throws a Problem, and never returns
// something that no ride can have.
export const parseRide = (text: string): Ride => {
    let file: unknown;

    try {
        file = JSON.parse(text);
    } catch (_ignore) {
        throw invalid('not JSON');
    }

    if (!isObject(file) || file.format !== FORMAT) {
        throw invalid('format');
    }

    if (file.version !== VERSION) {
        throw new Problem('rideVersion', 'REV_6502 Another version');
    }

    const started = Date.parse(checkText(file.started, 40, 'started'));
    checkNumber(started, 0, LAST_TIME, 'started');
    const maxSeconds = (LAST_TIME - started) / 1000;
    const seconds = checkNumber(file.seconds, 0, maxSeconds, 'seconds');
    const samples = readTable(
        file.controller,
        SAMPLE_COLUMNS,
        started,
        seconds,
        'controller'
    ).map((x) => x.row);
    const fixes = readTable(
        file.gps,
        [...PLACE_COLUMNS, ...HILL_COLUMNS, ...FIX_COLUMNS],
        started,
        seconds,
        'gps'
    ).map(({ cells, names, row }) => {
        const measured = cells[names.indexOf('measured')] ?? null;

        return {
            ...row,
            derived: cells[names.indexOf('calculated')] === 1,
            // By another clock, so it can be anything.
            measured:
                measured === null
                    ? null
                    : started +
                      Math.round(
                          1000 *
                              checkNumber(
                                  measured,
                                  -LAST_TIME,
                                  LAST_TIME,
                                  'measured'
                              )
                      ),
        };
    });
    const messages = readMessages(file.messages, started, seconds);
    const { can = null, lost = [] } = readCan(file.can, maxSeconds) ?? {};
    // A ride from before this has neither.
    const raw = (messages || can) && { can, messages: messages ?? [] };
    const timeInRide = (x: number) =>
        started + Math.round(1000 * Math.min(x, seconds));
    const settings = checkList(file.settings, 1000, 'settings').map((x, i) =>
        readSettings(x, started, i + 1)
    );
    const events = checkList(file.events, MAX_EVENTS, 'events').map(
        (x, i): RideEvent => {
            if (!isObject(x) || !isKind(x.kind)) {
                throw invalid('events');
            }

            // Nothing is worth less because the page was hidden while it was stored.
            const time = checkNumber(x.seconds, 0, maxSeconds, 'events');

            return {
                kind: x.kind,
                n: settings.length + i + 1,
                time: timeInRide(time),
            };
        }
    );
    const losses = lost.map((x, i): RideEvent => ({
        count: x.count,
        kind: 'lost',
        n: settings.length + events.length + i + 1,
        time: timeInRide(x.seconds),
    }));
    const count = (kind: RideEvent['kind']) =>
        events.filter((x) => x.kind === kind).length;
    const ended = started + Math.round(seconds * 1000);
    const info: RideInfo = {
        app: checkText(file.app, 100, 'app'),
        clockJumps: count('clock'),
        cutOffNews: false,
        distance: null,
        ended,
        exported: true,
        fixes: fixes.length,
        hidden: count('hidden'),
        id: 0,
        imported: true,
        ...(raw && {
            clocks: can?.clocks ?? [],
            frames: can?.count ?? 0,
            messages: raw.messages.length,
        }),
        ...(Array.isArray(file.leftOut) && {
            leftOut: RIDE_PLACES.filter((x) =>
                (file.leftOut as unknown[]).includes(x)
            ),
        }),
        negative: null,
        note: checkText(file.note, NOTE_LENGTH, 'note'),
        positive: null,
        rows: samples.length + fixes.length,
        saved: ended,
        started,
        unfinished: file.cutOff === true,
        weight:
            (file.weightKg ?? null) === null
                ? null
                : checkNumber(file.weightKg, 1, 10000, 'weightKg'),
    };
    const ride = {
        events: [...settings, ...events, ...losses],
        fixes,
        info,
        ...(raw && { raw }),
        samples,
    };
    const { distance, negative, positive } = analyzeRide(ride);

    return { ...ride, info: { ...info, distance, negative, positive } };
};
