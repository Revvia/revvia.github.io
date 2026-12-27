import assert from 'node:assert/strict';
import { test } from 'node:test';
import { enUS } from '../src/lang/en-us';
import { fields, formatField } from '../src/fields';
import { knownFaultBits, faultBits, flags } from '../src/controller/faults';
import { layoutProblems } from '../src/controller/layout';
import { metrics } from '../src/controller/history';
import { portFunctionNames, readPorts } from '../src/controller/ports';
import { ControllerStateService } from '../src/services/controller-state.service';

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
    assert.deepEqual(ids.filter((x) => !enUS[x]), []);
});

test('port texts belong to known functions', () => {
    const numbers = Object.keys(enUS)
        .filter((x) => x.startsWith('portFunction.'))
        .map((x) => +x.split('.')[1]);
    assert.deepEqual(numbers.filter((x) => !portFunctionNames[x]), []);
});

test('faults include the highest bit', () => {
    assert.deepEqual(faultBits(0x80000005), [0, 2, 31]);
});

test('values are shown like the original software does', () => {
    // From the documented examples
    assert.equal(formatField(fields.throttleStart, 58), '1.27');
    assert.equal(formatField(fields.throttleEnd, 199), '4.31');
    assert.equal(formatField(fields.throttleLowProtect, 15), '0.34');
    assert.equal(formatField(fields.throttleHighProtect, 223), '4.82');
    assert.equal(formatField(fields.movingVehicleBoosterSpeed, 3276), '10');
    assert.equal(formatField(fields.overvoltage, 86), '86.0');
    assert.equal(formatField(fields.phaseCurrentMax, 8800), '8800');
    assert.equal(fields.phaseCurrentMax.unit, undefined);
});

test('reads ports and the CAN ID', () => {
    const state = new Array(119).fill(0);
    // From the documented example: SW and U with function 0x11
    state[78] = 0xc3;
    state[79] = 0x11;
    state[99] = 0xc0;
    state[100] = 0x7e;
    const service = new ControllerStateService();
    service.fromIni(state.join('\n'));
    const ports = readPorts((field) => service.getField(field));
    assert.equal(ports.length, 16);
    const pd1 = ports.find((x) => x.name === 'PD1')!;
    assert.deepEqual(
        [pd1.function, pd1.mode, pd1.sw, pd1.la, pd1.io, pd1.channel],
        [17, 'U', true, false, false, null]
    );
    assert.equal(ports.find((x) => x.name === 'PD15')!.channel, 'B');
});
