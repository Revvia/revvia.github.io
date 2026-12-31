import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import * as esptool from '../src/adapter/esptool';
import { di } from 'fudgel';
import { Esp32Device } from './esp32-device';
import { InstallService, InstallState } from '../src/services/install.service';
import { Problem } from '../src/controller/problem';
import { RecordingService } from '../src/services/recording.service';

const firmware = new Uint8Array(5000).fill(7);
let device: Esp32Device;
let requests: SerialPortRequestOptions[];
let choose: () => Promise<Esp32Device>;
let service: InstallService;
let states: InstallState[];

const last = () => states[states.length - 1];
const problemId = () => (last().error as Problem | null)?.id;

beforeEach(() => {
    device = new Esp32Device();
    requests = [];
    choose = async () => device;
    Object.defineProperty(globalThis, 'navigator', {
        configurable: true,
        value: {
            serial: {
                addEventListener: () => {},
                requestPort: (options: SerialPortRequestOptions) => {
                    requests.push(options);

                    return choose();
                },
            },
        },
    });
    service = new InstallService();
    service.loadEsptool = async () => esptool;
    service.loadFirmware = async () => firmware;
    states = [];
    service.state().subscribe((state) => states.push(state));
});

test('installs, and only offers ports of this chip', async () => {
    await service.install();

    assert.equal(last().step, 'done');
    assert.equal(last().error, null);
    assert.deepEqual(requests, [
        { filters: [{ usbProductId: 0x1001, usbVendorId: 0x303a }] },
    ]);
    assert.ok(device.flash.subarray(0, firmware.length).equals(firmware));
});

test('does nothing when no port is chosen', async () => {
    choose = async () => {
        throw new DOMException('', 'NotFoundError');
    };
    await service.install();

    assert.deepEqual(
        states.map((x) => x.step),
        ['idle']
    );
    assert.equal(last().error, null);
});

test('installs once when the button is used twice', async () => {
    await Promise.all([service.install(), service.install()]);

    assert.equal(last().step, 'done');
    assert.equal(device.commands.filter((x) => x === 0x10).length, 1);
});

test('does not open the adapter without the right file', async () => {
    service.loadFirmware = async () => {
        throw new Problem('firmwareDamaged', 'REV_1');
    };
    await service.install();

    assert.equal(problemId(), 'firmwareDamaged');
    assert.equal(last().step, 'idle');
    assert.deepEqual(device.commands, []);
});

test('does not interrupt a recording', async (context) => {
    const recordingService = di(RecordingService);
    context.mock.method(recordingService, 'snapshot', () => ({
        phase: 'recording',
    }));
    await service.install();

    assert.equal(problemId(), 'installRecording');
    assert.deepEqual(requests, []);
});
