import { FieldName, fields } from '../fields';
import { PortId } from './port-functions';
import { readField, Settings } from './field-values';

// Changes that can hurt somebody, break something, or make the controller
// unreachable. The user has to confirm these. Everything here is compared with
// the settings that were read, so going back to those is never a risk.
//
// Keep this list short. People stop reading questions that come too often.

// The language file has "risk.<id>" with what can happen.
export type RiskId =
    // From the protocol page
    | 'canId'
    // From the manuals of the controller
    | 'batteryCurrent'
    | 'fluxWeakening'
    | 'overvoltage'
    | 'phaseCurrent'
    | 'undervoltage'
    // Reasoned from what the setting does. No source describes these.
    | 'brakeSwitch'
    | 'motorMatch'
    | 'powerPort'
    | 'safetyPort'
    | 'temperature'
    | 'throttleProtect'
    | 'throttleStart';

type Direction = 'any' | 'higher' | 'lower';

const RISKS: Partial<Record<FieldName, [RiskId, Direction]>> = {
    // "Setting the bus bar current too high, causing the ECU burn MOS"
    busCurrentLimit: ['batteryCurrent', 'higher'],
    sportCurrentLimit: ['batteryCurrent', 'higher'],
    // "can only be adjusted downwards". The other two are the limit after a
    // while, and how long that takes.
    phaseCurrentMax: ['phaseCurrent', 'higher'],
    phaseLimitCurrent: ['phaseCurrent', 'higher'],
    phaseLimitTime: ['phaseCurrent', 'higher'],
    // "demagnetization of the motor and controller MOS burning"
    fluxWeakening: ['fluxWeakening', 'higher'],
    // "must be set according to the battery spec to avoid the hazard"
    overvoltage: ['overvoltage', 'higher'],
    // "resulting in lithium battery protection and MOS burning"
    underVoltage: ['undervoltage', 'lower'],

    exchangeHallYellowBlue: ['motorMatch', 'any'],
    exchangePhaseBlueGreen: ['motorMatch', 'any'],
    hallShiftAngle: ['motorMatch', 'any'],
    motorRotationReversed: ['motorMatch', 'any'],
    lowBrake: ['brakeSwitch', 'any'],
    throttleStart: ['throttleStart', 'lower'],
    throttleLowProtect: ['throttleProtect', 'lower'],
    throttleHighProtect: ['throttleProtect', 'higher'],
    controllerTempLimit: ['temperature', 'higher'],
    motorHighTemp: ['temperature', 'higher'],
    motorMaxTemp: ['temperature', 'higher'],
    motorOverTemp: ['temperature', 'higher'],
};

// Functions of ports, see port-functions.ts. CAN IDs are 120 and up.
const FIRST_CAN_ID = 120;
// The side stand, the emergency stop, and brakes
const SAFETY = [11, 15, 19, 27, 40, 41];
// Pre-charge and the main relay
const POWER = [38, 39];

const portRisk = (
    from: Settings,
    to: Settings,
    name: FieldName
): RiskId | null => {
    const id = /^port(.*)(?:Fud|Io|La|Program|Sw)$/.exec(name)![1] as PortId;
    const program = fields[`port${id}Program`];
    const before = readField(from, program);
    const after = readField(to, program);

    // The other settings of a port don't select an ID.
    if (name.endsWith('Program') && Math.max(before, after) >= FIRST_CAN_ID) {
        return 'canId';
    }

    // Another port can get such a function without harm. Losing it, or
    // another signal for it, is what matters.
    if (SAFETY.includes(before)) {
        return 'safetyPort';
    }

    return POWER.includes(before) || POWER.includes(after) ? 'powerPort' : null;
};

export const changeRisk = (
    from: Settings,
    to: Settings,
    name: FieldName
): RiskId | null => {
    const before = readField(from, fields[name]);
    const after = readField(to, fields[name]);

    if (before === after) {
        return null;
    }

    if (name.startsWith('port')) {
        return portRisk(from, to, name);
    }

    const [risk, direction] = RISKS[name] ?? [null, 'any'];
    const isRisky =
        direction === 'any' || (direction === 'higher') === after > before;

    return isRisky ? risk : null;
};
