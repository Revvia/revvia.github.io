import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { EXAMPLE_PAGES } from './helpers';
import {
    COAST_TIME,
    Direction,
    INTERVAL,
    isAllowed,
    liveProblem,
    LOST_ANSWER,
    MAX_GAP,
    MAX_IDLE,
    MAX_PAUSE,
    MAX_REVERSE,
    MAX_RUN,
    MAX_STOP_PAUSE,
    MAX_TAKE_TIME,
    MIN_GAP,
    REMOTE_LEVELS,
    RemoteControl,
    RemoteLimits,
    RemoteOrder,
    RemoteReasonId,
    RISE_TIME,
    TAKE_TIME,
    releasedThrottle,
    settingsProblem,
    throttleWord,
} from '../src/controller/remote-control';
import {
    isReadRequest,
    parseShowReply,
    ShowKind,
    showPayload,
} from '../src/controller/protocol';
import { RemoteController } from './remote-controller';

const EXAMPLE = EXAMPLE_PAGES.flat();
const START = 58 * 128;
const END = 199 * 128;
const RELEASED = releasedThrottle(EXAMPLE);
const LIMITS = REMOTE_LEVELS[1];

// The deciding code and the simulated controller, without real time
class Bench {
    readonly control: RemoteControl;
    // How long until an answer arrives
    delay = 30;
    isLost = false;
    // How many requests get lost
    lostRequests = 0;
    now = 0;
    // How much longer the phone slept than "now" knows
    slept = 0;
    readonly times: number[] = [];
    private _arriving: { payload: number[]; time: number }[] = [];

    constructor(
        readonly controller = new RemoteController(),
        limits: RemoteLimits = LIMITS
    ) {
        this.control = new RemoteControl(EXAMPLE, limits, 0);
    }

    get sent() {
        return this.controller.received;
    }

    run(ms: number, isDone = () => false) {
        for (const end = this.now + ms; this.now < end && !isDone();) {
            this.now += 10;
            this.pump();
        }
    }

    pump() {
        for (const { payload } of this._arriving.filter(
            (x) => x.time <= this.now
        )) {
            this.control.answer(
                parseShowReply(payload, ShowKind.BATTERY),
                this.now
            );
        }

        this._arriving = this._arriving.filter((x) => x.time > this.now);
        this.controller.step(this.now);
        const order = this.control.tick(this.now, this.now + this.slept);

        if (!order) {
            return;
        }

        const last = this.times.at(-1) ?? -Infinity;
        const payload = [...RemoteOrder.take(order, this.now)];
        // The blue adapter can drop a part of messages that are closer together.
        assert.ok(this.now - last >= MIN_GAP, `${this.now - last}`);
        const isGone = this.lostRequests > 0;
        this.lostRequests -= isGone ? 1 : 0;
        const answers = isGone
            ? []
            : this.controller.receive(payload, this.now);
        this.times.push(this.now);
        this.control.sent(this.now);

        for (const answer of this.isLost ? [] : answers) {
            this._arriving.push({
                payload: answer,
                time: this.now + this.delay,
            });
        }
    }

    toReady() {
        this.run(6000, () => this.control.phase === 'ready');
        assert.equal(this.control.phase, 'ready');

        return this;
    }

    toRunning(direction: Direction = 'forward', ms = 3000) {
        assert.ok(this.control.press(direction, this.now));
        this.run(ms);
        assert.equal(this.control.phase, 'running');

        return this;
    }

    // Every way to give the control back: released at once, then only normal
    // requests, and the wheel stands at the end. "max" is how
    // long it can take until it is noticed.
    checkStop(from: number, max = 10) {
        this.run(30_000);
        assert.equal(this.control.phase, 'done');
        const after = this.sent.filter((x) => x.time >= from);
        const released = after.findIndex((x) => x.throttle <= RELEASED);
        const local = after.findIndex((x) => !x.isRemote);
        assert.ok(after[released].time - from <= max + MIN_GAP);
        assert.ok(after[local].time - from <= max + 2 * MIN_GAP);
        assert.ok(
            after.slice(released, local).every((x) => x.throttle === RELEASED)
        );
        assert.ok(after.slice(local).every((x) => !x.isRemote));
        assert.ok(after.length - local >= 5);
        assert.ok(after[local + 4].time - after[local].time <= 500);
        assert.equal(this.controller.rpm, 0);
        assert.equal(this.controller.isRemote, false);
        assert.deepEqual(this.controller.wrong, []);
    }
}

const live = (changes: Partial<ReturnType<typeof parseShowReply>> = {}) => ({
    ...parseShowReply(
        new RemoteController().receive(
            [...showPayload(EXAMPLE, ShowKind.BATTERY)],
            0
        )[0],
        ShowKind.BATTERY
    ),
    ...changes,
});

const orders = (control: RemoteControl) => {
    for (let now = 0; ; now += 10) {
        assert.ok(now < 20_000);
        control.answer(live({ flags: 0 }), now);
        const order = control.tick(now, now);

        if (control.phase === 'ready') {
            control.press('forward', now);
        }

        if (order && control.percent > 0) {
            return { now, order };
        }
    }
};

describe('messages', () => {
    test('the words for the throttle', () => {
        // Between the low fault voltage (1920) and the start (7424)
        assert.equal(RELEASED, 4672);
        assert.equal(throttleWord(EXAMPLE, 0), RELEASED);
        assert.equal(
            throttleWord(EXAMPLE, 10),
            Math.floor(START + (END - START) / 10)
        );
        assert.equal(throttleWord(EXAMPLE, 100), END);
    });

    test('the second look refuses everything else', () => {
        const good = showPayload(EXAMPLE, ShowKind.BATTERY);
        const value = throttleWord(EXAMPLE, 10);
        good.set([0x55, value >> 8, value & 0xff, 1], 10);
        const isGood = (at: number, x: number) => {
            const payload = Uint8Array.from(good);
            payload[at] = x;

            return isAllowed(payload, EXAMPLE, LIMITS);
        };
        assert.ok(isGood(13, 1));
        assert.ok(isGood(13, 2));
        assert.ok(isGood(13, 0x41));
        // It controls something, so it isn't a request for reading.
        assert.equal(isReadRequest(good), false);

        for (const [at, x] of [
            // Saving the calibration, and another one
            [15, 0x55],
            [14, 11],
            [16, 0],
            [17, 0],
            [19, 80],
            // Gear L, sport, lock, brake
            [13, 0],
            [13, 3],
            [13, 0x21],
            [13, 0x81],
            // Another mode, too much throttle, a broken wire
            [10, 0x54],
            [11, (value >> 8) + 1],
            [11, 0],
            [5, 1],
        ]) {
            assert.ok(!isGood(at, x), `${at}: ${x}`);
        }

        // More than 10 % is too much for reverse.
        const fast = REMOTE_LEVELS[2];
        const more = throttleWord(EXAMPLE, 20);
        good.set([more >> 8, more & 0xff], 11);
        assert.ok(isAllowed(good, EXAMPLE, fast));
        good[13] = 0x41;
        assert.ok(!isAllowed(good, EXAMPLE, fast));
    });

    test('an order works once, and not late', () => {
        const first = orders(new RemoteControl(EXAMPLE, LIMITS, 0));
        const payload = RemoteOrder.take(first.order, first.now + MIN_GAP);
        assert.equal(payload[10], 0x55);
        assert.throws(
            () => RemoteOrder.take(first.order, first.now),
            /REV_4802/
        );
        const second = orders(new RemoteControl(EXAMPLE, LIMITS, 0));
        assert.throws(
            () => RemoteOrder.take(second.order, second.now + MIN_GAP + 1),
            /REV_4803/
        );
        assert.throws(
            () => new RemoteOrder(Symbol('remote'), good(), null),
            /REV_4801/
        );
    });
    const good = () => showPayload(EXAMPLE, ShowKind.BATTERY);
});

describe('what it refuses to begin with', () => {
    test('settings', () => {
        const changed = (...changes: [number, number][]) => {
            const next = [...EXAMPLE];
            changes.forEach(([at, x]) => (next[at] = x));

            return settingsProblem(next)?.id;
        };
        assert.equal(changed(), undefined);
        assert.equal(changed([104, 4]), 'throttle');
        assert.equal(changed([102, 34]), 'throttle');
        assert.equal(changed([102, 35]), undefined);
        assert.equal(changed([103, 97]), 'throttle');
        assert.equal(changed([105, 199]), 'throttle');
        assert.equal(changed([13, 0]), 'calibration');
        assert.equal(changed([13, 0x20]), 'calibration');
        assert.equal(changed([15, 0], [16, 9]), 'calibration');
        assert.equal(changed([15, 5]), 'calibration');
        assert.equal(settingsProblem(EXAMPLE.slice(1))?.id, 'unread');
    });

    test('live data', () => {
        const id = (x: Parameters<typeof live>[0]) =>
            liveProblem(EXAMPLE, live(x))?.id;
        assert.equal(id({}), undefined);
        // "Brake is on" isn't a fault, and an old fault 7 isn't there any more.
        assert.equal(id({ faults: 0x01 }), undefined);
        assert.equal(id({ faults: 0x80 }), undefined);
        assert.equal(id({ faults: 0x80, status: 7 }), 'fault');
        assert.equal(id({ faults: 0x82 }), 'fault');
        assert.equal(id({ faults: 0x02 }), 'fault');
        assert.equal(id({ status: 7 }), 'fault');
        assert.equal(id({ rpm: 3 }), 'moving');
        assert.equal(id({ rpm: -3 }), 'moving');
        assert.equal(id({ first: 0 }), 'battery');
        assert.equal(id({ first: 100 }), 'battery');
    });

    test('no remote message is sent then', () => {
        for (const [act, id] of [
            [(x: RemoteController) => x.fail(3), 'fault'],
            [(x: RemoteController) => x.fail(7), undefined],
            [(x: RemoteController) => (x.rpm = 5000), 'moving'],
            [(x: RemoteController) => (x.isSilent = true), 'answer'],
            [(x: RemoteController) => (x.voltage = 100), 'battery'],
        ] as const) {
            const controller = new RemoteController();
            act(controller);
            const bench = new Bench(controller);
            bench.run(1500, () => bench.control.phase === 'done');

            if (id) {
                assert.equal(bench.control.reason?.id, id);
            }

            assert.ok(
                bench.sent.every((x) => !x.isRemote),
                `${id}`
            );
        }
    });
});

describe('taking control', () => {
    test('waits until the fault from the change is gone', () => {
        const bench = new Bench().toReady();
        const remote = bench.sent.filter((x) => x.isRemote);
        assert.ok(remote.every((x) => x.throttle === RELEASED));
        assert.ok(bench.now - remote[0].time >= 900);
        assert.equal(bench.controller.maxRpm, 0);
        // It still shows the fault, and that doesn't matter.
        assert.equal(bench.controller.faults, 0x80);
        bench.toRunning();
        assert.equal(bench.controller.faults, 0);
    });

    test('an old fault 7 that is only shown does not matter', () => {
        const controller = new RemoteController();
        controller.faults = 0x80;
        new Bench(controller).toReady().toRunning();
    });

    // Written out, so that nobody changes one by mistake
    test('the limits', () => {
        assert.deepEqual(REMOTE_LEVELS, [
            { current: 10, rpm: 350, throttle: 5 },
            { current: 15, rpm: 700, throttle: 10 },
            { current: 30, rpm: 1400, throttle: 20 },
            { current: 45, rpm: 2000, throttle: 30 },
        ]);
        assert.deepEqual(
            {
                COAST_TIME,
                INTERVAL,
                LOST_ANSWER,
                MAX_GAP,
                MAX_IDLE,
                MAX_PAUSE,
                MAX_REVERSE,
                MAX_RUN,
                MAX_STOP_PAUSE,
                MAX_TAKE_TIME,
                MIN_GAP,
                RISE_TIME,
                TAKE_TIME,
            },
            {
                COAST_TIME: 20_000,
                INTERVAL: 200,
                LOST_ANSWER: 700,
                MAX_GAP: 420,
                MAX_IDLE: 60_000,
                MAX_PAUSE: 400,
                MAX_REVERSE: 10,
                MAX_RUN: 20_000,
                MAX_STOP_PAUSE: 2000,
                MAX_TAKE_TIME: 2000,
                MIN_GAP: 100,
                RISE_TIME: 5000,
                TAKE_TIME: 1000,
            }
        );
    });

    test('sends nothing with settings that can not be used', () => {
        for (const [at, value, id] of [
            [102, 34, 'throttle'],
            [13, 0, 'calibration'],
        ] as const) {
            const settings = EXAMPLE.with(at, value);
            const control = new RemoteControl(settings, LIMITS, 0);
            assert.equal(control.phase, 'done');
            assert.equal(control.reason?.id, id);
            assert.equal(control.tick(0, 0), null);
        }
    });

    test('two requests are closer than the timeout of the controller', () => {
        const bench = new Bench().toReady();
        bench.run(3000);
        const times = bench.sent.slice(-8).map((x) => x.time);
        assert.ok(
            times.every((x, i) => !i || x - times[i - 1] === INTERVAL),
            `${times}`
        );
    });

    test('never uses gear L', () => {
        for (const [gear, used] of [
            [0, 1],
            [1, 1],
            [2, 2],
            [3, 1],
        ]) {
            const controller = new RemoteController();
            controller.gear = gear;
            const bench = new Bench(controller).toReady().toRunning();
            assert.equal(bench.control.changesGear, gear !== used);
            assert.deepEqual(
                [
                    ...new Set(
                        bench.sent.filter((x) => x.isRemote).map((x) => x.gear)
                    ),
                ],
                [used]
            );
        }
    });

    test('a controller that stays in park', () => {
        const controller = new RemoteController();
        controller.isRefusing = true;
        const bench = new Bench(controller);
        bench.run(5000);
        assert.equal(bench.control.reason?.id, 'notTaken');
    });

    test('a fault that stays', () => {
        const bench = new Bench();
        // It appears together with the usual one.
        bench.run(5000, () => bench.controller.isRemote);
        bench.controller.fail(20);
        bench.checkStop(bench.now, 400);
        assert.deepEqual(bench.control.reason, {
            faults: [7, 20],
            id: 'fault',
        });
    });

    test('does not begin with the brake on', () => {
        for (const flag of [0x10, 0x80]) {
            const bench = new Bench();
            bench.controller.isBraking = true;
            bench.controller.brakeFlag = flag;
            bench.run(5000);
            assert.deepEqual(bench.control.reason, { id: 'brake' });
            assert.ok(bench.sent.every((x) => !x.isRemote));
        }
    });

    test('status 0 with the brake on does not mean that it is ready', () => {
        for (const isReleased of [true, false]) {
            const bench = new Bench();
            bench.run(5000, () => bench.control.phase === 'taking');
            // Before the controller gets the first message, so without fault 7
            bench.controller.isBraking = true;
            bench.run(900);
            assert.equal(bench.control.live?.status, 0);
            assert.equal(bench.control.phase, 'taking');
            assert.equal(bench.control.press('forward', bench.now), false);
            const from = bench.now;
            bench.controller.isBraking = !isReleased;
            bench.run(3000, () => bench.control.phase !== 'taking');

            if (isReleased) {
                assert.equal(bench.control.phase, 'ready');
                assert.ok(bench.now - from >= 900, `${bench.now - from}`);
            } else {
                assert.deepEqual(bench.control.reason, { id: 'brake' });
            }

            assert.equal(bench.controller.maxRpm, 0);
        }
    });

    test('the brake at a standstill stops it, slowing down does not', () => {
        const bench = new Bench().toReady();
        bench.controller.isBraking = true;
        bench.control.press('forward', bench.now);
        bench.run(1000, () => bench.control.phase === 'stopping');
        assert.deepEqual(bench.control.reason, { id: 'brake' });
        assert.ok(bench.sent.every((x) => x.throttle <= START + 200));
        assert.equal(bench.controller.maxRpm, 0);

        const other = new Bench().toReady().toRunning();
        const live = other.control.live!;

        for (const [flag, rpm] of [
            [0x80, 200],
            [0x80, 1],
            [0x10, 1],
        ]) {
            other.control.answer(
                { ...live, flags: live.flags | flag, rpm, status: 3 },
                other.now
            );
            assert.equal(other.control.phase, 'running');
        }
    });

    test('fault 7 that does not go away', () => {
        const bench = new Bench();
        bench.run(5000, () => bench.control.phase === 'taking');
        const from = bench.now;
        bench.run(3000, () => {
            bench.controller.fail(7);

            return bench.control.phase === 'stopping';
        });
        assert.ok(bench.now - from <= 2050);
        assert.deepEqual(bench.control.reason, { faults: [7], id: 'fault' });
        assert.equal(bench.controller.maxRpm, 0);
    });

    test('a button does nothing before it is ready', () => {
        const bench = new Bench();
        bench.run(5000, () => {
            assert.equal(bench.control.press('forward', bench.now), false);

            return bench.control.phase === 'taking';
        });
        bench.run(300);
        assert.equal(bench.control.press('forward', bench.now), false);
        bench.toReady().run(1000);
        assert.equal(bench.control.percent, 0);
        assert.equal(bench.controller.maxRpm, 0);
    });
});

describe('holding a button', () => {
    for (const limits of REMOTE_LEVELS) {
        for (const direction of ['forward', 'reverse'] as const) {
            test(`${limits.throttle} %, ${direction}`, () => {
                const bench = new Bench(new RemoteController(), limits);
                bench.toReady().toRunning(direction, 8000);
                const words = bench.sent
                    .filter((x) => x.isRemote)
                    .map((x) => x.throttle);
                const max =
                    direction === 'forward'
                        ? limits.throttle
                        : Math.min(limits.throttle, 10);
                assert.equal(
                    Math.max(...words),
                    Math.floor(START + ((END - START) * max) / 100)
                );
                // It rises slowly.
                const steps = words
                    .filter((x) => x > RELEASED)
                    .map((x, i, all) => (i ? x - all[i - 1] : 0));
                assert.ok(Math.max(...steps) <= ((END - START) * max) / 1900);
                assert.ok(bench.controller.maxRpm > 25 * max);
                assert.equal(
                    Math.sign(bench.controller.rpm),
                    direction === 'forward' ? 1 : -1
                );
                const from = bench.now;
                bench.control.release(from);
                bench.run(500);
                const after = bench.sent.filter((x) => x.time > from);
                assert.ok(after[0].time - from <= MIN_GAP + 10);
                assert.ok(after.every((x) => x.throttle === RELEASED));
                assert.equal(bench.control.phase, 'ready');
            });
        }
    }

    test('the direction only changes while the wheel stands', () => {
        const bench = new Bench().toReady().toRunning();
        bench.control.release(bench.now);
        bench.run(100);
        assert.equal(bench.control.isStanding, false);
        assert.equal(bench.control.press('reverse', bench.now), false);
        // The same one again is fine.
        assert.equal(bench.control.press('forward', bench.now), true);
        bench.control.release(bench.now);
        bench.run(15_000);
        bench.toRunning('reverse');
        assert.ok(bench.controller.rpm < -20);
    });

    test('it ends after a while, and needs another press', () => {
        const bench = new Bench().toReady().toRunning();
        const from = bench.now - 3000;
        bench.run(MAX_RUN, () => bench.control.phase !== 'running');
        assert.equal(bench.control.phase, 'ready');
        assert.ok(bench.now - from <= MAX_RUN + 20);
        bench.run(3000);
        assert.equal(bench.sent.at(-1)!.throttle, RELEASED);
    });
});

describe('changing the highest throttle', () => {
    const [LOWEST, , , HIGHEST] = REMOTE_LEVELS;
    const highestWord = (bench: Bench, from: number) =>
        Math.max(
            ...bench.sent
                .filter((x) => x.isRemote && x.time >= from)
                .map((x) => x.throttle)
        );
    const word = (percent: number) =>
        Math.floor(START + ((END - START) * percent) / 100);

    for (const [name, from, to] of [
        ['up', LOWEST, HIGHEST],
        ['down', HIGHEST, LOWEST],
    ] as const) {
        test(`${name}, from the next press on`, () => {
            const bench = new Bench(new RemoteController(), from)
                .toReady()
                .toRunning('forward', 8000);
            assert.equal(highestWord(bench, 0), word(from.throttle));
            bench.control.release(bench.now);
            bench.run(15_000);
            const changed = bench.now;
            assert.equal(bench.control.changeLimits(to), true);
            bench.run(1000);
            // It is no press.
            assert.equal(bench.control.phase, 'ready');
            assert.equal(highestWord(bench, changed), RELEASED);
            bench.toRunning('forward', 8000);
            assert.equal(highestWord(bench, changed), word(to.throttle));
            bench.control.release(bench.now);
            bench.run(15_000);
            const back = bench.now;
            bench.toRunning('reverse', 8000);
            assert.equal(
                highestWord(bench, back),
                word(Math.min(to.throttle, 10))
            );
            bench.checkStop((bench.control.stop(null, bench.now), bench.now));
        });
    }

    test('the limits for current and speed change too', () => {
        for (const { limit, own, value } of [
            { limit: 'rpm', own: 'speed', value: 'rpm' },
            { limit: 'current', own: 'current', value: 'second' },
        ] as const) {
            for (const [from, to] of [
                [LOWEST, HIGHEST],
                [HIGHEST, LOWEST],
            ]) {
                for (const sign of [1, -1]) {
                    const bench = new Bench(new RemoteController(), from);
                    bench.toReady();
                    const { control } = bench;
                    control.changeLimits(to);
                    control.press('forward', bench.now);
                    const answer = (count: number) =>
                        control.answer(
                            { ...control.live!, [value]: count * sign },
                            bench.now
                        );
                    answer(to[limit]);
                    assert.equal(control.phase, 'running');
                    answer(to[limit] + 1);
                    assert.equal(control.phase, 'stopping');
                    assert.equal(control.reason?.id, own);
                    assert.equal(control.reason?.values?.limit, to[limit]);
                }
            }
        }
    });

    test('only while no button is held, and never while it stops', () => {
        const bench = new Bench(new RemoteController(), LOWEST);
        const { control } = bench;
        const phases = new Set<string>();
        const refuse = () => {
            phases.add(control.phase);
            assert.equal(
                control.changeLimits(HIGHEST),
                control.phase === 'ready',
                control.phase
            );
            control.changeLimits(LOWEST);
        };
        bench.run(6000, () => {
            refuse();

            return control.phase === 'ready';
        });
        control.press('forward', bench.now);
        bench.run(8000, () => {
            refuse();

            return false;
        });
        assert.equal(highestWord(bench, 0), word(LOWEST.throttle));
        control.stop(null, bench.now);
        bench.run(30_000, () => {
            refuse();

            return control.phase === 'done';
        });
        refuse();
        assert.deepEqual(
            [...phases],
            [
                'watching',
                'taking',
                'ready',
                'running',
                'stopping',
                'coasting',
                'done',
            ]
        );
    });

    test('a button that was held too long is not held any more', () => {
        const bench = new Bench(new RemoteController(), LOWEST).toReady();
        bench.toRunning();
        bench.run(MAX_RUN, () => bench.control.phase === 'ready');
        const from = bench.now;
        assert.equal(bench.control.changeLimits(HIGHEST), true);
        bench.run(3000);
        assert.equal(highestWord(bench, from), RELEASED);
    });

    test('lower while the wheel is still fast: not a reason to stop', () => {
        const bench = new Bench(new RemoteController(), HIGHEST).toReady();
        bench.toRunning('forward', 8000);
        const { control } = bench;
        control.release(bench.now);
        bench.run(200);
        assert.ok(control.live!.rpm > LOWEST.rpm);
        assert.equal(control.changeLimits(LOWEST), true);
        assert.equal(control.press('forward', bench.now), false);
        bench.run(300);
        assert.equal(control.phase, 'ready');
        // The old limits still count until then.
        const isFast = () => control.live!.rpm > LOWEST.rpm;
        bench.run(15_000, () => !isFast());
        assert.equal(control.phase, 'ready');
        assert.equal(control.press('forward', bench.now), true);
        bench.run(3000);
        assert.equal(control.phase, 'running');
    });

    test('and back again, before a press', () => {
        const bench = new Bench(new RemoteController(), LOWEST).toReady();
        bench.control.changeLimits(HIGHEST);
        bench.control.changeLimits(LOWEST);
        bench.toRunning('forward', 8000);
        assert.equal(highestWord(bench, 0), word(LOWEST.throttle));
    });

    test('only to limits that exist', () => {
        const { control } = new Bench().toReady();
        assert.throws(
            () => control.changeLimits({ ...HIGHEST, rpm: 9000 }),
            /REV_4805/
        );
    });
});

const stops: Record<
    string,
    { act: (bench: Bench) => void; id: RemoteReasonId | null; max?: number }
> = {
    user: { act: (x) => x.control.stop(null, x.now), id: null },
    hidden: {
        act: (x) => x.control.stop({ id: 'hidden' }, x.now),
        id: 'hidden',
    },
    // An answer has to show these first.
    'a new fault': { act: (x) => x.controller.fail(1), id: 'fault', max: 400 },
    'fault 7 again': {
        act: (x) => x.controller.fail(7),
        id: 'fault',
        max: 400,
    },
    current: {
        act: (x) => (x.controller.current = 16),
        id: 'current',
        max: 400,
    },
    'negative current': {
        act: (x) => (x.controller.current = -30),
        id: 'current',
        max: 400,
    },
    speed: { act: (x) => (x.controller.power = 500), id: 'speed', max: 1000 },
};

describe('stopping', () => {
    for (const [name, { act, id, max = 110 }] of Object.entries(stops)) {
        for (const isRunning of [true, false]) {
            if (!isRunning && id === 'speed') {
                continue;
            }

            test(`${name}, ${isRunning ? 'running' : 'ready'}`, () => {
                const bench = new Bench().toReady();

                if (isRunning) {
                    bench.toRunning();
                }

                act(bench);
                const from = bench.now;
                bench.run(max + 100, () => bench.control.phase === 'stopping');
                assert.ok(bench.now - from <= max);
                assert.equal(bench.control.reason?.id ?? null, id);
                // Nothing starts it again.
                assert.equal(bench.control.press('forward', bench.now), false);
                bench.control.stop({ id: 'left' }, bench.now);
                bench.checkStop(from, max);
                assert.equal(bench.control.reason?.id ?? null, id);
                assert.equal(bench.control.mayTurn, false);
                // The fault from giving it back isn't a reason.
                assert.equal(bench.controller.faults & 0x80, 0x80);
            });
        }
    }

    test('too fast in reverse', () => {
        const bench = new Bench().toReady().toRunning('reverse');
        bench.controller.power = 500;
        bench.run(2000, () => bench.control.phase === 'stopping');
        assert.equal(bench.control.reason?.id, 'speed');
    });

    test('the wheel turns while it takes control', () => {
        const bench = new Bench();
        bench.run(5000, () => bench.control.phase === 'taking');
        bench.run(300);
        bench.controller.rpm = 60;
        bench.run(250);
        assert.equal(bench.control.reason?.id, 'moving');
        assert.equal(bench.control.phase, 'stopping');
    });

    test('fault 7 stops it, also when only its bit is back', () => {
        for (const status of [0, 3, 7]) {
            const bench = new Bench().toReady().toRunning();
            const live = { ...bench.control.live!, faults: 0 };
            bench.control.answer(live, bench.now);
            assert.equal(bench.control.phase, 'running');
            bench.control.answer({ ...live, faults: 0x80, status }, bench.now);
            assert.equal(bench.control.phase, 'stopping');
            assert.deepEqual(bench.control.reason, {
                faults: [7],
                id: 'fault',
            });
        }

        // The old bit may stay until the motor runs, but not the fault.
        const bench = new Bench().toReady();
        assert.equal(bench.control.live!.faults, 0x80);
        bench.control.answer({ ...bench.control.live!, status: 7 }, bench.now);
        assert.equal(bench.control.phase, 'stopping');
    });

    test('both directions', () => {
        const bench = new Bench().toReady().toRunning();
        assert.equal(bench.control.press('reverse', bench.now), false);
        bench.checkStop(bench.now);
        assert.equal(bench.control.reason?.id, 'otherButton');
    });

    test('nobody uses it', () => {
        const bench = new Bench().toReady();
        bench.run(MAX_IDLE - 100);
        assert.equal(bench.control.phase, 'ready');
        bench.checkStop(bench.now, 150);
        assert.equal(bench.control.reason?.id, 'idle');
    });

    test('one lost request changes nothing, wherever it is', () => {
        for (let ms = 0; ms < 1500; ms += 70) {
            const bench = new Bench().toReady().toRunning('forward', 1000 + ms);
            // The timer of the app isn't exact.
            bench.now += 20;
            bench.lostRequests = 1;
            bench.run(2000);
            assert.equal(bench.lostRequests, 0);
            assert.equal(bench.control.phase, 'running', `${ms}`);
            assert.equal(bench.controller.faults, 0, `${ms}`);
        }
    });

    test('never begins again after the controller may have ended it', () => {
        for (const isRunning of [true, false]) {
            for (const pause of [380, 390, 600, 1900]) {
                const bench = new Bench().toReady();

                if (isRunning) {
                    bench.toRunning();
                }

                // Just before the next message, where a pause of the timer that is
                // allowed makes the longest gap
                bench.run(1000, () => bench.now - bench.times.at(-1)! === 190);

                // The clock can stand still while a phone sleeps.
                if (pause > 1000) {
                    bench.slept += pause;
                    bench.now += 10;
                } else {
                    bench.now += pause;
                }

                const from = bench.now;
                bench.pump();
                assert.equal(bench.control.reason?.id, 'paused');
                bench.run(30_000);
                const after = bench.sent.filter((x) => x.time >= from);
                assert.ok(after.length >= 5);
                assert.ok(after.every((x) => !x.isRemote));
                assert.equal(bench.control.phase, 'done');
            }
        }
    });

    test('an adapter that needs long for each message', () => {
        const bench = new Bench().toReady().toRunning();
        bench.run(1000, () => bench.now === bench.times.at(-1));
        // The time when it was made counts, not when the adapter had it.
        bench.control.sent(bench.now + 390);
        bench.now += 390;
        bench.run(1000, () => bench.control.phase === 'stopping');
        assert.equal(bench.control.reason?.id, 'paused');
        assert.ok(bench.now - bench.times.at(-1)! <= 440);
    });

    test('a phone that sleeps while it stops sends nothing after it', () => {
        for (const phase of ['stopping', 'coasting']) {
            const bench = new Bench().toReady().toRunning();
            bench.control.stop({ id: 'hidden' }, bench.now);
            bench.run(3000, () => bench.control.phase === phase);
            const count = bench.sent.length;
            bench.slept += 3_600_000;
            bench.run(5000);
            assert.equal(bench.sent.length, count);
            assert.equal(bench.control.phase, 'done');
            assert.equal(bench.control.mayTurn, true);
            assert.equal(bench.control.reason?.id, 'hidden');
        }
    });

    test('only with the limits that exist', () => {
        assert.throws(
            () => new Bench(undefined, { ...LIMITS, throttle: 100 }),
            /REV_4805/
        );
    });

    test('one lost answer changes nothing, two stop it', () => {
        const bench = new Bench().toReady().toRunning();
        const count = bench.sent.length;
        bench.isLost = true;
        bench.run(1000, () => bench.sent.length > count);
        bench.isLost = false;
        bench.run(1000);
        assert.equal(bench.control.phase, 'running');
        bench.isLost = true;
        const from = bench.now;
        bench.run(5000, () => bench.control.phase === 'stopping');
        assert.ok(bench.now - from <= LOST_ANSWER + bench.delay + 10);
        bench.run(30_000);
        assert.equal(bench.control.reason?.id, 'answer');
        // Nobody saw that it stands.
        assert.equal(bench.control.mayTurn, true);
    });

    test('a wheel that never stands', () => {
        const bench = new Bench().toReady().toRunning();
        bench.control.stop(null, bench.now);
        bench.run(30_000, () => {
            bench.controller.rpm = 200;

            return bench.control.phase === 'done';
        });
        assert.equal(bench.control.phase, 'done');
        assert.equal(bench.control.mayTurn, true);
    });

    test('without the app, the controller stops by itself', () => {
        const { controller, now } = new Bench().toReady().toRunning();
        controller.step(now + 520);
        assert.equal(controller.isRemote, false);
        controller.step(now + 10_000);
        assert.equal(controller.rpm, 0);
    });
});
