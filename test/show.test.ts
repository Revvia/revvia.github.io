import assert from 'node:assert/strict';
import { test } from 'node:test';
import { enUS } from '../src/lang/en-us';
import { duration, fileTime, shortTime } from '../src/controller/time-text';
import { fields } from '../src/fields';
import { fillText, GetText } from '../src/i18n/fill-text';
import { History, metrics, toSample } from '../src/controller/history';
import { settingsTabs } from '../src/controller/layout';
import { ShowKind } from '../src/controller/protocol';
import {
    showAxes,
    showCanId,
    showFaults,
    showFlags,
    showGroups,
    showPorts,
    showStatistics,
    sourceText,
} from '../src/controller/show';
import { TemperatureUnit } from '../src/controller/temperature';
import { versionText } from '../src/controller/version';
import { writeField } from '../src/controller/field-values';

const text: GetText = (id, values = {}) => {
    assert.ok(enUS[id], `no text for ${id}`);

    return fillText(enUS[id], values);
};
const zeros: readonly number[] = new Array<number>(119).fill(0);
const live = {
    controllerTemp: 20,
    faults: 0,
    first: 80,
    flags: 0,
    gear: 0,
    kind: ShowKind.BATTERY,
    motorTemp: 20,
    rpm: 0,
    second: 10,
    status: 0,
};
const rows = (settings: readonly number[], unit = TemperatureUnit.CELSIUS) =>
    new Map(
        settingsTabs.flatMap((tab) =>
            showGroups(settings, tab, unit, text)
                .flatMap((group) => group.rows)
                .map((row) => [row.id, row])
        )
    );

test('settings have their name, unit and choice', () => {
    let settings = writeField(zeros, fields.overvoltage, 86);
    settings = writeField(settings, fields.voltage, 2);
    settings = writeField(settings, fields.throttleStart, 58);
    const shown = rows(settings);
    assert.equal(shown.get('overvoltage')!.value, '86.0 V');
    assert.equal(shown.get('overvoltage')!.label, 'Overvoltage limit');
    assert.equal(shown.get('overvoltage')!.raw, '');
    assert.equal(shown.get('voltage')!.value, '72 V');
    assert.equal(shown.get('throttleStart')!.value, '1.27 V');
    assert.equal(shown.get('throttleStart')!.raw, 'Stored as 58');
    assert.equal(shown.get('polePairs')!.value, '0');
    // A choice that isn't known
    const odd = [...zeros];
    odd[1] = 9;
    assert.equal(rows(odd).get('voltage')!.value, 'Unknown (9)');
});

test('only temperatures change with the unit', () => {
    let settings = writeField(zeros, fields.motorMaxTemp, 175);
    settings = writeField(settings, fields.hallShiftAngle, -120);
    const celsius = rows(settings);
    const fahrenheit = rows(settings, TemperatureUnit.FAHRENHEIT);
    assert.equal(celsius.get('motorMaxTemp')!.value, '175 °C');
    assert.equal(celsius.get('motorMaxTemp')!.raw, '');
    assert.equal(fahrenheit.get('motorMaxTemp')!.value, '347 °F');
    assert.equal(fahrenheit.get('motorMaxTemp')!.raw, 'Stored as 175 °C');
    const different = [...celsius.keys()].filter(
        (id) => celsius.get(id)!.value !== fahrenheit.get(id)!.value
    );
    assert.deepEqual(different.sort(), [
        'controllerTempLimit',
        'motorHighTemp',
        'motorMaxTemp',
        'motorOverTemp',
    ]);
});

test('ports that are used come first, in plain words', () => {
    let settings = writeField(zeros, fields.portPd15Program, 16);
    settings = writeField(settings, fields.portPa0Program, 18);
    settings = writeField(settings, fields.portPa0Io, 1);
    settings = writeField(settings, fields.portPa0Sw, 1);
    const ports = showPorts(settings, text);
    assert.equal(ports.length, 16);
    assert.deepEqual(
        ports.slice(0, 3).map((x) => [x.name, x.label, x.used]),
        [
            ['PA0', 'Unknown function (19)', true],
            ['PD15', 'Park', true],
            ['PD0', 'Not used', false],
        ]
    );
    assert.equal(ports[0].original, '19: undef_IO_option');
    assert.equal(ports[0].options, 'Output (IO), momentary (SW), variant F');
    assert.equal(ports[1].options, 'Input, variant F');
    // One that this program doesn't have a name for
    const odd = [...zeros];
    odd[69] = 100;
    assert.equal(showPorts(odd, text)[0].label, 'Unknown function (101)');
});

test('the port that selects the CAN ID', () => {
    assert.match(showCanId(zeros, text), /default \(A\)/);
    const settings = writeField(zeros, fields.portPb3Program, 126);
    assert.equal(showCanId(settings, text), 'B: selected by port PB3');
});

test('faults have a name, times and what to check', () => {
    const [active, past, unknown] = showFaults(
        [
            { active: true, bit: 4, first: 1000, last: 5000 },
            { active: false, bit: 7, first: 1000, last: 5000 },
            { active: false, bit: 30, first: 1000, last: 1000 },
        ],
        text
    );
    assert.equal(active.name, 'Overvoltage');
    assert.match(active.time, /^Active now/);
    assert.match(active.help, /charger/);
    assert.match(past.time, /^Not active.*:01.*:05/);
    assert.equal(unknown.name, 'Unknown fault 30');
    assert.equal(unknown.help, enUS['faultHelp.unknown']);
});

test('the gear, status and flags', () => {
    const shown = (values: Partial<typeof live>) =>
        showFlags(toSample({ ...live, ...values }, 0, 1), text);
    assert.deepEqual(shown({ flags: 0x88, gear: 2, status: 3 }), [
        'Gear: High',
        'Status: Run',
        'Park',
        'Regen',
    ]);
    assert.deepEqual(shown({ status: 99 }), ['Gear: Low', 'Status: 99']);
});

test('motor axis values are the newest of each', () => {
    const samples = [
        toSample({ ...live, first: 1, kind: ShowKind.AXIS_CURRENT }, 0, 1),
        toSample({ ...live, first: 5, kind: ShowKind.AXIS_CURRENT }, 1, 1),
        toSample(live, 2, 1),
    ];
    assert.deepEqual(
        showAxes(samples, text).map((x) => x.value),
        ['5.0 A', '10.0 A', '-', '-']
    );
});

test('statistics are for the period and for everything, with labels', () => {
    const history = new History();
    const [rpm] = metrics;
    [900, 100, 300].forEach((value, i) =>
        history.add(toSample({ ...live, rpm: value }, i * 60000, 1))
    );
    const format = (value: number) => `${value} x`;
    assert.deepEqual(
        showStatistics(history, rpm, 1, 60000, format, text),
        [
            {
                average: '200 x',
                highest: '300 x',
                label: 'Last 1 min',
                lowest: '100 x',
            },
            {
                average: `${1300 / 3} x`,
                highest: '900 x',
                label: `Since ${shortTime(0)}`,
                lowest: '100 x',
            },
        ]
    );
    assert.equal(showStatistics(history, rpm, 0, 0, format, text).length, 1);
    assert.equal(
        showStatistics(new History(), rpm, 0, 0, format, text)[0].highest,
        '-'
    );
});

test('where settings come from', () => {
    const viewed = {
        current: zeros,
        original: zeros,
        source: { file: 'my.ini', time: new Date() },
    };
    const state = {
        controller: null,
        file: null,
        fileError: null,
        last: null,
    };
    const source = (view: 'controller' | 'file' | 'last') =>
        sourceText({ ...state, view, viewed }, text);
    assert.match(source('file'), /my\.ini.*not what is in the bike/);
    assert.match(source('last'), /Not live/);
    assert.doesNotMatch(source('controller'), /[Nn]ot/);
    assert.match(
        sourceText({ ...state, view: null, viewed: null }, text),
        /no settings/
    );
});

test('times, versions and names of files', () => {
    // The time of the user, not UTC
    assert.equal(
        fileTime(new Date(2026, 0, 2, 3, 4, 5)),
        '2026-01-02T03-04-05'
    );
    assert.equal(duration(119000, text), '119 s');
    assert.equal(duration(30 * 60000, text), '30 min');
    assert.equal(
        versionText('2026-12-26T18:50:12.000Z', '032aab2f00'),
        '2026-12-26 (032aab2)'
    );
});
