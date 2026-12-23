import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FieldDef, fields } from '../src/fields';
import { ControllerStateService } from '../src/services/controller-state.service';

const zeros = () => new Array<number>(119).fill(0);
const load = (bytes: number[]) => {
    const service = new ControllerStateService();
    service.fromIni(bytes.join('\n'));

    return service;
};
const bytesOf = (service: ControllerStateService) =>
    service.toIni().split('\n').map(Number);

// Reads a field and writes the same value back, for every possible raw value.
const roundTrip = (field: FieldDef) => {
    const service = load(zeros());
    const failures: number[] = [];

    for (let raw = 0; raw < (field.word ? 0x10000 : 0x100); raw += 1) {
        const state = service._getState();
        const expected = field.word ? [raw >> 8, raw & 0xff] : [raw];
        expected.forEach((byte, i) => (state[field.byte + i] = byte));
        service.setField(field, service.getField(field));

        if (expected.some((byte, i) => state[field.byte + i] !== byte)) {
            failures.push(raw);
        }
    }

    return failures;
};

// Suspected errors that are reported but not changed, because they affect the
// values written to a controller and have not been checked with one.
const suspected: Record<string, string> = {
    voltageCalibration: 'negative values lose their sign',
    currentCalibration: 'negative values lose their sign',
    hallShiftAngle: 'negative values lose their sign',
    softwareVersion: 'decimals are truncated: 0.29 * 100 = 28.999',
    hardwareVersion: 'decimals are truncated: 0.29 * 100 = 28.999',
};

for (const [name, field] of Object.entries(fields)) {
    test(`${name}: read then write keeps the bytes`, {
        todo: suspected[name],
    }, () => {
        assert.deepEqual(roundTrip(field), []);
    });
}

test('port mode (F/U/D) does not share bits with LA', { todo: true }, () => {
    // Documented bits: 01 = SW, 02 and 04 = F/U/D, 08 = LA. The mask is applied
    // after the shift, so 0x06 selects bits 04 and 08.
    const state = zeros();
    state[fields.portPd0La.byte] = 0x08;
    assert.equal(load(state).getField(fields.portPd0Fud), 0);
});

test('a value that is too big does not change other fields', {
    todo: true,
}, () => {
    const service = load(zeros());

    try {
        service.setField(fields.voltage, 0x1f);
    } catch (_ignore) {
        // Refusing the value is fine.
    }

    assert.equal(service.getField(fields.brand), 0);
});

test('hex and ini round trips', () => {
    const bytes = zeros().map((_zero, i) => (i * 37) & 0xff);
    const service = load(bytes);
    assert.deepEqual(bytesOf(service), bytes);
    const copy = new ControllerStateService();
    copy.fromHex(service.toHex());
    assert.deepEqual(bytesOf(copy), bytes);
});

test('ini files may have Windows line endings and blank lines', () => {
    const service = new ControllerStateService();
    service.fromIni(`\ufeff${zeros().join('\r\n')}\r\n\r\n`);
    assert.deepEqual(bytesOf(service), zeros());
});

for (const bad of ['12.5', '12abc', '0x10', '1e2', '-1', '256', 'abc']) {
    test(`ini rejects ${bad}`, () => {
        const lines: (number | string)[] = zeros();
        lines[5] = bad;
        const service = new ControllerStateService();
        assert.throws(() => service.fromIni(lines.join('\n')), /REV_/);
        assert.throws(() => service.toIni(), /REV_4641/);
    });
}

test('rejects the wrong number of settings', () => {
    const service = new ControllerStateService();
    assert.throws(() => service.fromIni('1\n2\n3'), /REV_3229/);
    assert.throws(() => service.fromHex('00'.repeat(120)), /REV_3229/);
});

test('hex rejects bad digits and half bytes', () => {
    const service = new ControllerStateService();
    const good = '00'.repeat(118);
    assert.throws(() => service.fromHex(`${good}1g`), /REV_9762/);
    assert.throws(() => service.fromHex(`${good} 1`), /REV_9762/);
    assert.throws(() => service.fromHex(`${good}1`), /REV_5203/);
});
