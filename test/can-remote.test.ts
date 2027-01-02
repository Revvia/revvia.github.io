import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { di } from 'fudgel';
import { beginTest, endTest, openTab, verdictOf, whenDone } from './write-tab';
import { BluetoothService } from '../src/services/bluetooth.service';
import { Bridge } from '../src/services/bridge';
import { isSameSettings } from '../src/controller/write-order';
import { RECORDED } from './votol-controller';
import { RemoteController } from './remote-controller';
import {
    REMOTE_LEVELS,
    remoteValuesOf,
} from '../src/controller/remote-control';
import { ReportService } from '../src/services/report.service';
import { remoteMessage } from '../src/controller/votol-can';
import { RemoteService } from '../src/services/remote.service';
import { settingsFromCan } from '../src/controller/can-block';
import { showPayload, ShowKind } from '../src/controller/protocol';
import { SimBridge } from './bridge-device';
import { unlocked } from '../src/controller/unlock';
import { until, wait } from './helpers';
import { VotolTalk } from '../src/controller/votol-talk';

// Remote control and the unlock through an adapter that only passes on CAN frames. The
// times are the real ones of the app where they decide something.

const bridgeTiming = Bridge.timing;
const talkTiming = VotolTalk.timing;
const SETTINGS = settingsFromCan(RECORDED);
const LEVEL = REMOTE_LEVELS[1];

beforeEach(() => {
    beginTest();
    Bridge.timing = { ...bridgeTiming, retry: 2, silence: 20, traffic: 2 };
    VotolTalk.timing = { ...talkTiming, storing: 15 };
});
afterEach(() => {
    endTest();
    Bridge.timing = bridgeTiming;
    VotolTalk.timing = talkTiming;
});

const start = async (prepare: (bridge: SimBridge) => void = () => {}) => {
    const bridge = new SimBridge();
    bridge.controller.unfinishedTime = 500;
    prepare(bridge);
    Object.defineProperty(globalThis, 'navigator', {
        configurable: true,
        value: {
            bluetooth: { requestDevice: async () => bridge },
            locks: navigator.locks,
        },
    });
    const bluetooth = new BluetoothService();
    bluetooth.timing.retry = 2;
    whenDone(() => bluetooth.disconnect());
    whenDone(() => assert.deepEqual(bridge.wrong.filter(Boolean), []));
    const tab = openTab(navigator.locks, {
        isBridge: () => bluetooth.isBridge,
        prepareWrite: () => bluetooth.prepareWrite(),
    });
    Object.assign(tab.controller.timing, {
        bridgeTimeout: 10000,
        liveTimeout: 2000,
        readTimeout: 2000,
        trust: 5000,
        writeTimeout: 2000,
    });
    await bluetooth.connect();
    await tab.connect({ ready: { next: () => {} } } as any, bluetooth);
    assert.equal(tab.controller.snapshot().state, 'live');

    return { ...tab, bluetooth, bridge };
};

const startMotor = async (delay = 0) => {
    const motor = new RemoteController();
    motor.settings.splice(0, SETTINGS.length, ...SETTINGS);
    const tab = await start((bridge) => {
        bridge.delay = delay;
        bridge.controller.motor = motor;
    });
    const remote = new RemoteService(tab.controller);
    whenDone(() => remote.stop());
    whenDone(() => assert.deepEqual(motor.wrong, []));

    return { ...tab, motor, remote };
};
type Motor = Awaited<ReturnType<typeof startMotor>>;

const phaseIs = ({ remote }: Motor, phase: string) =>
    until(phase, () => remote.snapshot().phase === phase);
const run = async (tab: Motor) => {
    const done = tab.remote.start(LEVEL);
    await phaseIs(tab, 'ready');
    assert.equal(tab.remote.press('forward'), true);
    await until('it turns', () => tab.motor.rpm > 5);

    return { done };
};
// The controller ends remote control by itself after 460 ms. Then the next one of these
// would begin it again.
const checkGaps = ({ motor }: Motor) => {
    const times = motor.received.filter((x) => x.isRemote).map((x) => x.time);
    const gaps = times.slice(1).map((x, i) => x - times[i]);
    assert.ok(Math.max(...gaps) < 450, `${gaps.map(Math.round)}`);
    assert.ok(Math.min(...gaps) > 50, `${gaps.map(Math.round)}`);
};

test('the message is the one of the blue adapter', () => {
    // Recorded on 2026-12-28: released, gear H
    const payload = showPayload(SETTINGS, ShowKind.BATTERY);
    payload.set([0x55, 0x12, 0x40, 0x02], 10);
    const values = remoteValuesOf(payload)!;
    assert.deepEqual(values, { bits: 2, throttle: 0x1240 });
    const frames = remoteMessage(values, {
        bytes: [0x51, 0x00, 0xd2, 0x05],
        weakFlux: 10,
    });
    assert.deepEqual(
        frames.map((x) => Buffer.from(x.data).toString('hex')),
        ['0955aaaa00551240', '020aaa05d20051ff']
    );
});

test('nothing else is taken for remote control', () => {
    const right = showPayload(SETTINGS, ShowKind.BATTERY);
    assert.equal(remoteValuesOf(right), null);
    right.set([0x55, 0x12, 0x40, 0x41], 10);
    assert.deepEqual(remoteValuesOf(right), { bits: 0x41, throttle: 0x1240 });

    for (const [at, value] of [
        // Another message
        [1, 0x50],
        [6, 1],
        // No remote control
        [10, 0x54],
        // Gear L or S, the brake, the lock, and the axes
        [13, 0],
        [13, 3],
        [13, 0x81],
        [13, 0x21],
        [13, 0x09],
        // Stores the calibration
        [15, 0x55],
    ]) {
        assert.equal(remoteValuesOf(right.with(at, value)), null, `${at}`);
    }
});

for (const delay of [0, 120]) {
    test(`turns the motor, ${delay} ms until an answer`, async () => {
        const tab = await startMotor(delay);
        const { motor, remote } = tab;
        const { done } = await run(tab);
        remote.release();
        await until('released', () => motor.received.at(-1)!.throttle === 4672);
        await until('it stands', () => remote.snapshot().isStanding);
        assert.equal(remote.press('reverse'), true);
        await until('it turns back', () => motor.rpm < -5);
        remote.stop();
        await done;
        const { mayTurn, reason, wasInControl } = remote.snapshot();
        assert.deepEqual([mayTurn, reason, wasInControl], [false, null, true]);
        checkGaps(tab);
        // At once, and not only after half a second
        const last = motor.received.findLastIndex((x) => x.isRemote);
        assert.equal(motor.received[last].throttle, 4672);
        const { time } = motor.received[last + 1];
        assert.ok(time - motor.received[last].time < 400);
        await until('live', () => tab.controller.snapshot().state === 'live');
    });
}

test('a missing answer ends it, and nothing begins it again', async () => {
    const tab = await startMotor();
    const { bridge, motor, remote } = tab;
    const noted: string[] = [];
    const report = di(ReportService);
    const { note } = report;
    report.note = (x) => void noted.push(x);
    whenDone(() => (report.note = note));
    const { done } = await run(tab);
    bridge.controller.silent = [0x09];
    const before = motor.received.length;
    const begin = performance.now();
    await until('no answer', () => remote.snapshot().phase === 'stopping');
    // Without waiting for two lost answers, and nothing more is sent
    assert.ok(performance.now() - begin < 600);
    const { length } = motor.received;
    assert.ok(length <= before + 1);
    assert.match(noted.join(), /REV_6337/);
    bridge.controller.silent = [];
    await done;
    const { mayTurn, reason } = remote.snapshot();
    assert.deepEqual([mayTurn, reason], [false, { id: 'answer' }]);
    const after = motor.received.slice(length);
    assert.ok(after.length);
    assert.ok(after.every((x) => !x.isRemote));
    // It would take the next message as the rest of an unfinished one.
    assert.ok(after[0].time - motor.received[length - 1].time > 800);
    checkGaps(tab);
});

test('a slow answer ends it too', async () => {
    const tab = await startMotor();
    const { bridge, motor, remote } = tab;
    const { done } = await run(tab);
    bridge.delay = 500;
    await until('too late', () => remote.snapshot().phase === 'stopping');
    bridge.delay = 0;
    const { length } = motor.received;
    await done;
    assert.equal(remote.snapshot().reason?.id, 'answer');
    assert.ok(motor.received.slice(length).every((x) => !x.isRemote));
});

test('another program that asks the controller ends it', async () => {
    const tab = await startMotor();
    const { done } = await run(tab);
    const hints: unknown[] = [];
    const watching = tab.bluetooth.hint().subscribe((x) => hints.push(x));
    whenDone(() => watching.unsubscribe());
    tab.bridge.disturb();
    await done;
    assert.ok(hints.includes('otherAdapter'));
    assert.equal(tab.remote.snapshot().reason?.id, 'answer');
    checkGaps(tab);
});

test('a message that waited for too long is never sent', async () => {
    const sent: number[] = [];
    const talk = new VotolTalk((frames) => {
        sent.push(frames[0].data[5]);

        return {
            reached: Promise.resolve(frames.length),
            written: Promise.resolve(),
        };
    });
    VotolTalk.timing = { ...talkTiming, answer: 200, quiet: 0 };
    (talk as any)._calibration = { bytes: [0x51, 0, 0xd2, 5], weakFlux: 10 };
    const reading = talk.ask({ kind: 'read' }).answer;
    const order = talk.ask({ bits: 1, kind: 'remote', throttle: 0x3000 });
    assert.equal((await reading).result, 'notAnswered');
    assert.equal((await order.answer).result, 'notSent');
    assert.deepEqual(sent, [0]);
});

test('a message is not sent after the page was asleep', async () => {
    const sent: number[] = [];
    const talk = new VotolTalk((frames) => {
        sent.push(frames[0].data[5]);

        return {
            reached: Promise.resolve(frames.length),
            written: Promise.resolve(),
        };
    });
    VotolTalk.timing = { ...talkTiming, quiet: 0 };
    (talk as any)._quietUntil = 0;
    (talk as any)._calibration = { bytes: [0x51, 0, 0xd2, 5], weakFlux: 10 };
    const order = talk.ask({ bits: 1, kind: 'remote', throttle: 0x3000 });
    // It is past the first look at the time, and waits for a timer.
    for (let i = 0; i < 20; i += 1) {
        await Promise.resolve();
    }
    const end = performance.now() + 150;
    while (performance.now() < end);
    assert.equal((await order.answer).result, 'notSent');
    assert.deepEqual(sent, []);
});

test('a repeated frame of an answer changes nothing', async () => {
    const tab = await startMotor();
    const { bridge, motor, remote } = tab;
    const { done } = await run(tab);
    bridge.controller.liveRepeats = 1;
    await wait(700);
    assert.equal(remote.snapshot().phase, 'running');
    remote.stop();
    await done;
    assert.equal(remote.snapshot().reason, null);
    assert.ok(motor.received.length > 3);
});

test('without the connection, the controller stops by itself', async () => {
    const tab = await startMotor();
    const { done } = await run(tab);
    await tab.bluetooth.disconnect();
    tab.controller.disconnect();
    await wait(600);
    tab.motor.step(performance.now());
    assert.equal(tab.motor.isRemote, false);
    tab.remote.stop();
    tab.unplug();
    await done;
});

for (const [version, writes, magics] of [
    ['94', 4, 1],
    // It stores 2.1 V as the real undervoltage.
    ['30', 2, 0],
] as const) {
    test(`unlocks a controller like version ${version}`, async () => {
        const { bridge, settings, write } = await start(({ controller }) => {
            controller.version = version;
            controller.memory[1] |= 0xf0;
            controller.running[1] |= 0xf0;
            controller.limits = { 2: 860, 7: 120, 9: 9960, 17: 120, 22: 3000 };
        });
        const { controller } = bridge;
        const before = settings.snapshot().controller!.original;
        assert.equal(write.cannotUnlock(before), null);
        await write.unlock(before, 550);
        assert.equal(write.snapshot().failure, null);
        assert.equal(write.snapshot().unlock?.result, 'unlocked');
        assert.deepEqual(
            [controller.writes, controller.restarts],
            [writes, writes]
        );
        assert.equal(controller.magics, magics);
        assert.ok(
            isSameSettings(settingsFromCan(controller.memory), unlocked(before))
        );
        assert.deepEqual(
            [controller.limits[7], controller.limits[17]],
            [550, 550]
        );
        assert.equal(verdictOf(write), 'kept');
    });
}

test('a version 30 that gets no whole write never gets the 2.1 V', async () => {
    const { bridge, settings, write } = await start(({ controller }) => {
        controller.version = '30';
        controller.memory[1] |= 0xf0;
        controller.running[1] |= 0xf0;
        controller.limits = { 2: 860, 7: 120, 9: 9960, 17: 120, 22: 3000 };
    });
    const { controller } = bridge;
    const before = settings.snapshot().controller!.original;
    const watching = write.state().subscribe(({ unlock }) => {
        // It shows what it got, but stores nothing.
        controller.misses = unlock?.step?.startsWith('brand') ? 16 : null;
    });
    whenDone(() => watching.unsubscribe());
    await write.unlock(before, 550);
    assert.equal(write.snapshot().unlock?.result, 'locked');
    assert.equal(controller.magics, 0);
    assert.equal(controller.writes, 1);
});
