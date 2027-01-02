import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createHash, randomBytes } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import * as esptool from '../src/adapter/esptool';
import {
    checkFirmware,
    FIRMWARE,
    loadFirmware,
    Program,
    PROGRAM_START,
    PROGRAMS,
} from '../src/adapter/firmware';
import { Esp32Device, FLASH_BYTES } from './esp32-device';
import { install } from '../src/adapter/install';
import { Problem } from '../src/controller/problem';

// Random data doesn't get smaller, so it needs many blocks.
const firmware = new Uint8Array(randomBytes(300001));
const md5 = (data: Uint8Array) => createHash('md5').update(data).digest('hex');
const TIMING = { close: 300, prepare: 20000, write: 20000 };

const run = async (
    device: Esp32Device,
    timing: Partial<typeof TIMING> = {},
    programs: Program[] = []
) => {
    const progress: number[] = [];
    const steps: string[] = [];
    const log: string[] = [];
    let error: unknown = null;

    const isPaired = await install({
        esptool,
        firmware,
        log: (message) => log.push(message),
        onProgress: (part) => progress.push(part),
        onStep: (step) => steps.push(step),
        port: device as unknown as SerialPort,
        programs,
        timing: { ...TIMING, ...timing },
    }).catch((problem) => {
        error = problem;

        return null;
    });

    return { error, isPaired, log, progress, steps };
};

// Out of the reset. The library sets the other signal again after each one.
const RESTART = [{ requestToSend: false }, { dataTerminalReady: false }];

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
    assert.deepEqual(device.signals.slice(-2), RESTART);
});

// An adapter that has an older program of ours, and pairings
const makeOld = () => {
    const device = new Esp32Device();
    const old = randomBytes(200003);
    device.flash.set(old, PROGRAM_START);

    return {
        device,
        programs: [
            { bytes: 1000, md5: md5(randomBytes(1000)) },
            { bytes: old.length, md5: md5(old) },
        ],
    };
};

test('keeps the pairings when it had a program of ours', async () => {
    const { device, programs } = makeOld();
    const { error, isPaired, progress } = await run(device, {}, programs);

    assert.equal(error, null);
    assert.equal(isPaired, true);
    // Everything else is exactly the file.
    const pairings = device.flash.subarray(0x9000, 0xe000);
    assert.ok(pairings.every((x) => x === 0x5a));
    assert.ok(
        device.flash.subarray(0, 0x9000).equals(firmware.subarray(0, 0x9000))
    );
    assert.ok(
        device.flash
            .subarray(0xe000, firmware.length)
            .equals(firmware.subarray(0xe000))
    );
    assert.deepEqual(
        progress,
        [...progress].sort((a, b) => a - b)
    );
    assert.equal(progress.at(-1), 1);
});

test('forgets the pairings when one byte of the program differs', async () => {
    const { device, programs } = makeOld();
    device.flash[PROGRAM_START + 200002] ^= 1;
    const { error, isPaired } = await run(device, {}, programs);

    assert.equal(error, null);
    assert.equal(isPaired, false);
    assert.ok(device.flash.subarray(0, firmware.length).equals(firmware));
});

test('installs everything after an interrupted update', async () => {
    const { device, programs } = makeOld();
    device.unplugAfter = 5;
    assertProblem((await run(device, {}, programs)).error, 'installIncomplete');

    // What was sent last is only in part there.
    device.flash.fill(0xff, PROGRAM_START, PROGRAM_START + 0x1000);
    device.unplugAfter = Infinity;
    await device.close();
    const { error, isPaired } = await run(device, {}, programs);
    assert.equal(error, null);
    assert.equal(isPaired, false);
    assert.ok(device.flash.subarray(0, firmware.length).equals(firmware));
});

test('knows every published program', () => {
    // Without its entry, everybody who has it would have to pair again. Only add here.
    assert.deepEqual(PROGRAMS, [
        { bytes: 501856, md5: 'fd8d8373178ececea86417eacce2545d' },
        { bytes: 506192, md5: '81a2998226a38b71526dfc95585efe69' },
        { bytes: 544608, md5: '3e07aaecd5d47fd68e8b10fe68c7bd69' },
        { bytes: 540496, md5: '692aaf2517391b275a60f7daa7fd2034' },
        { bytes: 540496, md5: '1f6169b45eb9e8e4dae763b76bef335b' },
    ]);
});

test('knows the program in the published file, which has no pairings', async () => {
    const file = await readFile(`site/public${FIRMWARE.path}`);
    const program = file.subarray(PROGRAM_START);

    assert.ok(
        PROGRAMS.some(
            (x) => x.bytes === program.length && x.md5 === md5(program)
        )
    );
    assert.ok(file.subarray(0x9000, 0xe000).every((x) => x === 0xff));
    // The table of the parts of the flash says that the pairings are exactly there.
    const entry = file.subarray(0x8000, 0x8020);
    assert.equal(entry.toString('latin1', 12, 15), 'nvs');
    assert.deepEqual(
        [entry.readUInt32LE(4), entry.readUInt32LE(8)],
        [0x9000, 0x5000]
    );
});

test('never opens another device', async () => {
    for (const [usbVendorId, usbProductId] of [
        [0x1a86, 0x55d8],
        [0x16d0, 0x117e],
        [0x303a, 0x0009],
        [0x303a, 0x4001],
        [0x303a, 0x8478],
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
        ['AtomS3R', { packageNumber: 1 }],
        ['more RAM', { psram: 2 }],
        ['flash next to the chip', { flashInChip: 0 }],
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

        if (name !== 'an unknown chip') {
            assert.deepEqual(
                device.signals.slice(-2),
                RESTART,
                `${name} can go on`
            );
        }
    }
});

test('says when the adapter is in use', async () => {
    const device = new Esp32Device();
    await device.open();

    assertProblem((await run(device)).error, 'installInUse');
    assertUnchanged(device);

    // Another program has it, or there is no permission.
    const other = new Esp32Device();
    other.open = async () => {
        throw new DOMException('Failed to open serial port', 'NetworkError');
    };
    assertProblem((await run(other)).error, 'installInUse');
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

    assertProblem(
        (await run(device, { prepare: 1000 })).error,
        'installConnect'
    );
    assertUnchanged(device);
    assert.equal(device.isOpen, false);
});

test('does not wait forever for a chip that takes no more data', async () => {
    const device = new Esp32Device();
    device.stallAfter = 2;

    assertProblem(
        (await run(device, { write: 1000 })).error,
        'installIncomplete'
    );
});

test('unplugging while connecting is not a port in use', async () => {
    const device = new Esp32Device();
    device.onSignals = async () => {
        throw new DOMException('The device has been lost.', 'NetworkError');
    };

    assertProblem((await run(device)).error, 'installConnect');
    assertUnchanged(device);
});

test('does nothing with a port that opens too late', async () => {
    const device = new Esp32Device();
    const open = device.open.bind(device);
    device.open = async () => {
        await new Promise((resolve) => setTimeout(resolve, 400));
        await open();
    };
    const { error, steps } = await run(device, { prepare: 100 });
    assertProblem(error, 'installInUse');
    await new Promise((resolve) => setTimeout(resolve, 600));

    assert.deepEqual(steps, ['connecting']);
    assert.deepEqual(device.commands, []);
    assert.equal(device.isOpen, false);
});

test('is installed, also when the restart never ends', async () => {
    const device = new Esp32Device();
    device.onSignals = () =>
        device.commands.includes(0x13)
            ? new Promise(() => {})
            : Promise.resolve();
    const { error } = await run(device);

    assert.equal(error, null);
    assert.ok(device.flash.subarray(0, firmware.length).equals(firmware));
});

test('tells the library to keep the header of the program', async (context) => {
    // The library may only change those bytes of a complete program.
    const device = new Esp32Device();
    let options: any;
    context.mock.method(
        esptool.ESPLoader.prototype,
        'writeFlash',
        async (given: unknown) => void (options = given)
    );
    await run(device);

    assert.deepEqual(
        [
            options.flashFreq,
            options.flashMode,
            options.flashSize,
            options.eraseAll,
        ],
        ['keep', 'keep', 'keep', false]
    );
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

test('loads the firmware, and only takes the right one', async (context) => {
    const expected = {
        bytes: 3,
        path: '/firmware/test.bin',
        sha256: '039058c6f2c0cb492c533b0a4d14ef77cc0f78abccced5287d84a1a2011cfb81',
    };
    const answer = (response: () => Response) =>
        context.mock.method(globalThis, 'fetch', async () => response());
    const isProblem = (id: string) => (error: unknown) =>
        error instanceof Problem && error.id === id;
    const good = new Uint8Array([1, 2, 3]);

    answer(() => new Response(good));
    assert.deepEqual(await loadFirmware(expected), good);
    answer(() => new Response(new Uint8Array([1, 2, 4])));
    await assert.rejects(loadFirmware(expected), isProblem('firmwareDamaged'));
    answer(() => new Response(good, { status: 404 }));
    await assert.rejects(loadFirmware(expected), isProblem('firmwareMissing'));
    answer(() => {
        throw new TypeError('Failed to fetch');
    });
    await assert.rejects(loadFirmware(expected), isProblem('firmwareMissing'));
});
