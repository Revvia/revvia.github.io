import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { beginTest, endTest, openTab, whenDone } from './write-tab';
import { addBootProgram, BootProgram } from './boot-program';
import { BluetoothService } from '../src/services/bluetooth.service';
import { Bridge } from '../src/services/bridge';
import { canUploadTiming } from '../src/firmware/can-upload';
import { checkFirmware } from '../src/firmware/image';
import { FirmwareService } from '../src/services/firmware.service';
import { inventFirmware } from './firmware-adapter';
import { SimBridge } from './bridge-device';
import { until, wait } from './helpers';
import { VotolTalk } from '../src/controller/votol-talk';

// Updates the firmware of a controller through Revvia CAN Bridge: everything between
// Bluetooth and the page is real.

Object.assign(globalThis, { __BUILD_DATE__: '', __REVVIA_VERSION__: 'test' });

const FILE = inventFirmware();
const IMAGE = await checkFirmware(new Blob([FILE]));
const bridgeTiming = { ...Bridge.timing };
const talkTiming = VotolTalk.timing;
const uploadTiming = { ...canUploadTiming };
beforeEach(() => {
    beginTest();
    Object.assign(Bridge.timing, { retry: 2, silence: 20, traffic: 2 });
    Object.assign(canUploadTiming, {
        answer: 400,
        quiet: 30,
        recover: 800,
        start: 500,
    });
    VotolTalk.timing = {
        ...talkTiming,
        answer: 100,
        other: 30,
        quiet: 110,
        storing: 15,
    };
});
afterEach(() => {
    endTest();
    Object.assign(Bridge.timing, bridgeTiming);
    Object.assign(canUploadTiming, uploadTiming);
    VotolTalk.timing = talkTiming;
});

const start = async (isWaiting = false) => {
    const bridge = new SimBridge();
    bridge.unpaired = 0;
    const boot = addBootProgram(bridge.controller);
    Object.defineProperty(globalThis, 'navigator', {
        configurable: true,
        value: {
            bluetooth: { requestDevice: async () => bridge },
            locks: navigator.locks,
        },
    });
    const bluetooth = new BluetoothService();
    bluetooth.timing.retry = 2;
    whenDone(() => bluetooth.disconnect());
    whenDone(() => boot.cutPower());
    const tab = openTab(navigator.locks, {
        isBridge: () => bluetooth.isBridge,
        prepareWrite: () => bluetooth.prepareWrite(),
        updateFirmware: (image, options) =>
            bluetooth.updateFirmware(image, options),
    });
    Object.assign(tab.controller.timing, {
        liveTimeout: 2000,
        readTimeout: 600,
        trust: 5000,
    });

    if (isWaiting) {
        await boot.begin();
    }

    await bluetooth.connect();
    const ready = { next: (x: boolean) => void (x || bluetooth.disconnect()) };
    const connecting = tab.connect({ ready } as any, bluetooth);
    connecting.catch(() => {});
    const state = isWaiting ? 'noAnswer' : 'live';
    await until(state, () => tab.controller.snapshot().state === state);
    const firmware = new FirmwareService(tab.controller);
    const backups: unknown[] = [];
    (firmware as any)._fileService = {
        saveBackup: (x: unknown) => backups.push(x),
    };
    Object.assign(firmware.timing, {
        check: 1000,
        checkInterval: 10,
        restart: 5,
        settle: 10,
    });
    const phases: string[] = [];
    firmware
        .state()
        .subscribe(
            ({ phase }) => phase !== phases.at(-1) && phases.push(phase)
        );
    const check = (
        result: string,
        isConfirmed: boolean,
        error: RegExp | null
    ) => {
        const now = firmware.snapshot();
        assert.deepEqual(
            [now.result, now.isConfirmed, now.isDirect],
            [result, isConfirmed, true],
            `${now.error}`
        );

        if (error) {
            assert.match(now.error!, error);
        } else {
            assert.equal(now.error, null);
        }
    };
    const checkInstalled = () =>
        // Without the difference, which takes half a minute to find
        assert.ok(
            boot.installed &&
                Buffer.from(boot.installed.slice(0, FILE.length)).equals(FILE)
        );

    return {
        ...{ backups, bluetooth, boot, bridge, check, checkInstalled },
        ...{ firmware, phases, tab },
    };
};

test('the controller has the file, and the settings are saved before', async () => {
    const all = await start();
    await all.firmware.start(IMAGE, false);
    all.check('same', true, null);
    all.checkInstalled();
    assert.equal(all.backups.length, 1);
    assert.deepEqual(all.phases, [
        ...['idle', 'reading', 'sending', 'checking', 'done'],
    ]);
    assert.deepEqual(all.bridge.wrong.filter(Boolean), []);
    await until('live', () => all.tab.controller.snapshot().state === 'live');
});

test('a controller that waits for a file gets it', async () => {
    const all = await start(true);
    await all.firmware.start(IMAGE, true);
    all.check('answers', true, null);
    all.checkInstalled();
    assert.deepEqual(all.backups, []);
});

test('nothing is sent while the motor turns', async () => {
    const all = await start();
    all.tab.controller.live().subscribe(() => {});
    const { firmware } = all;
    const prepare = (firmware as any)._prepare.bind(firmware);
    (firmware as any)._prepare = (session: any, isSilent: boolean) =>
        prepare(
            {
                ...session,
                live: async () => ({ ...(await session.live()), rpm: 3 }),
            },
            isSilent
        );
    await firmware.start(IMAGE, false);
    all.check('notStarted', false, /REV_4812/);
    assert.ok(all.boot.received.every((x) => x[0] !== 0x06));
});

test('it can only be cancelled before it begins', async () => {
    const all = await start();
    const first = all.firmware.start(IMAGE, false);
    all.firmware.cancel();
    await first;
    all.check('cancelled', false, null);
    assert.ok(all.boot.received.every((x) => x[0] !== 0x06));
    all.firmware.close();
    await until('live', () => all.tab.controller.snapshot().state === 'live');
    const second = all.firmware.start(IMAGE, false);
    await until('sending', () => all.firmware.snapshot().phase === 'sending');
    all.firmware.cancel();
    await second;
    all.check('same', true, null);
});

test('nothing is sent while somebody else asks the controller', async () => {
    const all = await start();
    const { firmware } = all;
    const prepare = (firmware as any)._prepare.bind(firmware);
    (firmware as any)._prepare = async (...x: unknown[]) => {
        const settings = await prepare(...x);
        const timer = setInterval(() => all.bridge.disturb(), 5);
        whenDone(() => clearInterval(timer));

        return settings;
    };
    await firmware.start(IMAGE, false);
    all.check('notStarted', false, /REV_6337/);
    assert.ok(all.boot.received.every((x) => x[0] !== 0x06));
});

test('after the connection ended, the same file can be sent again', async () => {
    const all = await start();
    const first = all.firmware.start(IMAGE, false);
    await until(
        'a part is there',
        () => all.firmware.snapshot().progress > 0.3
    );
    all.bridge.drop();
    await first;
    all.check('interrupted', false, /REV_/);
    assert.equal(all.boot.installed, null);
    const sent = all.boot.received.length;
    await wait(BootProgram.patience);
    // What was on its way at most, and then questions
    const late = all.boot.received.slice(sent + 20);
    assert.ok(late.every((x) => x[0] === 0x0a));
});

test('a controller that never takes the file is said to be without firmware', async () => {
    const all = await start();
    all.boot.disturb = ([a, b]) => a === 2 && b === 2;
    await all.firmware.start(IMAGE, false);
    all.check('interrupted', false, /REV_4822/);
});

test('small packets are noticed before anything is sent', async () => {
    const all = await start();
    all.bridge.largestWrite = 240;
    await all.firmware.start(IMAGE, false);
    all.check('notStarted', false, /REV_6335/);
    assert.ok(all.boot.received.every((x) => x[0] !== 0x06));
});
