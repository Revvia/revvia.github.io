import { FieldName, fields } from '../fields';
import { isLocked } from './write-order';
import { PortId } from './port-functions';
import { readField, Settings } from './field-values';

// Changes that can hurt somebody, break something, or make the controller
// unreachable. The user has to confirm these. Everything here is compared with
// the settings that were read, so going back to those is never a risk.
//
// Keep this list short, and only ask in the direction that is dangerous. People
// stop reading questions that come too often. The rest belongs in the help.

// The language file has "risk.<id>" with what can happen.
export type RiskId =
    // From the protocol page, which says that this is likely and not confirmed
    | 'canId'
    // From the manuals of the controller
    | 'batteryCurrent'
    | 'fluxWeakening'
    | 'overvoltage'
    | 'phaseCurrent'
    | 'regeneration'
    | 'reverseSpeed'
    | 'selfLearning'
    | 'startPhaseCurrent'
    | 'temperaturePort'
    | 'undervoltage'
    // The manuals describe the setting, or say to leave it alone. What can
    // happen is reasoned from that.
    | 'brakeSwitch'
    | 'calibration'
    | 'secureBoot'
    | 'throttleEnd'
    | 'weakFlux'
    // From the firmware. For the speed limits, most people who tried it agree.
    | 'limpHomePort'
    | 'phaseTime'
    | 'reversePort'
    | 'speedLimitsOff'
    // Reasoned from what the setting does, or from the name of the function
    | 'directionPort'
    | 'interlockPort'
    | 'motorMatch'
    | 'outputPort'
    | 'powerPort'
    | 'safetyPort'
    | 'temperature'
    | 'throttlePort'
    | 'throttleProtect'
    | 'throttleStart'
    // Only in the explanations, see EXPLAINED
    | 'brand'
    | 'currentTimeOff'
    | 'hillDescent'
    | 'hillHold'
    | 'rateOfDecline'
    | 'startingTorque';

type Direction = 'any' | 'higher' | 'lower';

// The last one is for values that are only dangerous beyond another one: above it,
// or below it when the direction is "lower".
type Risk = [RiskId, Direction, ((to: Settings) => number)?];

const RISKS: Partial<Record<FieldName, Risk>> = {
    // "Setting the bus bar current too high, causing the ECU burn MOS"
    busCurrentLimit: ['batteryCurrent', 'higher'],
    sportCurrentLimit: ['batteryCurrent', 'higher'],
    // "can only be adjusted downwards". The other two are the limit after a
    // while, and how long that takes.
    phaseCurrentMax: ['phaseCurrent', 'higher'],
    phaseLimitCurrent: ['phaseCurrent', 'higher'],
    // In firmware 94, 0 skips the protection, see amount().
    phaseLimitTime: ['phaseTime', 'higher'],
    // "Starting phase current ≤ controller maximum phase current value setting"
    startPhaseCurrent: [
        'startPhaseCurrent',
        'higher',
        (to) => readField(to, fields.phaseCurrentMax),
    ],
    // "demagnetization of the motor and controller MOS burning"
    fluxWeakening: ['fluxWeakening', 'higher'],
    // "must be set according to the battery spec to avoid the hazard"
    overvoltage: ['overvoltage', 'higher'],
    // "resulting in lithium battery protection and MOS burning"
    underVoltage: ['undervoltage', 'lower'],
    // About energy recovery: "BMS protection results in burning MOS"
    regenerativeBrakingEBS: ['regeneration', 'higher'],
    // "Do not exceed 30% (accidents)"
    reverseSpeedMax: ['reverseSpeed', 'higher', () => 30],

    // "No need to change"
    currentCalibration: ['calibration', 'any'],
    voltageCalibration: ['calibration', 'any'],
    // The original software only has it on the panel for debugging.
    weakFluxCalibration: ['weakFlux', 'any'],
    // In firmware 30 and 94, everything that limits the speed is skipped without
    // it. It is dangerous whatever was there before.
    hillDescentControlHDC: ['speedLimitsOff', 'lower', () => 1],
    // "brake signal high and low brake, high brake as default, check low brake".
    // Other software calls it noise reduction, see windows-software of
    // Metacyclopedia.
    lowBrake: ['brakeSwitch', 'any'],
    // "Safety Switch Function"
    secureBoot: ['secureBoot', 'lower'],
    // "When throttle voltage reaches this value, the controller will be at full
    // output"
    throttleEnd: ['throttleEnd', 'lower'],

    exchangeHallYellowBlue: ['motorMatch', 'any'],
    exchangePhaseBlueGreen: ['motorMatch', 'any'],
    hallShiftAngle: ['motorMatch', 'any'],
    motorRotationReversed: ['motorMatch', 'any'],
    throttleStart: ['throttleStart', 'lower'],
    throttleLowProtect: ['throttleProtect', 'lower'],
    throttleHighProtect: ['throttleProtect', 'higher'],
    controllerTempLimit: ['temperature', 'higher'],
    motorHighTemp: ['temperature', 'higher'],
    motorMaxTemp: ['temperature', 'higher'],
    motorOverTemp: ['temperature', 'higher'],
};

// What the explanation of a setting warns about, when that isn't the same as what
// changing it asks. Settings without anything have no warning triangle, because it
// only helps when few settings have it.
const EXPLAINED: Partial<Record<FieldName, [RiskId, Direction][]>> = {
    // From all firmware that could be read. Writing 15 has questions of its own.
    brand: [['brand', 'any']],
    hillDescentControlHDC: [
        ['speedLimitsOff', 'lower'],
        // "the motor shaft can become loose", from a manual, about hub motors
        ['hillDescent', 'higher'],
    ],
    // From the help in EM_V3-50: it stops holding when the controller is too hot.
    hillHoldControlHHC: [['hillHold', 'higher']],
    // Higher is longer, and 0 is without end.
    phaseLimitTime: [['phaseTime', 'any']],
    // From what the setting does
    rateOfDecline: [['rateOfDecline', 'lower']],
    // From firmware 94: busCurrentLimit is only used with it.
    sportModeTimeLimit: [['currentTimeOff', 'lower']],
    // From Metacyclopedia: the vehicle "might drive away when powered on"
    startingTorque: [['startingTorque', 'higher']],
    // These two still ask. The stop at the second temperature protects the motor
    // from the first one. No source says that the last one can damage something.
    motorHighTemp: [],
    weakFluxCalibration: [],
};

// Functions of ports, see port-functions.ts. This is about a port that gets the
// function, that loses it, or both. A port that has it also "loses" it when
// another signal is needed for it.
export const SELF_LEARNING = 21;
// 62 is the throttle in EM_V3-49, but an error light in EM_V3-40 and a brake in
// EM_V3-50 and firmware 94. 63 is the throttle in EM_V3-50.
const REMOTE_THROTTLES = [62, 63];
const PORT_RISKS: [RiskId, 'any' | 'gets' | 'loses', number[]][] = [
    // "The motor starts self-learning by rotating", from the manual about
    // self-learning. It shows this function as "22:LY_e_gear".
    ['selfLearning', 'gets', [SELF_LEARNING]],
    // In most firmware that was read, it drives without the throttle, like limp home.
    ['reversePort', 'gets', [30]],
    // Every function with limp home. Most need a throttle or brake fault first, but
    // one user's controller drove without one.
    ['limpHomePort', 'gets', [8, 25, 26, 29, 64, 66]],
    // "Temperature control port cannot be changed"
    ['temperaturePort', 'loses', [37, 51, 52]],
    // The side stand, the emergency stop, and brakes. With the wrong level, a
    // brake can be on all the time, or come on while driving.
    ['safetyPort', 'any', [11, 15, 19, 27, 40, 41, 62]],
    // Pre-charge and the main relay
    ['powerPort', 'any', [38, 39]],
    // Like motorRotationReversed and hallShiftAngle, but with a switch
    ['directionPort', 'any', [42, 44, 45]],
    // The throttle through CAN bus
    ['throttlePort', 'gets', REMOTE_THROTTLES],
    // Park, throttle enable, the seat switch, and the key interlock
    ['interlockPort', 'loses', [16, 29, 49, 55, 57, 60, 64, 66, 67]],
];
// CAN IDs are 120 and up. The last one is the usual one.
const FIRST_CAN_ID = 120;
export const USUAL_CAN_ID = 127;

const portRisks = (from: Settings, to: Settings, name: FieldName): RiskId[] => {
    const [, id, part] = /^port(.*)(Fud|Io|La|Program|Sw)$/.exec(name)!;
    const program = fields[`port${id as PortId}Program`];
    const before = readField(from, program);
    const after = readField(to, program);
    const risks = PORT_RISKS.filter(
        ([, when, functions]) =>
            (when !== 'gets' && functions.includes(before)) ||
            (when !== 'loses' && functions.includes(after))
    ).map(([risk]) => risk);

    // The other settings of a port don't select an ID. Going back to the usual one is a
    // repair.
    if (part === 'Program' && after >= FIRST_CAN_ID && after !== USUAL_CAN_ID) {
        risks.push('canId');
    }

    if (part === 'Io' && readField(to, fields[name])) {
        risks.push('outputPort');
    }

    return risks;
};

// 0 is no limit for the time.
const amount = (settings: Settings, name: FieldName) => {
    const value = readField(settings, fields[name]);

    return name === 'phaseLimitTime' && value === 0 ? Infinity : value;
};

// What is dangerous whatever was there before. That needs an answer of its own,
// also when nobody knows what was there.
export const limitRisks = (to: Settings, name: FieldName): RiskId[] => {
    const [risk, direction, limit] = RISKS[name] ?? [];

    if (risk && limit) {
        const beyond = amount(to, name) - limit(to);

        return (direction === 'lower' ? -beyond : beyond) > 0 ? [risk] : [];
    }

    return name.endsWith('Program') &&
        REMOTE_THROTTLES.includes(readField(to, fields[name]))
        ? ['throttlePort']
        : [];
};

// Everything that could be dangerous about a value, because nobody knows what was
// there before
export const unknownRisks = (to: Settings, name: FieldName): RiskId[] => {
    if (name.startsWith('port')) {
        return portRisks(to, to, name).filter(
            // One that a port loses isn't in the settings.
            (x) => x !== 'temperaturePort' && x !== 'interlockPort'
        );
    }

    const [risk, , limit] = RISKS[name] ?? [];

    return risk && (!limit || limitRisks(to, name).length) ? [risk] : [];
};

// More than one only for ports, such as a brake that becomes a CAN ID
export const changeRisks = (
    from: Settings,
    to: Settings,
    name: FieldName
): RiskId[] => {
    const before = amount(from, name);
    const after = amount(to, name);

    if (before === after) {
        return [];
    }

    if (name.startsWith('port')) {
        return portRisks(from, to, name);
    }

    // The other way to get a starting current that is above the limit
    if (
        name === 'phaseCurrentMax' &&
        after < before &&
        after < readField(to, fields.startPhaseCurrent)
    ) {
        return ['startPhaseCurrent'];
    }

    const [risk, direction, limit] = RISKS[name] ?? [];

    if (!risk || (limit && !limitRisks(to, name).length)) {
        return [];
    }

    return direction === 'any' || (direction === 'higher') === after > before
        ? [risk]
        : [];
};

// The language file has "careful.<when>" as the title of a warning.
export type CarefulWhen = 'any' | 'higher' | 'lower' | 'off' | 'on';

export interface StandingRisk {
    risk: RiskId;
    when: CarefulWhen;
}

const carefulWhen = (name: FieldName, direction: Direction): CarefulWhen => {
    if (direction === 'any' || fields[name].type === 'number') {
        return direction;
    }

    return direction === 'higher' ? 'on' : 'off';
};

// These can also come from the wrong active level. The other settings of a port
// don't repeat what its function warns about.
const LEVEL_RISKS: RiskId[] = [
    'directionPort',
    'interlockPort',
    'limpHomePort',
    'powerPort',
    'reversePort',
    'safetyPort',
];

// What the explanation of a setting always warns about, without a change. For a
// port, this is about the function that it has now.
export const standingRisks = (
    settings: Settings,
    name: FieldName
): StandingRisk[] => {
    if (name.startsWith('port')) {
        const risks = portRisks(settings, settings, name).filter(
            (x) =>
                name.endsWith('Program') ||
                (name.endsWith('La') && LEVEL_RISKS.includes(x))
        );

        return risks.map((risk) => ({ risk, when: 'any' }));
    }

    // Everything else is harmless, and nobody can choose it.
    if (name === 'brand' && !isLocked(settings)) {
        return [];
    }

    const [risk, direction] = RISKS[name] ?? [];
    const explained =
        EXPLAINED[name] ?? (risk && direction ? [[risk, direction]] : []);

    return (explained as [RiskId, Direction][]).map(([id, x]) => ({
        risk: id,
        when: carefulWhen(name, x),
    }));
};
