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

test('port mode (F/U/D) does not share bits with LA', () => {
    // Documented bits: 01 = SW, 02 = U, 04 = D, 08 = LA. Neither 02 nor 04 is F.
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

// The settings a 2021 Metacycle leaves the factory with, from
// https://metacyclopedia.github.io/ (Factory 2021 Metacycle Settings.ini)
const FACTORY = [
    20, 2, 3, 92, 2, 58, 10, 0, 120, 34, 96, 2, 38, 5, 210, 0, 81,
    0, 220, 80, 75, 100, 11, 184, 46, 224, 23, 112, 132, 37, 8, 120, 30, 10,
    0, 120, 140, 175, 180, 0, 105, 36, 84, 36, 212, 10, 112, 16, 25, 232, 113,
    6, 12, 204, 3, 232, 4, 176, 81, 68, 20, 1, 44, 19, 136, 0, 40, 10,
    192, 0, 192, 0, 200, 128, 192, 11, 192, 37, 195, 17, 192, 0, 200, 0, 10,
    192, 0, 192, 15, 192, 138, 194, 9, 193, 16, 194, 7, 192, 0, 203, 146, 32,
    58, 199, 15, 223, 82, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
];

test('reads known values', () => {
    const service = load(FACTORY);
    const value = (name: string) => service.getField(fields[name]);
    assert.equal(value('overvoltage'), 86);
    assert.equal(value('underVoltage'), 55);
    assert.equal(value('hallShiftAngle'), 120);
    assert.equal(value('voltageCalibration'), 1490);
    assert.equal(value('currentCalibration'), 81);
    assert.equal(value('softwareVersion'), 2.32);
    // c3 11 is SW and U
    assert.equal(value('portPd1Sw'), 1);
    assert.equal(value('portPd1Fud'), 1);
    assert.equal(value('portPd1La'), 0);
    assert.equal(value('portPd1Program'), 0x11);
});

test('reads negative angles', () => {
    const state = zeros();
    state[34] = 0xff;
    state[35] = 0x88;
    assert.equal(load(state).getField(fields.hallShiftAngle), -120);
});
