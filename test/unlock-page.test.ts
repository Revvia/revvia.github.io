import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { di, metadata } from 'fudgel';
import { EXAMPLE_PAGES, text } from './helpers';
import type { UnlockState, WriteState } from '../src/services/write.service';

// The page that ends the factory mode, without its template.

(globalThis as any).__REVVIA_VERSION__ = 'test';
const { AppUnlockComponent } = await import('../src/app-unlock.component');
const { PageNoticesComponent } = await import('../src/page-notices.component');
const { ConfirmService } = await import('../src/services/confirm.service');
const { ControllerService } =
    await import('../src/services/controller.service');
const { HistoryService } = await import('../src/services/history.service');
const { SettingsService } = await import('../src/services/settings.service');
const { TabService } = await import('../src/services/tab.service');
const { WriteService } = await import('../src/services/write.service');

const EXAMPLE = EXAMPLE_PAGES.flat();
const LOCKED = EXAMPLE.with(1, 0xf0 | (EXAMPLE[1] & 15));
const settings = di(SettingsService);
const service = di(WriteService) as any;
const unlocks: [readonly number[], number][] = [];
service.unlock = async (before: readonly number[], limit: number) =>
    void unlocks.push([before, limit]);
const setState = (changes: Partial<WriteState>) =>
    service._update({ failure: null, phase: 'idle', unlock: null, ...changes });
const load = (x: readonly number[]) =>
    settings.load(x, { file: null, time: new Date() });
const questions: string[] = [];
let agrees = true;
let meanwhile = () => {};
di(ConfirmService).ask = async ({ question }) => {
    questions.push(question);
    meanwhile();

    return agrees;
};

let page: InstanceType<typeof AppUnlockComponent>;
beforeEach(() => {
    agrees = true;
    meanwhile = () => {};
    questions.splice(0);
    unlocks.splice(0);
    setState({});
    load(LOCKED);
    page = new AppUnlockComponent();
    (page as any)[metadata] = { host: { querySelector: () => null } };
});
afterEach(() => {
    page.onDestroy();
    settings.dropController();
});

test('it asks with the limit, and then unlocks what was on the screen', async () => {
    assert.equal(page.cannot, '');
    assert.equal(page.limit, null);
    await page.start();
    page.type('550');
    await page.start();
    assert.deepEqual(questions, [text('unlock.question', { limit: 550 })]);
    assert.deepEqual(unlocks, [[LOCKED, 550]]);
    agrees = false;
    await page.start();
    assert.equal(unlocks.length, 1);
});

test('a wrong limit can not be used, and is explained after typing', () => {
    for (const typed of ['', '1', '1001', '300.5', 'x']) {
        page.type(typed);
        assert.equal(page.limit, null, typed);
        assert.equal(page.problem, '');
        page.finish();
        assert.equal(!!page.problem, typed !== '', typed);
    }

    page.type('1000');
    page.finish();
    assert.equal(page.problem, '');
    assert.equal(page.limit, 1000);
});

test('it only starts for a locked controller that was just read', () => {
    load(EXAMPLE);
    assert.equal(page.cannot, text('unlock.cannot.notLocked'));
    load(LOCKED);
    settings.setText('polePairs', '17');
    assert.equal(page.cannot, text('unlock.cannot.edits'));
    settings.revert('polePairs');
    assert.equal(page.cannot, '');
    settings.dropController();
    assert.equal(page.cannot, text('write.offline'));
});

test('a fault is explained before anybody presses the button', () => {
    const faults = (di(HistoryService) as any)._activeFaults;
    faults.next([9]);
    assert.equal(page.cannot, text('unlock.cannot.restart'));
    assert.equal(page.needsPage, true);
    faults.next([5]);
    assert.equal(page.cannot, text('unlock.cannot.fault'));
    assert.equal(page.needsPage, false);
    faults.next([]);
    assert.equal(page.cannot, '');
});

test('the button to the page for writing shows there what is in the way', () => {
    const shown: unknown[] = [];
    service.showObstacle = (x: unknown) => void shown.push(x);
    const paths: string[] = [];
    (globalThis as any).history = {
        pushState: (_state: unknown, _title: string, path: string) =>
            void paths.push(path),
    };

    try {
        page.showWrite();
    } finally {
        delete (globalThis as any).history;
    }

    assert.deepEqual(shown, [LOCKED]);
    assert.deepEqual(paths, ['/write']);
});

test('it warns when the 2.1 V may still be there', () => {
    const warns = (unlock: UnlockState) => {
        setState({ unlock });

        return page.mayHaveMagic;
    };
    assert.equal(warns({ result: 'failed', step: 'undervoltage' }), true);
    assert.equal(warns({ result: 'failed', step: 'restore' }), true);
    assert.equal(warns({ result: 'notRestarted', step: 'restore' }), true);
    assert.equal(warns({ result: 'failed', step: 'brandAgain' }), false);
    assert.equal(warns({ result: 'unlocked', step: 'undervoltage' }), false);
});

test('another range is checked again', () => {
    page.type('1');
    page.finish();
    assert.ok(page.problem);
    page.type('550');
    load(LOCKED.with(7, 2).with(8, 88));
    assert.equal(page.limit, null);
    page.finish();
    assert.ok(page.problem);
    load(LOCKED);
    assert.equal(page.limit, 550);
    assert.equal(page.problem, '');
});

test('another controller during the question takes another press', async () => {
    page.type('550');
    meanwhile = () => load(LOCKED.with(47, LOCKED[47] + 1));
    await page.start();
    assert.equal(questions.length, 1);
    assert.deepEqual(unlocks, []);
    load(LOCKED);
    meanwhile = () => page.type('600');
    await page.start();
    assert.equal(questions.length, 2);
    assert.deepEqual(unlocks, []);
});

test('it shows the step, and how it ended', () => {
    const show = (unlock: UnlockState, changes: Partial<WriteState> = {}) =>
        setState({ unlock, ...changes });
    show({ result: null, step: 'brand' }, { phase: 'restarting' });
    assert.equal(page.view, 'progress');
    assert.equal(page.step, text('unlock.step.brand'));
    assert.equal(page.phase, text('write.phase.restarting'));
    show({ result: 'unlocked', step: 'undervoltage' });
    assert.equal(page.view, 'done');
    assert.equal(page.isUnlocked, true);

    for (const result of [
        'different',
        'failed',
        'locked',
        'notRestarted',
        'notStarted',
        'unstored',
    ] as const) {
        show(
            { result, step: 'limits' },
            { failure: { id: 'refused', text: 'Why' } }
        );
        assert.equal(page.isUnlocked, false);
        assert.equal(page.result, text(`unlock.result.${result}`));
        assert.notEqual(page.result, `unlock.result.${result}`);
        assert.equal(page.error, 'Why');
    }

    page.onDestroy();
    assert.equal(service.snapshot().unlock, null);
});

test('the notice is where settings are changed', () => {
    (di(ControllerService) as any)._status.next({
        connection: 1,
        error: null,
        errorTime: null,
        state: 'live',
    });
    const shown = (name: string) => {
        const notices = new PageNoticesComponent();
        notices.page = name;
        notices.onInit();
        notices.onDestroy();

        return notices.notices.find((x) => x.id === 'locked');
    };
    assert.deepEqual(
        ['write', 'unlock', 'ride', 'remote', 'firmware', 'connect'].filter(
            shown
        ),
        ['write']
    );
    // On the page with the settings, all tabs but the dashboard
    const tabs = di(TabService);
    tabs.select('dashboard');
    assert.equal(shown(''), undefined);
    tabs.select('basic');
    assert.equal(shown('')!.action, 'showUnlock');
});
