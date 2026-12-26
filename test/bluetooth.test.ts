import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { di } from 'fudgel';
import { LogService } from '../src/services/log.service';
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
    const received: number[][] = [];
    const states: BluetoothState[] = [];
    service.receive().subscribe((bytes) => received.push([...bytes]));
    service.state().subscribe((state) => states.push(state));

    return { device, received, service, states };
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
