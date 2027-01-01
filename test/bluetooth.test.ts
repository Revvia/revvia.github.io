import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { di } from 'fudgel';
import { LogService } from '../src/services/log.service';
import { problemText } from '../src/controller/problem';
import { setImmediate as settle } from 'node:timers/promises';
import { until, wait } from './helpers';
import {
    BluetoothService,
    BluetoothState,
} from '../src/services/bluetooth.service';

const events: string[] = [];
di(LogService)
    .events()
    .subscribe((message) => events.push(message));
beforeEach(() => void events.splice(0));

class Characteristic extends EventTarget {
    failWrites = false;
    holdWrites: Promise<void> | null = null;
    uuid: string;
    value?: DataView;
    writes: number[][] = [];

    constructor(
        id = 'ffe1',
        public properties: Record<string, boolean> = {
            notify: true,
            writeWithoutResponse: true,
        }
    ) {
        super();
        this.uuid = `0000${id}-0000-1000-8000-00805f9b34fb`;
    }

    notifications: string[] = [];

    async startNotifications() {
        this.notifications.push('start');
    }

    async stopNotifications() {
        this.notifications.push('stop');
        throw new Error('Not on');
    }

    async writeValue(chunk: Uint8Array) {
        // Android refuses to write to a characteristic that isn't writable.
        if (
            this.failWrites ||
            !(this.properties.write || this.properties.writeWithoutResponse)
        ) {
            throw new Error('write failed');
        }

        this.writes.push([...chunk]);
        await this.holdWrites;
    }

    notify(value: DataView) {
        this.value = value;
        this.dispatchEvent(new Event('characteristicvaluechanged'));
    }
}

class Device extends EventTarget {
    characteristic = new Characteristic();
    characteristics = [this.characteristic];
    describable = true;
    // How many attempts to connect fail
    failures = 0;
    connects = 0;
    hold: Promise<void> | null = null;
    name = 'fake';
    gatt = {
        connected: false,
        connect: async () => {
            this.connects += 1;
            await this.hold;

            if (this.failures) {
                this.failures -= 1;
                throw new Error('Connection attempt failed');
            }

            this.gatt.connected = true;

            const service = {
                getCharacteristics: async () => this.characteristics,
                uuid: '0000ffe0-0000-1000-8000-00805f9b34fb',
            };

            return {
                getPrimaryService: async () => service,
                getPrimaryServices: async () => {
                    if (!this.describable) {
                        throw new Error('no list');
                    }

                    return [service];
                },
            };
        },
        // Like Chrome, this also sends the event.
        disconnect: () => {
            if (this.gatt.connected) {
                this.drop();
            }
        },
    };

    drop() {
        this.gatt.connected = false;
        this.dispatchEvent(new Event('gattserverdisconnected'));
    }
}

const setup = () => {
    const device = new Device();
    Object.defineProperty(globalThis, 'navigator', {
        configurable: true,
        value: { bluetooth: { requestDevice: async () => device } },
    });
    const service = new BluetoothService();
    service.timing.retry = 2;
    const lost: string[] = [];
    service.lost().subscribe((error) => lost.push(error.message));
    const received: number[][] = [];
    const states: BluetoothState[] = [];
    service.receive().subscribe((bytes) => received.push([...bytes]));
    service.state().subscribe((state) => states.push(state));

    return { device, lost, received, service, states };
};

test('turns notifications off first, because the last ones can be lost', async () => {
    const { device, service } = setup();
    await service.connect();
    assert.deepEqual(device.characteristic.notifications, ['stop', 'start']);
});

test('delivers only the bytes of the notification', async () => {
    const { device, received, service } = setup();
    await service.connect();
    const buffer = Uint8Array.from([9, 9, 1, 2, 3, 9]).buffer;
    device.characteristic.notify(new DataView(buffer, 2, 3));
    assert.deepEqual(received, [[1, 2, 3]]);
});

test('writes in the only way that the adapter has, else like before', async () => {
    const without = { notify: true, writeWithoutResponse: true };
    const withResponse = { notify: true, write: true };

    for (const [properties, modern, expected] of [
        [without, true, 'writeValueWithoutResponse'],
        [withResponse, true, 'writeValueWithResponse'],
        // Chrome chooses then, and not the same on every system.
        [{ ...without, ...withResponse }, true, 'writeValue'],
        [without, false, 'writeValue'],
        [withResponse, false, 'writeValue'],
    ] as const) {
        const { device, service } = setup();
        const characteristic = new Characteristic('ffe1', properties);
        device.characteristics = [characteristic];
        const calls: unknown[] = [];

        for (const name of [
            'writeValue',
            ...(modern
                ? ['writeValueWithResponse', 'writeValueWithoutResponse']
                : []),
        ]) {
            Object.assign(characteristic, {
                async [name](this: unknown, chunk: Uint8Array) {
                    assert.equal(this, characteristic);
                    calls.push([name, ...chunk]);
                },
            });
        }

        await service.connect();
        await service.sendBytes(Uint8Array.of(1, 2));
        assert.deepEqual(calls, [[expected, 1, 2]]);
        await service.disconnect();
    }
});

test('reconnects once per drop and does not duplicate bytes', async () => {
    const { device, received, service, states } = setup();
    await service.connect();

    for (let i = 0; i < 3; i += 1) {
        device.drop();
        await settle();
        assert.equal(states.at(-1), BluetoothState.CONNECTED);
    }

    assert.equal(device.connects, 4);
    device.characteristic.notify(new DataView(Uint8Array.of(7).buffer));
    assert.deepEqual(received, [[7]]);
});

test('disconnecting while reconnecting stays disconnected', async () => {
    const { device, service, states } = setup();
    await service.connect();
    let release = () => {};
    device.hold = new Promise((resolve) => (release = resolve));
    device.drop();
    await service.disconnect();
    release();
    await settle();
    assert.equal(states.at(-1), BluetoothState.CLOSED);
    assert.equal(device.gatt.connected, false);
});

test('sends 20 bytes at a time and stops after a failure', async () => {
    const { device, service } = setup();
    await service.connect();
    const message = Uint8Array.from({ length: 24 }, (_, i) => i);
    await service.sendBytes(message);
    assert.deepEqual(
        device.characteristic.writes.map((chunk) => chunk.length),
        [20, 4]
    );
    device.characteristic.failWrites = true;
    await assert.rejects(service.sendBytes(message), /write failed/);
    device.characteristic.failWrites = false;
    await assert.rejects(service.sendBytes(message), /write failed/);
    assert.equal(device.characteristic.writes.length, 2);
    await service.disconnect();
    await service.connect();
    await service.sendBytes(message);
    assert.equal(device.characteristic.writes.length, 4);
});

test('writes to another characteristic when the first only notifies', async () => {
    const { device, received, service } = setup();
    const writable = new Characteristic('ffe2', { write: true });
    device.characteristic.properties = { notify: true };
    device.characteristics = [writable, device.characteristic];
    await service.connect();
    await service.sendBytes(Uint8Array.of(1, 2));
    assert.deepEqual(writable.writes, [[1, 2]]);
    device.characteristic.notify(new DataView(Uint8Array.of(7).buffer));
    assert.deepEqual(received, [[7]]);
    assert.ok(events.includes('Adapter fake'));
    assert.ok(events.includes('Service ffe0: ffe2 (write), ffe1 (notify)'));
});

test('never writes to an unknown characteristic', async () => {
    const { device, service, states } = setup();
    const unknown = new Characteristic('ffe9', { write: true });
    device.characteristic.properties = { notify: true };
    device.characteristics = [device.characteristic, unknown];
    await assert.rejects(
        service.connect(),
        /REV_1006 .*can't send.*ffe1 \(notify\), ffe9 \(write\)/
    );
    assert.equal(states.at(-1), BluetoothState.CLOSED);
    assert.equal(device.gatt.connected, false);
    assert.ok(events.includes('Service ffe0: ffe1 (notify), ffe9 (write)'));
    assert.deepEqual(unknown.writes, []);
});

test('a failed write says where it was sent', async () => {
    const { device, service } = setup();
    await service.connect();
    device.characteristic.failWrites = true;
    await assert.rejects(
        service.sendBytes(Uint8Array.of(1)),
        /REV_1007 .*1 bytes to ffe1 \(writeWithoutResponse, notify\).*write failed/
    );
});

test('connects when the services can not be listed', async () => {
    const { device, service, states } = setup();
    device.describable = false;
    await service.connect();
    assert.equal(states.at(-1), BluetoothState.CONNECTED);
    assert.match(events.join('\n'), /Listing services failed.*no list/);
});

test('a reconnect that never finishes ends after a while', async () => {
    const { device, lost, service, states } = setup();
    service.timing.reconnect = 30;
    await service.connect();
    let release = () => {};
    device.hold = new Promise((resolve) => (release = resolve));
    device.drop();
    assert.equal(states.at(-1), BluetoothState.RECONNECTING);
    await until('the end', () => states.at(-1) === BluetoothState.CLOSED);
    assert.equal(lost.length, 1);
    assert.match(lost[0], /REV_1009 .*REV_1008/);
    // The phone connects after all, but nobody waits for it.
    release();
    await settle();
    assert.equal(device.gatt.connected, false);
    assert.equal(states.at(-1), BluetoothState.CLOSED);
    device.hold = null;
    assert.equal(await service.connect(), true);
    await service.disconnect();
    assert.equal(lost.length, 1, 'disconnecting on purpose is not a problem');
});

test('connecting has a time limit and can be cancelled', async () => {
    const { device, service, states } = setup();
    service.timing.connect = 5;
    device.hold = new Promise(() => {});
    await assert.rejects(service.connect(), /REV_1008/);
    assert.equal(states.at(-1), BluetoothState.CLOSED);
    service.timing.connect = 1000;
    let release = () => {};
    device.hold = new Promise((resolve) => (release = resolve));
    const connecting = service.connect();
    await settle();
    assert.equal(states.at(-1), BluetoothState.CONNECTING);
    await service.disconnect();
    release();
    assert.equal(await connecting, false);
    assert.equal(states.at(-1), BluetoothState.CLOSED);
    assert.equal(device.gatt.connected, false);
});

test('a late failure does not end the next connection', async () => {
    const { device, lost, service, states } = setup();
    await service.connect();
    let fail = (_error: Error) => {};
    device.hold = new Promise((_resolve, reject) => (fail = reject));
    device.drop();
    await service.disconnect();
    // The same device again
    device.hold = null;
    await service.connect();
    fail(new Error('too late'));
    await settle();
    assert.equal(states.at(-1), BluetoothState.CONNECTED);
    assert.equal(device.gatt.connected, true);
    assert.deepEqual(lost, []);
    // It is still a working connection that can reconnect.
    device.drop();
    await settle();
    assert.equal(states.at(-1), BluetoothState.CONNECTED);
    await service.disconnect();
});

test('a late success does not disturb the next connection', async () => {
    const { device, received, service, states } = setup();
    let release = () => {};
    device.hold = new Promise((resolve) => (release = resolve));
    const first = service.connect();
    await settle();
    await service.disconnect();
    device.hold = null;
    await service.connect();
    release();
    assert.equal(await first, false);
    await settle();
    assert.equal(states.at(-1), BluetoothState.CONNECTED);
    assert.equal(device.gatt.connected, true);
    device.characteristic.notify(new DataView(Uint8Array.of(7).buffer));
    assert.deepEqual(received, [[7]]);
    await service.disconnect();
});

test('closing the list of devices is not a problem, no Bluetooth is', async () => {
    const { service, states } = setup();
    const refuse = (name: string, message: string) =>
        ((navigator as any).bluetooth.requestDevice = async () => {
            throw new DOMException(message, name);
        });
    const explain = async () => {
        try {
            return await service.connect();
        } catch (error) {
            return problemText(error, (id) => id);
        } finally {
            assert.equal(states.at(-1), BluetoothState.CLOSED);
        }
    };
    refuse('NotFoundError', 'User cancelled the requestDevice() chooser.');
    assert.equal(await explain(), false);
    refuse('NotFoundError', 'Bluetooth adapter not available.');
    assert.equal(await explain(), 'problem.bluetoothUnavailable (REV_1002)');
    refuse('SecurityError', 'no');
    assert.equal(await explain(), 'problem.blocked (REV_1003)');
    refuse('NetworkError', 'Connection failed for unknown reason.');
    assert.equal(await explain(), 'problem.bluetoothUnreachable (REV_1004)');
});

test('connects to the last device again without asking', async () => {
    const { device, received, service, states } = setup();
    let asked = 0;
    (navigator as any).bluetooth.requestDevice = async () => {
        asked += 1;

        return device;
    };
    // There is no last one yet.
    await service.connect(true);
    assert.equal(asked, 1);
    await service.disconnect();
    assert.equal(await service.connect(true), true);
    assert.equal(asked, 1);
    assert.equal(states.at(-1), BluetoothState.CONNECTED);
    device.characteristic.notify(new DataView(Uint8Array.of(7).buffer));
    assert.deepEqual(received, [[7]]);
    await service.disconnect();
    await service.connect();
    assert.equal(asked, 2, 'another one can be chosen');
    await service.disconnect();
});

test('asks for the serial service, and shows every device', async () => {
    const { device, service } = setup();
    const options: any[] = [];
    (navigator as any).bluetooth.requestDevice = async (x: unknown) => {
        options.push(x);

        return device;
    };
    await service.connect();
    await service.disconnect();
    assert.equal(options.length, 1);
    assert.equal(options[0].acceptAllDevices, true);
    assert.equal(options[0].filters, undefined);
    // Without this one, the browser hides the service of every adapter.
    assert.ok(options[0].optionalServices.includes(0xffe0));
});

test('reconnecting tries again until it works', async () => {
    const { device, lost, received, service, states } = setup();
    await service.connect();
    states.length = 0;
    device.failures = 3;
    device.drop();
    await until('it works', () => states.at(-1) === BluetoothState.CONNECTED);
    assert.equal(device.connects, 5);
    assert.deepEqual(states, [
        BluetoothState.RECONNECTING,
        BluetoothState.CONNECTED,
    ]);
    assert.deepEqual(lost, []);
    device.characteristic.notify(new DataView(Uint8Array.of(7).buffer));
    assert.deepEqual(received, [[7]]);
    // And it can happen again.
    device.drop();
    await until('it works', () => states.at(-1) === BluetoothState.CONNECTED);
    await service.disconnect();
});

test('reconnecting pauses between attempts, and stops in time', async () => {
    const { device, lost, service, states } = setup();
    service.timing.retry = 20;
    service.timing.reconnect = 90;
    await service.connect();
    device.connects = 0;
    device.failures = Infinity;
    device.drop();
    await until('the end', () => states.at(-1) === BluetoothState.CLOSED);
    assert.ok(device.connects >= 2, `${device.connects} attempts`);
    // Without the pauses there are a lot more.
    assert.ok(device.connects <= 7, `${device.connects} attempts`);
    assert.equal(lost.length, 1);
    assert.match(lost[0], /REV_1009 .*attempt failed/);
    const count = device.connects;
    await wait(50);
    assert.equal(device.connects, count);
    assert.equal(lost.length, 1);
});

test('every drop has its own time to reconnect', async () => {
    const { device, lost, service, states } = setup();
    service.timing.reconnect = 60;
    await service.connect();

    for (let i = 0; i < 2; i += 1) {
        device.drop();
        await until(
            'it works',
            () => states.at(-1) === BluetoothState.CONNECTED
        );
        await service.sendBytes(Uint8Array.of(1));
        await wait(80);
    }

    assert.equal(device.connects, 3);
    assert.deepEqual(lost, []);
    await service.disconnect();
});

test('a phone that slept while reconnecting tries again when it wakes', async () => {
    const realNow = Date.now;

    for (const during of ['a pause', 'an attempt']) {
        for (const works of [true, false]) {
            const { device, lost, service, states } = setup();
            service.timing.retry = 20;
            service.timing.wake = 60;
            await service.connect();
            device.failures = Infinity;
            let fail = () => {};

            if (during === 'an attempt') {
                device.hold = new Promise(
                    (_resolve, reject) => (fail = () => reject(new Error('x')))
                );
            }

            device.drop();
            await until('an attempt', () => device.connects === 2);
            await settle();

            try {
                // Longer than timing.reconnect, and nothing ran.
                Date.now = () => realNow() + 60000;
                device.hold = null;
                device.failures = works ? 0 : Infinity;
                fail();
                await until('the end', () =>
                    [BluetoothState.CONNECTED, BluetoothState.CLOSED].includes(
                        states.at(-1)!
                    )
                );
                assert.ok(device.connects > 2, during);
                assert.equal(
                    states.at(-1),
                    works ? BluetoothState.CONNECTED : BluetoothState.CLOSED
                );
                assert.equal(lost.length, works ? 0 : 1);
            } finally {
                Date.now = realNow;
                await service.disconnect();
            }
        }
    }
});

test('cancelling between attempts stops them', async () => {
    const { device, lost, service, states } = setup();
    service.timing.retry = 10;
    await service.connect();
    device.failures = Infinity;
    device.drop();
    await until('a failed attempt', () => device.connects === 2);
    await wait(3);
    assert.equal(states.at(-1), BluetoothState.RECONNECTING);
    await service.disconnect();
    const count = device.connects;
    await wait(30);
    assert.equal(device.connects, count);
    assert.equal(states.at(-1), BluetoothState.CLOSED);
    assert.deepEqual(lost, []);
    // An old attempt doesn't disturb the next connection either.
    device.failures = 0;
    await service.connect();
    await wait(20);
    assert.equal(states.at(-1), BluetoothState.CONNECTED);
    assert.equal(device.gatt.connected, true);
    await service.disconnect();
});

test('cancelling as soon as it starts reconnecting wins', async () => {
    const { device, lost, service, states } = setup();
    await service.connect();
    service.state().subscribe((state) => {
        if (state === BluetoothState.RECONNECTING) {
            service.disconnect();
        }
    });
    device.drop();
    await wait(10);
    assert.equal(states.at(-1), BluetoothState.CLOSED);
    assert.equal(device.connects, 1);
    assert.deepEqual(lost, []);
});

test('an adapter that connects but never works does not go on forever', async () => {
    const { device, lost, service, states } = setup();
    service.timing.reconnect = 60;
    await service.connect();
    const message = new Uint8Array(24);
    await service.sendBytes(message);
    let restarts = 0;
    const restarting = service.state().subscribe((state) => {
        // Like the controller service, which can't send anything
        if (state === BluetoothState.CONNECTED && !lost.length) {
            restarts += 1;
            setTimeout(() => service.restart(), 5);
        }
    });
    await until('the end', () => states.at(-1) === BluetoothState.CLOSED);
    assert.ok(restarts > 2 && restarts < 20, `${restarts}`);
    assert.equal(lost.length, 1);
    assert.match(lost[0], /REV_1009/);
    assert.equal(device.gatt.connected, false);
    restarting.unsubscribe();
    // The next connection has all of its time again.
    states.length = 0;
    lost.length = 0;
    await service.connect(true);
    await service.sendBytes(message);
    await wait(70);
    device.drop();
    await until('it works', () => states.at(-1) === BluetoothState.CONNECTED);
    await service.disconnect();
});

test('a half-sent message is never continued after reconnecting', async () => {
    for (const end of ['drop', 'restart'] as const) {
        const { device, service, states } = setup();
        await service.connect();
        const { characteristic } = device;
        let release = () => {};
        characteristic.holdWrites = new Promise(
            (resolve) => (release = resolve)
        );
        const old = Uint8Array.from({ length: 24 }, () => 1);
        const sending = service.sendBytes(old);
        const refused = assert.rejects(sending, /REV_8291/);
        await settle();
        assert.equal(characteristic.writes.length, 1);

        if (end === 'drop') {
            device.drop();
        } else {
            assert.equal(service.restart(), true);
        }

        assert.equal(states.at(-1), BluetoothState.RECONNECTING);
        assert.equal(service.restart(), false, 'it already does');
        await until(
            'it works',
            () => states.at(-1) === BluetoothState.CONNECTED
        );
        // The same characteristic, and now the first part seems to be sent.
        characteristic.holdWrites = null;
        release();
        await refused;
        await settle();
        assert.equal(characteristic.writes.length, 1);
        await service.sendBytes(Uint8Array.from({ length: 24 }, () => 2));
        assert.deepEqual(
            characteristic.writes.map((x) => [x[0], x.length]),
            [
                [1, 20],
                [2, 20],
                [2, 4],
            ]
        );
        await service.disconnect();
        assert.equal(service.restart(), false);
    }
});

test('a message is not sent when the connection ends during its last part', async () => {
    const { device, service, states } = setup();
    await service.connect();
    const { characteristic } = device;
    let release = () => {};
    characteristic.holdWrites = new Promise((resolve) => (release = resolve));
    const refused = assert.rejects(
        service.sendBytes(Uint8Array.of(1)),
        /REV_8291/
    );
    await settle();
    assert.equal(characteristic.writes.length, 1);
    device.drop();
    await until('it works', () => states.at(-1) === BluetoothState.CONNECTED);
    release();
    await refused;
    await service.disconnect();
});

test('nothing arrives while reconnecting', async () => {
    const { device, received, service } = setup();
    // Nothing stops this timer, so the test ends after it.
    service.timing.reconnect = 50;
    await service.connect();
    device.hold = new Promise(() => {});
    device.drop();
    device.characteristic.notify(new DataView(Uint8Array.of(7).buffer));
    assert.deepEqual(received, []);
    await assert.rejects(service.sendBytes(Uint8Array.of(1)), /REV_3159/);
    await service.disconnect();
});
