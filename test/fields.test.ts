import assert from 'node:assert/strict';
import { test } from 'node:test';
import { zeros } from './helpers';
import {
    changedFields,
    checkField,
    copyField,
    describeField,
    fieldOptions,
    fieldRange,
    parseField,
    readField,
    writeField,
    writeText,
} from '../src/controller/field-values';
import { FieldName, fieldNames, fields } from '../src/fields';
import { Problem } from '../src/controller/problem';

const COUNT = 119;
// Much faster than deepEqual()
const same = (a: readonly number[], b: readonly number[]) =>
    a.length === b.length && a.every((x, i) => x === b[i]);
const throwsProblem = (action: () => unknown, id: string) =>
    assert.throws(action, (error) => {
        assert.ok(error instanceof Problem, String(error));
        assert.equal(error.id, id);

        return true;
    });

// Written by hand from the protocol page, not from fields.ts:
// https://metacyclopedia.github.io/serial-protocol/
// Page (1 - 7), the byte in the page (0 - 16), and the bits as on that page.
// 0xffff is a number of two bytes that starts there.
const POSITIONS: Record<string, [page: number, byte: number, bits: number]> = {
    // Config Settings 1: 14 02 035c 023a 0a 0078 2260 0226 05d2 0051
    model: [1, 0, 0xff],
    brand: [1, 1, 0xf0],
    voltage: [1, 1, 0x0f],
    overvoltage: [1, 2, 0xffff],
    softUndervoltage: [1, 4, 0xffff],
    undervoltageVariation: [1, 6, 0xff],
    busCurrentLimit: [1, 7, 0xffff],
    phaseCurrentMax: [1, 9, 0xffff],
    underVoltage: [1, 11, 0xffff],
    voltageCalibration: [1, 13, 0xffff],
    currentCalibration: [1, 15, 0xffff],
    // Config Settings 2: 00dc 50 4b 64 0bb8 2ee0 1770 04 25 08 78 1e 0a
    sportCurrentLimit: [2, 0, 0xffff],
    maxRpmGear1: [2, 2, 0xff],
    maxRpmGear2: [2, 3, 0xff],
    maxRpmGear3: [2, 4, 0xff],
    fluxWeakening: [2, 5, 0xffff],
    motorKP: [2, 7, 0xffff],
    startPhaseCurrent: [2, 9, 0xffff],
    speedLimiter: [2, 11, 0x01],
    defaultGear: [2, 11, 0x02 | 0x04 | 0x08],
    motorVType: [2, 11, 0x10],
    gearChangingSwitch: [2, 11, 0x20],
    lowBrake: [2, 11, 0x40],
    softStart: [2, 11, 0x80],
    speedLimit: [2, 12, 0xff],
    softStartGrade: [2, 13, 0xff],
    sportModeDuration: [2, 14, 0xff],
    sportModeRecoveryTime: [2, 15, 0xff],
    fluxCompensation: [2, 16, 0xff],
    // Config Settings 3: 0078 8c af b4 0069 2454 24d4 0a 70 10 19 e8 71
    hallShiftAngle: [3, 0, 0xffff],
    motorHighTemp: [3, 2, 0xff],
    motorOverTemp: [3, 3, 0xff],
    motorMaxTemp: [3, 4, 0xff],
    controllerTempLimit: [3, 5, 0xffff],
    damping: [3, 7, 0xffff],
    speedometerAdjustment: [3, 9, 0xffff],
    reverseSpeedMax: [3, 11, 0xff],
    hillHoldControlHHC: [3, 12, 0x08],
    exchangePhaseBlueGreen: [3, 12, 0x10],
    exchangeHallYellowBlue: [3, 12, 0x20],
    sportModeTimeLimit: [3, 12, 0x40],
    motorRotationReversed: [3, 12, 0x80],
    polePairs: [3, 13, 0xff],
    regenerativeBrakingEBS: [3, 14, 0xff],
    softwareVersion: [3, 15, 0xff],
    hardwareVersion: [3, 16, 0xff],
    // Config Settings 4: 04 0ccc 03e8 04b0 51 44 14 012c 1388 0028 03
    movingVehicleBooster: [4, 0, 0x01],
    hillDescentControlHDC: [4, 0, 0x02],
    speedometerOutputOneLin: [4, 0, 0x04],
    cruiseControl: [4, 0, 0x08],
    doubleVoltageDetection: [4, 0, 0x10],
    doubleVoltageDetectHigh: [4, 0, 0x20],
    secureBoot: [4, 0, 0x40],
    movingVehicleBoosterSpeed: [4, 1, 0xffff],
    movingVehicleBoosterTorque: [4, 3, 0xffff],
    hillDescentControlSpeed: [4, 5, 0xffff],
    gear1AmpMax: [4, 7, 0xff],
    gear2AmpMax: [4, 8, 0xff],
    overModulation: [4, 9, 0xff],
    fluxWeakeningKI: [4, 10, 0xffff],
    phaseLimitCurrent: [4, 12, 0xffff],
    phaseLimitTime: [4, 14, 0xffff],
    weakFluxCalibration: [5, 16, 0xff],
    // Config Settings 7: 3a c7 0f df 52 14 0000 0000 and 7 unused bytes
    throttleStart: [7, 0, 0xff],
    throttleEnd: [7, 1, 0xff],
    throttleLowProtect: [7, 2, 0xff],
    throttleHighProtect: [7, 3, 0xff],
    rateOfDecline: [7, 4, 0xff],
    rateOfRise: [7, 5, 0xff],
    startingTorque: [7, 6, 0xffff],
    torqueSmoothingFactor: [7, 8, 0xffff],
};

// Config Settings 5 and 6, two bytes for each port
const PORTS: [page: number, byte: number, name: string][] = [
    [5, 0, 'Pd0'],
    [5, 2, 'Jtck'],
    [5, 4, 'Swd'],
    [5, 6, 'Pa11'],
    [5, 8, 'Pb3'],
    [5, 10, 'Pd1'],
    [5, 12, 'Pa12'],
    [5, 14, 'Pc15'],
    [6, 0, 'Pa0'],
    [6, 2, 'Pb9'],
    [6, 4, 'Pb4'],
    [6, 6, 'Pa15'],
    [6, 8, 'Pb2'],
    [6, 10, 'Pc14'],
    [6, 12, 'Pb5'],
    [6, 14, 'Pd15'],
];

for (const [page, byte, name] of PORTS) {
    POSITIONS[`port${name}Sw`] = [page, byte, 0x01];
    POSITIONS[`port${name}Fud`] = [page, byte, 0x02 | 0x04];
    POSITIONS[`port${name}La`] = [page, byte, 0x08];
    POSITIONS[`port${name}Program`] = [page, byte + 1, 0x7f];
    POSITIONS[`port${name}Io`] = [page, byte + 1, 0x80];
}

// The sample messages on that page. These are from different vehicles.
const EXAMPLE = `
    14 02 03 5c 02 3a 0a 00 78 22 60 02 26 05 d2 00 51
    00 dc 50 4b 64 0b b8 2e e0 17 70 04 25 08 78 1e 0a
    00 78 8c af b4 00 69 24 54 24 d4 0a 70 10 19 e8 71
    04 0c cc 03 e8 04 b0 51 44 14 01 2c 13 88 00 28 03
    c0 00 c0 00 c8 80 c0 0b c0 25 c3 11 c0 00 58 00 0a
    c0 00 c0 0f c0 8a c2 09 c1 10 c2 07 c0 00 cb 92 20
    3a c7 0f df 52 14 00 00 00 00 00 00 00 00 00 00 00`
    .trim()
    .split(/\s+/)
    .map((x) => parseInt(x, 16));

// What that page says about them, as numbers and as shown
const VALUES: Record<string, [value: number, text: string, unit?: string]> = {
    model: [0x14, 'option.model.20'],
    brand: [0, 'option.brand.0'],
    voltage: [2, 'option.voltage.2'],
    overvoltage: [86, '86.0', 'V'],
    softUndervoltage: [57, '57.0', 'V'],
    undervoltageVariation: [1, '1.0', 'V'],
    busCurrentLimit: [120, '120', 'A'],
    phaseCurrentMax: [8800, '8800'],
    underVoltage: [55, '55.0', 'V'],
    voltageCalibration: [1490, '1490'],
    currentCalibration: [81, '81'],
    sportCurrentLimit: [220, '220', 'A'],
    maxRpmGear1: [80, '80', '%'],
    maxRpmGear2: [75, '75', '%'],
    maxRpmGear3: [100, '100', '%'],
    fluxWeakening: [3000, '3000'],
    motorKP: [12000, '12000'],
    startPhaseCurrent: [6000, '6000'],
    speedLimiter: [0, 'option.off'],
    defaultGear: [2, 'option.gear.mid'],
    motorVType: [0, 'option.motorSurface'],
    gearChangingSwitch: [0, 'option.gearButton'],
    lowBrake: [0, 'option.off'],
    softStart: [0, 'option.off'],
    speedLimit: [37, '37', '%'],
    softStartGrade: [8, '8'],
    sportModeDuration: [120, '120', 's'],
    sportModeRecoveryTime: [30, '30', 's'],
    fluxCompensation: [10, '10'],
    hallShiftAngle: [120, '120', '°'],
    motorHighTemp: [140, '140', '°C'],
    motorOverTemp: [175, '175', '°C'],
    motorMaxTemp: [180, '180', '°C'],
    controllerTempLimit: [105, '105', '°C'],
    damping: [9300, '9300'],
    speedometerAdjustment: [9428, '9428'],
    reverseSpeedMax: [10, '10', '%'],
    hillHoldControlHHC: [0, 'option.off'],
    exchangePhaseBlueGreen: [1, 'option.on'],
    exchangeHallYellowBlue: [1, 'option.on'],
    sportModeTimeLimit: [1, 'option.on'],
    motorRotationReversed: [0, 'option.forward'],
    polePairs: [16, '16'],
    regenerativeBrakingEBS: [25, '25', '%'],
    softwareVersion: [2.32, '2.32'],
    hardwareVersion: [1.13, '1.13'],
    movingVehicleBooster: [0, 'option.off'],
    hillDescentControlHDC: [0, 'option.off'],
    speedometerOutputOneLin: [1, 'option.speedometerOneLin'],
    cruiseControl: [0, 'option.off'],
    doubleVoltageDetection: [0, 'option.off'],
    doubleVoltageDetectHigh: [0, 'option.voltageLow'],
    secureBoot: [0, 'option.off'],
    movingVehicleBoosterSpeed: [3276, '10', '%'],
    movingVehicleBoosterTorque: [1000, '1000'],
    hillDescentControlSpeed: [1200, '1200', 'rpm'],
    gear1AmpMax: [81, '81', '%'],
    gear2AmpMax: [68, '68', '%'],
    overModulation: [20, '20', '%'],
    fluxWeakeningKI: [300, '300'],
    phaseLimitCurrent: [5000, '5000'],
    phaseLimitTime: [40, '40'],
    weakFluxCalibration: [10, '10'],
    throttleStart: [58, '1.27', 'V'],
    throttleEnd: [199, '4.31', 'V'],
    throttleLowProtect: [15, '0.34', 'V'],
    throttleHighProtect: [223, '4.82', 'V'],
    rateOfDecline: [82, '82'],
    rateOfRise: [20, '20'],
    startingTorque: [0, '0'],
    torqueSmoothingFactor: [0, '0'],
};

// Every value of the options that have a meaning, also from that page
const OPTIONS: Partial<Record<FieldName, Record<number, string>>> = {
    model: {
        0x05: 'option.model.5',
        0x0a: 'option.model.10',
        0x14: 'option.model.20',
        0x1e: 'option.model.30',
        0x28: 'option.model.40',
    },
    // Bits 02 = high, 04 = mid, 08 = low, and bit 02 is the lowest of these.
    defaultGear: {
        1: 'option.gear.high',
        2: 'option.gear.mid',
        4: 'option.gear.low',
    },
    motorVType: { 0: 'option.motorSurface', 1: 'option.motorV' },
    gearChangingSwitch: { 0: 'option.gearButton', 1: 'option.gearSwitch' },
    motorRotationReversed: { 0: 'option.forward', 1: 'option.reverse' },
    speedometerOutputOneLin: {
        0: 'option.speedometerHall',
        1: 'option.speedometerOneLin',
    },
    doubleVoltageDetectHigh: {
        0: 'option.voltageLow',
        1: 'option.voltageHigh',
    },
    portPd1Fud: {
        0: 'option.portMode.F',
        1: 'option.portMode.U',
        2: 'option.portMode.D',
    },
};

// What a field really reads: the value of every single bit of the settings
const bitsOf = (name: FieldName) => {
    const field = { ...fields[name], signed: false, decimals: 0 } as any;
    const found: Record<string, number> = {};

    for (let i = 0; i < COUNT * 8; i += 1) {
        const settings = zeros();
        settings[i >> 3] = 1 << (i & 7);
        const value = readField(settings, field);

        if (value) {
            found[`${i >> 3}:${1 << (i & 7)}`] = value;
        }
    }

    return found;
};

const expectedBits = ([page, byte, bits]: [number, number, number]) => {
    const start = (page - 1) * 17 + byte;
    const found: Record<string, number> = {};
    const lowest = bits & -bits;

    for (let bit = 1; bit <= bits; bit <<= 1) {
        if (bits & bit) {
            // Two-byte numbers have the most significant byte first.
            const at = bits === 0xffff ? start + (bit > 0xff ? 0 : 1) : start;
            const inByte = bits === 0xffff && bit > 0xff ? bit >> 8 : bit;
            found[`${at}:${inByte}`] = bit / lowest;
        }
    }

    return found;
};

test('the table has every field', () => {
    assert.deepEqual(Object.keys(POSITIONS).sort(), [...fieldNames].sort());
});

for (const name of fieldNames) {
    test(`${name} is where the protocol page says`, () => {
        assert.deepEqual(bitsOf(name), expectedBits(POSITIONS[name]));
    });
}

test('no two fields share a bit, and only the unknown bits have no field', () => {
    const used = zeros();

    for (const name of fieldNames) {
        for (const id of Object.keys(bitsOf(name))) {
            const [byte, bit] = id.split(':').map(Number);
            assert.equal(used[byte] & bit, 0, `${name} shares bit ${id}`);
            used[byte] |= bit;
        }
    }

    const unused: Record<number, number> = {};
    used.forEach((bits, i) => bits !== 0xff && (unused[i] = ~bits & 0xff));
    const expected: Record<number, number> = {
        // Page 3 bits 01, 02 and 04. Page 4 bit 80. The last of
        // page 4, and of page 6: CAN bus settings.
        46: 0x07,
        51: 0x80,
        67: 0xff,
        101: 0xff,
    };
    PORTS.forEach(([page, byte]) => (expected[(page - 1) * 17 + byte] = 0xf0));
    [112, 113, 114, 115, 116, 117, 118].forEach((x) => (expected[x] = 0xff));
    assert.deepEqual(unused, expected);
});

test('the documented example has the documented values', () => {
    const names = fieldNames.filter((x) => !x.startsWith('port'));
    assert.deepEqual(Object.keys(VALUES).sort(), [...names].sort());

    for (const name of names) {
        const value = readField(EXAMPLE, fields[name]);
        const { option, text, unit } = describeField(fields[name], value);
        const [number, shown, shownUnit = ''] = VALUES[name];
        assert.deepEqual(
            [value, option ?? text, unit],
            [number, shown, shownUnit],
            name
        );
    }
});

test('options have the documented numbers', () => {
    for (const [name, options] of Object.entries(OPTIONS)) {
        assert.deepEqual(
            fieldOptions(fields[name as FieldName]),
            options,
            name
        );
    }

    assert.deepEqual(fieldOptions(fields.softStart), {
        0: 'option.off',
        1: 'option.on',
    });
    assert.equal(fieldOptions(fields.overvoltage), null);
    assert.equal(
        Object.keys(fieldOptions(fields.portPd0Program)!).length,
        // Those with a name in the original software, or in newer ones
        83
    );
    // Both U and D isn't known, but may be read.
    assert.equal(describeField(fields.portPd1Fud, 3).option, null);
});

// Every value that a controller could have
for (const name of fieldNames) {
    test(`${name}: writing what was read keeps the bytes`, () => {
        const field = fields[name];
        const size = field.word ? 0x10000 : 0x100;
        const range = fieldRange(field);
        const settings = zeros();
        // Different settings, where the field must be the only change
        const other = zeros().map(() => 0xff);
        let written = 0;

        for (let raw = 0; raw < size; raw += 1) {
            if (field.word) {
                settings[field.byte] = raw >> 8;
                settings[field.byte + 1] = raw & 0xff;
                other[field.byte + 1] = ~raw & 0xff;
            } else {
                settings[field.byte] = raw;
            }

            other[field.byte] = ~settings[field.byte] & 0xff;

            const value = readField(settings, field);
            // Without a change nothing is checked.
            assert.equal(writeField(settings, field, value), settings);

            if (field.readOnly) {
                continue;
            }

            const options = fieldOptions(field);
            const allowed = options
                ? options[value] !== undefined
                : value >= range.min && value <= range.max;

            if (!allowed) {
                assert.throws(() => writeField(other, field, value), Problem);
                continue;
            }

            written += 1;
            const result = writeField(other, field, value);
            assert.equal(readField(result, field), value);

            if (size === 0x100 || raw % 251 === 0) {
                // The bytes around it stay, and it can be undone.
                assert.ok(same(copyField(other, result, field), other));
                assert.deepEqual(changedFields(other, result), [name]);
            }

            if (!options) {
                // Also as text, like in an editor
                const { text } = describeField(field, value);
                const parsed = parseField(field, text);
                assert.equal(describeField(field, parsed).text, text);

                const format = field.type === 'number' && field.format;

                if (!format || format === 'throttle') {
                    assert.equal(parsed, value);
                }

                // Some are enough for the big ones, which are slow.
                if (size === 0x10000 && raw % 17) {
                    continue;
                }

                // Not a comparison with the same bytes in another array
                assert.equal(writeText(settings, field, text), settings);
                // Back to it from another value
                assert.equal(
                    readField(writeText(other, field, text, settings), field),
                    describeField(field, readField(other, field)).text === text
                        ? readField(other, field)
                        : value
                );
            }
        }

        assert.ok(field.readOnly || written >= 2);
    });
}

test('refuses values that do not fit, and changes nothing', () => {
    const settings = Object.freeze(EXAMPLE.slice());
    const refuse = (name: FieldName, value: number, id: string) =>
        throwsProblem(() => writeField(settings, fields[name], value), id);

    for (const name of fieldNames) {
        const id = fields[name].readOnly ? 'readOnly' : 'notANumber';
        refuse(name, NaN, id);
        refuse(name, Infinity, id);
    }

    refuse('overvoltage', -1, 'tooLow');
    refuse('overvoltage', 6553.6, 'tooHigh');
    refuse('overvoltage', 86.05, 'tooManyDecimals');
    refuse('busCurrentLimit', 70000, 'tooHigh');
    refuse('busCurrentLimit', 1.5, 'notWhole');
    refuse('speedLimit', 101, 'tooHigh');
    refuse('hallShiftAngle', 181, 'tooHigh');
    refuse('hallShiftAngle', -181, 'tooLow');
    refuse('voltageCalibration', 32768, 'tooHigh');
    refuse('voltageCalibration', -32769, 'tooLow');
    refuse('voltage', 0x1f, 'notAnOption');
    refuse('voltage', 6, 'notAnOption');
    refuse('brand', 16, 'notAnOption');
    refuse('defaultGear', 3, 'notAnOption');
    refuse('softStart', 2, 'notAnOption');
    refuse('softStart', -1, 'notAnOption');
    refuse('portPd0Program', 128, 'notAnOption');
    refuse('portPd0Fud', 3, 'notAnOption');
    refuse('model', 30, 'readOnly');
    refuse('softwareVersion', 2.33, 'readOnly');
    refuse('hardwareVersion', 1.14, 'readOnly');
});

test('a value outside of the limits can stay, but not be chosen', () => {
    const settings = zeros();
    settings[30] = 200;
    assert.equal(writeField(settings, fields.softStartGrade, 200), settings);
    throwsProblem(
        () => writeField(settings, fields.softStartGrade, 199),
        'tooHigh'
    );
});

test('limits are only those from a source', () => {
    const known = Object.fromEntries(
        fieldNames
            .map((name) => [name, fieldRange(fields[name])] as const)
            .filter(([, range]) => range.known)
            .map(([name, { max, min }]) => [name, [min, max]])
    );
    const percent = [0, 100];
    assert.deepEqual(known, {
        maxRpmGear1: percent,
        maxRpmGear2: percent,
        maxRpmGear3: percent,
        gear1AmpMax: percent,
        gear2AmpMax: percent,
        speedLimit: percent,
        reverseSpeedMax: percent,
        regenerativeBrakingEBS: percent,
        // The controller's number for 100%
        movingVehicleBoosterSpeed: [0, 32767],
        hallShiftAngle: [-180, 180],
        // From the protocol page
        softStartGrade: [1, 16],
        // From the manuals of SiAECOSYS and Votol
        fluxWeakening: [0, 5000],
        fluxWeakeningKI: [100, 1200],
        overModulation: [0, 20],
        rateOfDecline: [10, 200],
        rateOfRise: [10, 255],
        torqueSmoothingFactor: [0, 350],
    });
    assert.deepEqual(fieldRange(fields.overvoltage), {
        known: false,
        max: 6553.5,
        min: 0,
    });
    assert.deepEqual(fieldRange(fields.voltageCalibration), {
        known: false,
        max: 32767,
        min: -32768,
    });
});

test('text from a user becomes a value', () => {
    const parse = (name: FieldName, text: string) =>
        parseField(fields[name], text);
    assert.equal(parse('overvoltage', ' 86.4 '), 86.4);
    assert.equal(parse('overvoltage', '86'), 86);
    assert.equal(parse('hallShiftAngle', '-120'), -120);
    // 1.26 and 1.27 are both 3a, see the protocol page.
    assert.equal(parse('throttleStart', '1.27'), 0x3a);
    assert.equal(parse('throttleStart', '1.26'), 0x3a);
    assert.equal(parse('throttleEnd', '4.31'), 0xc7);
    assert.equal(parse('movingVehicleBoosterSpeed', '10'), 3276);
    assert.equal(parse('movingVehicleBoosterSpeed', '100'), 32767);

    for (const bad of [
        '',
        ' ',
        '-',
        '.',
        ',',
        '1,2,3',
        '1.000,5',
        '1,000.5',
        '0x10',
        '1e3',
        '5 V',
        'NaN',
        '--1',
    ]) {
        throwsProblem(() => parse('overvoltage', bad), 'notANumber');
    }

    // One comma is a point.
    assert.equal(parse('overvoltage', '86,4'), 86.4);
    assert.equal(parse('throttleStart', '1,27'), 0x3a);
    assert.equal(parse('hallShiftAngle', '-120'), -120);
    // As many digits as the field has
    assert.equal(parse('overvoltage', '86.0'), 86);
    assert.equal(parse('throttleStart', '1.20'), parse('throttleStart', '1.2'));
    assert.equal(parse('polePairs', '16.'), 16);
    // These could be a thousand.
    throwsProblem(() => parse('overvoltage', '1.000'), 'tooManyDecimals');
    throwsProblem(() => parse('throttleStart', '1.000'), 'tooManyDecimals');
    throwsProblem(() => parse('phaseCurrentMax', '9.000'), 'notWhole');
    throwsProblem(() => parse('busCurrentLimit', '1.000'), 'notWhole');
    throwsProblem(() => parse('movingVehicleBoosterSpeed', '1.0'), 'notWhole');
    throwsProblem(() => parse('overvoltage', '1,000'), 'tooManyDecimals');
    throwsProblem(() => parse('throttleStart', '1,000'), 'tooManyDecimals');
    throwsProblem(() => parse('fluxWeakening', '1,000'), 'notWhole');
    throwsProblem(() => parse('polePairs', '2,5'), 'notWhole');
    throwsProblem(() => parse('polePairs', '2.5'), 'notWhole');
    throwsProblem(() => parse('overvoltage', '86.05'), 'tooManyDecimals');
    throwsProblem(() => parse('throttleStart', '1.275'), 'tooManyDecimals');
    throwsProblem(() => parse('throttleStart', '5.53'), 'tooHigh');
    throwsProblem(() => parse('throttleStart', '-1'), 'tooLow');
    throwsProblem(() => parse('movingVehicleBoosterSpeed', '1.5'), 'notWhole');
    throwsProblem(() => parse('movingVehicleBoosterSpeed', '101'), 'tooHigh');
    throwsProblem(() => parse('movingVehicleBoosterSpeed', '-1'), 'tooLow');
    throwsProblem(() => parse('softwareVersion', '2.33'), 'readOnly');
    assert.throws(
        () => checkField(fields.throttleStart, 256),
        (error: Problem) => error.values.limit === '5.52 V'
    );
});

test('reads negative angles', () => {
    const settings = zeros();
    settings[34] = 0xff;
    settings[35] = 0x88;
    assert.equal(readField(settings, fields.hallShiftAngle), -120);
    assert.deepEqual(
        writeField(zeros(), fields.hallShiftAngle, -120),
        settings
    );
});

test('unchanged text keeps every value, also ones that can not be chosen', () => {
    // Every raw value of each field, at most 300 for the big ones
    for (const name of fieldNames) {
        const field = fields[name];
        const mask = field.mask ?? (field.word ? 0xffff : 0xff);

        for (let raw = 0; raw <= mask; raw += mask > 0xff ? 219 : 1) {
            const settings = zeros();

            if (field.word) {
                settings[field.byte] = raw >> 8;
                settings[field.byte + 1] = raw & 0xff;
            } else {
                settings[field.byte] = raw << (field.shift || 0);
            }

            const { text } = describeField(field, readField(settings, field));
            assert.equal(
                writeText(settings, field, text),
                settings,
                `${name} ${text}`
            );
        }
    }

    throwsProblem(
        () => writeText(zeros(), fields.softwareVersion, '1'),
        'readOnly'
    );
    throwsProblem(() => writeText(zeros(), fields.polePairs, ''), 'notANumber');
    throwsProblem(() => writeText(zeros(), fields.polePairs, '256'), 'tooHigh');
});
