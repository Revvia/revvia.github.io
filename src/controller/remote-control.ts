// Decides everything about remote control: the messages, the limits, and when to
// stop. It has no connection, no timers and no page. The caller gives it the time
// in ms, what the controller answered and which button is held, and sends what
// tick() returns.
//
// What the controller does, and where that is known from, is in
// /docs/en/revvia/remote-control/.

import { activeFlags, alarmBits } from './faults';
import { isSettings, Settings } from './field-values';
import { isLowFarFromStart, isStartFarFromEnd } from './throttle-calibration';
import {
    isReadRequest,
    LiveData,
    ShowKind,
    showPayload,
    toHex,
} from './protocol';
import { Problem } from './problem';
import type { RemoteValues } from './votol-can';

export type Direction = 'forward' | 'reverse';

export interface RemoteLimits {
    // Of the battery, in A, in both directions
    current: number;
    rpm: number;
    // Percent of the way from the start voltage to the full throttle voltage
    throttle: number;
}

// What the user can choose, for both directions. Without load, a vehicle did 290
// rpm with 10 %, 1320 rpm with 47 %, and reached 21 A and 706 rpm while it sped up
// to 25 %. Its controller holds reverse back: 77 rpm and 1.6 A with 10 %. So these are
// far above that.
export const REMOTE_LEVELS: readonly RemoteLimits[] = [
    { current: 10, rpm: 350, throttle: 5 },
    { current: 15, rpm: 700, throttle: 10 },
    { current: 30, rpm: 1400, throttle: 20 },
    { current: 45, rpm: 2000, throttle: 30 },
];
// From nothing to the chosen throttle
export const RISE_TIME = 5000;
// Without a button. Then the user may have forgotten it.
export const MAX_IDLE = 60_000;
// The controller ends remote control 460 to 510 ms after the last request. So one can
// get lost: with the 20 ms of the timer, twice this is 440 ms. The original software
// has 250 ms, and in one recording 140 ms.
export const INTERVAL = 200;
// Between two messages when something can't wait. With 50 ms, the blue adapter can
// drop a part of a message. With 100 ms, all were complete.
export const MIN_GAP = 100;
// Two answers in a row
export const LOST_ANSWER = 700;
// Between two calls of tick(). Longer means that the browser was busy or asleep.
export const MAX_PAUSE = 400;
// Between two messages while in control. After more, the controller may have ended
// it, and the next one would begin it again.
export const MAX_GAP = 420;
// After a pause like this while it stops, nothing is sent any more. The vehicle may
// be in use, or be another one.
export const MAX_STOP_PAUSE = 2000;
// The controller raises fault 7 when it gets into remote control, and it is over
// after 0.5 to 0.8 s.
export const TAKE_TIME = 1000;
export const MAX_TAKE_TIME = 2000;
// How often the normal request is sent at the end
export const LOCAL_COUNT = 5;
export const COAST_TIME = 20_000;
const STANDING_RPM = 2;
export const STANDING_COUNT = 3;

const REMOTE = 0x55;
const REVERSE = 0x40;
// Bytes of SHOW, without the envelope
const MODE_BYTE = 10;
const THROTTLE_BYTE = 11;
const BITS_BYTE = 13;
// The controller multiplies the bytes of the settings by this. The throttle in the
// request replaces the measured value, so it has the same unit.
const UNIT = 0x80;
const THROTTLE_FAULT = 7;
const STATUS_FAULT = 7;
const STATUS_IDLE = 0;

const START = 102;
const END = 103;
const LOW = 104;
const HIGH = 105;
const word = (settings: Settings, at: number) =>
    settings[at] * 0x100 + settings[at + 1];

export type RemoteReasonId =
    | 'answer'
    | 'battery'
    | 'brake'
    | 'calibration'
    | 'current'
    | 'fault'
    | 'hidden'
    | 'idle'
    | 'left'
    | 'lost'
    | 'moving'
    | 'notTaken'
    | 'otherButton'
    | 'paused'
    | 'speed'
    | 'throttle'
    | 'unread';

// Why it doesn't begin, or why it stopped. The language file has
// "remote.reason.<id>".
export interface RemoteReason {
    // For "fault"
    faults?: readonly number[];
    id: RemoteReasonId;
    values?: Record<string, number>;
}

// Why these settings can't be used, or null
export const settingsProblem = (settings: Settings): RemoteReason | null => {
    if (!isSettings(settings)) {
        return { id: 'unread' };
    }

    const [low, start, end, high] = [LOW, START, END, HIGH].map(
        (x) => settings[x]
    );

    // There has to be room for a safe value between the first two.
    if (
        low < 5 ||
        !isLowFarFromStart(low, start) ||
        !isStartFarFromEnd(start, end) ||
        high <= end
    ) {
        return { id: 'throttle' };
    }

    const voltage = word(settings, 13);
    const current = word(settings, 15);

    // The controller uses the calibration in each request.
    return voltage < 500 || voltage > 4000 || current < 10 || current > 1000
        ? { id: 'calibration' }
        : null;
};

// Between the low fault voltage and the start. NOT 0: that is below the low fault
// voltage, and the controller takes it as a broken throttle.
export const releasedThrottle = (settings: Settings) =>
    Math.round(((settings[LOW] + settings[START]) * UNIT) / 2);

export const throttleWord = (settings: Settings, percent: number) => {
    const start = settings[START] * UNIT;

    return percent > 0
        ? Math.floor(start + ((settings[END] * UNIT - start) * percent) / 100)
        : releasedThrottle(settings);
};

// What is too much for these limits, or null
const overLimit = (
    { rpm, second }: LiveData,
    limits: RemoteLimits
): RemoteReason | null => {
    if (Math.abs(rpm) > limits.rpm) {
        return { id: 'speed', values: { limit: limits.rpm, rpm } };
    }

    return Math.abs(second) > limits.current
        ? { id: 'current', values: { current: second, limit: limits.current } }
        : null;
};

const localPayload = (settings: Settings) =>
    showPayload(settings, ShowKind.BATTERY);

// Never L, because the gear stays afterwards, and the user of the first tests said
// that it should never be in L. Sport becomes M for the same reason.
const remoteGear = ({ gear }: LiveData) => (gear === 2 ? 2 : 1);

const isRemoteBits = (bits: number) => [1, 2].includes(bits & ~REVERSE);

const remotePayload = (
    settings: Settings,
    gear: number,
    direction: Direction,
    percent: number
) => {
    const payload = localPayload(settings);
    const value = throttleWord(settings, percent);
    payload[MODE_BYTE] = REMOTE;
    payload[THROTTLE_BYTE] = value >> 8;
    payload[THROTTLE_BYTE + 1] = value & 0xff;
    payload[BITS_BYTE] = gear | (direction === 'reverse' ? REVERSE : 0);

    return payload;
};

// A second look at each message, that doesn't trust the code above. Everything
// except the mode, the throttle, the gear and the direction is as in the normal
// request.
export const isAllowed = (
    payload: Uint8Array,
    settings: Settings,
    limits: RemoteLimits
) => {
    const local = localPayload(settings);

    if (toHex(payload) === toHex(local)) {
        return true;
    }

    const value = payload[THROTTLE_BYTE] * 0x100 + payload[THROTTLE_BYTE + 1];
    const bits = payload[BITS_BYTE];
    const rest = Uint8Array.from(payload);
    rest.set(local.slice(MODE_BYTE, BITS_BYTE + 1), MODE_BYTE);

    return (
        toHex(rest) === toHex(local) &&
        payload[MODE_BYTE] === REMOTE &&
        isRemoteBits(bits) &&
        value > settings[LOW] * UNIT &&
        value <= throttleWord(settings, limits.throttle)
    );
};

// For adapters that only pass on CAN frames. Null when it is no message of remote control.
export const remoteValuesOf = (payload: Uint8Array): RemoteValues | null => {
    const bits = payload[BITS_BYTE];
    const local = Uint8Array.from(payload);
    local.set([0xaa, 0, 0, ShowKind.BATTERY], MODE_BYTE);

    return payload[MODE_BYTE] === REMOTE &&
        isRemoteBits(bits) &&
        isReadRequest(local)
        ? {
              bits,
              throttle:
                  payload[THROTTLE_BYTE] * 0x100 + payload[THROTTLE_BYTE + 1],
          }
        : null;
};

// The controller did not answer a message of remote control. RemoteService stops then, and
// the text is only in the problem report.
export class Unanswered extends Problem {
    constructor(message: string) {
        super('unanswered', message);
    }
}

const KEY = Symbol('remote');

// The permission to send one message of remote control, once. Only RemoteControl
// makes them, and MessageService sends nothing else that controls the vehicle.
export class RemoteOrder {
    #payload: Uint8Array | null;
    // Null for one that can never be too late
    readonly #time: number | null;

    constructor(key: symbol, payload: Uint8Array, time: number | null) {
        if (key !== KEY) {
            throw new Error('REV_4801 Not approved');
        }

        this.#payload = payload;
        this.#time = time;
    }

    // "now" is performance.now(), as for RemoteControl.
    static take(order: RemoteOrder, now: number) {
        const payload = order.#payload;
        order.#payload = null;

        if (!payload) {
            throw new Error('REV_4802 It was sent already');
        }

        if (order.#time !== null && now - order.#time > MIN_GAP) {
            throw new Error('REV_4803 It is too late for this throttle');
        }

        return payload;
    }
}

const isFaultActive = ({ status }: LiveData) => status === STATUS_FAULT;

// The brake is on while the motor stands still. Then the status is idle even with a
// fault, so it doesn't say that the controller is ready. While the motor slows down,
// live data have such a flag with another status.
const isBrakeOn = ({ flags, rpm, status }: LiveData) =>
    activeFlags(flags).some((x) => x === 'brake' || x === 'regen') &&
    status === STATUS_IDLE &&
    Math.abs(rpm) <= STANDING_RPM;

// Why remote control can't begin with these live data, or null. The bit of fault 7
// can stay for a long time after the fault is gone, also after remote control. The
// status says if it is still there. The original software begins with it too.
export const liveProblem = (
    settings: Settings,
    live: LiveData
): RemoteReason | null => {
    const faults = alarmBits(live.faults);

    if (faults.some((x) => x !== THROTTLE_FAULT) || isFaultActive(live)) {
        return { faults, id: 'fault' };
    }

    if (Math.abs(live.rpm) > STANDING_RPM) {
        return { id: 'moving', values: { rpm: live.rpm } };
    }

    if (isBrakeOn(live)) {
        return { id: 'brake' };
    }

    // Undervoltage and overvoltage, in 0.1 V
    const [low, high] = [word(settings, 11) / 10, word(settings, 2) / 10];

    return live.first <= low || live.first >= high
        ? { id: 'battery', values: { voltage: live.first } }
        : null;
};

export type RemotePhase =
    // Only live data
    | 'watching'
    // In control, with the throttle released, until fault 7 is gone
    | 'taking'
    // In control, with the throttle released
    | 'ready'
    // A button is held
    | 'running'
    // Gives the control back
    | 'stopping'
    // Only live data, until the motor stands still
    | 'coasting'
    | 'done';

const IN_CONTROL: readonly RemotePhase[] = ['taking', 'ready', 'running'];

export class RemoteControl {
    // The vehicle was in L or Sport, and stays in M now.
    changesGear = false;
    // Has the last answer
    live: LiveData | null = null;
    // Nobody knows if the motor stands still.
    mayTurn = false;
    percent = 0;
    phase: RemotePhase = 'watching';
    // Why it is over, or null when the user ended it
    reason: RemoteReason | null = null;

    // When the brake was on, while taking control
    private _brakeTime = -Infinity;
    private _direction: Direction = 'forward';
    private _gear = 1;
    // Fault 7 from the start is still there.
    private _hasOldFault = true;
    private _lastAnswer: number;
    private _lastSent = -Infinity;
    private _lastTick: number;
    private _lastWall: number | null = null;
    // When the last message was made, by both clocks
    private _madeAt: { now: number; wall: number } | null = null;
    // The limits from the next press on
    private _nextLimits: RemoteLimits;
    private _nextSend: number;
    private _phaseStart: number;
    private _standing = 0;
    // What is left to send while it stops
    private _toSend: ('local' | 'released')[] = [];
    private _wasParked = false;

    // "now" is always performance.now().
    constructor(
        private readonly _settings: Settings,
        private _limits: RemoteLimits,
        now: number
    ) {
        this._lastAnswer = now;
        this._lastTick = now;
        this._nextSend = now;
        this._phaseStart = now;

        this._nextLimits = this._checkLimits(_limits);
        const problem = settingsProblem(_settings);

        if (problem) {
            this.stop(problem, now);
        }
    }

    // The motor stands still, so the direction can change.
    get isStanding() {
        return this._standing >= STANDING_COUNT;
    }

    answer(live: LiveData, now: number) {
        this.live = live;
        this._lastAnswer = now;
        this._standing =
            Math.abs(live.rpm) <= STANDING_RPM ? this._standing + 1 : 0;

        if (this.phase === 'watching') {
            const problem = liveProblem(this._settings, live);

            if (problem) {
                this.stop(problem, now);
            } else if (this.isStanding) {
                this._gear = remoteGear(live);
                this.changesGear = this._gear !== live.gear;
                this._wasParked = activeFlags(live.flags).includes('park');
                this._enter('taking', now);
            }
        } else if (IN_CONTROL.includes(this.phase)) {
            if (isBrakeOn(live)) {
                this._brakeTime = now;
            }

            const problem = this._problem(live);

            if (problem) {
                this.stop(problem, now);
            }
        } else if (this.phase === 'coasting' && this.isStanding) {
            this._enter('done', now);
        }
    }

    // Other limits, for the next press. Returns false when that isn't possible now,
    // such as while a button is held. Until the next press, the old ones stay: the
    // wheel may still turn with the speed that they allowed.
    changeLimits(limits: RemoteLimits) {
        this._checkLimits(limits);

        if (this.phase !== 'ready') {
            return false;
        }

        this._nextLimits = limits;

        return true;
    }

    // A button is held. It stays so until release(). Returns false when the wheel
    // still turns the other way or too fast for new limits, or when it isn't ready.
    press(direction: Direction, now: number) {
        if (this.phase === 'running' && direction !== this._direction) {
            this.stop({ id: 'otherButton' }, now);
        }

        if (
            this.phase !== 'ready' ||
            (direction !== this._direction && !this.isStanding) ||
            overLimit(this.live!, this._nextLimits)
        ) {
            return false;
        }

        this._limits = this._nextLimits;
        this._direction = direction;
        this._enter('running', now);

        return true;
    }

    release(now: number) {
        if (this.phase === 'running') {
            this._enter('ready', now);
        }
    }

    // The message left. It can take a while until the browser has sent it.
    sent(now: number) {
        this._lastSent = now;
        this._nextSend = Math.max(this._nextSend, now + MIN_GAP);
    }

    // Gives the control back. Without a reason, the user wants it. The first reason
    // stays.
    stop(reason: RemoteReason | null, now: number) {
        if (IN_CONTROL.includes(this.phase)) {
            this.reason = reason;
            this._toSend = [
                'released',
                ...new Array<'local'>(LOCAL_COUNT).fill('local'),
            ];
            this._enter('stopping', now);
        } else if (this.phase === 'watching') {
            this.reason = reason;
            this._enter('done', now);
        }
    }

    // Call it often, also right after each other call here. Returns what has to be
    // sent now. "wall" is the time of day in ms, because the other clock can stand
    // still while a phone sleeps.
    tick(now: number, wall: number): RemoteOrder | null {
        const pause = Math.max(
            now - this._lastTick,
            wall - (this._lastWall ?? wall)
        );
        this._lastTick = now;
        this._lastWall = wall;
        const gap = this._madeAt
            ? Math.max(now - this._madeAt.now, wall - this._madeAt.wall)
            : 0;
        this._advance(now, pause, gap);

        if (this.phase === 'done' || now < this._nextSend) {
            return null;
        }

        this._lastSent = now;
        this._madeAt = { now, wall };
        this._nextSend = now + INTERVAL;

        if (this.phase === 'stopping') {
            // This one is a message of remote control too. When the controller may
            // have ended that by itself, it would begin again.
            if (this._toSend[0] === 'released' && gap > MAX_GAP) {
                this._toSend.shift();
            }

            const next = this._toSend.shift();
            this._nextSend = now + MIN_GAP;

            if (!this._toSend.length) {
                this._standing = 0;
                this._enter('coasting', now);
            }

            return this._order(next === 'released', 0, now);
        }

        return this._order(IN_CONTROL.includes(this.phase), this.percent, now);
    }

    private _advance(now: number, pause: number, gap: number) {
        const time = now - this._phaseStart;
        const silence = now - this._lastAnswer;

        if (IN_CONTROL.includes(this.phase) || this.phase === 'watching') {
            const isLate = this.phase !== 'watching' && gap > MAX_GAP;

            if (pause > MAX_PAUSE || isLate) {
                const ms = Math.round(Math.max(pause, isLate ? gap : 0));
                this.stop({ id: 'paused', values: { ms } }, now);
            } else if (silence > LOST_ANSWER) {
                this.stop({ id: 'answer' }, now);
            }
        }

        if (
            (this.phase === 'stopping' || this.phase === 'coasting') &&
            pause > MAX_STOP_PAUSE
        ) {
            this.mayTurn = true;
            this._enter('done', now);
        } else if (this.phase === 'taking') {
            this._finishTaking(now, time);
        } else if (this.phase === 'ready' && time > MAX_IDLE) {
            this.stop({ id: 'idle' }, now);
        } else if (this.phase === 'running') {
            this.percent =
                this._limits.throttle * Math.min(1, time / RISE_TIME);
        } else if (
            this.phase === 'coasting' &&
            (time > COAST_TIME || silence > 3 * LOST_ANSWER)
        ) {
            this.mayTurn = true;
            this._enter('done', now);
        }
    }

    // The check of each message uses these too.
    private _checkLimits(limits: RemoteLimits) {
        if (!REMOTE_LEVELS.includes(limits)) {
            throw new Error('REV_4805 Unknown limits');
        }

        return limits;
    }

    private _enter(phase: RemotePhase, now: number) {
        this.phase = phase;
        this._phaseStart = now;
        this.percent = 0;
        // The new state is sent as soon as the adapter can take it.
        this._nextSend = Math.max(now, this._lastSent + MIN_GAP);
    }

    private _finishTaking(now: number, time: number) {
        const live = this.live!;

        if (time < TAKE_TIME) {
            return;
        }

        if (this._wasParked && activeFlags(live.flags).includes('park')) {
            this.stop({ id: 'notTaken' }, now);
        } else if (
            !isFaultActive(live) &&
            // Also for a moment after the brake, when a fault can appear
            now - this._brakeTime >= TAKE_TIME
        ) {
            this._enter('ready', now);
        } else if (time > MAX_TAKE_TIME) {
            this.stop(
                isBrakeOn(live)
                    ? { id: 'brake' }
                    : { faults: alarmBits(live.faults), id: 'fault' },
                now
            );
        }
    }

    private _order(isRemote: boolean, percent: number, now: number) {
        const payload = isRemote
            ? remotePayload(
                  this._settings,
                  this._gear,
                  this._direction,
                  percent
              )
            : localPayload(this._settings);

        if (!isAllowed(payload, this._settings, this._limits)) {
            throw new Error(`REV_4804 Refused ${toHex(payload)}`);
        }

        return new RemoteOrder(KEY, payload, percent > 0 ? now : null);
    }

    // Why it has to stop, or null
    private _problem(live: LiveData): RemoteReason | null {
        const faults = alarmBits(live.faults);

        if (faults.some((x) => x !== THROTTLE_FAULT)) {
            return { faults, id: 'fault' };
        }

        // The controller itself raises fault 7 at the start.
        if (this.phase !== 'taking') {
            // The motor would start at once when it is released.
            if (isBrakeOn(live)) {
                return { id: 'brake' };
            }

            this._hasOldFault &&= faults.length > 0;

            if (isFaultActive(live) || (faults.length && !this._hasOldFault)) {
                return { faults, id: 'fault' };
            }
        } else if (this._standing === 0) {
            return { id: 'moving', values: { rpm: live.rpm } };
        }

        return overLimit(live, this._limits);
    }
}
