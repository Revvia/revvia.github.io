import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { CHART_HEIGHT, drawChart, zoneOf } from '../src/controller/chart';
import { commonZones, findZones, Zones } from '../src/controller/zones';
import { EXAMPLE_PAGES } from './helpers';
import { FieldName, fields } from '../src/fields';
import {
    readField,
    Settings,
    writeField,
} from '../src/controller/field-values';

const EXAMPLE = EXAMPLE_PAGES.flat();
const change = (values: Partial<Record<FieldName, number>>) =>
    Object.entries(values).reduce<Settings>(
        (settings, [id, value]) =>
            writeField(settings, fields[id as FieldName], value),
        EXAMPLE
    );
const show = ({ reach, zones }: Zones) => [
    reach,
    ...zones.map((x) => `${x.level} ${x.from} ${x.to}`),
];

describe('zones', () => {
    test('temperatures: red from where the power falls, yellow just below', () => {
        const settings = change({
            controllerTempLimit: 90,
            motorHighTemp: 120,
        });
        assert.deepEqual(show(findZones('controllerTemp', settings)), [
            100,
            'warning 80 90',
            'danger 90 Infinity',
        ]);
        assert.deepEqual(show(findZones('motorTemp', settings)), [
            130,
            'warning 110 120',
            'danger 120 Infinity',
        ]);
    });

    test('voltage: outside of the limits, without a fixed range', () => {
        const settings = change({
            overvoltage: 90,
            softUndervoltage: 63,
            underVoltage: 60,
        });
        assert.deepEqual(show(findZones('voltage', settings)), [
            null,
            'danger -Infinity 60',
            'warning 60 63',
            'danger 90 Infinity',
        ]);
        // Limits that make no sense are no zones.
        assert.deepEqual(
            show(
                findZones(
                    'voltage',
                    change({
                        overvoltage: 50,
                        softUndervoltage: 55,
                        underVoltage: 60,
                    })
                )
            ),
            [null, 'danger -Infinity 60']
        );
    });

    test('nothing is known: no zones', () => {
        for (const id of ['rpm', 'power', 'current']) {
            assert.deepEqual(show(findZones(id, EXAMPLE)), [null]);
        }

        for (const id of ['controllerTemp', 'motorTemp', 'voltage']) {
            assert.deepEqual(show(findZones(id, null)), [null]);
            assert.deepEqual(show(findZones(id, undefined)), [null]);
        }

        // Firmware uses another limit instead of these.
        for (const [controllerTempLimit, count] of [
            [50, 0],
            [51, 2],
            [199, 2],
            [200, 0],
        ]) {
            const settings = change({ controllerTempLimit });
            const { zones } = findZones('controllerTemp', settings);
            assert.equal(zones.length, count, `${controllerTempLimit}`);
        }

        const off = change({ motorHighTemp: 0 });
        assert.deepEqual(show(findZones('motorTemp', off)), [null]);
    });

    test('several connections need the same limits', () => {
        const other = change({
            motorHighTemp: readField(EXAMPLE, fields.motorHighTemp) - 1,
        });
        const expected = findZones('motorTemp', EXAMPLE);
        assert.ok(expected.zones.length);
        assert.deepEqual(commonZones('motorTemp', [EXAMPLE]), expected);
        assert.deepEqual(commonZones('motorTemp', [EXAMPLE, other]).zones, []);
        // This limit is the same in both.
        assert.equal(
            commonZones('controllerTemp', [EXAMPLE, other]).zones.length,
            2
        );
        assert.deepEqual(commonZones('motorTemp', []).zones, []);
    });
});

describe('zones in a graph', () => {
    const draw = (values: number[], zones?: Zones) =>
        drawChart(
            values.map((value, i) => ({ time: i * 1000, value })),
            { minRange: 10, value: (x) => x.value },
            0,
            10_000,
            { zones }
        )!;
    const heat = findZones(
        'controllerTemp',
        change({ controllerTempLimit: 90 })
    );
    const voltage = findZones(
        'voltage',
        change({ overvoltage: 90, softUndervoltage: 63, underVoltage: 60 })
    );
    // From the top and from the bottom of the areas
    const edges = (path: string) =>
        [...path.matchAll(/M0 ([\d.]+)H300V([\d.]+)H0Z/g)].map((x) => [
            +x[1],
            +x[2],
        ]);

    test('a cold controller already shows the way to the red area', () => {
        const chart = draw([30, 40], heat);
        assert.equal(chart.high, 100);
        assert.equal(chart.low, 30);
        const [danger] = edges(chart.danger);
        const [warning] = edges(chart.warning);
        assert.equal(danger[0], 0);
        // They touch, and the line is below them.
        assert.equal(danger[1], warning[0]);
        assert.ok(warning[1] > warning[0]);
        assert.ok(chart.points.every((x) => x.y > warning[1]));
    });

    test('the line is in the area that belongs to its value', () => {
        const chart = draw([95], heat);
        const [danger] = edges(chart.danger);
        assert.ok(chart.points[0].y < danger[1]);
        const low = draw([59], voltage);
        const areas = edges(low.danger);
        assert.equal(areas.length, 1);
        assert.equal(areas[0][1], CHART_HEIGHT);
        assert.ok(low.points[0].y > areas[0][0]);
    });

    test('the voltage only shows them when it is close', () => {
        const chart = draw([72, 76], voltage);
        assert.deepEqual([chart.danger, chart.warning], ['', '']);
        const same = draw([72, 76]);
        assert.deepEqual([chart.high, chart.low], [same.high, same.low]);
        assert.equal(edges(draw([72, 61], voltage).warning).length, 1);
        assert.equal(edges(draw([72, 91], voltage).danger).length, 1);
    });

    test('says in which one a value is', () => {
        const chart = draw([30], heat);
        assert.deepEqual(
            [79, 80, 89, 90, 200].map((x) => zoneOf(chart, x)),
            [null, 'warning', 'warning', 'danger', 'danger']
        );
        assert.equal(zoneOf(draw([30]), 200), null);
    });
});
