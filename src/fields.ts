import {
    isUnknownFunction,
    portFunctionNames,
    PortId,
    portIds,
} from './controller/port-functions';

export interface FieldPosition {
    byte: number; // 0-based index for location of byte
    word?: boolean; // If true, the value is a 16-bit word (2 bytes)
    shift?: number; // Shift value's bits right, used with mask
    mask?: number; // Mask off bits after shifting
}

interface FieldBase extends FieldPosition {
    // Reported by the controller. It isn't a setting.
    readOnly?: boolean;
}

export interface NumberField extends FieldBase {
    type: 'number';
    signed?: boolean; // If true, the value is signed
    decimals?: number; // Number of decimal places, default is 0
    unit?: string; // Unit of measurement, e.g., 'V', 'A', '%'
    format?: FieldFormat; // How to show a value that isn't sent as is
    // Limits from a manual, or because it is a percentage or an angle. Without
    // these, no source has a limit. fieldRange() then has what can be stored.
    // EM_V3-40 itself doesn't check anything.
    min?: number;
    max?: number;
}

export interface OptionField extends FieldBase {
    type: 'boolean' | 'list';
    // Text for values, as IDs in the language file. Only these can be chosen.
    // Booleans are off and on when this is missing.
    options?: Record<number, string>;
}

export type FieldDef = NumberField | OptionField;

// Conversions of values that the controller keeps in another scale, the same as
// in EM_V3-40. Everything else uses the controller's number. show() can leave
// out a part of it: 3276 and 3300 are both "10" for boosterSpeed, and parse()
// returns 3276. So never store the text of a value that the user didn't change.
// writeText() takes care of that.
export const formats = {
    boosterSpeed: {
        decimals: 0,
        show: (raw: number) => String(Math.floor(raw / 327)),
        // EM_V3-40 also has 32768 for 100%. That is the highest bit, which may
        // be a sign, so this stays below it.
        parse: (shown: number) =>
            shown === 100 ? 0x7fff : Math.floor((shown * 0x8000) / 100),
    },
    throttle: {
        decimals: 2,
        show: (raw: number) =>
            ((Math.floor((raw * 550) / 255) + 2) / 100).toFixed(2),
        // Hundredths first, because 1.1 * 255 isn't exact.
        parse: (shown: number) =>
            Math.floor((Math.round(shown * 100) * 255) / 550),
    },
};

export type FieldFormat = keyof typeof formats;

// Fields are listed in the same order as the bytes returned from LDGET request
// through the serial protocol. The ports, bytes 68 - 100, are below.
const settings = {
    // Settings 1, byte indexes 0 - 16
    model: {
        byte: 0,
        type: 'list',
        options: {
            5: 'option.model.5',
            10: 'option.model.10',
            20: 'option.model.20',
            30: 'option.model.30',
            40: 'option.model.40',
        },
        readOnly: true,
    },
    voltage: {
        byte: 1,
        shift: 0,
        mask: 0x0f,
        type: 'list',
        options: {
            0: 'option.voltage.0',
            1: 'option.voltage.1',
            2: 'option.voltage.2',
            3: 'option.voltage.3',
            4: 'option.voltage.4',
            // Not in EM_V3-40. From a table in firmware 94.
            5: 'option.voltage.5',
        },
    },
    brand: {
        byte: 1,
        shift: 4,
        mask: 0x0f,
        type: 'list',
        options: {
            0: 'option.brand.0',
            1: 'option.brand.1',
            2: 'option.brand.2',
            3: 'option.brand.3',
            4: 'option.brand.4',
            5: 'option.brand.5',
        },
    },
    overvoltage: {
        byte: 2,
        word: true,
        decimals: 1,
        type: 'number',
        unit: 'V',
    },
    softUndervoltage: {
        byte: 4,
        word: true,
        decimals: 1,
        type: 'number',
        unit: 'V',
    },
    undervoltageVariation: { byte: 6, decimals: 1, type: 'number', unit: 'V' },
    busCurrentLimit: { byte: 7, word: true, type: 'number', unit: 'A' },
    phaseCurrentMax: { byte: 9, word: true, type: 'number' },
    underVoltage: {
        byte: 11,
        word: true,
        decimals: 1,
        type: 'number',
        unit: 'V',
    },
    voltageCalibration: { byte: 13, word: true, signed: true, type: 'number' },
    currentCalibration: { byte: 15, word: true, signed: true, type: 'number' },

    // Settings 2, byte indexes 17 - 33
    sportCurrentLimit: { byte: 17, word: true, type: 'number', unit: 'A' },
    maxRpmGear1: { byte: 19, type: 'number', unit: '%', max: 100 },
    maxRpmGear2: { byte: 20, type: 'number', unit: '%', max: 100 },
    maxRpmGear3: { byte: 21, type: 'number', unit: '%', max: 100 },
    fluxWeakening: { byte: 22, word: true, type: 'number', max: 5000 },
    motorKP: { byte: 24, word: true, type: 'number' },
    startPhaseCurrent: { byte: 26, word: true, type: 'number' },
    speedLimiter: { byte: 28, shift: 0, mask: 0x01, type: 'boolean' },
    defaultGear: {
        byte: 28,
        shift: 1,
        mask: 0x07,
        type: 'list',
        options: {
            1: 'option.gear.high',
            2: 'option.gear.mid',
            4: 'option.gear.low',
        },
    },
    motorVType: {
        byte: 28,
        shift: 4,
        mask: 0x01,
        type: 'boolean',
        options: { 0: 'option.motorSurface', 1: 'option.motorV' },
    },
    gearChangingSwitch: {
        byte: 28,
        shift: 5,
        mask: 0x01,
        type: 'boolean',
        options: { 0: 'option.gearButton', 1: 'option.gearSwitch' },
    },
    lowBrake: { byte: 28, shift: 6, mask: 0x01, type: 'boolean' },
    softStart: { byte: 28, shift: 7, mask: 0x01, type: 'boolean' },
    speedLimit: { byte: 29, type: 'number', unit: '%', max: 100 },
    // From the protocol page
    softStartGrade: { byte: 30, type: 'number', max: 16, min: 1 },
    sportModeDuration: { byte: 31, type: 'number', unit: 's' },
    sportModeRecoveryTime: { byte: 32, type: 'number', unit: 's' },
    fluxCompensation: { byte: 33, type: 'number' },

    // Settings 3, byte indexes 34 - 50
    hallShiftAngle: {
        byte: 34,
        word: true,
        type: 'number',
        signed: true,
        unit: '°',
        min: -180,
        max: 180,
    },
    motorHighTemp: { byte: 36, type: 'number', unit: '°C' },
    motorOverTemp: { byte: 37, type: 'number', unit: '°C' },
    motorMaxTemp: { byte: 38, type: 'number', unit: '°C' },
    controllerTempLimit: { byte: 39, word: true, type: 'number', unit: '°C' },
    damping: { byte: 41, word: true, type: 'number' },
    speedometerAdjustment: { byte: 43, word: true, type: 'number' },
    reverseSpeedMax: { byte: 45, type: 'number', unit: '%', max: 100 },
    // unknownBit1: { byte: 46, shift: 0, mask: 0x01, type: 'boolean' },
    // unknownBit2: { byte: 46, shift: 1, mask: 0x01, type: 'boolean' },
    // unknownBit3: { byte: 46, shift: 2, mask: 0x01, type: 'boolean' },
    hillHoldControlHHC: { byte: 46, shift: 3, mask: 0x01, type: 'boolean' },
    exchangePhaseBlueGreen: { byte: 46, shift: 4, mask: 0x01, type: 'boolean' },
    exchangeHallYellowBlue: { byte: 46, shift: 5, mask: 0x01, type: 'boolean' },
    sportModeTimeLimit: { byte: 46, shift: 6, mask: 0x01, type: 'boolean' },
    motorRotationReversed: {
        byte: 46,
        shift: 7,
        mask: 0x01,
        type: 'boolean',
        options: { 0: 'option.forward', 1: 'option.reverse' },
    },
    polePairs: { byte: 47, type: 'number' },
    regenerativeBrakingEBS: { byte: 48, type: 'number', unit: '%', max: 100 },
    softwareVersion: { byte: 49, type: 'number', decimals: 2, readOnly: true },
    hardwareVersion: { byte: 50, type: 'number', decimals: 2, readOnly: true },

    // Settings 4, byte indexes 51 - 67
    movingVehicleBooster: { byte: 51, mask: 0x01, type: 'boolean' },
    hillDescentControlHDC: { byte: 51, shift: 1, mask: 0x01, type: 'boolean' },
    speedometerOutputOneLin: {
        byte: 51,
        shift: 2,
        mask: 0x01,
        type: 'boolean',
        options: { 0: 'option.speedometerHall', 1: 'option.speedometerOneLin' },
    },
    cruiseControl: { byte: 51, shift: 3, mask: 0x01, type: 'boolean' },
    doubleVoltageDetection: { byte: 51, shift: 4, mask: 0x01, type: 'boolean' },
    doubleVoltageDetectHigh: {
        byte: 51,
        shift: 5,
        mask: 0x01,
        type: 'boolean',
        options: { 0: 'option.voltageLow', 1: 'option.voltageHigh' },
    },
    secureBoot: { byte: 51, shift: 6, mask: 0x01, type: 'boolean' },
    // unknown: { byte: 51, shift: 7, mask: 0x01, type: 'boolean' },
    movingVehicleBoosterSpeed: {
        byte: 52,
        word: true,
        type: 'number',
        unit: '%',
        format: 'boosterSpeed',
        max: 0x7fff,
    },
    movingVehicleBoosterTorque: { byte: 54, word: true, type: 'number' },
    hillDescentControlSpeed: {
        byte: 56,
        word: true,
        type: 'number',
        unit: 'rpm',
    },
    gear1AmpMax: { byte: 58, type: 'number', unit: '%', max: 100 },
    gear2AmpMax: { byte: 59, type: 'number', unit: '%', max: 100 },
    overModulation: { byte: 60, type: 'number', unit: '%', max: 20 },
    fluxWeakeningKI: {
        byte: 61,
        word: true,
        type: 'number',
        min: 100,
        max: 1200,
    },
    phaseLimitCurrent: { byte: 63, word: true, type: 'number' },
    phaseLimitTime: { byte: 65, word: true, type: 'number' },
    // unknown: { byte: 67, type: 'number' }, see write-layout.ts

    // Settings 5 and 6, byte indexes 68 - 101, are the ports, except two bytes.
    // The protocol page has this at byte 67, but that is only right for writing.
    weakFluxCalibration: { byte: 84, type: 'number' },
    // CAN bus: { byte: 101 }, see can-setting.ts

    // Settings 7, byte indexes 102 - 118
    throttleStart: { byte: 102, type: 'number', unit: 'V', format: 'throttle' },
    throttleEnd: { byte: 103, type: 'number', unit: 'V', format: 'throttle' },
    throttleLowProtect: {
        byte: 104,
        type: 'number',
        unit: 'V',
        format: 'throttle',
    },
    throttleHighProtect: {
        byte: 105,
        type: 'number',
        unit: 'V',
        format: 'throttle',
    },
    rateOfDecline: { byte: 106, type: 'number', min: 10, max: 200 },
    rateOfRise: { byte: 107, type: 'number', min: 10, max: 255 },
    startingTorque: { byte: 108, word: true, type: 'number' },
    torqueSmoothingFactor: { byte: 110, word: true, type: 'number', max: 350 },
    // unknown: { byte: 112, type: 'number' },
    // unknown: { byte: 113, type: 'number' },
    // unknown: { byte: 114, type: 'number' },
    // unknown: { byte: 115, type: 'number' },
    // unknown: { byte: 116, type: 'number' },
    // unknown: { byte: 117, type: 'number' },
    // unknown: { byte: 118, type: 'number' },
} satisfies Record<string, FieldDef>;

const portParts = {
    Sw: { offset: 0, mask: 0x01, type: 'boolean' },
    Fud: {
        offset: 0,
        shift: 1,
        mask: 0x03,
        type: 'list',
        // Bits of U and D. Neither is F. Both isn't known to happen.
        options: {
            0: 'option.portMode.F',
            1: 'option.portMode.U',
            2: 'option.portMode.D',
        },
    },
    La: { offset: 0, shift: 3, mask: 0x01, type: 'boolean' },
    // The next 4 bits are unknown.
    Program: {
        offset: 1,
        mask: 0x7f,
        type: 'list',
        options: Object.fromEntries(
            Object.keys(portFunctionNames).map((x) => [
                x,
                isUnknownFunction(+x) ? 'ports.unknown' : `portFunction.${x}`,
            ])
        ),
    },
    Io: {
        offset: 1,
        shift: 7,
        mask: 0x01,
        type: 'boolean',
        options: { 0: 'option.input', 1: 'option.output' },
    },
} as const;

type PortFieldName = `port${PortId}${keyof typeof portParts}`;

// Every port has 2 bytes. Bytes 84 and 101 are something else, see above.
const portFields = Object.fromEntries(
    portIds.flatMap((id, i) =>
        Object.entries(portParts).map(([part, { offset, ...field }]) => [
            `port${id}${part}`,
            { ...field, byte: 68 + 2 * i + (i < 8 ? 0 : 1) + offset },
        ])
    )
) as Record<PortFieldName, FieldDef>;

export type FieldName = keyof typeof settings | PortFieldName;

export const fields: Record<FieldName, FieldDef> = {
    ...settings,
    ...portFields,
};

export const fieldNames = Object.keys(fields) as FieldName[];

// The setting with the function of a port, for every setting of that port
export const portProgram = (name: FieldName): FieldName | null => {
    const [, port] = /^(port.+?)(?:Fud|Io|La|Program|Sw)$/.exec(name) ?? [];

    return port ? (`${port}Program` as FieldName) : null;
};

// The other settings of a port, when this is its function
export const portOptions = (name: FieldName): FieldName[] =>
    fieldNames.filter((x) => x !== name && portProgram(x) === name);
