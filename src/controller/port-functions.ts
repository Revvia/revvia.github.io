// In the order of the original software's page 5.
export const portIds = [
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

export type PortId = (typeof portIds)[number];

// The language file has "portFunction.<number>" for these, except for
// unknownFunctions. EM_V3-50 and the Dongwei versions add Chinese names to many
// of them. Where versions disagree, the text in the language file says so:
// - 19 is "LY safe start" in EM_V3-50, Dongwei, EMsport-SIA-1 and sport-9.
// - 42, 44 and 45 are the direction of the motor "+180°", "+120°" and "+60°" in
//   EM_V3-50 and Dongwei. The last two are "120N" and "120P" in EMsport-SIA-1
//   and sport-9.
// - 55 is "leave park automatically" in Chinese.
// - 62 is an error light in EM_V3-40, the throttle in EM_V3-49, and a brake in
//   EM_V3-50 and in firmware 94.
// - 70 is "15 km/h overspeed alarm" in Chinese in EM_V3-50. Firmware 94 does
//   what its English name says.
// The labels of 18, 43, 62, 70, 118 and 119 are what firmware 94 does.
export const portFunctionNames: Record<number, string> = {
    0: 'empty_func',
    1: 'low_speed_switch',
    2: 'low_speed_indication',
    3: 'mid_speed_indication',
    4: 'high_speed_indication',
    5: 'high_speed_switch',
    6: 'egear_button',
    7: 'stealavoid',
    8: 'lamehome',
    9: 'reverse_set',
    10: 'single_wire_communication',
    11: 'side_sustain',
    12: 'hall_smulat_output',
    13: 'soft_start_select',
    14: 'cruise_button',
    15: 'high_brake',
    16: 'park_input',
    17: 'sport_input',
    18: 'undef_IO_option',
    19: 'emergency_stop',
    20: 'LY_undef_IO_option',
    21: 'LY_e_gear',
    22: 'LY_single_wire_communication',
    23: 'speed_limit',
    24: 'eabs_on_off',
    25: 'cruise_with_lamehome',
    26: 'egear_with_lamehome',
    27: 'low_brake',
    28: 'half_test_single_wire_communication',
    29: 'park_with_lamehome',
    30: 'reverse_pressed_run',
    31: 'hill_down_disable',
    32: 'voltage_select',
    33: 'auto_cruise_enable',
    34: 'DRN_switch_D_button',
    35: 'DRN_switch_R_button',
    36: 'ebrake_ctl_deal',
    37: 'Ext_temp_KTY83_122',
    38: 'pre_charger',
    39: 'main_relay_on_deal',
    40: 'high_brake_plus_deal',
    41: 'low_brake_plus_deal',
    42: 'change_motor_direct',
    43: 'low_speed_switch_button',
    44: '120_change_motor_direct',
    45: '60_change_motor_direct',
    46: 'two_egear',
    47: 'four_egear',
    48: 'egear_two_current',
    49: 'footplate_enable',
    50: 'coast_enable',
    51: 'Ext_temperature_KTY84_150',
    52: 'Ext_temperature_MF52_103_B3380',
    53: 'egear_add',
    54: 'egear_sub',
    55: 'park_with_auto_enter',
    56: 'Lead_acid_Lithium_select',
    57: 'park_hold_detect',
    58: 'cruise_with_reverse',
    59: 'remove_speed_limit_with_58',
    60: 'seat_switch_detect',
    61: 'fan_ctrl',
    // Newer software only. EM_V3-40 has LED_ERR_flash as 62 and then nothing.
    62: 'e_brake_ctl',
    63: 'footplate_through_CAN',
    64: 'park_R_cruise_lamehome',
    65: 'TCS_off',
    66: 'park_R_egear_lamehome',
    67: 'Key_power_InterLock',
    70: 'long_press_enter_Reverse',
    71: 'LED_ERR_flash',
    72: 'Res_VOL_ctl_output',
    73: 'Pb_Li_switch',
    74: 'Vol_switch',
    118: 'Limited_Slip_Differential',
    119: 'accelerator_moden_select',
    120: 'H_CAN_ID',
    121: 'G_CAN_ID',
    122: 'F_CAN_ID',
    123: 'E_CAN_ID',
    124: 'D_CAN_ID',
    125: 'C_CAN_ID',
    126: 'B_CAN_ID',
    127: 'A_CAN_ID',
};

// Nobody knows what these are for, so they are all "ports.unknown" in the
// language file. The programs of firmware 94 and 30 do nothing with them.
const unknownFunctions = [20, 22, 28, 48, 59, 71, 72, 73, 74];

export const isUnknownFunction = (number: number) =>
    !portFunctionNames[number] || unknownFunctions.includes(number);

// The original software counts from 1, and people tell each other its numbers.
export const shownFunctionNumber = (number: number) => number + 1;

const range = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_ignore, index) => from + index);

// What the programs of firmware 94 and 30 don't do anything with. Read in the
// programs, where these functions end before they do something. Only 36 stores
// something, but nothing uses that.
const NOTHING_IN_BOTH = [
    ...[2, 3, 4, 13, 19, 20, 22, 24, 28, 31, 32, 33, 36, 47, 48, 50, 52],
    ...range(56, 59),
    ...range(64, 69),
    ...range(71, 117),
];
const NOTHING_IN_94 = [42, 44, 45];
const NOTHING_IN_30 = [21, 23, 60, 62, 63, 70, 118, 119];

// The firmware versions that do nothing with a function. The language file has
// "ports.nothing.<this>". "Not used" has none, because that says it already.
export const nothingIn = (number: number) =>
    NOTHING_IN_BOTH.includes(number)
        ? 'both'
        : NOTHING_IN_94.includes(number)
          ? '94'
          : NOTHING_IN_30.includes(number)
            ? '30'
            : null;

// The options of a port with 18 mean something else, and its text says what.
export const DRIVING_OPTIONS = 18;
// The language file has "portFunctionHelp.<number>" for these.
export const explainedFunctions = [
    6,
    DRIVING_OPTIONS,
    30,
    43,
    52,
    62,
    70,
    118,
    119,
] as const;
// Firmware 94 and 30 do the same with these as with another one.
const SAME_AS: Record<number, number> = {
    26: 6,
    ...Object.fromEntries(range(120, 127).map((x) => [x, DRIVING_OPTIONS])),
};

// The one of explainedFunctions that explains this function
export const explainedBy = (number: number) => {
    const same = SAME_AS[number] ?? number;

    return explainedFunctions.find((x) => x === same);
};
