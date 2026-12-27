import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { di } from 'fudgel';

// The services as the app uses them, connected to each other, with a pretend
// Bluetooth adapter and controller at the end.

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const until = async (what: string, condition: () => boolean) => {
    for (let i = 0; i < 2000; i += 1) {
        if (condition()) {
            return;
        }

        await wait(1);
    }

    assert.fail(`Never happened: ${what}`);
};
const bytes = (text: string) =>
    text
        .trim()
        .split(/\s+/)
        .map((x) => parseInt(x, 16));
const envelope = (payload: number[]) => {
    const message = [0xc0, 0x14, ...payload];

    return [...message, message.reduce((a, b) => a ^ b), 0x0d];
};
// From the protocol page
const PAGES = [
    '14 02 03 5c 02 3a 0a 00 78 22 60 02 26 05 d2 00 51',
    '00 dc 50 4b 64 0b b8 2e e0 17 70 04 25 08 78 1e 0a',
    '00 78 8c af b4 00 69 24 54 24 d4 0a 70 10 19 e8 71',
    '04 0c cc 03 e8 04 b0 51 44 14 01 2c 13 88 00 28 03',
    'c0 00 c0 00 c8 80 c0 0b c0 25 c3 11 c0 00 58 00 0a',
    'c0 00 c0 0f c0 8a c2 09 c1 10 c2 07 c0 00 cb 92 20',
    '3a c7 0f df 52 14 00 00 00 00 00 00 00 00 00 00 00',
].map(bytes);
// The faults 0 (the brake) and 2
const SHOW = bytes(
    '0d 59 42 03 46 ff f8 01 00 00 00 05 02 b8 5d 4b 22 d6 80 03'
);
const LDGET_MESSAGE =
    'c9 14 02 4c 44 47 45 54 00 00 00 00 00 00 00 00 00 00 00 00 00 00 81 0d';
const SHOW_MESSAGE =
    'c9 14 02 53 48 4f 57 00 00 00 00 00 aa 00 00 00 0a aa 05 d2 00 51 50 0d';
const toHex = (data: number[]) =>
    data.map((x) => x.toString(16).padStart(2, '0')).join(' ');

class Characteristic extends EventTarget {
    buffer: number[] = [];
    messages: string[] = [];
    properties = { notify: true, write: true };
    silent = false;
    uuid = '0000ffe1-0000-1000-8000-00805f9b34fb';
    value?: DataView;

    async startNotifications() {}

    async writeValue(chunk: Uint8Array) {
        this.buffer.push(...chunk);

        if (this.buffer.length < 24) {
            return;
        }

        const message = toHex(this.buffer.splice(0, 24));
        this.messages.push(message);

        if (this.silent) {
            return;
        }

        if (message === LDGET_MESSAGE) {
            for (let page = 7; page > 0; page -= 1) {
                this.reply([0x05, 0x52, page, ...PAGES[page - 1]]);
            }
        } else if (message === SHOW_MESSAGE) {
            this.reply(SHOW);
        }
    }

    // In parts of 20 bytes, like Bluetooth
    reply(payload: number[]) {
        const message = envelope(payload);
        setTimeout(() => {
            for (const part of [message.slice(0, 20), message.slice(20)]) {
                this.value = new DataView(Uint8Array.from(part).buffer);
                this.dispatchEvent(new Event('characteristicvaluechanged'));
            }
        });
    }
}

const characteristic = new Characteristic();
const service = {
    getCharacteristics: async () => [characteristic],
    uuid: '0000ffe0-0000-1000-8000-00805f9b34fb',
};
const device: any = Object.assign(new EventTarget(), { name: 'fake\nadapter' });
device.gatt = {
    connect: async () => ({
        getPrimaryService: async () => service,
        getPrimaryServices: async () => [service],
    }),
    disconnect: () => {},
};
const locks = { held: 0 };
Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: {
        bluetooth: { requestDevice: async () => device },
        wakeLock: {
            request: async () => {
                locks.held += 1;

                return Object.assign(new EventTarget(), {
                    release: async () => void (locks.held -= 1),
                });
            },
        },
    },
});
(globalThis as any).localStorage = { getItem: () => null, setItem: () => {} };

const { BluetoothService } = await import('../src/services/bluetooth.service');
const { CaptureService } = await import('../src/services/capture.service');
const { ControllerService } =
    await import('../src/services/controller.service');
const { HistoryService } = await import('../src/services/history.service');
const { MessageService } = await import('../src/services/message.service');
const { metrics } = await import('../src/controller/history');
const { SettingsService } = await import('../src/services/settings.service');
const { ToastService } = await import('../src/services/toast.service');

di(ToastService).popI18n = () => {};
// It keeps running after a failed test, and then the tests never end.
after(() => di(ControllerService).disconnect());

test('from connecting to the history, with everything in the capture', async () => {
    // Like bootstrap.ts
    const controllerService = di(ControllerService);
    const historyService = di(HistoryService);
    const bluetoothService = di(BluetoothService);
    controllerService.timing = {
        ...controllerService.timing,
        liveInterval: 2,
        liveTimeout: 50,
        readTimeout: 50,
        retryInterval: 5,
        settle: 5,
    };
    const faults: string[] = [];
    historyService.activeFaults().subscribe((x) => faults.push(x.join()));
    const states: string[] = [];
    controllerService
        .status()
        .subscribe(
            ({ state }) => state === states.at(-1) || states.push(state)
        );
    // Like the page for connecting
    const connect = async () => {
        assert.equal(await bluetoothService.connect(), true);
        di(MessageService).open(bluetoothService);
    };
    await connect();
    await until('data', () => historyService.history.samples.length > 2);
    assert.deepEqual(states, ['notConnected', 'connecting', 'reading', 'live']);
    assert.equal(di(SettingsService).getField('overvoltage'), 86);

    const { latest } = historyService;
    assert.equal(latest!.voltage, 83.8);
    assert.equal(latest!.rpm, 696);
    assert.equal(latest!.connection, 1);
    assert.equal(historyService.history.statistics(metrics[0])!.highest, 696);
    assert.deepEqual(
        historyService.faults.records().map((x) => [x.bit, x.active]),
        [[2, true]]
    );
    assert.deepEqual(faults, ['', '2'], 'only when they change');
    assert.equal(locks.held, 1, 'the screen stays on');

    controllerService.pause();
    await wait(5);
    assert.equal(locks.held, 0);
    assert.equal(historyService.faults.records()[0].active, false);
    assert.equal(faults.at(-1), '');
    controllerService.startLive();
    await until('live', () => controllerService.snapshot().state === 'live');
    await wait(1);
    assert.equal(locks.held, 1);

    // The vehicle is turned off and on.
    characteristic.silent = true;
    await until('silence', () => states.at(-1) === 'noAnswer');
    characteristic.silent = false;
    await until('data', () => states.at(-1) === 'live');

    // The connection drops and comes back.
    states.length = 0;
    device.dispatchEvent(new Event('gattserverdisconnected'));
    assert.equal(states.at(-1), 'reconnecting');
    await until('data', () => states.at(-1) === 'live');
    assert.ok(!states.includes('notConnected'));
    assert.equal(controllerService.snapshot().connection, 1);

    controllerService.disconnect();
    assert.equal(states.at(-1), 'notConnected');
    assert.equal(controllerService.snapshot().error, null);
    assert.equal(di(SettingsService).snapshot().view, 'last');
    await wait(5);
    assert.equal(locks.held, 0);
    assert.deepEqual(
        new Set(characteristic.messages),
        new Set([LDGET_MESSAGE, SHOW_MESSAGE])
    );

    const text = di(CaptureService).text();
    // Everything that was sent and received, as it was
    assert.match(text, /^\d+ TX 02 4c 44 47 45 54( 00){14}$/m);
    assert.match(
        text,
        /^\d+ RX c0 14 05 52 07 3a c7 0f df( [0-9a-f]{2}){11}$/m
    );
    assert.match(text, /^\d+ RX 00 00 [0-9a-f]{2} 0d$/m);
    assert.match(text, /^\d+ TX 02 53 48 4f 57 /m);
    assert.match(text, /^\d+ RX c0 14 0d 59 42 03 46 /m);
    assert.match(text, /^\d+ NOTE SETTINGS 14 02 03 5c .* 00 00$/m);
    assert.match(text, /^\d+ NOTE Adapter fake\\u000aadapter$/m);
    assert.match(text, /^\d+ NOTE Connected$/m);
    assert.match(text, /^\d+ NOTE Disconnected$/m);

    // The next one may be another vehicle, so statistics start over.
    const { length } = historyService.history.samples;
    await connect();
    await until('data', () => historyService.history.samples.length > length);
    assert.equal(historyService.latest!.connection, 2);
    controllerService.disconnect();
});
