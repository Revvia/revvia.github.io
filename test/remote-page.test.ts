import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { di, metadata } from 'fudgel';
import { EXAMPLE_PAGES, text } from './helpers';
import { fields } from '../src/fields';
import type { RemoteState } from '../src/services/remote.service';
import { readField } from '../src/controller/field-values';
import { ShowKind } from '../src/controller/protocol';

// The pages for remote control and for the throttle, without their templates.

(globalThis as any).__REVVIA_VERSION__ = 'test';
const { AppRemoteComponent } = await import('../src/app-remote.component');
const { AppThrottleComponent } = await import('../src/app-throttle.component');
const { ControllerService } =
    await import('../src/services/controller.service');
const { PageNoticesComponent } = await import('../src/page-notices.component');
const { HistoryService } = await import('../src/services/history.service');
const { RemoteService } = await import('../src/services/remote.service');
const { SettingsService } = await import('../src/services/settings.service');
const { showRemote } = await import('../src/controller/show-remote');

const IDLE: RemoteState = {
    changesGear: false,
    isStanding: false,
    live: null,
    mayTurn: false,
    percent: 0,
    phase: 'idle',
    reason: null,
    wasInControl: false,
};
const LIVE = {
    controllerTemp: 3,
    faults: 0x80,
    first: 76.7,
    flags: 0,
    gear: 1,
    kind: ShowKind.BATTERY,
    motorTemp: 1,
    rpm: 290,
    second: 1.46,
    status: 0,
};
const calls: unknown[][] = [];
const service = di(RemoteService) as any;
let accepts = true;
service.start = async (...x: unknown[]) => void calls.push(['start', ...x]);
service.press = (...x: unknown[]) => {
    calls.push(['press', ...x]);

    return accepts;
};
service.changeLimits = (limits: any) => {
    calls.push(['changeLimits', limits.throttle]);

    return accepts;
};
service.release = () => void calls.push(['release']);
service.stop = (...x: unknown[]) => void calls.push(['stop', ...x]);
const setState = (changes: Partial<RemoteState>) =>
    service._state.next({ ...IDLE, ...changes });
const key = (key: string, repeat = false) => ({
    key,
    preventDefault: () => void calls.push(['prevented']),
    repeat,
});
const pointer = (button = 0) => ({
    button,
    currentTarget: {
        setPointerCapture: (x: number) => void calls.push(['capture', x]),
    },
    pointerId: 5,
});

let page: InstanceType<typeof AppRemoteComponent>;
beforeEach(() => {
    setState({});
    page = new AppRemoteComponent();
    (page as any)[metadata] = { host: { querySelector: () => null } };
    accepts = true;
    calls.length = 0;
});
afterEach(() => page.onDestroy());

test('it only starts after the box was ticked', () => {
    page.start();
    assert.equal(calls.length, 0);
    page.setReady(true);
    page.start();
    page.setLevel('30');
    page.start();
    assert.deepEqual(
        calls.map(([name, limits]) => [name, (limits as any).throttle]),
        [
            ['start', 10],
            ['start', 30],
        ]
    );
    // The next time, it has to be ticked again.
    setState({ phase: 'done' });
    assert.equal(page.isReady, false);
});

test('the highest throttle can change next to the buttons', () => {
    setState({ phase: 'ready' });
    assert.equal(page.level, '10');
    assert.equal(page.shown.canChangeLevel, true);
    page.setLevel('30');
    assert.equal(page.level, '30');
    // The page shows what counts, also when it could not change.
    accepts = false;
    page.setLevel('5');
    assert.equal(page.level, '30');
    page.setLevel('100');
    assert.deepEqual(calls, [
        ['changeLimits', 30],
        ['changeLimits', 5],
    ]);

    for (const phase of [
        'taking',
        'running',
        'stopping',
        'coasting',
    ] as const) {
        setState({ phase });
        assert.equal(page.shown.view, 'control');
        assert.equal(page.shown.canChangeLevel, false, phase);
    }

    // The next start uses it.
    setState({ phase: 'done' });
    setState({});
    calls.length = 0;
    page.setReady(true);
    page.start();
    assert.equal((calls[0][1] as any).throttle, 30);
});

test('a button runs the motor until it is released', () => {
    setState({ phase: 'ready' });
    page.point('forward', pointer() as any);
    assert.equal(page.held, 'forward');
    page.release();
    assert.equal(page.held, '');
    assert.deepEqual(calls, [
        ['capture', 5],
        ['press', 'forward'],
        ['release'],
    ]);
    calls.length = 0;
    // The other button of a mouse
    page.point('forward', pointer(2) as any);
    assert.deepEqual(calls, []);
});

test('keys do the same, and repeating is not pressing again', () => {
    setState({ phase: 'ready' });
    page.pressKey('reverse', key('Tab') as any);
    assert.deepEqual(calls, []);
    page.pressKey('reverse', key(' ') as any);
    page.pressKey('reverse', key(' ', true) as any);
    page.pressKey('reverse', key('Enter') as any);
    assert.deepEqual(calls, [
        ['prevented'],
        ['press', 'reverse'],
        ['prevented'],
        ['prevented'],
        ['press', 'reverse'],
    ]);
});

test('a key that is held has to repeat, because its release can get lost', (t) => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    setState({ phase: 'running' });
    page.pressKey('reverse', key(' ') as any);
    // Not every keyboard repeats.
    t.mock.timers.tick(60_000);
    assert.equal(page.held, 'reverse');

    for (let i = 0; i < 100; i += 1) {
        page.pressKey('reverse', key(' ', true) as any);
        t.mock.timers.tick(500);
    }

    assert.equal(page.held, 'reverse');
    t.mock.timers.tick(499);
    assert.equal(page.held, 'reverse');
    calls.length = 0;
    t.mock.timers.tick(1);
    assert.equal(page.held, '');
    assert.deepEqual(calls, [['release']]);
    // Repeating is no press.
    calls.length = 0;
    page.pressKey('reverse', key(' ', true) as any);
    t.mock.timers.tick(5000);
    assert.deepEqual(calls, [['prevented']]);
});

test('a finger or a mouse does not have to repeat anything', (t) => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    setState({ phase: 'running' });
    page.pressKey('forward', key(' ') as any);
    page.pressKey('forward', key(' ', true) as any);
    page.release();
    page.point('forward', pointer() as any);
    // The timer of the key is gone.
    t.mock.timers.tick(600_000);
    assert.equal(page.held, 'forward');
    page.release();
});

test('one button of a mouse, while another one is down', () => {
    setState({ phase: 'ready' });
    page.move({ buttons: 0 } as any);
    assert.equal(calls.length, 0);
    page.point('forward', pointer() as any);
    calls.length = 0;
    page.move({ buttons: 3 } as any);
    assert.equal(calls.length, 0);
    page.move({ buttons: 2 } as any);
    assert.deepEqual(calls, [['release']]);
});

test('the focus of the other button, and a second finger', () => {
    setState({ phase: 'running' });
    page.point('forward', pointer() as any);
    calls.length = 0;
    page.blur('reverse');
    assert.equal(calls.length, 0);
    accepts = false;
    page.pressKey('forward', key(' ') as any);
    assert.equal(page.held, 'forward');
    calls.length = 0;
    page.blur('forward');
    assert.deepEqual(calls, [['release']]);
});

test('says why the other direction does not work yet', () => {
    setState({ phase: 'ready' });
    accepts = false;
    page.point('reverse', pointer() as any);
    assert.equal(page.held, '');
    assert.match(page.hint, /still turns/);
    setState({ isStanding: true, phase: 'ready' });
    assert.equal(page.hint, '');
});

test('the Escape key and leaving the page stop it', () => {
    setState({ phase: 'running' });
    document.dispatchEvent(Object.assign(new Event('keydown'), { key: 'a' }));
    assert.deepEqual(calls, []);
    document.dispatchEvent(
        Object.assign(new Event('keydown'), { key: 'Escape' })
    );
    page.onDestroy();
    assert.deepEqual(calls, [['stop'], ['stop', { id: 'left' }]]);
    document.dispatchEvent(
        Object.assign(new Event('keydown'), { key: 'Escape' })
    );
    assert.equal(calls.length, 2);
});

test('what it shows', () => {
    const show = (changes: Partial<RemoteState>) =>
        showRemote({ ...IDLE, ...changes }, text);
    assert.equal(show({}).view, 'form');
    const ready = show({ live: LIVE, percent: 7.6, phase: 'running' });
    assert.deepEqual(
        [ready.view, ready.canPress, ready.hasButtons],
        ['control', true, true]
    );
    assert.deepEqual(
        ready.values.map((x) => x.value.replace(/[^\w.% ]/g, '')),
        ['8 %', '290 RPM', '1.5 A']
    );
    const taking = show({ phase: 'taking' });
    assert.deepEqual([taking.canPress, taking.hasButtons], [false, true]);

    for (const phase of ['reading', 'watching', 'stopping', 'coasting']) {
        const { hasButtons, view } = show({ phase: phase as any });
        assert.deepEqual([hasButtons, view], [false, 'control']);
    }

    assert.equal(show({ changesGear: true, phase: 'done' }).changesGear, false);
    const done = { live: LIVE, phase: 'done', wasInControl: true } as const;
    assert.equal(show(done).hasOldFault, true);
    assert.equal(show({ ...done, wasInControl: false }).hasOldFault, false);
    assert.equal(
        show({ ...done, live: { ...LIVE, faults: 0 } }).hasOldFault,
        false
    );
    assert.match(show(done).status, /You stopped it/);
    assert.equal(show({ ...done, changesGear: true }).changesGear, true);
    assert.equal(show(done).changesGear, false);
    assert.equal(show({ ...done, mayTurn: true }).mayTurn, true);
    const fault = show({ ...done, reason: { faults: [7, 18], id: 'fault' } });
    assert.match(fault.status, /Throttle error, /);
    assert.equal(fault.hasOldFault, false);
    assert.match(
        show({ ...done, reason: { faults: [], id: 'fault' } }).status,
        /: Fault$/
    );
    assert.match(
        show({ ...done, reason: { id: 'moving', values: { rpm: 80 } } }).status,
        /80 RPM/
    );
});

test('its messages leave out the faults, which it explains itself', () => {
    const notices = new PageNoticesComponent();
    (di(HistoryService) as any)._activeFaults.next([7]);
    notices.page = 'remote';
    notices.onInit();
    assert.deepEqual(notices.notices, []);
    notices.onDestroy();
    (di(HistoryService) as any)._activeFaults.next([]);
});

test('it needs a connection', () => {
    assert.equal(page.connected, false);
    const status = (di(ControllerService) as any)._status;
    const before = status.getValue();
    status.next({ ...before, state: 'live' });
    assert.equal(page.connected, true);
    status.next(before);
    assert.equal(page.connected, false);
});

test('the throttle page compares, and only changes the settings', (t) => {
    const settings = di(SettingsService);
    const opened: unknown[] = [];
    globalThis.history = {
        pushState: (...x: unknown[]) => void opened.push(x[2]),
    } as any;
    const throttle = new AppThrottleComponent();
    t.after(() => throttle.onDestroy());
    const plain = (x: string) => x.replace(/[^\w. ]/g, '');
    const type = (kind: 'closed' | 'open' | 'supply', ...texts: string[]) => {
        texts.forEach((x, i) => throttle.type(kind, i + 1, x));
        throttle.finish();
    };
    type('closed', '0.84', '0,86', '0.90');
    type('open', '4.12', '4.20', '');
    assert.deepEqual([throttle.advice, throttle.problem], [[], '']);
    assert.match(throttle.conclusion, /Enter the supply/);
    type('supply', '5');
    assert.equal(throttle.advice.length, 4);
    // Without settings there is nothing to compare or change.
    assert.equal(throttle.source, '');
    assert.equal(throttle.conclusion, '');
    assert.equal(throttle.canUse, false);
    assert.ok(throttle.advice.every((x) => !x.now && x.suggested && x.isGood));
    throttle.use();
    assert.deepEqual(opened, []);

    settings.load(EXAMPLE_PAGES.flat(), { file: null, time: new Date() });
    assert.ok(throttle.source);
    // The example has 0.34, 1.27, 4.31 and 4.83 V.
    assert.deepEqual(
        throttle.advice.map((x) => x.isGood),
        [true, true, false, true]
    );
    const [low, , end] = throttle.advice;
    assert.deepEqual([low.suggested, low.verdict], ['', 'Fits.']);
    assert.equal(end.label, 'Full throttle voltage');
    assert.equal(plain(end.now), '4.31 V');
    assert.equal(plain(end.suggested), '3.92 V');
    assert.match(end.verdict, /^Too high/);
    assert.match(throttle.conclusion, /do not fit your throttle: 1$/);
    assert.equal(throttle.canUse, true);
    throttle.use();
    assert.deepEqual(opened, ['/changes']);
    const { current } = settings.snapshot().viewed!;
    const volts = [
        fields.throttleLowProtect,
        fields.throttleStart,
        fields.throttleEnd,
        fields.throttleHighProtect,
    ].map((x) => (readField(current, x) * 5.5) / 255);
    // Only what doesn't fit was changed.
    [0.32, 1.25, 3.92, 4.81].forEach((x, i) =>
        assert.ok(Math.abs(volts[i] - x) < 0.025, `${volts[i]}`)
    );
    assert.match(throttle.conclusion, /No change is needed/);
    assert.equal(throttle.canUse, false);
    settings.revert();
    assert.equal(throttle.canUse, true);

    // Not while the user is still typing
    throttle.type('open', 3, 'x');
    assert.equal(throttle.problem, '');
    assert.deepEqual(throttle.advice, []);
    throttle.finish();
    assert.match(throttle.problem, /numbers/);
    throttle.use();
    assert.equal(opened.length, 1);
    type('open', '4.1', '4.2', '3.2');
    assert.match(throttle.spread, /far apart/);
    assert.equal(throttle.advice.length, 4);
    assert.deepEqual([throttle.canUse, throttle.conclusion], [false, '']);
    type('open', '4.1', '4.2', '');
    assert.equal(throttle.spread, '');
    type('closed', '0.5', '0.9');
    assert.match(throttle.spread, /far apart/);
    type('supply', '4.2');
    assert.match(throttle.problem, /close to the supply/);
});
