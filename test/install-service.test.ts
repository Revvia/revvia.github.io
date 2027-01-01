import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import * as esptool from '../src/adapter/esptool';
import { di, metadata } from 'fudgel';
import { Esp32Device } from './esp32-device';
import { FIRMWARE, PROGRAM_START } from '../src/adapter/firmware';
import { InstallService, InstallState } from '../src/services/install.service';
import { AppAdapterComponent } from '../src/app-adapter.component';
import { Problem } from '../src/controller/problem';
import { RecordingService } from '../src/services/recording.service';
import { readFile } from 'node:fs/promises';
import { UnsavedService } from '../src/services/unsaved.service';

const firmware = new Uint8Array(5000).fill(7);
const location = { pathname: '/adapter' };
(globalThis as any).location = location;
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
            userAgent: 'Mozilla/5.0 (X11; Linux x86_64)',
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
    assert.equal(last().isPaired, false);
    assert.deepEqual(requests, [
        { filters: [{ usbProductId: 0x1001, usbVendorId: 0x303a }] },
    ]);
    assert.ok(device.flash.subarray(0, firmware.length).equals(firmware));
});

test('keeps the pairings of an adapter with a published program', async () => {
    const file = await readFile(`site/public${FIRMWARE.path}`);
    device.flash.set(file.subarray(PROGRAM_START), PROGRAM_START);
    await service.install();

    assert.equal(last().step, 'done');
    assert.equal(last().isPaired, true);
    assert.ok(device.flash.subarray(0x9000, 0xe000).every((x) => x === 0x5a));
});

test('says what to do when no port is chosen', async () => {
    choose = async () => {
        throw new DOMException('', 'NotFoundError');
    };
    await service.install();

    assert.deepEqual([last().step, last().isCancelled], ['idle', true]);
    assert.equal(last().error, null);

    choose = async () => device;
    await service.install();
    assert.equal(last().isCancelled, false);
});

test('installs once when the button is used twice', async () => {
    await Promise.all([service.install(), service.install()]);

    assert.equal(last().step, 'done');
    assert.equal(device.commands.filter((x) => x === 0x10).length, 1);
    assert.ok(states.every((x) => !x.error));
});

test('shows one list, and can be used again when it fails', async () => {
    let fail = (_error: Error) => {};
    choose = () => new Promise((_resolve, reject) => (fail = reject));
    const first = service.install();
    await service.install();
    assert.equal(requests.length, 1);

    fail(new DOMException('', 'SecurityError'));
    await first;
    assert.equal(problemId(), 'blocked');

    choose = async () => device;
    await service.install();
    assert.equal(last().step, 'done');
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

test('explains a blocked list and a library that does not load', async () => {
    choose = async () => {
        throw new DOMException('', 'SecurityError');
    };
    await service.install();
    assert.equal(problemId(), 'blocked');

    choose = async () => device;
    service.loadEsptool = async () => ({
        ...esptool,
        loadChipProgram: async () => {
            throw new TypeError('Failed to fetch');
        },
    });
    await service.install();
    assert.equal(problemId(), 'firmwareMissing');
    assert.deepEqual(device.commands, []);
});

test('is for computers', () => {
    assert.ok(service.supported());
    (navigator as any).userAgent = 'Mozilla/5.0 (Linux; Android 17)';
    assert.ok(!service.supported());
});

// What the pages below do with the focus and the view
let focused = 0;
const shown: string[] = [];

const makePage = () => {
    const page = new AppAdapterComponent();
    const querySelector = (selector: string) => ({
        focus: () => (focused += 1),
        scrollIntoView: () => shown.push(selector),
    });
    (page as any)[metadata] = { host: { querySelector } };

    return page;
};

test('the page shows each step, and stays while installing', async () => {
    const shared = di(InstallService) as any;
    const unsaved = new UnsavedService();
    unsaved.listenForEvents();
    const page = makePage();
    const show = (change: object) => {
        shared._change(change);

        return [page.running, page.status, page.percent, unsaved.reason];
    };

    assert.deepEqual(show({}), [false, '', 0, null]);
    assert.deepEqual(show({ progress: 0.999, step: 'writing' }), [
        true,
        'Installing',
        99,
        'installing',
    ]);
    assert.deepEqual(show({ progress: 1 }), [
        true,
        'Comparing what was installed',
        100,
        'installing',
    ]);
    show({ step: 'done' });
    assert.deepEqual(
        [page.done, page.running, unsaved.reason],
        [true, false, null]
    );
    await new Promise((resolve) => setTimeout(resolve));
    assert.equal(focused, 2);
    assert.deepEqual(shown, ['h1', 'h1']);

    // The button stays, so the focus does too.
    shared.clear();
    shared._change({ isCancelled: true });
    await new Promise((resolve) => setTimeout(resolve));
    assert.equal(focused, 2);
    shared._change({
        error: new Problem('blocked', 'REV_1'),
        isCancelled: false,
    });
    await new Promise((resolve) => setTimeout(resolve));
    assert.deepEqual(shown.slice(2), Array(2).fill('[role="alert"]'));

    shared._change({ error: null, isPaired: true, step: 'done' });
    assert.deepEqual(page.after.slice(-2), ['paired', 'use']);

    // The language changes, then the user goes to another page.
    shared._change({ isPaired: false });
    assert.deepEqual(page.after.slice(-2), ['pair', 'use']);
    location.pathname = '/adapter';
    page.onDestroy();
    const again = makePage();
    assert.equal(again.done, true);
    location.pathname = '/files';
    again.onDestroy();
    assert.equal(makePage().done, false, 'seen already');
});

test('goes on when the user looks at another page', () => {
    const shared = di(InstallService) as any;
    shared._change({ step: 'writing' });
    location.pathname = '/files';
    makePage().onDestroy();
    assert.equal(makePage().running, true);
    shared._change({ step: 'idle' });
});
