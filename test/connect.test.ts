import assert from 'node:assert/strict';
import { BehaviorSubject } from 'rxjs';
import { test } from 'node:test';
import { wait } from './helpers';
import { ConnectService } from '../src/services/connect.service';
import { Problem } from '../src/controller/problem';
import { SerialMethod, SerialState } from '../src/services/serial.service';

(globalThis as any).__REVVIA_VERSION__ = 'test';

const setup = () => {
    const calls: unknown[][] = [];
    const opened: unknown[] = [];
    const results = {
        bluetooth: async () => true,
        serial: async (): Promise<boolean> => true,
    };
    const serialState = new BehaviorSubject(SerialState.CLOSED);
    const bluetooth = {
        connect: (again: boolean) => {
            calls.push(['bluetooth', again]);

            return results.bluetooth();
        },
        disconnect: () => calls.push(['bluetooth disconnect']),
        supported: () => false,
    };
    const serial = {
        connect: (method: SerialMethod) => {
            calls.push(['serial', method]);

            return results.serial();
        },
        disconnect: () => calls.push(['serial disconnect']),
        isClosing: () => serialState.getValue() === SerialState.CLOSING,
        methods: () => [SerialMethod.WEB_SERIAL, SerialMethod.WEB_USB],
        state: () => serialState,
        supported: () => true,
    };
    const service = new ConnectService(
        bluetooth as any,
        serial as any,
        { open: (x: unknown) => opened.push(x) } as any
    );

    return { bluetooth, calls, opened, results, serial, serialState, service };
};

test('connects and opens what was connected', async () => {
    const t = setup();
    assert.equal(t.service.supported, true);
    assert.equal(await t.service.connect('bluetooth'), true);
    assert.equal(await t.service.connect(SerialMethod.WEB_USB), true);
    assert.deepEqual(t.opened, [t.bluetooth, t.serial]);
    assert.deepEqual(t.calls, [
        ['bluetooth', false],
        ['serial', SerialMethod.WEB_USB],
    ]);
    assert.deepEqual(t.service.snapshot(), {
        cancelled: false,
        error: null,
        waiting: false,
        way: SerialMethod.WEB_USB,
    });
});

test('offers the apps with Bluetooth only on an iPhone or iPad without it', (t) => {
    const before = Object.getOwnPropertyDescriptor(globalThis, 'navigator')!;
    t.after(() => Object.defineProperty(globalThis, 'navigator', before));
    const mac =
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15';

    for (const [userAgent, maxTouchPoints, supported, expected] of [
        ['Mozilla/5.0 (iPhone; CPU iPhone OS 18_5)', 5, false, true],
        ['Mozilla/5.0 (iPhone; CPU iPhone OS 18_5)', 5, true, false],
        ['Mozilla/5.0 (iPad; CPU OS 12_5)', 5, false, true],
        // An iPad
        [mac, 5, false, true],
        [mac, 5, true, false],
        [mac, 0, false, false],
        ['Mozilla/5.0 (Linux; Android 16) Firefox/146.0', 5, false, false],
        ['Mozilla/5.0 (Windows NT 10.0) Firefox/146.0', 10, false, false],
    ] as const) {
        Object.defineProperty(globalThis, 'navigator', {
            configurable: true,
            value: { maxTouchPoints, userAgent },
        });
        const { bluetooth, serial } = setup();
        bluetooth.supported = () => supported;
        const service = new ConnectService(
            bluetooth as any,
            serial as any,
            {} as any
        );
        assert.equal(service.bluetoothApps, expected, userAgent);
    }
});

test('notices Bluetooth that an extension adds after the start', () => {
    const { bluetooth, serial } = setup();
    serial.supported = () => false;
    const late = new ConnectService(bluetooth as any, serial as any, {} as any);
    assert.equal(late.supported, false);
    bluetooth.supported = () => true;
    assert.equal(late.supported, true);
    assert.equal(late.bluetoothSupported, true);
    assert.equal(late.bluetoothApps, false);
});

test('connects again with the last adapter', async () => {
    const t = setup();
    assert.equal(await t.service.reconnect(), false, 'there is none yet');
    assert.deepEqual(t.calls, []);
    await t.service.connect('bluetooth');
    await t.service.reconnect();
    assert.deepEqual(t.calls.at(-1), ['bluetooth', true]);
});

test('closing the list is not a problem, and nothing is opened', async () => {
    const t = setup();
    t.results.serial = async () => false;
    assert.equal(await t.service.connect(SerialMethod.WEB_SERIAL), false);
    assert.deepEqual(t.opened, []);
    const { cancelled, error } = t.service.snapshot();
    assert.deepEqual([cancelled, error], [true, null]);
    assert.equal(t.service.otherSerialMethod(), null);
    t.service.clear();
    assert.equal(t.service.snapshot().cancelled, false);
});

test('the other way for cables is only offered after a failure', async () => {
    const t = setup();
    t.results.serial = () =>
        Promise.reject(new Problem('cableOpen', 'REV_1 broken'));
    assert.equal(t.service.otherSerialMethod(), null);
    assert.equal(await t.service.connect(SerialMethod.WEB_SERIAL), false);
    assert.match(t.service.snapshot().error!, /could not be opened.*REV_1/);
    assert.equal(t.service.otherSerialMethod(), SerialMethod.WEB_USB);
    t.results.serial = async () => true;
    await t.service.connect(SerialMethod.WEB_USB);
    assert.equal(t.service.snapshot().error, null);
    assert.equal(t.service.otherSerialMethod(), null);
    t.results.bluetooth = () => Promise.reject(new Error('odd'));
    await t.service.connect('bluetooth');
    assert.equal(t.service.otherSerialMethod(), null);
});

test('an attempt that was stopped says nothing', async () => {
    for (const fails of [false, true]) {
        const t = setup();
        let finish = () => {};
        t.results.bluetooth = () =>
            new Promise((resolve, reject) => {
                finish = () =>
                    fails ? reject(new Error('late')) : resolve(false);
            });
        const connecting = t.service.connect('bluetooth');
        t.service.cancel();
        assert.deepEqual(t.calls.slice(1), [
            ['bluetooth disconnect'],
            ['serial disconnect'],
        ]);
        finish();
        assert.equal(await connecting, false);
        const { cancelled, error } = t.service.snapshot();
        assert.deepEqual([cancelled, error], [false, null]);
    }
});

test('waits until the last cable is closed', async () => {
    const t = setup();
    t.serialState.next(SerialState.CLOSING);
    const connecting = t.service.connect(SerialMethod.WEB_SERIAL);
    assert.equal(t.service.snapshot().waiting, true);
    await wait(5);
    assert.deepEqual(t.calls, []);
    t.serialState.next(SerialState.CLOSED);
    assert.equal(await connecting, true);
    assert.equal(t.service.snapshot().waiting, false);
});

test('a second tap while the last cable closes connects once', async () => {
    const t = setup();
    t.serialState.next(SerialState.CLOSING);
    const both = [
        t.service.connect(SerialMethod.WEB_SERIAL),
        t.service.connect(SerialMethod.WEB_SERIAL),
    ];
    t.serialState.next(SerialState.CLOSED);
    assert.deepEqual(await Promise.all(both), [false, true]);
    assert.deepEqual(t.calls, [['serial', SerialMethod.WEB_SERIAL]]);
    const { cancelled, error, waiting } = t.service.snapshot();
    assert.deepEqual([cancelled, error, waiting], [false, null, false]);
});

test('cancelling while the last cable closes does not connect', async () => {
    const t = setup();
    t.serialState.next(SerialState.CLOSING);
    const connecting = t.service.connect(SerialMethod.WEB_SERIAL);
    t.service.cancel();
    assert.equal(t.service.snapshot().waiting, false);
    t.calls.length = 0;
    t.serialState.next(SerialState.CLOSED);
    assert.equal(await connecting, false);
    assert.deepEqual(t.calls, [], 'no list of devices');
    assert.deepEqual(t.opened, []);
    assert.equal(t.service.snapshot().cancelled, false);
});

test('cancelling forgets the last problem', async () => {
    const t = setup();
    t.results.bluetooth = () => Promise.reject(new Error('odd'));
    await t.service.connect('bluetooth');
    assert.ok(t.service.snapshot().error);
    t.service.cancel();
    assert.equal(t.service.snapshot().error, null);
});
