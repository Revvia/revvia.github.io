import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { di } from 'fudgel';
import { LogService } from '../src/services/log.service';
import { problemText } from '../src/controller/problem';
import { setImmediate as settle } from 'node:timers/promises';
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

    async startNotifications() {}

    async writeValue(chunk: Uint8Array) {
        // Android refuses to write to a characteristic that isn't writable.
        if (
            this.failWrites ||
            !(this.properties.write || this.properties.writeWithoutResponse)
        ) {
            throw new Error('write failed');
        }

        this.writes.push([...chunk]);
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
    connects = 0;
    hold: Promise<void> | null = null;
    name = 'fake';
    gatt = {
        connected: false,
        connect: async () => {
            this.connects += 1;
            await this.hold;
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
        disconnect: () => {
            this.gatt.connected = false;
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
    const lost: string[] = [];
    service.lost().subscribe((error) => lost.push(error.message));
    const received: number[][] = [];
    const states: BluetoothState[] = [];
    service.receive().subscribe((bytes) => received.push([...bytes]));
    service.state().subscribe((state) => states.push(state));

    return { device, lost, received, service, states };
};

test('delivers only the bytes of the notification', async () => {
    const { device, received, service } = setup();
    await service.connect();
    const buffer = Uint8Array.from([9, 9, 1, 2, 3, 9]).buffer;
    device.characteristic.notify(new DataView(buffer, 2, 3));
    assert.deepEqual(received, [[1, 2, 3]]);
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

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

test('a reconnect that never finishes ends after a while', async () => {
    const { device, lost, service, states } = setup();
    service.timing.reconnect = 5;
    await service.connect();
    let release = () => {};
    device.hold = new Promise((resolve) => (release = resolve));
    device.drop();
    assert.equal(states.at(-1), BluetoothState.RECONNECTING);
    await wait(15);
    assert.equal(states.at(-1), BluetoothState.CLOSED);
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
