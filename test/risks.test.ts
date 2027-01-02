import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
    changeRisks,
    limitRisks,
    RiskId,
    standingRisks,
    unknownRisks,
} from '../src/controller/risks';
import { EXAMPLE_PAGES, zeros } from './helpers';
import { enUS } from '../src/lang/en-us';
import { FieldName, fieldNames, fields } from '../src/fields';
import { portFunctionNames } from '../src/controller/port-functions';
import { writeField } from '../src/controller/field-values';

const EXAMPLE = EXAMPLE_PAGES.flat();
const set = (
    settings: readonly number[],
    values: Partial<Record<FieldName, number>>
) =>
    Object.entries(values).reduce<readonly number[]>(
        (result, [name, value]) =>
            writeField(result, fields[name as FieldName], value),
        settings
    );
const risk = (
    name: FieldName,
    value: number,
    from: readonly number[] = EXAMPLE
) => changeRisks(from, set(from, { [name]: value }), name).join();

test('dangerous changes, in the direction that is dangerous', () => {
    for (const [name, lower, higher] of [
        ['busCurrentLimit', '', 'batteryCurrent'],
        ['sportCurrentLimit', '', 'batteryCurrent'],
        ['phaseCurrentMax', '', 'phaseCurrent'],
        ['phaseLimitCurrent', '', 'phaseCurrent'],
        ['phaseLimitTime', '', 'phaseTime'],
        ['fluxWeakening', '', 'fluxWeakening'],
        ['regenerativeBrakingEBS', '', 'regeneration'],
        ['currentCalibration', 'calibration', 'calibration'],
        ['voltageCalibration', 'calibration', 'calibration'],
        ['overvoltage', '', 'overvoltage'],
        ['underVoltage', 'undervoltage', ''],
        ['hallShiftAngle', 'motorMatch', 'motorMatch'],
        ['weakFluxCalibration', 'weakFlux', 'weakFlux'],
        ['throttleStart', 'throttleStart', ''],
        ['throttleEnd', 'throttleEnd', ''],
        ['throttleLowProtect', 'throttleProtect', ''],
        ['throttleHighProtect', '', 'throttleProtect'],
        ['controllerTempLimit', '', 'temperature'],
        ['motorHighTemp', '', 'temperature'],
        ['motorMaxTemp', '', 'temperature'],
        ['motorOverTemp', '', 'temperature'],
        ['polePairs', '', ''],
        ['softUndervoltage', '', ''],
    ] as [FieldName, string, string][]) {
        // A low starting current, which phaseCurrentMax is compared with
        const middle = set(EXAMPLE, { startPhaseCurrent: 0, [name]: 50 });
        assert.equal(risk(name, 40, middle), lower, name);
        assert.equal(risk(name, 60, middle), higher, name);
    }
});

test('switches that have to match the motor or the brake', () => {
    for (const name of [
        'exchangeHallYellowBlue',
        'exchangePhaseBlueGreen',
        'motorRotationReversed',
    ] as const) {
        for (const from of [0, 1]) {
            assert.equal(
                risk(name, 1 - from, set(EXAMPLE, { [name]: from })),
                'motorMatch'
            );
        }
    }

    for (const from of [0, 1]) {
        assert.equal(
            risk('lowBrake', 1 - from, set(EXAMPLE, { lowBrake: from })),
            'brakeSwitch'
        );
    }

    // Only without the safety switch
    assert.equal(
        risk('secureBoot', 0, set(EXAMPLE, { secureBoot: 1 })),
        'secureBoot'
    );
    assert.equal(risk('secureBoot', 1, set(EXAMPLE, { secureBoot: 0 })), '');
    assert.equal(risk('cruiseControl', 0), '');
});

test('without hill descent control, nothing limits the speed', () => {
    const name = 'hillDescentControlHDC';
    const on = set(EXAMPLE, { [name]: 1 });
    const off = set(EXAMPLE, { [name]: 0 });
    assert.equal(risk(name, 0, on), 'speedLimitsOff');
    // The hub motor is only in the explanation.
    assert.equal(risk(name, 1, off), '');

    // Also when nobody knows what was there, but only when it is off
    for (const risks of [limitRisks, unknownRisks]) {
        assert.deepEqual(risks(off, name), ['speedLimitsOff']);
        assert.deepEqual(risks(on, name), []);
    }
});

test('a protection time of 0 is no protection', () => {
    const some = set(EXAMPLE, { phaseLimitTime: 50 });
    assert.equal(risk('phaseLimitTime', 0, some), 'phaseTime');
    const none = set(EXAMPLE, { phaseLimitTime: 0 });
    assert.equal(risk('phaseLimitTime', 50, none), '');
});

test('some values are only dangerous above a limit', () => {
    const slow = set(EXAMPLE, { reverseSpeedMax: 20 });
    assert.equal(risk('reverseSpeedMax', 30, slow), '');
    assert.equal(risk('reverseSpeedMax', 31, slow), 'reverseSpeed');
    const fast = set(EXAMPLE, { reverseSpeedMax: 60 });
    assert.equal(risk('reverseSpeedMax', 50, fast), '');
    // The limit is the one with the changes of the user.
    const from = set(EXAMPLE, {
        phaseCurrentMax: 8800,
        startPhaseCurrent: 6000,
    });
    assert.equal(risk('startPhaseCurrent', 8800, from), '');
    assert.equal(risk('startPhaseCurrent', 8801, from), 'startPhaseCurrent');
    const to = set(from, { phaseCurrentMax: 7000, startPhaseCurrent: 8000 });
    assert.deepEqual(changeRisks(from, to, 'startPhaseCurrent'), [
        'startPhaseCurrent',
    ]);
    assert.deepEqual(changeRisks(from, to, 'phaseCurrentMax'), [
        'startPhaseCurrent',
    ]);
    // Lowering the limit below the other one is the same.
    assert.equal(risk('phaseCurrentMax', 6000, from), '');
    assert.equal(risk('phaseCurrentMax', 5999, from), 'startPhaseCurrent');
    assert.equal(risk('phaseCurrentMax', 8801, from), 'phaseCurrent');
    // Not when both are lower, and not for raising a limit that was too low
    const both = set(from, { phaseCurrentMax: 5000, startPhaseCurrent: 5000 });
    assert.deepEqual(changeRisks(from, both, 'phaseCurrentMax'), []);
    const low = set(from, { phaseCurrentMax: 3000 });
    assert.equal(risk('phaseCurrentMax', 4000, low), 'phaseCurrent');
});

const port = (program: number) => set(zeros(), { portSwdProgram: program });
const PARTS = ['portSwdFud', 'portSwdLa', 'portSwdSw'] as const;

test('every CAN ID is a risk, but not the usual one, or away from it', () => {
    for (let program = 120; program < 127; program += 1) {
        assert.equal(risk('portPd0Program', program), 'canId');
        assert.equal(risk('portSwdProgram', 0, port(program)), '');
        assert.equal(risk('portSwdProgram', 127, port(program)), '');
        // The other parts don't select it.
        assert.equal(risk('portSwdLa', 1, port(program)), '');
        // Also when a brake is lost with it
        assert.equal(risk('portPb9Program', program), 'safetyPort,canId');
    }

    assert.equal(risk('portPd0Program', 127), '');
    assert.equal(risk('portPd0Program', 2), '');
    assert.equal(risk('portPd0Program', 119), '');
});

test('functions of ports that are a risk', () => {
    const table: [string, 'any' | 'gets' | 'loses', number[]][] = [
        // The motor turns by itself.
        ['selfLearning', 'gets', [21]],
        // Drives backward without the throttle
        ['reversePort', 'gets', [30]],
        // Drives without the throttle, mostly after a fault
        ['limpHomePort', 'gets', [8, 25, 26, 29, 64, 66]],
        // Motor temperature sensors
        ['temperaturePort', 'loses', [37, 51, 52]],
        // Side stand, brakes, emergency stop
        ['safetyPort', 'any', [11, 15, 19, 27, 40, 41, 62]],
        // Pre-charge and main relay
        ['powerPort', 'any', [38, 39]],
        // The direction of the motor
        ['directionPort', 'any', [42, 44, 45]],
        // The throttle through CAN bus. It is 62 in some programs.
        ['throttlePort', 'gets', [62, 63]],
        // Park, throttle enable, seat switch, key interlock
        ['interlockPort', 'loses', [16, 29, 49, 55, 57, 60, 64, 66, 67]],
    ];
    // 62 has more than one.
    const risksOf = (program: number, except?: string) =>
        table
            .filter((x) => x[1] !== except && x[2].includes(program))
            .map(([id]) => id)
            .join();

    for (let program = 1; program < 120; program += 1) {
        if (!portFunctionNames[program]) {
            continue;
        }

        const all = risksOf(program);
        const gets = risksOf(program, 'loses');
        const loses = risksOf(program, 'gets');
        assert.equal(risk('portSwdProgram', program, port(0)), gets);
        assert.equal(risk('portSwdProgram', 0, port(program)), loses);

        // Another signal for a function that it has already
        for (const part of PARTS) {
            assert.equal(risk(part, 1, port(program)), all, part);
        }

        // And for one that it only gets with the changes
        const to = set(port(program), { portSwdLa: 1 });
        assert.equal(changeRisks(port(0), to, 'portSwdLa').join(), gets);
        // Changing the rest of a port that lost it, such as after self-learning
        const without = set(port(0), { portSwdLa: 1 });
        assert.equal(
            changeRisks(port(program), without, 'portSwdLa').join(),
            loses
        );
        // Another port
        assert.equal(risk('portPa0La', 1, port(program)), '');
    }
});

test('a pin that is driven', () => {
    assert.equal(risk('portSwdIo', 1, port(0)), 'outputPort');
    assert.equal(risk('portSwdIo', 1, port(15)), 'safetyPort,outputPort');
    const output = set(port(0), { portSwdIo: 1 });
    assert.equal(risk('portSwdIo', 0, output), '');
});

test('no change is no risk', () => {
    for (const name of fieldNames) {
        assert.deepEqual(changeRisks(EXAMPLE, EXAMPLE, name), []);
    }
});

test('the warning triangle is only at settings that need it', () => {
    const shown = fieldNames
        .filter((x) => !x.startsWith('port'))
        .flatMap((x) =>
            standingRisks(EXAMPLE, x).map((y) => `${x} ${y.risk} ${y.when}`)
        );
    // Whoever adds one has to add it here, because too many mean nothing.
    assert.deepEqual(shown.sort(), [
        'busCurrentLimit batteryCurrent higher',
        'controllerTempLimit temperature higher',
        'currentCalibration calibration any',
        'exchangeHallYellowBlue motorMatch any',
        'exchangePhaseBlueGreen motorMatch any',
        'fluxWeakening fluxWeakening higher',
        'hallShiftAngle motorMatch any',
        'hillDescentControlHDC hillDescent on',
        'hillDescentControlHDC speedLimitsOff off',
        'hillHoldControlHHC hillHold on',
        'lowBrake brakeSwitch any',
        'motorMaxTemp temperature higher',
        'motorOverTemp temperature higher',
        'motorRotationReversed motorMatch any',
        'overvoltage overvoltage higher',
        'phaseCurrentMax phaseCurrent higher',
        'phaseLimitCurrent phaseCurrent higher',
        'phaseLimitTime phaseTime any',
        'rateOfDecline rateOfDecline lower',
        'regenerativeBrakingEBS regeneration higher',
        'reverseSpeedMax reverseSpeed higher',
        'secureBoot secureBoot off',
        'sportCurrentLimit batteryCurrent higher',
        'sportModeTimeLimit currentTimeOff off',
        'startPhaseCurrent startPhaseCurrent higher',
        'startingTorque startingTorque higher',
        'throttleEnd throttleEnd lower',
        'throttleHighProtect throttleProtect higher',
        'throttleLowProtect throttleProtect lower',
        'throttleStart throttleStart lower',
        'underVoltage undervoltage lower',
        'voltageCalibration calibration any',
    ]);
    // Only the brand that locks the settings. It is no option, so nobody can choose it.
    const locked = [...EXAMPLE];
    locked[fields.brand.byte] = 0xf2;
    assert.deepEqual(standingRisks(locked, 'brand'), [
        { risk: 'brand', when: 'any' },
    ]);
    assert.deepEqual(standingRisks(set(EXAMPLE, { brand: 5 }), 'brand'), []);
});

test('every function named limp home asks', () => {
    const limpHome = Object.keys(portFunctionNames).filter((x) =>
        /limp home/i.test(enUS[`portFunction.${x}`] ?? '')
    );
    assert.ok(limpHome.length > 1);

    for (const program of limpHome) {
        assert.match(risk('portPd0Program', +program), /limpHomePort/);
    }
});

test('a port warns about the function that it has', () => {
    const risks = (name: FieldName, program: number): RiskId[] =>
        standingRisks(
            set(EXAMPLE, { portPd0Program: program, portPd0Io: 1 }),
            name
        ).map((x) => x.risk);
    assert.deepEqual(risks('portPd0Program', 2), []);
    assert.deepEqual(risks('portPd0Program', 15), ['safetyPort']);
    assert.deepEqual(risks('portPd0Program', 51), ['temperaturePort']);
    assert.deepEqual(risks('portPd0Program', 16), ['interlockPort']);
    assert.deepEqual(risks('portPd0Program', 21), ['selfLearning']);
    assert.deepEqual(risks('portPd0Program', 30), ['reversePort']);
    assert.deepEqual(risks('portPd0Program', 120), ['canId']);
    assert.deepEqual(risks('portPd0La', 15), ['safetyPort']);
    assert.deepEqual(risks('portPd0La', 30), ['reversePort']);
    assert.deepEqual(risks('portPd0Program', 8), ['limpHomePort']);
    assert.deepEqual(risks('portPd0La', 8), ['limpHomePort']);
    assert.deepEqual(risks('portPd0La', 2), []);
    assert.deepEqual(risks('portPd0La', 51), []);
    // The function above says it already.
    assert.deepEqual(risks('portPd0Sw', 15), []);
    assert.deepEqual(risks('portPd0Fud', 15), []);
    // The text above the ports says it once for all. Changing it still asks.
    assert.deepEqual(risks('portPd0Io', 15), []);
    assert.deepEqual(risks('portPd0Io', 2), []);
});
