import assert from 'node:assert/strict';
import { test } from 'node:test';
import { changeRisk } from '../src/controller/risks';
import { EXAMPLE_PAGES, zeros } from './helpers';
import { FieldName, fieldNames, fields } from '../src/fields';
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
) => changeRisk(from, set(from, { [name]: value }), name);

test('dangerous changes, in the direction that is dangerous', () => {
    for (const [name, lower, higher] of [
        ['busCurrentLimit', null, 'batteryCurrent'],
        ['sportCurrentLimit', null, 'batteryCurrent'],
        ['phaseCurrentMax', null, 'phaseCurrent'],
        ['phaseLimitCurrent', null, 'phaseCurrent'],
        ['phaseLimitTime', null, 'phaseCurrent'],
        ['fluxWeakening', null, 'fluxWeakening'],
        ['overvoltage', null, 'overvoltage'],
        ['underVoltage', 'undervoltage', null],
        ['hallShiftAngle', 'motorMatch', 'motorMatch'],
        ['throttleStart', 'throttleStart', null],
        ['throttleLowProtect', 'throttleProtect', null],
        ['throttleHighProtect', null, 'throttleProtect'],
        ['controllerTempLimit', null, 'temperature'],
        ['motorHighTemp', null, 'temperature'],
        ['motorMaxTemp', null, 'temperature'],
        ['motorOverTemp', null, 'temperature'],
        ['polePairs', null, null],
        ['softUndervoltage', null, null],
    ] as [FieldName, string | null, string | null][]) {
        const middle = set(EXAMPLE, { [name]: 50 });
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

    assert.equal(risk('lowBrake', 1), 'brakeSwitch');
    assert.equal(risk('cruiseControl', 0), null);
});

test('every CAN ID is a risk, to it and away from it', () => {
    for (let program = 120; program < 128; program += 1) {
        assert.equal(risk('portPd0Program', program), 'canId');
        const from = set(zeros(), { portPb3Program: program });
        assert.equal(risk('portPb3Program', 0, from), 'canId');
        // Also when it was something else that is dangerous
        assert.equal(risk('portPb9Program', program), 'canId');
    }

    assert.equal(risk('portPd0Program', 2), null);
    assert.equal(risk('portPd0Program', 119), null);
});

test('ports for safety and for power', () => {
    const port = (program: number) => set(zeros(), { portSwdProgram: program });

    // Side stand, brakes, emergency stop
    for (const program of [11, 15, 19, 27, 40, 41]) {
        assert.equal(risk('portSwdProgram', 0, port(program)), 'safetyPort');
        assert.equal(risk('portSwdLa', 1, port(program)), 'safetyPort');
        assert.equal(risk('portSwdSw', 1, port(program)), 'safetyPort');
        assert.equal(risk('portSwdIo', 1, port(program)), 'safetyPort');
        assert.equal(risk('portSwdFud', 1, port(program)), 'safetyPort');
        assert.equal(risk('portSwdProgram', program, port(0)), null);
        // Another port
        assert.equal(risk('portPa0La', 1, port(program)), null);
    }

    // Pre-charge and main relay
    for (const program of [38, 39]) {
        assert.equal(risk('portSwdProgram', 0, port(program)), 'powerPort');
        assert.equal(risk('portSwdProgram', program, port(0)), 'powerPort');
    }
});

test('no change is no risk', () => {
    for (const name of fieldNames) {
        assert.equal(changeRisk(EXAMPLE, EXAMPLE, name), null);
    }
});
