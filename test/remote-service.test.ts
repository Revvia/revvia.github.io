import assert from 'node:assert/strict';
import { describe, test, TestContext } from 'node:test';
import { BehaviorSubject, Subject } from 'rxjs';
import { BusyService } from '../src/pwa/busy.service';
import { ControllerService } from '../src/services/controller.service';
import type { TransportState } from '../src/services/controller.service';
import { di } from 'fudgel';
import { MessageService, MessageState } from '../src/services/message.service';
import { Problem } from '../src/controller/problem';
import { REMOTE_LEVELS } from '../src/controller/remote-control';
import { RemoteController, remotePort } from './remote-controller';
import { RemoteService } from '../src/services/remote.service';
import { SettingsService } from '../src/services/settings.service';
import { showPayload, ShowKind } from '../src/controller/protocol';
import { TabLockService } from '../src/services/tab-lock.service';
import { until, wait } from './helpers';

// Remote control in real time: everything between the port and the page is real.

const LIMITS = REMOTE_LEVELS[1];
const connect = async (t: TestContext, locks: LockManager | null = null) => {
    const vehicle = new RemoteController();
    const { port, ready } = remotePort(vehicle);
    const messages = new MessageService();
    const settings = new SettingsService();
    const transport = new BehaviorSubject<TransportState>('closed');
    messages
        .state()
        .subscribe((x) =>
            transport.next(x === MessageState.OPEN ? 'open' : 'closed')
        );
    const lost = new Subject<Error>();
    const controller = new ControllerService(
        {
            cancelFirmware: () => assert.fail('This uploads nothing'),
            close: () => ready.next(false),
            events: new Subject<string>(),
            lost,
            messages: messages.listen(),
            raw: new Subject<Uint8Array>(),
            restart: () => false,
            send: (x) => messages.sendMessage(x),
            sendFirmware: () => assert.fail('This uploads nothing'),
            sendPage: () => assert.fail('This never writes'),
            sendRemote: (order, sending) => messages.sendRemote(order, sending),
            sendAdapterChannel: () => assert.fail('Not the blue adapter'),
            sendAdapterRestart: () => assert.fail('This never restarts'),
            sendRestart: () => assert.fail('This never restarts'),
            state: transport,
        },
        settings,
        new TabLockService(locks)
    );
    const remote = new RemoteService(controller);
    const unplug = () => {
        ready.next(false);
        lost.next(new Problem('disconnected', 'REV_4042 Unplugged'));
    };
    t.after(() => {
        remote.stop();
        ready.next(false);
    });
    messages.open(port as any);
    await until('live', () => controller.snapshot().state === 'live');

    return {
        controller,
        messages,
        port,
        ready,
        remote,
        settings,
        unplug,
        vehicle,
    };
};
type Tab = Awaited<ReturnType<typeof connect>>;

const phaseIs = (tab: Tab, phase: string) =>
    until(phase, () => tab.remote.snapshot().phase === phase);
const run = async (tab: Tab) => {
    const done = tab.remote.start(LIMITS);
    await phaseIs(tab, 'ready');
    assert.equal(tab.remote.press('forward'), true);
    await until('it turns', () => tab.vehicle.rpm > 5);

    return done;
};
const step = (vehicle: RemoteController) => vehicle.step(performance.now());

test('from start to end', async (t) => {
    const tab = await connect(t);
    const { controller, remote, vehicle } = tab;
    let busy = 0;
    t.mock.method(di(BusyService), 'begin', () => {
        busy += 1;

        return () => void (busy -= 1);
    });
    const phases: string[] = [];
    remote.state().subscribe(({ phase }) => {
        if (phases.at(-1) !== phase) {
            phases.push(phase);
        }
    });
    const done = remote.start(LIMITS);
    assert.equal(controller.snapshot().state, 'remote');
    assert.equal(busy, 1);
    await phaseIs(tab, 'ready');
    assert.equal(vehicle.rpm, 0);
    // Reading and writing wait.
    await assert.rejects(
        controller.whileWriting(async () => {}),
        /REV_4720/
    );
    remote.press('forward');
    await until('it turns', () => vehicle.rpm > 5);
    const count = vehicle.received.length;
    remote.release();
    await until('released', () => vehicle.received.length > count);
    assert.equal(vehicle.received[count].throttle, 4672);
    assert.equal(vehicle.received[count].isRemote, true);
    remote.stop();
    await done;
    assert.deepEqual(phases, [
        'idle',
        'reading',
        'watching',
        'taking',
        'ready',
        'running',
        'ready',
        'stopping',
        'coasting',
        'done',
    ]);
    const { mayTurn, reason, wasInControl } = remote.snapshot();
    assert.deepEqual([mayTurn, reason, wasInControl], [false, null, true]);
    assert.equal(busy, 0);
    // The app goes on as before, and never sends anything else for remote control.
    await until('live', () => controller.snapshot().state === 'live');
    const last = vehicle.received.findLastIndex((x) => x.isRemote);
    await wait(400);
    assert.equal(
        vehicle.received.findLastIndex((x) => x.isRemote),
        last
    );
    assert.deepEqual(vehicle.wrong, []);
    remote.close();
    assert.equal(remote.snapshot().phase, 'idle');
});

// Alone, because it is about the whole page
test('the highest throttle changes between two presses', async (t) => {
    const tab = await connect(t);
    const { remote, vehicle } = tab;
    const [low, , , high] = REMOTE_LEVELS;
    // Nothing is in control yet.
    assert.equal(remote.changeLimits(high), false);
    const done = remote.start(low);
    await phaseIs(tab, 'ready');
    remote.press('forward');
    assert.equal(remote.changeLimits(high), false);
    remote.release();
    assert.equal(remote.changeLimits(high), true);
    assert.equal(remote.press('forward'), true);
    // More than 5 %, which was allowed before
    await until('it is higher', () => vehicle.received.at(-1)!.throttle > 8400);
    tab.unplug();
    await done;
    assert.equal(remote.snapshot().reason?.id, 'lost');
    assert.equal(remote.changeLimits(low), false);
});

test('the message that stops it leaves at once', async (t) => {
    const tab = await connect(t);
    t.after(() => ((document as any).visibilityState = 'visible'));
    const done = run(tab);
    await until('it turns', () => tab.vehicle.rpm > 5);
    const from = performance.now();
    (document as any).visibilityState = 'hidden';
    document.dispatchEvent(new Event('visibilitychange'));
    await done;
    const after = tab.vehicle.received.filter((x) => x.time > from);
    assert.equal(after[0].throttle, 4672);
    assert.ok(after[0].time - from < 180, `${after[0].time - from}`);
    assert.ok(after.slice(1).every((x) => !x.isRemote));
    assert.deepEqual(tab.remote.snapshot().reason, { id: 'hidden' });
});

// Each has its own app, so they can run at the same time.
describe('other ends', { concurrency: true }, () => {
    test('without the connection, the controller stops by itself', async (t) => {
        const tab = await connect(t);
        const done = run(tab);
        await until('it turns', () => tab.vehicle.rpm > 5);
        tab.unplug();
        await done;
        const { mayTurn, reason } = tab.remote.snapshot();
        assert.equal(mayTurn, true);
        assert.equal(reason?.id, 'lost');
        assert.equal(tab.remote.press('forward'), false);
        await wait(600);
        step(tab.vehicle);
        assert.equal(tab.vehicle.isRemote, false);
    });

    test('the lock for sending is free after the connection was lost', async (t) => {
        const tab = await connect(t, navigator.locks);
        const done = run(tab);
        await until('it turns', () => tab.vehicle.rpm > 5);
        // Between two messages
        const count = tab.vehicle.received.length;
        await until('sent', () => tab.vehicle.received.length > count);
        await wait(50);
        tab.unplug();
        await done;
        tab.ready.next(true);
        tab.messages.open(tab.port as any);
        await until(
            'live again',
            () => tab.controller.snapshot().state === 'live'
        );
    });

    test('stopping does not wait for the timer', async (t) => {
        const tab = await connect(t);
        const done = run(tab);
        await until('it turns', () => tab.vehicle.rpm > 5);
        const count = tab.vehicle.received.length;
        await until('sent', () => tab.vehicle.received.length > count);
        // More than the least time between two messages, less than the usual one
        await wait(120);
        const before = tab.vehicle.received.length;
        tab.remote.stop();

        // No timer can run meanwhile.
        for (let i = 0; i < 50; i += 1) {
            await Promise.resolve();
        }

        assert.equal(tab.vehicle.received.length, before + 1);
        assert.equal(tab.vehicle.received[before].throttle, 4672);
        await done;
    });

    test('why it stopped stays, when the connection ends after it', async (t) => {
        const tab = await connect(t);
        const done = run(tab);
        await until('it turns', () => tab.vehicle.rpm > 5);
        tab.remote.stop({ id: 'idle' });
        // The page knows it at once.
        assert.equal(tab.remote.snapshot().phase, 'stopping');
        assert.equal(tab.remote.snapshot().reason?.id, 'idle');
        tab.unplug();
        await done;
        assert.deepEqual(tab.remote.snapshot().reason, { id: 'idle' });
        assert.equal(tab.remote.snapshot().mayTurn, true);
    });

    test('everything that takes the page away', async (t) => {
        const tab = await connect(t);
        // Nothing waits below, because the other tests run at the same time.
        const { document, window } = globalThis;
        const page = new EventTarget();
        const file = new EventTarget();
        Object.assign(globalThis, { document: file, window: page });

        try {
            for (const [target, name] of [
                [page, 'blur'],
                [page, 'pagehide'],
                [page, 'beforeunload'],
                [file, 'freeze'],
            ] as const) {
                const service = new RemoteService(tab.controller) as any;
                const calls: unknown[] = [];
                service.release = () => calls.push('release');
                service.stop = (x: unknown) => calls.push(x);
                service._listen(true);
                target.dispatchEvent(new Event(name));
                service._listen(false);
                target.dispatchEvent(new Event(name));
                const expected = name === 'blur' ? 'release' : { id: 'left' };
                assert.deepEqual(calls, [expected], name);
            }
        } finally {
            Object.assign(globalThis, { document, window });
        }
    });

    test('stopping while the settings are read', async (t) => {
        const tab = await connect(t);
        const done = tab.remote.start(LIMITS);
        tab.remote.stop();
        await done;
        assert.equal(tab.remote.snapshot().reason, null);
        assert.equal(tab.remote.snapshot().wasInControl, false);
        assert.ok(tab.vehicle.received.every((x) => !x.isRemote));
    });

    test('settings that differ each time', async (t) => {
        const tab = await connect(t);
        const done = tab.remote.start(LIMITS);
        const timer = setInterval(() => (tab.vehicle.settings[108] += 1), 5);
        t.after(() => clearInterval(timer));
        await done;
        assert.equal(tab.remote.snapshot().reason?.id, 'unread');
        assert.ok(tab.vehicle.received.every((x) => !x.isRemote));
    });

    test('without a connection', async (t) => {
        const tab = await connect(t);
        tab.unplug();
        await tab.remote.start(LIMITS);
        const { mayTurn, phase, reason } = tab.remote.snapshot();
        assert.deepEqual([mayTurn, phase, reason?.id], [false, 'done', 'lost']);
    });

    test('nothing without an order from the decider', async (t) => {
        const { messages, vehicle } = await connect(t);
        const payload = showPayload(vehicle.settings, ShowKind.BATTERY);
        payload[10] = 0x55;
        const count = vehicle.received.filter((x) => x.isRemote).length;

        for (const bad of [undefined, {}, payload]) {
            await assert.rejects(messages.sendRemote(bad as any, () => {}));
        }

        await assert.rejects(messages.sendMessage(payload));
        assert.equal(vehicle.received.filter((x) => x.isRemote).length, count);
    });
});
