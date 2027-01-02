import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { checkFirmware, knownFirmware } from '../src/firmware/image';
import { di, metadata } from 'fudgel';
import type { FirmwareState } from '../src/services/firmware.service';
import { inventFirmware } from './firmware-adapter';
import { text } from './helpers';

// The page for firmware, without its template.

(globalThis as any).__REVVIA_VERSION__ = 'test';
const { AppFirmwareComponent } = await import('../src/app-firmware.component');
const { AppConnectComponent } = await import('../src/app-connect.component');
const { HistoryService } = await import('../src/services/history.service');
const { PageNoticesComponent } = await import('../src/page-notices.component');
const { ConfirmService } = await import('../src/services/confirm.service');
const { ControllerService } =
    await import('../src/services/controller.service');
const { FileService } = await import('../src/services/file.service');
const { FirmwareService } = await import('../src/services/firmware.service');
const { SerialService } = await import('../src/services/serial.service');
const { UnsavedService } = await import('../src/services/unsaved.service');

const IDLE: FirmwareState = {
    error: null,
    isConfirmed: false,
    isDirect: false,
    phase: 'idle',
    progress: 0,
    result: null,
};
const service = di(FirmwareService) as any;
const starts: boolean[] = [];
service.start = async (_image: unknown, isSilent: boolean) =>
    void starts.push(isSilent);
const setState = (changes: Partial<FirmwareState>) =>
    service._state.next({ ...IDLE, ...changes });
const setController = (state: string) =>
    (di(ControllerService) as any)._status.next({
        connection: 1,
        error: null,
        errorTime: null,
        state,
    });
let isBlue = true;
di(SerialService).isBlueAdapter = () => isBlue;
let isBridge = false;
Object.defineProperty(di(ControllerService), 'isBridge', {
    get: () => isBridge,
});
let file: Uint8Array<ArrayBuffer>;
di(FileService).openFirmware = async () => new Blob([file]) as File;
let agrees = true;
let questions = 0;
di(ConfirmService).ask = async () => {
    questions += 1;

    return agrees;
};

let page: InstanceType<typeof AppFirmwareComponent>;
beforeEach(() => {
    agrees = true;
    file = inventFirmware();
    isBlue = true;
    isBridge = false;
    questions = 0;
    starts.splice(0);
    setState({});
    setController('live');
    page = new AppFirmwareComponent();
    (page as any)[metadata] = { host: { querySelector: () => null } };
});
afterEach(() => page.onDestroy());

test('it needs a right file and the blue adapter', async () => {
    assert.equal(page.canStart, false);
    await page.choose();
    assert.equal(page.canStart, true);
    setController('reading');
    assert.equal(page.canStart, false);
    isBlue = false;
    setController('live');
    assert.equal(page.hasAdapter, false);
    assert.equal(page.canStart, false);
    isBlue = true;
    setController('notConnected');
    assert.equal(page.canStart, false);
    await page.start();
    assert.deepEqual(starts, []);
});

test('an adapter for CAN frames is enough, and has its own question', async (t) => {
    isBlue = false;
    isBridge = true;
    setController('noAnswer');
    await page.choose();
    assert.equal(page.canStart, true);
    const asked: string[] = [];
    t.mock.method(di(ConfirmService), 'ask', async (x: any) => {
        asked.push(x.question);

        return true;
    });
    await page.start();
    assert.deepEqual(asked, [text('firmware.silentQuestionDirect')]);
    assert.deepEqual(starts, [true]);
});

test('only the blue adapter beeps', () => {
    for (const phase of ['sending', 'checking'] as const) {
        setState({ isDirect: true, phase });
        assert.equal(page.hasSignals, false);
        assert.equal(page.canCancel, false);
        assert.equal(page.hasProgress, phase === 'sending');
        assert.equal(page.status, text(`firmware.phase.${phase}`));
    }

    setState({
        isConfirmed: true,
        isDirect: true,
        phase: 'done',
        result: 'same',
    });
    assert.equal(page.hasSignals, false);
    assert.equal(page.isConfirmed, true);

    // Each adapter has its own advice after that.
    for (const isDirect of [true, false]) {
        setState({ isDirect, phase: 'done', result: 'interrupted' });
        assert.equal(page.isDirect, isDirect);
        assert.equal(page.isBroken, true);
    }
});

test('a wrong file replaces the one before', async () => {
    await page.choose();
    file = file.slice(1);
    await page.choose();
    assert.equal(page.file, '');
    assert.match(page.fileError, /REV_4802/);
    assert.equal(page.canStart, false);
});

test('it asks once before unknown firmware', async () => {
    await page.choose();
    assert.equal(page.file, text('firmware.unknown'));
    agrees = false;
    await page.start();
    assert.equal(questions, 1);
    assert.deepEqual(starts, []);
    agrees = true;
    await page.start();
    assert.deepEqual(starts, [false]);
});

test('known firmware needs no question, but silence does', async () => {
    const image = await checkFirmware(new Blob([file]));
    Object.assign(image, { known: { controller: 'EM150-3', version: '94' } });
    Object.assign(page, { _image: image });
    setController('live');
    await page.start();
    assert.equal(questions, 0);
    setController('noAnswer');
    assert.equal(page.isSilent, true);
    await page.start();
    assert.equal(questions, 1);
    assert.deepEqual(starts, [false, true]);
});

test('the answer does not count when something changed meanwhile', async (t) => {
    await page.choose();

    for (const change of [
        async () => setController('noAnswer'),
        async () => {
            setController('notConnected');
            setController('live');
        },
        () => page.choose(),
    ]) {
        setController('live');
        t.mock.method(di(ConfirmService), 'ask', async () => {
            await change();

            return true;
        });
        await page.start();
        assert.deepEqual(starts, []);
    }
});

test('the page can be opened again meanwhile', async () => {
    setState({ phase: 'storing' });
    const other = new AppFirmwareComponent();
    assert.equal(other.canCancel, true);
    // RxJS throws the errors of a subscriber later.
    await new Promise((resolve) => setTimeout(resolve, 5));
    other.onDestroy();
});

test('leaving the page forgets a good result', () => {
    let closed = 0;
    const { close } = service;
    service.close = () => (closed += 1);
    page.onDestroy();
    assert.equal(closed, 1);
    // But what to do about a broken controller stays.
    setState({ phase: 'done', result: 'silent' });
    new AppFirmwareComponent().onDestroy();
    assert.equal(closed, 1);
    service.close = close;
});

// A known one is uploaded without a question. The numbers are of the files themselves.
test('only the two real files are known', () => {
    const known = (hash: string) => knownFirmware(hash)?.version;
    assert.equal(
        known(
            '842d9f27e3d04d3def4275cfe750bec75ece06673596aca3b0c2d7b802cd8ed7'
        ),
        '30'
    );
    assert.equal(
        known(
            '9e02d58faa90c451ace6a72d85761cd78cd83b7d28afbd31e652e87b0db856c2'
        ),
        '94'
    );
    assert.equal(known('0'.repeat(64)), undefined);
});

test('its messages leave out what the page says itself', () => {
    const notices = new PageNoticesComponent();
    (di(HistoryService) as any)._activeFaults.next([7]);
    notices.page = 'firmware';
    notices.onInit();

    for (const state of ['live', 'noAnswer']) {
        setController(state);
        assert.deepEqual(notices.notices, []);
    }

    notices.onDestroy();
    (di(HistoryService) as any)._activeFaults.next([]);
});

test('nobody can disconnect meanwhile', () => {
    const connect = new AppConnectComponent();
    setController('updating');
    assert.equal(connect.isBusy, true);
    setController('live');
    assert.equal(connect.isBusy, false);
    connect.onDestroy();
});

test('it can only be cancelled until the adapter has the file', () => {
    const can = (['reading', 'storing', 'installing', 'checking'] as const).map(
        (phase) => {
            setState({ phase });
            assert.equal(page.status, text(`firmware.phase.${phase}`));

            return [page.canCancel, page.hasSignals];
        }
    );
    assert.deepEqual(can, [
        [true, false],
        [true, false],
        [false, true],
        [false, true],
    ]);
});

test('each end says what is true', () => {
    const ends = (
        [
            'cancelled',
            'notStarted',
            'same',
            'different',
            'answers',
            'silent',
            'interrupted',
        ] as const
    ).map((result) => {
        setState({ phase: 'done', result });
        assert.equal(page.status, text(`firmware.result.${result}`));

        return [page.isBroken, page.hasSignals];
    });
    assert.deepEqual(ends, [
        [false, false],
        [false, false],
        [false, true],
        [false, true],
        [false, true],
        [true, false],
        [true, false],
    ]);
});

test('the browser asks before the page is left during an upload', () => {
    const unsaved = di(UnsavedService);
    unsaved.listenForEvents();
    assert.equal(unsaved.reason, null);
    setState({ phase: 'installing' });
    assert.equal(unsaved.reason, 'firmware');
    // The page says what to do now, also after an update of the app.
    for (const result of ['silent', 'interrupted'] as const) {
        setState({ phase: 'done', result });
        assert.equal(unsaved.reason, 'firmware');
    }

    setState({ phase: 'done', result: 'same' });
    assert.equal(unsaved.reason, null);
});

test('a later answer keeps only the warning about the file', () => {
    for (const [result, error] of [
        ['silent', 'Not confirmed'],
        ['interrupted', null],
    ] as const) {
        setController('noAnswer');
        setState({ error: 'Not confirmed', phase: 'done', result });
        setController('live');
        const { error: left, result: now } = service.snapshot();
        assert.deepEqual([now, left], ['answers', error]);
    }

    setState({});
});
