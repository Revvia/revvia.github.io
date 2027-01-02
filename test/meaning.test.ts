import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
    activeFlags,
    isAboutWiring,
    knownFaultBits,
} from '../src/controller/faults';
import { enUS } from '../src/lang/en-us';
import { firmwares } from '../docs/src/data/firmwares';
import { FieldName, fieldNames, fields } from '../src/fields';
import { nothingIn, portFunctionNames } from '../src/controller/port-functions';
import { showFaults, showFlags } from '../src/controller/show';
import { showPorts } from '../src/controller/show-fields';
import { ShowKind } from '../src/controller/protocol';
import { text, zeros } from './helpers';
import { toSample } from '../src/controller/history';
import { fieldOptions, writeField } from '../src/controller/field-values';

// What the numbers of a controller mean. These tables were written by hand from
// https://revvia.github.io/docs/en/protocol/ and its "Fault Codes.xlsx".
// Never fill them from the output of the code: a wrong text makes somebody
// store a wrong value.

const ON_OFF = { 0: 'Off', 1: 'On' };

const OPTIONS: Partial<Record<FieldName, Record<number, string>>> = {
    brand: {
        0: 'Common',
        1: 'Lvyuan',
        2: 'Lima',
        3: 'Lvjia',
        4: 'Lvjia-1',
        5: 'Guangyang',
    },
    model: {
        5: 'EM-30S',
        10: 'EM-50S',
        20: 'EM-100S',
        30: 'EM-150S',
        40: 'EM-200S',
    },
    voltage: {
        0: '48 V',
        1: '60 V',
        2: '72 V',
        3: '84 V',
        4: '96 V',
        5: '108 V',
    },

    // "Bit 02, 04, 08: Default gear. 02 = high, 04 = mid, 08 = low." The number
    // starts at bit 02, so these are half of that.
    defaultGear: { 1: 'High', 2: 'Mid', 4: 'Low' },
    // "00 = surface, 10 = v-type", and "choose the surface-mount" and "tick
    // V-type" in the debugging manual
    motorVType: { 0: 'Surface-mount', 1: 'V-type' },
    // "00 = button, 20 = switch", and "3 position switch" in the programming
    // manual
    gearChangingSwitch: { 0: 'Push button', 1: 'Three-position switch' },
    // "00 = forward, 80 = reverse"
    motorRotationReversed: { 0: 'Forward', 1: 'Reverse' },
    // "00 = hall speedometer, 04 = one-LIN", and "One-line communication or Hall
    // signal" in the debugging manual
    speedometerOutputOneLin: { 0: 'Hall signal', 1: 'One-wire (One-Lin)' },
    // "00 = low, 20 = high", and "low voltage as default" in the debugging
    // manual
    doubleVoltageDetectHigh: { 0: 'Lower voltage', 1: 'Higher voltage' },

    // "Turning on the bit turns on the feature."
    cruiseControl: ON_OFF,
    doubleVoltageDetection: ON_OFF,
    exchangeHallYellowBlue: ON_OFF,
    exchangePhaseBlueGreen: ON_OFF,
    hillDescentControlHDC: ON_OFF,
    hillHoldControlHHC: ON_OFF,
    lowBrake: ON_OFF,
    movingVehicleBooster: ON_OFF,
    secureBoot: ON_OFF,
    softStart: ON_OFF,
    speedLimiter: ON_OFF,
    sportModeTimeLimit: ON_OFF,
};

const GEARS = ['Low', 'Mid', 'High', 'Sport'];

const STATUS = [
    'Idle',
    'Init',
    'Start',
    'Run',
    'Stop',
    'Brake',
    'Wait',
    'Fault',
];

const FLAGS = {
    0x04: 'Reverse',
    0x08: 'Park',
    0x10: 'Brake',
    0x20: 'Anti-theft lock',
    0x40: 'Side stand',
    0x80: 'Regen',
};

const FAULTS: Record<number, string> = {
    0x01: 'Brake is on',
    0x02: 'Overcurrent (hardware)',
    0x04: 'Undervoltage',
    0x08: 'Motor Hall sensor error',
    0x10: 'Overvoltage',
    0x20: 'Controller error',
    0x40: 'Motor blocked',
    0x80: 'Throttle error',
    0x0100: 'Runaway',
    // The original software calls it a failure. After a write, it may only mean
    // that a restart is needed, see /docs/en/revvia/writing/.
    0x0200: 'Writing to memory: normal after a write until a restart',
    // The sheet says out of control. All firmware that was read sets it when the
    // motor turns faster than a fixed limit.
    0x0800: 'Motor too fast',
    // The manual says controller for the first and motor for the second. In firmware
    // 30 and 94, it is the other way round.
    0x1000: 'Motor too hot',
    0x2000: 'Overcurrent (software)',
    0x4000: 'Throttle failure',
    0x8000: 'Current sensor error 1',
    0x010000: 'Current sensor error 2',
    0x020000: 'Brake failure',
    // The manual calls it a Hall sensor selection error. In firmware 30 and 94, it
    // is about the voltage before and after the main relay.
    0x040000: 'Main relay closed too early or stuck',
    0x080000: 'Driver failure',
    0x100000: 'MOSFET high side short circuit',
    0x200000: 'Phase wire not connected',
    0x400000: 'Phase wire short circuit',
    0x800000: 'Controller chip failure',
    0x01000000: 'Pre-charge failure',
    0x08000000: 'Controller too hot',
    0x80000000: 'State of charge is 0',
};

// The number in the controller, the name in the original software, and what the
// app shows. The sheet writes 37 as Ext_Temp_KTY83_122 and 42 as
// 180_change_motor_direct. Names that nobody described are translated literally.
const PORT_FUNCTIONS: [number, string, string][] = [
    [0x00, 'empty_func', 'Not used'],
    [0x01, 'low_speed_switch', 'Low speed switch'],
    [0x02, 'low_speed_indication', 'Low gear light'],
    [0x03, 'mid_speed_indication', 'Mid gear light'],
    [0x04, 'high_speed_indication', 'High gear light'],
    [0x05, 'high_speed_switch', 'High speed switch'],
    [0x06, 'egear_button', 'Gear button'],
    [0x07, 'stealavoid', 'Anti-theft'],
    [0x08, 'lamehome', 'Limp home'],
    [0x09, 'reverse_set', 'Reverse'],
    [0x0a, 'single_wire_communication', 'One-wire display'],
    [0x0b, 'side_sustain', 'Side stand'],
    [0x0c, 'hall_smulat_output', 'Hall speedometer output'],
    [0x0d, 'soft_start_select', 'Soft start'],
    [0x0e, 'cruise_button', 'Cruise control button'],
    [0x0f, 'high_brake', 'Brake, active high'],
    [0x10, 'park_input', 'Park'],
    [0x11, 'sport_input', 'Sport mode'],
    [0x12, 'undef_IO_option', 'Braking and throttle options'],
    [0x13, 'emergency_stop', 'Emergency stop (safe start in some versions)'],
    [0x14, 'LY_undef_IO_option', 'Unknown function'],
    // "self-learning / LY_e_gear", and "22:LY_e_gear" in the manual about it
    [0x15, 'LY_e_gear', 'Self-learning, the motor may turn'],
    [0x16, 'LY_single_wire_communication', 'Unknown function'],
    [0x17, 'speed_limit', 'Speed limiter'],
    [0x18, 'eabs_on_off', 'Electronic braking on or off'],
    [0x19, 'cruise_with_lamehome', 'Cruise control and limp home'],
    [0x1a, 'egear_with_lamehome', 'Gears and limp home'],
    [0x1b, 'low_brake', 'Brake, active low'],
    [0x1c, 'half_test_single_wire_communication', 'Unknown function'],
    [0x1d, 'park_with_lamehome', 'Park and limp home'],
    [0x1e, 'reverse_pressed_run', 'Reverse while pressed'],
    [0x1f, 'hill_down_disable', 'Hill descent off'],
    [0x20, 'voltage_select', 'Voltage selection'],
    [0x21, 'auto_cruise_enable', 'Automatic cruise control'],
    [0x22, 'DRN_switch_D_button', 'Drive button'],
    [0x23, 'DRN_switch_R_button', 'Reverse button'],
    [0x24, 'ebrake_ctl_deal', 'Electronic brake control'],
    [0x25, 'Ext_temp_KTY83_122', 'KTY83-122 motor temperature sensor'],
    [0x26, 'pre_charger', 'Pre-charge'],
    [0x27, 'main_relay_on_deal', 'Main relay'],
    [0x28, 'high_brake_plus_deal', 'Brake, active high (plus)'],
    [0x29, 'low_brake_plus_deal', 'Brake, active low (plus)'],
    [0x2a, 'change_motor_direct', 'Motor direction (+180° in some versions)'],
    [
        0x2b,
        'low_speed_switch_button',
        'Low speed switch, with high speed switch',
    ],
    [
        0x2c,
        '120_change_motor_direct',
        'Motor direction (120, or 120N in some versions)',
    ],
    [
        0x2d,
        '60_change_motor_direct',
        'Motor direction (60, or 120P in some versions)',
    ],
    [0x2e, 'two_egear', 'Two gears'],
    [0x2f, 'four_egear', 'Four gears'],
    [0x30, 'egear_two_current', 'Unknown function'],
    [0x31, 'footplate_enable', 'Throttle enable'],
    [0x32, 'coast_enable', 'Coasting enable'],
    [0x33, 'Ext_temperature_KTY84_150', 'KTY84-150 motor temperature sensor'],
    [
        0x34,
        'Ext_temperature_MF52_103_B3380',
        'MF52-103 (B3380) motor temperature sensor',
    ],
    [0x35, 'egear_add', 'Gear up'],
    [0x36, 'egear_sub', 'Gear down'],
    [0x37, 'park_with_auto_enter', 'Park, may enter or leave by itself'],
    [0x38, 'Lead_acid_Lithium_select', 'Lead-acid or lithium battery'],
    [0x39, 'park_hold_detect', 'Park hold detection'],
    [0x3a, 'cruise_with_reverse', 'Cruise control and reverse'],
    [0x3b, 'remove_speed_limit_with_58', 'Unknown function'],
    [0x3c, 'seat_switch_detect', 'Seat switch'],
    [0x3d, 'fan_ctrl', 'Fan'],
    [
        0x3e,
        'e_brake_ctl',
        'Magnetic brake (light or throttle in some versions)',
    ],
    [0x3f, 'footplate_through_CAN', 'Throttle through CAN'],
    [
        0x40,
        'park_R_cruise_lamehome',
        'Park, reverse, cruise control and limp home',
    ],
    [0x41, 'TCS_off', 'Traction control off'],
    [0x42, 'park_R_egear_lamehome', 'Park, reverse, gears and limp home'],
    [0x43, 'Key_power_InterLock', 'Key interlock'],
    [0x46, 'long_press_enter_Reverse', 'Reverse with a long press'],
    [0x47, 'LED_ERR_flash', 'Unknown function'],
    [0x48, 'Res_VOL_ctl_output', 'Unknown function'],
    [0x49, 'Pb_Li_switch', 'Unknown function'],
    [0x4a, 'Vol_switch', 'Unknown function'],
    [0x76, 'Limited_Slip_Differential', 'Limited slip for two controllers'],
    [0x77, 'accelerator_moden_select', 'Gentle throttle'],
    [0x78, 'H_CAN_ID', 'CAN ID H'],
    [0x79, 'G_CAN_ID', 'CAN ID G'],
    [0x7a, 'F_CAN_ID', 'CAN ID F'],
    [0x7b, 'E_CAN_ID', 'CAN ID E'],
    [0x7c, 'D_CAN_ID', 'CAN ID D'],
    [0x7d, 'C_CAN_ID', 'CAN ID C'],
    [0x7e, 'B_CAN_ID', 'CAN ID B'],
    [0x7f, 'A_CAN_ID', 'CAN ID A'],
];

// "Config Settings 5" and "Config Settings 6"
const PORTS = [
    'Pd0',
    'Jtck',
    'Swd',
    'Pa11',
    'Pb3',
    'Pd1',
    'Pa12',
    'Pc15',
    'Pa0',
    'Pb9',
    'Pb4',
    'Pa15',
    'Pb2',
    'Pc14',
    'Pb5',
    'Pd15',
] as const;

const sample = (changes: object) =>
    toSample(
        {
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
            ...changes,
        },
        0,
        1
    );

test('what can be chosen', () => {
    const functions = Object.fromEntries(
        PORT_FUNCTIONS.map(([id, _name, shown]) => [id, shown])
    );

    // The checkboxes, the mode and the function of every port
    for (const port of PORTS) {
        OPTIONS[`port${port}Sw`] = ON_OFF;
        OPTIONS[`port${port}Fud`] = { 0: 'F', 1: 'U', 2: 'D' };
        OPTIONS[`port${port}La`] = ON_OFF;
        // "Bit 80 if IO is checked". The documented example has it for the
        // one-wire display, which the controller sends to.
        OPTIONS[`port${port}Io`] = { 0: 'Input', 1: 'Output' };
        OPTIONS[`port${port}Program`] = functions;
    }

    // Everything that is chosen from a list, and nothing else
    assert.deepEqual(
        Object.keys(OPTIONS).sort(),
        fieldNames.filter((name) => fieldOptions(fields[name])).sort()
    );

    for (const [name, expected] of Object.entries(OPTIONS)) {
        const options = fieldOptions(fields[name as FieldName])!;
        assert.deepEqual(
            Object.fromEntries(
                Object.entries(options).map(([key, id]) => [key, text(id)])
            ),
            expected,
            name
        );
    }
});

test('the gear, status and flags of live data', () => {
    GEARS.forEach((name, gear) =>
        assert.equal(showFlags(sample({ gear }), text)[0], `Gear: ${name}`)
    );
    STATUS.forEach((name, status) =>
        assert.equal(showFlags(sample({ status }), text)[1], `Status: ${name}`)
    );
    assert.match(showFlags(sample({ status: 8 }), text)[1], /: 8$/);

    for (const [bit, name] of Object.entries(FLAGS)) {
        assert.deepEqual(
            activeFlags(+bit).map((id) => text(`flag.${id}`)),
            [name]
        );
    }

    assert.deepEqual(activeFlags(0x03), [], 'these are the gear');
});

test('the faults', () => {
    const bits = Object.keys(FAULTS).map((mask) => Math.log2(+mask));
    assert.deepEqual([...knownFaultBits], bits);

    for (const [mask, name] of Object.entries(FAULTS)) {
        assert.equal(text(`fault.${Math.log2(+mask)}`), name);
    }
});

test('advice about wires has a warning, and starts with turning it off', () => {
    for (const bit of knownFaultBits) {
        const help = enUS[`faultHelp.${bit}`];

        // What isn't advice about something to look at
        if (bit === 0) {
            continue;
        }

        const wiring = /\b(wires?|plugs?|relay|fuses?)\b/i.test(help);
        assert.equal(isAboutWiring(bit), wiring, `${bit}: ${help}`);
        const [fault] = showFaults(
            [{ active: true, bit, first: 0, last: 0 }],
            text
        );
        assert.equal(!!fault.warning, wiring);

        if (wiring) {
            assert.match(fault.warning, /high voltage/i);
            assert.match(help, /turn (the vehicle|it) off/i, `${bit}`);
        }
    }

    // It must not promise that anything is safe.
    const warning = text('safety.highVoltage');

    for (const part of [
        /^Danger, high voltage/,
        /48 to 96 V, more with a full battery/,
        /can kill, also when the vehicle is off/,
    ]) {
        assert.match(warning, part);
    }
});

// Port PD0 with a function, as it is shown
const shownPort = (id: number) => {
    const settings = writeField(zeros(), fields.portPd0Program, id);

    return showPorts(
        { current: settings, entries: {}, original: settings },
        ['Pd0'],
        text
    )[0].function;
};

const numbers = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_ignore, x) => from + x);

// Read in the programs of firmware 94 and 30: these end before they do something,
// or only store what nothing uses (36).
const NOTHING: Record<'both' | '30' | '94', number[]> = {
    both: [
        ...[2, 3, 4, 13, 19, 20, 22, 24, 28, 31, 32, 33, 36, 47, 48, 50, 52],
        ...[56, 57, 58, 59, 64, 65, 66, 67, 68, 69],
        ...numbers(71, 117),
    ],
    30: [21, 23, 60, 62, 63, 70, 118, 119],
    94: [42, 44, 45],
};

test('functions that do nothing say so', () => {
    for (const id of numbers(0, 127)) {
        const [where] =
            Object.entries(NOTHING).find(([, x]) => x.includes(id)) ?? [];
        assert.equal(nothingIn(id), where ?? null, `${id}`);
    }

    assert.equal(shownPort(19).note, 'Does nothing in firmware 94 and 30.');
    assert.equal(shownPort(42).note, 'Does nothing in firmware 94.');
    assert.equal(shownPort(21).note, 'Does nothing in firmware 30.');
    assert.equal(shownPort(9).note, '');
});

test('/docs/en/settings/ports/ has the same functions that do nothing', () => {
    const file = new URL(
        '../docs/src/content/docs/en/settings/ports.mdx',
        import.meta.url
    );
    const rows = readFileSync(file, 'utf8').matchAll(
        /^\| (94 and 30|Only 94|Only 30) +\| ([^|]*?)\.? *\|$/gm
    );
    const found = Object.fromEntries(
        [...rows].map(([, where, text]) => [
            where,
            // The page counts from 1. What is in brackets, or after it, is text.
            [
                ...text
                    .replace(/\(.*?\)|\..*/g, '')
                    .matchAll(/(\d+)(?: to (\d+))?/g),
            ]
                .flatMap(([, from, to]) => numbers(+from, +(to ?? from)))
                .map((x) => x - 1),
        ])
    );
    assert.deepEqual(found, {
        '94 and 30': NOTHING.both,
        'Only 30': NOTHING[30],
        'Only 94': NOTHING[94],
    });
});

test('/docs/en/firmware/versions/ has the same functions without effect', () => {
    for (const id of ['94', '30'] as const) {
        const { emptyPorts } = firmwares.find((x) => x.id === id)!.features;
        // The page counts from 1.
        const ids = [
            ...String(emptyPorts).matchAll(/(\d+)(?: to (\d+))?/g),
        ].flatMap(([, from, to]) => numbers(+from - 1, +(to ?? from) - 1));
        assert.deepEqual(
            ids,
            [...NOTHING.both, ...NOTHING[id]].sort((a, b) => a - b),
            id
        );
    }
});

test('some functions have an explanation of their own', () => {
    const general = enUS['portPartHelp.Program'];
    const reverse = /holding this button .* turns on reverse/;
    const options = /the motor brakes when the throttle is released/;
    const explained = new Map([
        [6, reverse],
        [26, reverse],
        [18, options],
        ...numbers(120, 127).map((x) => [x, options] as const),
        [
            30,
            /30 .* drives backward by itself .* 94, 260S, and some others, the throttle has no effect .* may also drive by itself/,
        ],
        [43, /low speed when only this is on/],
        [52, /does not protect the motor from heat/],
        [62, /comes on even while driving/],
        [70, /a short press ends it/],
        [118, /for two controllers/],
        [119, /act more gently/],
    ]);

    for (const [id, name] of PORT_FUNCTIONS) {
        const { help } = shownPort(id);
        const part = explained.get(id);

        if (part) {
            assert.ok(help.startsWith(`${general} `), name);
            assert.match(help, part, name);
        } else {
            assert.equal(help, general, name);
        }
    }
});

test('SW and LA are explained by a function that uses them otherwise', () => {
    for (const id of [1, 18, 127]) {
        const settings = writeField(zeros(), fields.portPd0Program, id);
        const [{ details }] = showPorts(
            { current: settings, entries: {}, original: settings },
            ['Pd0'],
            text
        );
        const own = enUS['portFunctionHelp.18'];
        assert.deepEqual(
            details.map((x) => x.help === own),
            id === 1 ? [false, false, false, false] : [false, true, true, false]
        );
    }
});

test('the functions of ports', () => {
    assert.equal(PORT_FUNCTIONS.length, 83);
    assert.deepEqual(
        portFunctionNames,
        Object.fromEntries(PORT_FUNCTIONS.map(([id, name]) => [id, name]))
    );

    for (const [id, name, shown] of PORT_FUNCTIONS) {
        const settings = writeField(zeros(), fields.portPd0Program, id);
        const port = showPorts(
            { current: settings, entries: {}, original: settings },
            ['Pd0'],
            text
        )[0];
        // The original software counts from 1, and Revvia shows its numbers.
        assert.equal(port.label, `${id + 1}: ${shown}`);
        assert.equal(
            port.function.original,
            `Original software: Page 5, ${id + 1}: ${name}`
        );
    }
});

test('the checkboxes and the mode of a port', () => {
    // The first byte of a port has bits for SW, U, D and LA. The highest bit of
    // the second one is IO.
    for (const [bytes, expected] of [
        [[0x00, 0x00], 'Input, variant F'],
        [[0x01, 0x00], 'Input, momentary (SW), variant F'],
        [[0x02, 0x00], 'Input, variant U'],
        [[0x04, 0x00], 'Input, variant D'],
        [[0x08, 0x00], 'Input, other active level (LA), variant F'],
        [[0x00, 0x80], 'Output (IO), variant F'],
    ] as const) {
        const settings = zeros();
        // PD0 is the first port on page 5.
        settings.splice(4 * 17, 2, ...bytes);
        const port = showPorts(
            { current: settings, entries: {}, original: settings },
            ['Pd0'],
            text
        )[0];
        assert.equal(port.options, expected);
    }
});
