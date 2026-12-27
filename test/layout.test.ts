import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
    activeFlags,
    alarmBits,
    faultBits,
    FaultHistory,
    flags,
    knownFaultBits,
} from '../src/controller/faults';
import { canIdPorts, readPorts } from '../src/controller/ports';
import { enUS } from '../src/lang/en-us';
import { fieldNames } from '../src/fields';
import { fillText, GetText } from '../src/i18n/fill-text';
import { layoutProblems, settingsTabs } from '../src/controller/layout';
import { metrics } from '../src/controller/history';
import { portFunctionNames } from '../src/controller/port-functions';
import { Problem, problemText } from '../src/controller/problem';

test('every setting is shown once and has text', () => {
    assert.deepEqual(layoutProblems(enUS), []);
});

test('live data has text', () => {
    const ids = [
        ...knownFaultBits.map((x) => `fault.${x}`),
        ...flags.map((x) => `flag.${x.id}`),
        ...metrics.map((x) => `metric.${x.id}`),
        ...[0, 1, 2, 3].map((x) => `gear.${x}`),
        ...[0, 1, 2, 3, 4, 5, 6, 7].map((x) => `status.${x}`),
    ];
    assert.deepEqual(
        ids.filter((x) => !enUS[x]),
        []
    );
});

test('port texts belong to known functions', () => {
    const numbers = Object.keys(enUS)
        .filter((x) => x.startsWith('portFunction.'))
        .map((x) => +x.split('.')[1]);
    assert.deepEqual(
        numbers.filter((x) => !portFunctionNames[x]),
        []
    );
});

test('every problem has a text', () => {
    const src = new URL('../src/', import.meta.url);
    const used = new Set<string>();

    for (const file of readdirSync(src, {
        recursive: true,
        encoding: 'utf8',
    })) {
        if (file.endsWith('.ts')) {
            const code = readFileSync(new URL(file, src), 'utf8');

            // Up to the message, which starts with a code
            for (const [call] of code.matchAll(/new Problem\([^]*?REV_/g)) {
                for (const [, id] of call.matchAll(/'(\w+)'/g)) {
                    if (!/Error$/.test(id)) {
                        used.add(id);
                    }
                }
            }
        }
    }

    assert.ok(used.size > 15, `${used.size}`);
    assert.deepEqual(
        [...used].filter((x) => !enUS[`problem.${x}`]),
        []
    );
    const texts = Object.keys(enUS).filter((x) => x.startsWith('problem.'));
    assert.deepEqual(
        texts.filter(
            (x) =>
                !used.has(x.slice(8)) &&
                !['problem.unknown', 'problem.fileUnchanged'].includes(x)
        ),
        []
    );
});

test('problems are explained, with a code to find them', () => {
    const get: GetText = (id, values = {}) => fillText(enUS[id], values);
    assert.equal(
        problemText(
            new Problem('tooHigh', 'REV_1 5 > 4', { limit: '4 V' }),
            get
        ),
        'The highest value is 4 V. (REV_1)'
    );
    assert.equal(
        problemText(new Error('odd'), get),
        'Something went wrong. Details: odd'
    );
    assert.equal(problemText('odd', get), 'Something went wrong. Details: odd');
});

test('every state has a text', () => {
    // TypeScript has the list, and it doesn't exist while running.
    for (const state of [
        'notConnected',
        'connecting',
        'reconnecting',
        'reading',
        'noAnswer',
        'live',
        'paused',
    ]) {
        assert.ok(enUS[`state.${state}`], state);
    }
});

test('every setting is on one of the tabs', () => {
    const rows = settingsTabs.flatMap((tab) =>
        tab.groups.flatMap((group) => group.rows)
    );
    assert.equal(
        rows.length,
        fieldNames.filter((x) => !x.startsWith('port')).length
    );
});

test('faults include the highest bit', () => {
    assert.deepEqual(faultBits(0x80000005), [0, 2, 31]);
});

test('the brake is not an alarm', () => {
    assert.deepEqual(alarmBits(0x80000005), [2, 31]);
    assert.deepEqual(alarmBits(1), []);
});

test('flags are the documented bits', () => {
    const documented = {
        reverse: 0x04,
        park: 0x08,
        brake: 0x10,
        lock: 0x20,
        sideStand: 0x40,
        regen: 0x80,
    };
    assert.deepEqual(
        Object.fromEntries(flags.map(({ bit, id }) => [id, bit])),
        documented
    );
    assert.deepEqual(activeFlags(0x18), ['park', 'brake']);
    // The lowest bits are the gear.
    assert.deepEqual(activeFlags(0x03), []);
});

test('remembers faults that are gone', () => {
    const history = new FaultHistory();
    history.add(0b0001, 1);
    assert.deepEqual(history.records(), [], 'the brake');
    history.add(0b0100, 10);
    history.add(0b0100, 20);
    history.add(0b1000, 30);
    assert.deepEqual(history.records(), [
        { active: true, bit: 3, first: 30, last: 30 },
        { active: false, bit: 2, first: 10, last: 20 },
    ]);
    const before = history.records();
    history.add(0b0100, 40);
    assert.equal(before[1].active, false, 'what was handed out stays');
    assert.deepEqual(history.records()[0], {
        active: true,
        bit: 2,
        first: 10,
        last: 40,
    });
    history.end();
    assert.ok(history.records().every((x) => !x.active));
    assert.equal(history.records()[0].last, 40);
    history.clear();
    assert.deepEqual(history.records(), []);
});

test('reads ports and the CAN ID', () => {
    const settings = new Array(119).fill(0);
    // From the documented example: SW and U with function 0x11
    settings[78] = 0xc3;
    settings[79] = 0x11;
    // LA and D, and IO with function 0x0f
    settings[68] = 0xcc;
    settings[69] = 0x8f;
    const ports = readPorts(settings);
    // In the order of the original software
    assert.equal(
        ports.map((x) => x.name).join(' '),
        'PD0 JTCK SWD PA11 PB3 PD1 PA12 PC15 PA0 PB9 PB4 PA15 PB2 PC14 PB5 PD15'
    );
    const describe = (name: string) => {
        const port = ports.find((x) => x.name === name)!;

        return [
            port.function,
            port.mode,
            port.sw,
            port.la,
            port.io,
            port.channel,
        ];
    };
    assert.deepEqual(describe('PD1'), [17, 'U', true, false, false, null]);
    assert.deepEqual(describe('PD0'), [15, 'D', false, true, true, null]);
    assert.deepEqual(describe('PA0'), [0, 'F', false, false, false, null]);
    assert.deepEqual(canIdPorts(settings), []);
    settings[99] = 0xc0;
    settings[100] = 0x7e;
    assert.deepEqual(
        canIdPorts(settings).map((x) => [x.name, x.channel]),
        [['PD15', 'B']]
    );
    // H is the lowest and A the highest.
    settings[100] = 0x78;
    assert.equal(canIdPorts(settings)[0].channel, 'H');
    settings[100] = 0x7f;
    assert.equal(canIdPorts(settings)[0].channel, 'A');
    settings[100] = 0x77;
    assert.deepEqual(canIdPorts(settings), []);
});
