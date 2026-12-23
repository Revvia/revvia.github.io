import assert from 'node:assert/strict';
import { test } from 'node:test';
import { setImmediate as settle } from 'node:timers/promises';
import {
    BluetoothService,
    BluetoothState,
} from '../src/services/bluetooth.service';

class Characteristic extends EventTarget {
    failWrites = false;
    value?: DataView;
    writes: number[][] = [];

    async startNotifications() {}

    async writeValue(chunk: Uint8Array) {
        if (this.failWrites) {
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
    connects = 0;
    hold: Promise<void> | null = null;
    name = 'fake';
    gatt = {
        connected: false,
        connect: async () => {
            this.connects += 1;
            await this.hold;
            this.gatt.connected = true;

            return {
                getPrimaryService: async () => ({
                    getCharacteristic: async () => this.characteristic,
                }),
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
