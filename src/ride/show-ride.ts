import { distancesAt, RideAnalysis } from './analysis';
import {
    Chart,
    CHART_WIDTH,
    ChartMetric,
    ChartRow,
    drawChart,
} from '../controller/chart';
import { displayUnit, TemperatureUnit } from '../controller/temperature';
import { Fix, Ride, RideInfo, rideSettings } from './ride';
import { GetText } from '../i18n/fill-text';
import { inUnit, SpeedUnit, Units, units } from './units';
import { HeightRange, liftEnergy } from './hills';
import {
    leftToRight,
    longTime,
    shortTime,
    showDate,
    showDecimal,
    withUnit,
} from '../i18n/format';
import { metrics, Sample } from '../controller/history';
import { metricText } from '../controller/show';
import { megabytes } from '../recording/show-recording';
import { hasHills } from './ride-file';
import { commonZones, NEAR_LIMIT, Zones } from '../controller/zones';
import { passedTime } from '../controller/time-text';
import { usableSpeed } from './gps';

// Turns rides into the texts and graphs of the screen.

export interface RideFormat {
    speedUnit: SpeedUnit;
    temperatureUnit: TemperatureUnit;
    text: GetText;
}

const NONE = '-';
// About, as Chromium stores them. An hour has 14400 samples, 3600 positions, 43200
// messages to and from the controller, and 440000 CAN messages of a Metacycle.
const STORED_ROW_BYTES = 100;
const STORED_MESSAGE_BYTES = 30;
const STORED_FRAME_BYTES = 10;

// Never nothing
const rideBytes = ({ frames = 0, messages = 0, rows }: RideInfo) =>
    Math.max(
        1e5,
        rows * STORED_ROW_BYTES +
            messages * STORED_MESSAGE_BYTES +
            frames * STORED_FRAME_BYTES
    );

const energy = (
    wh: number | null,
    decimals = wh !== null && wh < 100 ? 1 : 0
) => (wh === null ? NONE : withUnit(showDecimal(wh, decimals), 'Wh'));

export const rideTitle = ({ started }: RideInfo, text: GetText) =>
    text('ride.title', {
        date: showDate(started),
        time: shortTime(started),
    });

export const rideDuration = ({ ended, saved, started }: RideInfo) =>
    passedTime((ended ?? saved) - started);

export interface ShownRide {
    details: string;
    id: number;
    inOtherTab: boolean;
    note: string;
    title: string;
}

export const showRide = (
    info: RideInfo,
    inOtherTab: boolean,
    { speedUnit, text }: RideFormat
): ShownRide => ({
    details: [
        rideDuration(info),
        info.distance === null
            ? text(info.fixes ? 'ride.distanceUnknown' : 'ride.noGps')
            : inUnit(info.distance, units[speedUnit].distance, 1),
        info.positive === null
            ? text(
                  info.rows > info.fixes
                      ? 'ride.energyUnknown'
                      : 'ride.noController'
              )
            : energy(info.positive),
        megabytes(rideBytes(info), text),
        ...(info.imported ? [text('ride.imported')] : []),
        ...(info.unfinished ? [text('ride.cutOff')] : []),
    ].join(', '),
    id: info.id,
    inOtherTab,
    note: info.note,
    title: rideTitle(info, text),
});

// Which one it is, for the question before it is deleted
export const rideDeleteDetails = (info: RideInfo, format: RideFormat) =>
    [
        `${rideTitle(info, format.text)}, ${showRide(info, false, format).details}`,
        ...(info.exported ? [] : [format.text('ride.notExported')]),
    ].join('. ');

export const rideSpace = (
    all: RideInfo[],
    space: number | null,
    text: GetText
) => {
    const used = megabytes(
        all.reduce((sum, x) => sum + rideBytes(x), 0),
        text
    );

    return space === null
        ? text('ride.spaceUnknown', { used })
        : text('ride.space', { left: megabytes(space, text), used });
};

// What the user has to know about the values
export const rideWarnings = (
    { events, fixes, info, samples }: Ride,
    {
        distance,
        distanceTime,
        energyTime,
        highestSpeed,
        positive,
    }: RideAnalysis,
    text: GetText
) => {
    const duration = (info.ended ?? info.saved) - info.started;
    const isPartly = (ms: number) => ms > 0 && duration - ms > 10000;
    const partly = (id: string, ms: number) =>
        isPartly(ms)
            ? [
                  text(id, {
                      all: passedTime(duration),
                      known: passedTime(ms),
                  }),
              ]
            : [];
    // A new connection to the same controller is no change.
    const settings = new Set(
        [...rideSettings(events).values()].map((x) => x.join())
    );

    return [
        ...(info.unfinished ? [text('ride.warning.cutOff')] : []),
        ...(info.hidden
            ? [
                  info.hidden === 1
                      ? text('ride.warning.hiddenOnce')
                      : text('ride.warning.hidden', { count: info.hidden }),
              ]
            : []),
        ...(info.clockJumps ? [text('ride.warning.clock')] : []),
        ...partly('ride.warning.distance', distanceTime),
        ...(fixes.length && distance === null
            ? [text('ride.warning.noDistance')]
            : []),
        ...(distance !== null && highestSpeed === null
            ? [text('ride.warning.calculated')]
            : []),
        ...partly('ride.warning.energy', energyTime),
        ...(samples.length && positive === null
            ? [text('ride.warning.noEnergy')]
            : []),
        ...(settings.size > 1 ? [text('ride.warning.settings')] : []),
        ...(info.leftOut?.includes('hills') && !hasHills(fixes)
            ? [text('ride.warning.noHills')]
            : []),
    ];
};

export interface RideNumber {
    id: string;
    label: string;
    value: string;
}

export interface RideGroup {
    id: string;
    label: string;
    numbers: RideNumber[];
}

const ratio = (value: number, unit: SpeedUnit) =>
    showDecimal(value / units[unit].speed.factor, 1);

// The same numbers for one ride and for two next to each other
export const rideNumbers = (
    { info }: Ride,
    analysis: RideAnalysis,
    { speedUnit, temperatureUnit, text }: RideFormat
): RideGroup[] => {
    const { distance, height, speed }: Units = units[speedUnit];
    const { distanceTime, heat, hills, perDistance, rpmPerSpeed } = analysis;
    const { weight } = info;
    const group = (id: string, values: Record<string, string | null>) => ({
        id,
        label: text(`ride.group.${id}`),
        numbers: Object.entries(values).map(([name, value]) => ({
            id: name,
            label: text(`ride.number.${name}`, {
                distance: distance.unit,
                margin: metricMargin(temperatureUnit),
                speed: speed.unit,
            }),
            value: value ?? NONE,
        })),
    });
    const per = (value?: number) =>
        value === undefined
            ? null
            : withUnit(
                  showDecimal(value / distance.factor, 1),
                  `Wh/${distance.unit}`
              );
    // Never narrower than it is
    const range = (value: HeightRange | null, factor: number, unit: string) =>
        value
            ? text('ride.range', {
                  high: Math.ceil(value.high * factor),
                  low: Math.floor(value.low * factor),
                  unit,
              })
            : text('ride.tooRough');
    const meters = (value: HeightRange | null) =>
        range(value, height.factor, height.unit);
    const lift = (value: HeightRange | null) =>
        weight === null ? null : range(value, liftEnergy(weight, 1), 'Wh');
    const temperature = (value: number) => {
        const { convert, unit } = displayUnit('°C', temperatureUnit);

        return withUnit(showDecimal(convert(value), 0), unit);
    };

    return [
        group('ride', {
            duration: rideDuration(info),
            distance:
                analysis.distance === null
                    ? null
                    : inUnit(analysis.distance, distance, 2),
            averageSpeed: distanceTime
                ? inUnit(analysis.distance! / (distanceTime / 1000), speed, 1)
                : null,
            highestSpeed:
                analysis.highestSpeed === null
                    ? null
                    : inUnit(analysis.highestSpeed, speed, 1),
        }),
        group('energy', {
            positive: energy(analysis.positive),
            positivePer: per(perDistance?.positive),
            negative: energy(analysis.negative),
            negativePer: per(perDistance?.negative),
        }),
        group('heat', {
            ...Object.fromEntries(
                heat.flatMap(({ highest, id, limit, near, over }) => [
                    [`${id}Highest`, temperature(highest)],
                    [`${id}Limit`, limit === null ? null : temperature(limit)],
                    [`${id}Near`, near === null ? null : passedTime(near)],
                    [`${id}Over`, over === null ? null : passedTime(over)],
                ])
            ),
        }),
        group('rpm', {
            rpmPerKmh: rpmPerSpeed && ratio(rpmPerSpeed.middle, SpeedUnit.KMH),
            rpmPerMph: rpmPerSpeed && ratio(rpmPerSpeed.middle, SpeedUnit.MPH),
            rpmSpread:
                rpmPerSpeed &&
                leftToRight(
                    `${ratio(rpmPerSpeed.low, speedUnit)} – ${ratio(rpmPerSpeed.high, speedUnit)}`
                ),
            speedAt: rpmPerSpeed && inUnit(1000 / rpmPerSpeed.middle, speed, 1),
        }),
        group('hills', {
            climb: hills && meters(hills.climb),
            descent: hills && meters(hills.descent),
            lift: hills && lift(hills.climb),
            drop: hills && lift(hills.descent),
        }),
    ].filter((x) => x.numbers.length);
};

// Whether a group has no values, because the ride has too little data
export const lacksData = (id: string, analyses: RideAnalysis[]) =>
    (id === 'hills' && !analyses.some((x) => x.hills)) ||
    (id === 'rpm' && !analyses.some((x) => x.rpmPerSpeed));

// What the numbers of a group mean, for one ride or for two. Empty when there is
// nothing to say.
export const rideHelp = (
    id: string,
    analyses: RideAnalysis[],
    { speedUnit, text }: RideFormat
) => {
    const { distance, height } = units[speedUnit];
    const hills = analyses.flatMap((x) => x.hills ?? []);

    if (id === 'hills') {
        return lacksData(id, analyses)
            ? text('ride.help.hillsMissing')
            : text('ride.help.hills', {
                  threshold: inUnit(
                      Math.max(...hills.map((x) => x.threshold)),
                      height
                  ),
              });
    }

    if (id === 'rpm') {
        return text(
            lacksData(id, analyses) ? 'ride.help.rpmMissing' : 'ride.help.rpm'
        );
    }

    return id === 'ride'
        ? ''
        : text(`ride.help.${id}`, { distance: distance.unit });
};

// The margin below a limit, as a difference and not as a temperature
export const metricMargin = (temperatureUnit: TemperatureUnit) =>
    temperatureUnit === TemperatureUnit.FAHRENHEIT
        ? withUnit(`${(NEAR_LIMIT * 9) / 5}`, '°F')
        : withUnit(`${NEAR_LIMIT}`, '°C');

export interface RideChart {
    chart: Chart | null;
    format: (value: number) => string;
    id: string;
    label: string;
    last: string;
}

export type ChartAxis = 'distance' | 'time';

// What the graphs of some rides have in common, to compare them
export interface RideChartRange {
    // In ms or in m
    length: number;
    scales: Record<string, { high: number; low: number }>;
}

// Temperatures are next to the power and the speed of the motor, because those
// are what makes it hot.
const CONTROLLER_CHARTS = [
    'power',
    'rpm',
    'controllerTemp',
    'motorTemp',
    'current',
    'voltage',
    'batteryLevel',
];

export const rideLength = (
    { info }: Ride,
    { distance }: RideAnalysis,
    axis: ChartAxis
) =>
    axis === 'time'
        ? (info.ended ?? info.saved) - info.started
        : (distance ?? 0);

export const drawRide = (
    ride: Ride,
    analysis: RideAnalysis,
    axis: ChartAxis,
    { speedUnit, temperatureUnit, text }: RideFormat,
    range?: RideChartRange
): RideChart[] => {
    const { fixes, info, samples } = ride;
    const { height, speed } = units[speedUnit];
    const length = range?.length ?? rideLength(ride, analysis, axis);
    const from = axis === 'time' ? info.started : 0;
    const places = (rows: { time: number }[]) =>
        axis === 'time'
            ? undefined
            : distancesAt(
                  rows.map((x) => x.time),
                  fixes,
                  analysis
              );
    const settings = [...rideSettings(ride.events).values()];
    const samplePlaces = places(samples);
    const fixPlaces = places(fixes);
    const start = fixes.find((x) => x.altitude !== null)?.altitude ?? 0;
    const draw = <Row extends ChartRow>(
        id: string,
        rows: Row[],
        metric: ChartMetric<Row>,
        format: (value: number) => string,
        positions?: (number | null)[],
        zones?: Zones
    ): RideChart => {
        const chart = drawChart(rows, metric, from, from + length, {
            places: positions,
            scale: range?.scales[id],
            zones,
        });

        return {
            chart,
            format,
            id,
            label: text(`metric.${id}`),
            last: chart
                ? format(chart.points[chart.points.length - 1].average)
                : NONE,
        };
    };

    return [
        draw(
            'gpsSpeed',
            fixes,
            { minRange: 5, value: usableSpeed },
            (value) => inUnit(value, speed, 1),
            fixPlaces
        ),
        ...CONTROLLER_CHARTS.map((id) => {
            const metric = metrics.find((x) => x.id === id)!;

            return draw<Sample>(
                id,
                samples,
                metric,
                metricText(metric, temperatureUnit),
                samplePlaces,
                commonZones(id, settings)
            );
        }),
        draw<Fix>(
            'elevation',
            fixes,
            {
                minRange: 20,
                value: ({ altitude }) =>
                    altitude === null ? null : altitude - start,
            },
            (value) => inUnit(value, height),
            fixPlaces
        ),
    ].filter((x) => x.chart);
};

// The same scales for two rides, or a small difference looks large
export const commonRange = (
    charts: RideChart[][],
    lengths: number[]
): RideChartRange => {
    const scales: RideChartRange['scales'] = {};

    for (const { chart, id } of charts.flat()) {
        const { high, low } = scales[id] ?? chart!;
        scales[id] = {
            high: Math.max(high, chart!.high),
            low: Math.min(low, chart!.low),
        };
    }

    return { length: Math.max(...lengths), scales };
};

// Where a point of a graph is, next to its value
export const pointPlace =
    (
        { info }: Ride,
        axis: ChartAxis,
        length: number,
        { speedUnit }: RideFormat
    ) =>
    ({ time, x }: { time: number; x: number }) =>
        axis === 'time'
            ? `${passedTime(time - info.started)} (${longTime(time)})`
            : inUnit((x / CHART_WIDTH) * length, units[speedUnit].distance, 2);
