import assert from 'node:assert/strict';
import { beforeEach, mock, test } from 'node:test';
import { BehaviorSubject } from 'rxjs';
import { di } from 'fudgel';
import { readFile } from 'node:fs/promises';
import type { Mark, RecordingInfo } from '../src/recording/recording';
import { longTime } from '../src/i18n/format';
import { steadyNow } from '../src/controller/clock';
import { stopClocks, until, wait } from './helpers';

Object.assign(globalThis, {
    __BUILD_DATE__: '2026-12-26',
    __REVVIA_VERSION__: 'test',
});

const { AppCaptureComponent } = await import('../src/app-capture.component');
const { RecordingBarComponent } =
    await import('../src/recording-bar.component');
const { MarkLabelComponent } = await import('../src/mark-label.component');
const { ControllerService } =
    await import('../src/services/controller.service');
const { RecordingService } = await import('../src/services/recording.service');
const { UnsavedService } = await import('../src/services/unsaved.service');

const { FileService } = await import('../src/services/file.service');
const { ConfirmButtonComponent } =
    await import('../src/shared/confirm-button.component');
const { ConfirmService } = await import('../src/services/confirm.service');

const calls: unknown[][] = [];
const location = { pathname: '/capture' };
(globalThis as any).location = location;
// What the pages look for. There is no real page here.
const tops: string[] = [];
(document as any).querySelector = () => ({
    focus: () => tops.push('focus'),
    scrollIntoView: () => tops.push('scroll'),
});
const service = di(RecordingService);
const idle = service.snapshot();
const state = (service as any)._state as BehaviorSubject<typeof idle>;
const list = (service as any)._list as BehaviorSubject<any>;
const status = (di(ControllerService) as any)._status as BehaviorSubject<any>;

for (const name of [
    'agree',
    'endStep',
    'keep',
    'mark',
    'markExported',
    'refresh',
    'remove',
    'removeAll',
    'setNote',
    'start',
    'startStep',
]) {
    (service as any)[name] = async (...values: unknown[]) =>
        void calls.push([name, ...values]);
}

const info: RecordingInfo = {
    app: 'x',
    background: 0,
    bitRate: 500,
    damaged: 0,
    ended: null,
    frames: 5,
    id: 3,
    interrupted: 0,
    lost: 0,
    lostUnknown: 0,
    saved: steadyNow(),
    segments: [],
    source: 'Test',
    sourceKind: 'usb',
    started: steadyNow() - 65000,
};
const recording = { ...idle, info, phase: 'recording' as const };
const mark: Mark = { kind: 'mark', mark: 1, n: 1, text: '', time: steadyNow() };

beforeEach(() => {
    calls.splice(0);
    location.pathname = '/capture';
    state.next(idle);
    list.next({ all: [], error: null, held: [], space: null, unfinished: [] });
    tops.splice(0);
});

// It began 65 seconds ago, whatever happens.
const since65 = () => {
    const time = stopClocks();

    return { ...time, info: { ...info, started: steadyNow() - 65000 } };
};

test('starts with what was chosen, and says what is wrong', () => {
    const page = new AppCaptureComponent();
    page.chooseSource('usb');
    page.start();
    page.chooseBitRate('1000');
    page.start();
    assert.deepEqual(calls.slice(1), [
        ['start', 'usb', 250],
        ['start', 'usb', 1000],
    ]);

    const time = since65();
    state.next({ ...recording, info: time.info });
    time.restore();
    assert.equal(page.problems.length, 0);
    assert.deepEqual(
        page.numbers.map((x) => x.value),
        ['1:05', '5', '0', '0']
    );
    const first = (changes: object) => {
        state.next({ ...recording, ...changes });

        return page.problems[0];
    };
    assert.match(first({ quiet: true }), /^Nothing is received now/);
    // Nobody knows for a serial port that nothing is missing.
    first({ info: { ...info, sourceKind: 'usbSerial' } });
    assert.equal(page.numbers.at(-1)?.value, '0, maybe more');
    assert.match(
        first({ info: { ...info, frames: 0 }, quiet: true }),
        /^Nothing is received. Is the vehicle on/
    );
    assert.match(first({ busErrors: true, quiet: true }), /^Only errors/);
    assert.match(first({ interrupted: true, quiet: true }), /disconnected/);
    // One message for it, and the other one when it is back
    const wasAway = { info: { ...info, interrupted: 1 } };
    first({ ...wasAway, interrupted: true });
    assert.equal(page.problems.length, 1);
    assert.match(first(wasAway), /adapter was interrupted, so frames/);
    first({ info: { ...info, background: 1, lost: 2 }, lowSpace: true });
    assert.deepEqual(
        page.problems.map((x) => x.slice(0, 14)),
        ['This device is', 'Frames are mis', 'This page was ']
    );
    page.onDestroy();

    // The next time, the page has the same choices.
    const again = new AppCaptureComponent();
    assert.deepEqual([again.source, again.bitRate], ['usb', '500']);
    again.onDestroy();
});

test('the button to agree needs both answers, and the question gets the focus', async () => {
    const template = await readFile('src/app-capture.component.ts', 'utf8');
    const [, disabled] = /<button \.disabled="([^"]*)" @click="agree\(\)"/.exec(
        template
    )!;
    const isDisabled = new Function(
        'isParked',
        'isSpeedRight',
        `return ${disabled}`
    );
    assert.deepEqual(
        [
            isDisabled(false, false),
            isDisabled(true, false),
            isDisabled(false, true),
            isDisabled(true, true),
        ],
        [true, true, true, false]
    );

    const page = new AppCaptureComponent();
    page.questionBox = { focus: () => tops.push('question') } as any;
    tops.length = 0;
    state.next({
        ...idle,
        phase: 'connecting',
        question: { bitRate: 250 },
    });
    await until('it has the focus', () => tops.at(-1) === 'question');
    page.onDestroy();
});

test('asks before it uses an adapter that confirms frames', () => {
    const page = new AppCaptureComponent();
    const agreed = () => calls.filter(([x]) => x === 'agree');
    const ask = (bitRate: number) =>
        state.next({ ...idle, phase: 'connecting', question: { bitRate } });
    ask(250);
    page.agree();
    page.setParked(true);
    page.agree();
    page.setParked(false);
    page.setSpeedRight(true);
    page.agree();
    assert.deepEqual(agreed(), []);
    page.setParked(true);
    page.agree();
    assert.deepEqual(agreed(), [['agree', 250]]);

    // The next one starts without answers.
    ask(500);
    assert.deepEqual([page.isParked, page.isSpeedRight], [false, false]);
    page.agree();
    assert.equal(agreed().length, 1);

    // Nothing arrives.
    const normal = { ...info, confirmsFrames: true, frames: 0 };
    state.next({ ...recording, info: normal, quiet: true });
    assert.equal(page.question, null);
    assert.match(
        page.problems[0],
        /^Nothing is received. That is normal while the vehicle is off. .* stop now and unplug/
    );
    const bar = new RecordingBarComponent();
    assert.equal(bar.label, 'Nothing received. Stop if the vehicle is on');
    bar.onDestroy();
    state.next({ ...idle, info: normal, result: 'stored' });
    assert.equal(page.result?.emptyHelp, 'capture.emptyHelpSpeed');
    state.next({ ...idle, info, result: 'stored' });
    assert.equal(page.result?.emptyHelp, 'capture.emptyHelp');
    page.onDestroy();
});

test('steps for the controller need it', () => {
    const page = new AppCaptureComponent();
    const time = stopClocks();
    const needed = () =>
        page.steps.filter((x) => x.needsConnection).map((x) => x.id);
    state.next({
        ...recording,
        step: { ends: steadyNow() + 30000, id: 'quiet' },
    });
    time.restore();
    assert.deepEqual(needed(), ['settings', 'live']);
    assert.deepEqual(
        page.steps.map((x) => x.left),
        ['Seconds left: 30', 'Running', 'Running', 'Running', 'Running']
    );
    page.toggleStep(page.steps[0]);
    page.toggleStep(page.steps[1]);
    assert.deepEqual(calls.slice(1), [['endStep'], ['startStep', 'actions']]);
    const before = status.getValue();
    status.next({ ...before, state: 'live' });
    assert.deepEqual(needed(), []);
    // One that is running stays, but it can't be started then.
    assert.equal(page.steps[0].needsQuiet, false);
    state.next(recording);
    assert.deepEqual(
        page.steps.map((x) => [x.needsQuiet, x.canStart]),
        [[true, false], ...Array(4).fill([false, true])]
    );
    status.next(before);
    assert.equal(page.steps[0].canStart, true);
    // A running one can always be ended.
    state.next({ ...recording, step: { ends: null, id: 'live' } });
    assert.deepEqual(needed(), ['settings']);
    state.next({ ...recording, step: { ends: null, id: 'actions' } });
    assert.deepEqual(
        page.steps[1].marks.map((x) => x.label),
        ['Brake', 'Mode changed', 'Battery level']
    );
    page.onDestroy();
});

test('new numbers do not disturb a note that is being written', () => {
    const page = new AppCaptureComponent();
    const marks = [mark];
    state.next({ ...recording, marks });
    const shown = page.marks;
    assert.equal(shown.length, 1);
    state.next({ ...recording, info: { ...info, frames: 9 }, marks });
    assert.equal(page.marks, shown);
    page.onDestroy();
});

test('goes to the note of the newest mark, at the end of the list', () => {
    const page = new AppCaptureComponent();
    state.next({ ...recording, marks: [mark, { ...mark, mark: 2 }] });
    const { querySelector } = document;
    const asked: string[] = [];
    (document as any).querySelector = (selector: string) => {
        asked.push(selector);

        return querySelector.call(document, selector);
    };
    tops.splice(0);
    page.showNewest();
    (document as any).querySelector = querySelector;
    assert.deepEqual([asked, tops], [['#note-2'], ['scroll', 'focus']]);
    page.onDestroy();
});

test('lists the recordings, without the current one', () => {
    const page = new AppCaptureComponent();
    const at = (id: number) => ({ ...info, id });
    state.next(recording);
    list.next({
        all: [at(4), at(3), at(2), at(1)],
        error: null,
        held: [4],
        space: 1e9,
        unfinished: [at(1)],
    });
    assert.deepEqual(
        page.recordings.map((x) => [x.id, x.inOtherTab]),
        [
            [4, true],
            [2, false],
        ]
    );
    assert.deepEqual(
        page.unfinished.map((x) => x.id),
        [1]
    );
    page.onDestroy();
});

test('the bar marks when the button went down', () => {
    const bar = new RecordingBarComponent();
    calls.splice(0);
    assert.equal(bar.active, false);
    const time = since65();
    // Not before it is stored
    state.next({ ...recording, info: time.info, marks: [mark] });
    assert.equal(bar.news, '');
    state.next({
        ...recording,
        info: time.info,
        lastSet: { mark, quick: '' },
        marks: [mark],
    });
    assert.deepEqual(
        [bar.active, bar.label, bar.missing, bar.time],
        [true, 'Recording CAN', '', '1:05']
    );
    assert.match(bar.news, /^Mark 1 at /);
    const second = { ...mark, mark: 2 };
    state.next({
        ...recording,
        lastSet: { mark: second, quick: '' },
        marks: [mark, second],
    });
    assert.match(bar.news, /^Mark 2 at /);
    state.next({ ...recording, info: { ...info, lost: 1 } });
    assert.equal(bar.missing, 'Frames missing');
    state.next({ ...recording, info: { ...info, background: 1 } });
    assert.equal(bar.missing, 'Frames may be missing');

    const pressed = steadyNow();
    bar.press({ timeStamp: performance.now() } as PointerEvent);
    time.pass(60);
    bar.mark({ detail: 1, timeStamp: performance.now() } as MouseEvent);
    // The keyboard
    bar.mark({ detail: 0, timeStamp: performance.now() - 20 } as MouseEvent);
    const times = calls.map((x) => (x[2] as number) - pressed);
    time.restore();
    assert.deepEqual(times, [0, 40]);
    calls.splice(0);

    const key = (values: object) =>
        document.dispatchEvent(
            Object.assign(new Event('keydown', { cancelable: true }), {
                altKey: true,
                code: 'KeyM',
                ...values,
            })
        );
    key({});
    assert.equal(calls.length, 1);
    key({ altKey: false });
    key({ ctrlKey: true });
    key({ metaKey: true });
    key({ code: 'KeyN' });
    key({ repeat: true });
    state.next(idle);
    key({});
    bar.onDestroy();
    state.next(recording);
    key({});
    assert.equal(calls.length, 1);
});

test('each press is confirmed on its button for some seconds', () => {
    const set = (number: number, quick = '') =>
        state.next({
            ...recording,
            lastSet: { mark: { ...mark, mark: number }, quick },
        });
    set(1);
    mock.timers.enable({ apis: ['setTimeout'] });
    const bar = new MarkLabelComponent();
    const brake = new MarkLabelComponent();
    brake.quick = 'brake';
    const shown = () => [bar, brake].map((x) => x.shown.map((y) => y.id));

    try {
        // One from before is no news.
        assert.deepEqual(shown(), [[], []]);
        set(2);
        assert.deepEqual(shown(), [[2], []]);
        assert.equal(bar.shown[0].time, longTime(mark.time));
        // Everything else changes all the time.
        mock.timers.tick(1500);
        state.next({ ...state.getValue(), rate: 9 });
        assert.deepEqual(shown(), [[2], []]);
        // The next one has its own time.
        set(3, 'brake');
        assert.deepEqual(shown(), [[3], [3]]);
        mock.timers.tick(2000);
        assert.deepEqual(shown(), [[3], [3]]);
        set(4, 'mode');
        assert.deepEqual(shown(), [[4], []]);
        mock.timers.tick(3000);
        assert.deepEqual(shown(), [[], []]);
        set(5);
        state.next(idle);
        assert.deepEqual(shown(), [[], []]);
    } finally {
        bar.onDestroy();
        brake.onDestroy();
        mock.timers.reset();
    }
});

test('the page stays while recording', () => {
    const unsaved = new UnsavedService();
    unsaved.listenForEvents();
    assert.equal(unsaved.reason, null);
    state.next(recording);
    assert.equal(unsaved.reason, 'recording');
    state.next(idle);
    assert.equal(unsaved.reason, null);
});

test('the bar says what is wrong now', () => {
    const bar = new RecordingBarComponent();
    const label = (changes: object) => {
        state.next({ ...recording, ...changes });

        return bar.label;
    };
    const lost = { info: { ...info, lost: 1 } };
    assert.equal(label({ quiet: true }), 'Nothing received');
    assert.equal(bar.isWarning, true);
    assert.equal(
        label({ busErrors: true, quiet: true }),
        'Only errors, wrong speed?'
    );
    assert.equal(
        label({ ...lost, interrupted: true, quiet: true }),
        'Adapter disconnected'
    );
    // Only one thing at a time
    assert.equal(bar.missing, '');
    assert.equal(label({ lowSpace: true }), 'Little space left');
    assert.equal(label(lost), 'Recording CAN');
    assert.equal(bar.isWarning, false);
    assert.equal(label({ phase: 'stopping' }), 'Getting the last frames');
    assert.deepEqual([bar.active, bar.canClose], [false, false]);
    // Cancelled while connecting
    assert.equal(label({ info: null, phase: 'stopping' }), '');
    bar.onDestroy();
});

test('the bar stays after a problem, until it is closed', () => {
    location.pathname = '/controller';
    const bar = new RecordingBarComponent();
    state.next(recording);
    const ended = {
        ...idle,
        error: 'x',
        failed: 'recording' as const,
        info,
        result: 'short' as const,
    };
    state.next(ended);
    assert.match(bar.label, /^The recording ended because of a problem/);
    assert.deepEqual(
        [bar.active, bar.canClose, bar.isWarning, bar.time],
        [false, true, true, '']
    );
    // The page has the whole text.
    location.pathname = '/capture';
    document.body.dispatchEvent(new Event('routeChange'));
    assert.equal(bar.label, '');
    location.pathname = '/controller';
    document.body.dispatchEvent(new Event('routeChange'));
    assert.notEqual(bar.label, '');
    bar.close();
    assert.equal(bar.label, '');
    assert.deepEqual(tops, ['focus']);
    state.next({ ...idle, failed: 'start' });
    assert.match(bar.label, /did not start/);
    // Another error isn't about a recording.
    state.next({ ...idle, error: 'x' });
    assert.equal(bar.label, '');
    // A normal end needs nothing.
    state.next({ ...idle, info, result: 'stored' });
    assert.equal(bar.label, '');
    bar.onDestroy();
});

test('the bar tells about a recording that was cut off', () => {
    location.pathname = '/controller';
    const bar = new RecordingBarComponent();
    assert.deepEqual(calls, [['refresh']]);
    const cutOff = (...ids: number[]) =>
        list.next({
            ...list.getValue(),
            unfinished: ids.map((id) => ({ ...info, id })),
        });
    cutOff(1);
    assert.match(bar.label, /was cut off/);
    bar.close();
    assert.equal(bar.label, '');
    cutOff(1);
    assert.equal(bar.label, '');
    // It is made again for another language.
    bar.onDestroy();
    const next = new RecordingBarComponent();
    assert.equal(next.label, '');
    cutOff(2, 1);
    // A USB adapter can stay active on the CAN bus.
    assert.match(next.label, /was cut off.*[Uu]nplug the USB/);
    list.next({
        ...list.getValue(),
        unfinished: [{ ...info, id: 4, sourceKind: 'bluetooth' }],
    });
    assert.equal(next.label, 'A recording was cut off.');
    state.next(recording);
    assert.equal(next.label, 'Recording CAN');
    next.onDestroy();
});

test('screen readers are not told every change', () => {
    const bar = new RecordingBarComponent();
    const { now } = Date;
    let time = now();
    const heard: string[] = [];
    const next = (value: typeof idle, seconds = 1) => {
        time += seconds * 1000;
        state.next(value);

        if (bar.announcement !== (heard.at(-1) ?? '')) {
            heard.push(bar.announcement);
        }
    };

    try {
        Date.now = () => time;
        next(recording);

        // A message now and then
        for (let i = 0; i < 10; i += 1) {
            next({ ...recording, quiet: true });
            next(recording);
        }

        // Nothing that isn't true any more
        assert.deepEqual(heard, ['Recording CAN', 'Nothing received', '']);
        heard.splice(0, 3, '');
        next({ ...recording, interrupted: true });
        next(recording);
        assert.deepEqual(heard.slice(1), [
            'Adapter disconnected',
            'Recording CAN',
        ]);
        // Each time
        heard.splice(1);
        next({ ...recording, interrupted: true });
        next(recording);
        assert.deepEqual(heard.slice(1), [
            'Adapter disconnected',
            'Recording CAN',
        ]);
        next({ ...recording, info: { ...info, lost: 1 } });
        assert.equal(heard.at(-1), 'Recording CAN. Frames missing');
        next({ ...recording, quiet: true }, 90);
        assert.equal(heard.at(-1), 'Nothing received');
        next({ ...idle, info, result: 'stored' });
        assert.equal(heard.at(-1), 'Recording stored');
        next(recording);
        next({ ...idle, info: { ...info, frames: 0 }, result: 'stored' });
        assert.match(heard.at(-1)!, /^Nothing was received/);
        // Another one, right after a problem
        next({ ...idle, failed: 'recording', info, result: 'short' });
        next({ ...idle, phase: 'connecting' });
        assert.equal(heard.at(-1), '');
        next(recording);
        assert.equal(heard.at(-1), 'Recording CAN');
        next({ ...idle, phase: 'connecting' });
        next(recording);
        assert.equal(heard.at(-1), 'Recording CAN');
    } finally {
        Date.now = now;
        bar.onDestroy();
    }
});

test('closing the page stores the note that is being written', () => {
    const service = di(RecordingService);
    const { onClosing } = service;
    let close = () => {};
    let isEnded = false;
    service.onClosing = (action) => {
        close = action;

        return () => (isEnded = true);
    };
    const page = new AppCaptureComponent();
    service.onClosing = onClosing;
    calls.splice(0);
    page.type(1, 'half');
    close();
    assert.deepEqual(calls, [['setNote', 1, 'half']]);
    page.onDestroy();
    assert.equal(isEnded, true);
});

test('a note survives everything that happens while it is written', async () => {
    const page = new AppCaptureComponent();
    const marks = [mark];
    state.next({ ...recording, marks });
    calls.splice(0);
    page.type(1, 'brake');
    page.type(1, 'brake half ');
    assert.deepEqual(calls, []);
    const second = { ...mark, mark: 2, n: 2 };
    state.next({ ...recording, marks: [...marks, second] });
    assert.deepEqual(
        page.marks.map((x) => x.note),
        ['brake half ', '']
    );
    // Stored soon, also without leaving the field
    await until('it is stored', () => calls.length > 0);
    assert.deepEqual(calls, [['setNote', 1, 'brake half']]);
    page.leaveNote();
    assert.equal(calls.length, 1);
    page.type(2, 'x');
    page.leaveNote();
    assert.deepEqual(calls.at(-1), ['setNote', 2, 'x']);
    state.next({ ...recording, marks: [mark, second] });
    assert.deepEqual(
        page.marks.map((x) => x.note),
        ['', '']
    );
    // Another page is opened.
    page.type(2, 'last');
    page.onDestroy();
    assert.deepEqual(calls.at(-1), ['setNote', 2, 'last']);
});

test('what is new is at the top of the page', async () => {
    // Coming back to the page is not news.
    state.next({ ...recording, error: 'x' });
    const other = new AppCaptureComponent();
    await wait(5);
    assert.deepEqual(tops, []);
    other.onDestroy();
    state.next(idle);
    const page = new AppCaptureComponent();
    await wait(5);
    assert.deepEqual(tops, []);
    const isNews = async (value: typeof idle) => {
        tops.splice(0);
        state.next(value);
        await wait(5);

        return tops.length > 0;
    };
    assert.equal(await isNews({ ...idle, phase: 'connecting' }), true);
    assert.equal(await isNews({ ...idle, error: 'x' }), true);
    assert.equal(await isNews(idle), false);
    assert.equal(await isNews({ ...idle, error: 'x' }), true);
    assert.equal(await isNews(recording), true);
    assert.equal(await isNews({ ...recording, quiet: true }), false);
    assert.equal(
        await isNews({ ...idle, info, result: 'stored' as const }),
        true
    );
    assert.equal(page.result!.id, 3);
    assert.match(page.result!.title, /^Recording stored: .* 5 frames$/);
    assert.deepEqual([page.result!.isEmpty, page.isShareShown], [false, true]);
    // Without frames, there is nothing to share.
    state.next({ ...idle, info: { ...info, frames: 0 }, result: 'stored' });
    assert.match(page.result!.title, /^Nothing was received/);
    assert.deepEqual([page.result!.isEmpty, page.isShareShown], [true, false]);
    state.next(idle);
    assert.equal(page.isShareShown, false);
    // The button to close an error is gone after that.
    tops.splice(0);
    page.clearError();
    assert.deepEqual(tops, ['focus']);
    page.onDestroy();
});

test('saves one file after another, and says what went wrong', async () => {
    const page = new AppCaptureComponent();
    const files = di(FileService);
    const { saveRecording } = files;
    let answer: () => Promise<boolean> = async () => true;
    const shown: string[] = [];
    files.saveRecording = async (id, progress) => {
        calls.push(['file', id]);
        progress(0.456);
        shown.push(page.progress);

        return answer();
    };

    try {
        state.next({ ...recording, marks: [mark] });
        page.type(1, 'late');
        calls.splice(0);
        const first = page.save(3);
        assert.equal(page.saving, 3);
        // Another tap meanwhile
        await page.save(3);
        await first;
        assert.deepEqual(calls, [
            ['setNote', 1, 'late'],
            ['file', 3],
            ['markExported', 3],
        ]);
        assert.match(shown[0], /45 %/);
        assert.deepEqual([page.saving, page.saveError], [0, '']);
        answer = async () => false;
        await page.save(4);
        assert.match(page.saveError, /could not read all frames/);
        answer = async () => {
            throw new Error('test');
        };
        calls.splice(0);
        await page.save(5);
        assert.match(page.saveError, /^The file could not be prepared.*test/);
        assert.deepEqual(calls, [['file', 5]]);
        assert.equal(page.saving, 0);
    } finally {
        files.saveRecording = saveRecording;
        page.onDestroy();
    }
});

test('the focus goes to the list when a button is gone', async () => {
    const page = new AppCaptureComponent();
    let count = 0;
    page.listHeading = { focus: () => (count += 1) } as any;
    calls.splice(0);
    await page.keep(1);
    await page.remove(2, true);
    await page.remove(3);
    assert.equal(count, 3);
    assert.deepEqual(calls, [
        ['keep', 1],
        ['remove', 2, true],
        ['remove', 3, false],
    ]);
    page.onDestroy();
});

test('deletes all recordings after one question', async () => {
    const confirm = di(ConfirmService);
    const { ask } = confirm;
    const page = new AppCaptureComponent();
    let focused = 0;
    page.listHeading = { focus: () => (focused += 1) } as any;
    const at = (id: number, changes = {}) => ({ ...info, id, ...changes });
    const questions: string[] = [];
    let answer = false;
    let meanwhile = () => {};
    confirm.ask = async ({ details, question }, isNeeded) => {
        assert.equal(isNeeded!(), true);
        questions.push(`${details} ${question}`);
        meanwhile();

        return answer;
    };

    try {
        // Nothing to delete, so there is no button.
        assert.deepEqual(page.deletable, []);

        // 5 is recorded in another tab, 3 here, and 1 was cut off.
        state.next(recording);
        const before = {
            all: [at(5), at(4, { exported: true }), at(3), at(2), at(1)],
            error: null,
            held: [5],
            space: null,
            unfinished: [at(1)],
        };
        list.next(before);
        calls.splice(0);
        await page.removeAll();
        assert.match(questions[0], /^Recordings: 3\. .*: 2\. Delete all/);
        assert.deepEqual([calls, focused], [[], 0]);

        // What ends while the question is open was not counted.
        answer = true;
        meanwhile = () => {
            state.next(idle);
            list.next({ ...before, held: [] });
        };
        await page.removeAll();
        assert.deepEqual(calls, [['removeAll', [4, 2, 1]]]);
        assert.deepEqual([page.isDeleting, focused], [false, 1]);

        // Not while a file is made of one
        calls.splice(0);
        meanwhile = () => (page.saving = 4);
        await page.removeAll();
        assert.deepEqual(calls, []);
    } finally {
        confirm.ask = ask;
        page.onDestroy();
    }
});

test('makes no file while all recordings are deleted', async () => {
    const confirm = di(ConfirmService);
    const { ask } = confirm;
    const { removeAll } = service;
    const files = di(FileService);
    const { saveRecording } = files;
    const page = new AppCaptureComponent();
    list.next({
        all: [info],
        error: null,
        held: [],
        space: null,
        unfinished: [],
    });
    let release = () => {};
    let saved = 0;
    let focused = 0;
    page.listHeading = { focus: () => (focused += 1) } as any;
    confirm.ask = async () => true;
    service.removeAll = () => new Promise<void>((x) => (release = x));
    files.saveRecording = async () => {
        saved += 1;

        return true;
    };

    try {
        const removed = page.removeAll();
        await until('deleting', () => page.isDeleting);
        await page.save(3);
        assert.equal(saved, 0);
        // Not twice either
        let isAsked = false;
        confirm.ask = async (_question, isNeeded) => (isAsked = isNeeded!());
        await page.removeAll();
        assert.equal(isAsked, false);
        confirm.ask = async () => true;
        release();
        await removed;
        assert.equal(focused, 1);

        // The user does something else meanwhile, or has to see an error.
        const changes = [
            () => page.type(1, 'x'),
            () => state.next({ ...idle, error: 'test' }),
            () => state.next(recording),
        ];

        for (const change of changes) {
            state.next(idle);
            const again = page.removeAll();
            await until('deleting', () => page.isDeleting);
            change();
            release();
            await again;
            page.leaveNote();
        }

        assert.equal(focused, 1);
        state.next(idle);
        await page.save(3);
        assert.equal(saved, 1);
    } finally {
        confirm.ask = ask;
        service.removeAll = removeAll;
        files.saveRecording = saveRecording;
        page.onDestroy();
    }
});

test('the question before deleting says which one it is', async () => {
    const service = di(ConfirmService);
    const { ask } = service;
    const button = new ConfirmButtonComponent();
    Object.assign(button, {
        action: 'capture.delete',
        details: 'this one',
        label: 'capture.delete',
        question: 'capture.deleteQuestion',
    });
    let details: string | undefined;
    service.ask = async (question) => {
        details = question.details;

        return false;
    };

    try {
        await button.ask();
        assert.equal(details, 'this one');
        button.details = '';
        await button.ask();
        assert.equal(details, undefined);
    } finally {
        service.ask = ask;
    }
});
