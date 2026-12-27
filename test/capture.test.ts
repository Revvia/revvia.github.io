import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { BehaviorSubject } from 'rxjs';
import { di } from 'fudgel';
import type { Mark, RecordingInfo } from '../src/recording/recording';
import { steadyNow } from '../src/controller/clock';
import { wait } from './helpers';

Object.assign(globalThis, {
    __BUILD_DATE__: '2026-12-26',
    __REVVIA_VERSION__: 'test',
});

const { AppCaptureComponent } = await import('../src/app-capture.component');
const { RecordingBarComponent } =
    await import('../src/recording-bar.component');
const { ControllerService } =
    await import('../src/services/controller.service');
const { RecordingService } = await import('../src/services/recording.service');
const { UnsavedService } = await import('../src/services/unsaved.service');

const calls: unknown[][] = [];
const service = di(RecordingService);
const idle = service.snapshot();
const state = (service as any)._state as BehaviorSubject<typeof idle>;
const list = (service as any)._list as BehaviorSubject<any>;
const status = (di(ControllerService) as any)._status as BehaviorSubject<any>;

for (const name of ['endStep', 'mark', 'refresh', 'start', 'startStep']) {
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
    state.next(idle);
});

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

    state.next(recording);
    assert.equal(page.problems.length, 0);
    assert.deepEqual(
        page.numbers.map((x) => x.value),
        ['1:05', '5', '0', '0']
    );
    const first = (changes: object) => {
        state.next({ ...recording, ...changes });

        return page.problems[0];
    };
    assert.match(first({ quiet: true }), /^Nothing is received at the moment/);
    assert.match(
        first({ info: { ...info, frames: 0 }, quiet: true }),
        /^Nothing is received. Is the vehicle on/
    );
    assert.match(first({ busErrors: true, quiet: true }), /^Only errors/);
    assert.match(first({ interrupted: true, quiet: true }), /disconnected/);
    first({ info: { ...info, background: 1, lost: 2 }, lowSpace: true });
    assert.deepEqual(
        page.problems.map((x) => x.slice(0, 14)),
        ['There is littl', 'Frames are mis', 'This page was ']
    );
    page.onDestroy();

    // The next time, the page has the same choices.
    const again = new AppCaptureComponent();
    assert.deepEqual([again.source, again.bitRate], ['usb', '500']);
    again.onDestroy();
});

test('steps for the controller need it', () => {
    const page = new AppCaptureComponent();
    const needed = () =>
        page.steps.filter((x) => x.needsConnection).map((x) => x.id);
    state.next({
        ...recording,
        step: { ends: steadyNow() + 30000, id: 'quiet' },
    });
    assert.deepEqual(needed(), ['settings', 'live']);
    assert.deepEqual(
        page.steps.map((x) => x.left),
        ['30 seconds left', '', '', '', '']
    );
    page.toggleStep(page.steps[0]);
    page.toggleStep(page.steps[1]);
    assert.deepEqual(calls.slice(1), [['endStep'], ['startStep', 'actions']]);
    const before = status.getValue();
    status.next({ ...before, state: 'live' });
    assert.deepEqual(needed(), []);
    status.next(before);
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

test('the bar marks when the button went down', async () => {
    const bar = new RecordingBarComponent();
    assert.equal(bar.active, false);
    state.next({ ...recording, marks: [mark] });
    assert.deepEqual(
        [bar.active, bar.missing, bar.time],
        [true, false, '1:05']
    );
    assert.match(bar.news, /^Mark 1 at /);
    state.next({ ...recording, info: { ...info, lost: 1 } });
    assert.equal(bar.missing, true);

    const pressed = steadyNow();
    bar.press({ timeStamp: performance.now() } as PointerEvent);
    await wait(60);
    bar.mark({ detail: 1, timeStamp: performance.now() } as MouseEvent);
    // The keyboard
    bar.mark({ detail: 0, timeStamp: performance.now() - 20 } as MouseEvent);
    const times = calls.map((x) => (x[2] as number) - pressed);
    assert.ok(Math.abs(times[0]) < 50, `${times}`);
    assert.ok(times[1] - times[0] >= 35 && times[1] < 1000, `${times}`);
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

test('the page stays while recording', () => {
    const unsaved = new UnsavedService();
    unsaved.listenForEvents();
    assert.equal(unsaved.reason, null);
    state.next(recording);
    assert.equal(unsaved.reason, 'recording');
    state.next(idle);
    assert.equal(unsaved.reason, null);
});
