import assert from 'node:assert/strict';
import { test } from 'node:test';
import { randomBytes } from 'node:crypto';
import * as esptool from '../src/adapter/esptool';
import { checkFirmware } from '../src/adapter/firmware';
import { Esp32Device, FLASH_BYTES } from './esp32-device';
import { install } from '../src/adapter/install';
import { Problem } from '../src/controller/problem';

// Random data doesn't get smaller, so it needs many blocks. The start is that of a
// program for this chip.
const firmware = new Uint8Array(randomBytes(300001));
firmware[0] = 0xe9;

const run = async (device: Esp32Device, timeLimit?: number) => {
    const progress: number[] = [];
    const steps: string[] = [];
    const log: string[] = [];
    let error: unknown = null;

    await install({
        esptool,
        firmware,
        log: (message) => log.push(message),
        onProgress: (part) => progress.push(part),
        onStep: (step) => steps.push(step),
        port: device as unknown as SerialPort,
        timeLimit,
    }).catch((problem) => (error = problem));

    return { error, log, progress, steps };
};

const assertUnchanged = (device: Esp32Device) => {
    assert.ok(device.flash.every((x) => x === 0x5a));
    assert.ok(!device.commands.includes(0x10), 'nothing was erased');
};

const assertProblem = (error: unknown, id: string) => {
    assert.ok(error instanceof Problem, `${error}`);
    assert.equal(error.id, id, error.message);
};

test('installs exactly the file, and nothing else', async () => {
    const device = new Esp32Device();
    const { error, progress, steps } = await run(device);

    assert.equal(error, null);
    assert.deepEqual(steps, [
        'connecting',
        'checking',
        'writing',
        'restarting',
    ]);
    assert.ok(device.flash.subarray(0, firmware.length).equals(firmware));
    // The rest of the last part is erased. Everything after it is as it was.
    const end = Math.ceil(firmware.length / 0x1000) * 0x1000;
    assert.ok(device.flash.subarray(end, FLASH_BYTES).every((x) => x === 0x5a));
    assert.ok(progress.length > 5);
    assert.deepEqual(
        progress,
        [...progress].sort((a, b) => a - b)
    );
    assert.equal(progress.at(-1), 1);
    // Never the command that erases everything
    assert.ok(!device.commands.includes(0xd0));
    assert.equal(device.isOpen, false);
});

test('never opens another device', async () => {
    for (const [usbVendorId, usbProductId] of [
        [0x1a86, 0x55d8],
        [0x16d0, 0x117e],
        [0x303a, 0x0009],
        [undefined, undefined],
    ]) {
        const device = new Esp32Device();
        device.usb = { usbProductId, usbVendorId };
        device.open = () => assert.fail('opened');
        const { error, steps } = await run(device);

        assertProblem(error, 'installOtherDevice');
        assert.deepEqual(steps, []);
    }
});

test('changes nothing on another board', async () => {
    const boards: [string, Partial<Esp32Device>][] = [
        ['ESP32-C3', { chipId: 5 }],
        ['an unknown chip', { chipId: 250 }],
        ['AtomS3R', { packageNumber: 1, psram: 1 }],
        ['more RAM', { psram: 2 }],
        ['4 MB of flash', { flashSize: 0x16 }],
        ['encrypted flash', { flashCrypt: 1 }],
        ['secure boot', { securityFlags: 1 }],
        ['secure download mode', { securityFlags: 4 }],
    ];

    for (const [name, change] of boards) {
        const device = Object.assign(new Esp32Device(), change);
        const { error } = await run(device);

        assertProblem(error, 'installOtherBoard');
        assertUnchanged(device);
        assert.equal(device.isOpen, false, name);
    }
});

test('says when the adapter is in use', async () => {
    const device = new Esp32Device();
    await device.open();

    assertProblem((await run(device)).error, 'installInUse');
    assertUnchanged(device);
});

test('says that it is incomplete when it is unplugged', async () => {
    const device = new Esp32Device();
    device.unplugAfter = 3;

    assertProblem((await run(device)).error, 'installIncomplete');

    // Connected again
    const next = new Esp32Device();
    next.flash = device.flash;
    assert.equal((await run(next)).error, null);
    assert.ok(next.flash.subarray(0, firmware.length).equals(firmware));
});

test('changes nothing when the adapter does not answer', async () => {
    const device = new Esp32Device();
    device.isSilent = true;

    assertProblem((await run(device, 1500)).error, 'installConnect');
    assertUnchanged(device);
    assert.equal(device.isOpen, false);
});

test('does not wait forever for a chip that takes no more data', async () => {
    const device = new Esp32Device();
    device.stallAfter = 2;

    assertProblem((await run(device, 1500)).error, 'installIncomplete');
});

test('finds a byte that was stored wrongly', async () => {
    const device = new Esp32Device();
    device.isFaulty = true;

    assertProblem((await run(device)).error, 'installIncomplete');
});

test('only takes the firmware with the right hash', async () => {
    const data = new Uint8Array([1, 2, 3]);
    const expected = {
        bytes: 3,
        path: '',
        sha256: '039058c6f2c0cb492c533b0a4d14ef77cc0f78abccced5287d84a1a2011cfb81',
    };

    await checkFirmware(data, expected);
    await assert.rejects(
        checkFirmware(new Uint8Array([1, 2, 4]), expected),
        (error) => error instanceof Problem && error.id === 'firmwareDamaged'
    );
    await assert.rejects(checkFirmware(data, { ...expected, bytes: 4 }));
});
