import assert from 'node:assert/strict';
import { test } from 'node:test';
import { canPin, tabForKey, tabIds } from '../src/controller/tabs';
import { ControllerState } from '../src/services/controller.service';
import { emptyText, NoticeInput, notices } from '../src/controller/notices';
import { enUS } from '../src/lang/en-us';
import { fillText, GetText } from '../src/i18n/fill-text';
import { shortTime } from '../src/controller/time-text';
import { TabService } from '../src/services/tab.service';

const text: GetText = (id, values = {}) => {
    assert.ok(enUS[id], `no text for ${id}`);

    return fillText(enUS[id], values);
};
const loaded = (file: string | null) => ({
    current: [],
    original: [],
    source: { file, time: new Date(2026, 0, 1, 18, 49) },
});
const base: NoticeInput = {
    canReconnect: false,
    cancelled: false,
    connectError: null,
    faults: [],
    settings: {
        controller: null,
        file: null,
        fileError: null,
        last: null,
        view: null,
        viewed: null,
    },
    status: {
        connection: 0,
        error: null,
        errorTime: null,
        state: 'notConnected',
    },
    tab: 'basic',
};
const last = {
    ...base.settings,
    last: loaded(null),
    view: 'last' as const,
    viewed: loaded(null),
};
const file = {
    ...base.settings,
    file: loaded('a.ini'),
    view: 'file' as const,
    viewed: loaded('a.ini'),
};
const status = (state: ControllerState) => ({ ...base.status, state });
const show = (changes: Partial<NoticeInput>) =>
    notices({ ...base, ...changes }, text);
const actions = (changes: Partial<NoticeInput>) =>
    show(changes).map((x) => [x.id, x.action]);

test('nothing special needs no room', () => {
    assert.deepEqual(show({}), []);
    assert.deepEqual(show({ status: status('live') }), []);
    assert.deepEqual(show({ status: status('paused') }), []);
    assert.deepEqual(show({ status: status('reading') }), []);
});

test('a fault is first on every tab, and leads to the dashboard', () => {
    const faults = ['Overvoltage', 'Runaway'];

    for (const tab of tabIds) {
        const [first] = show({ faults, settings: file, tab });
        assert.equal(first.id, 'faults');
        assert.equal(first.level, 'error');
        assert.match(first.text, /Overvoltage, Runaway/);
        assert.equal(first.closable, false);
        assert.equal(first.action, tab === 'dashboard' ? null : 'showFaults');
    }
});

test('a lost connection says when, and connects again in place', () => {
    const errorTime = new Date(2026, 0, 1, 18, 52);
    const input = {
        settings: last,
        status: { ...base.status, error: 'It was unplugged.', errorTime },
    };
    const [error, settings] = show({ ...input, canReconnect: true });
    assert.equal(error.text, `${shortTime(errorTime)}: It was unplugged.`);
    assert.equal(error.action, 'reconnect');
    assert.equal(error.closable, true);
    // One button is enough.
    assert.deepEqual([settings.id, settings.action], ['last', null]);
    assert.equal(show(input)[0].action, 'connect');
});

test('the last settings are always labelled until others are read', () => {
    for (const state of [
        'notConnected',
        'connecting',
        'reconnecting',
        'reading',
        'noAnswer',
    ] as const) {
        const notice = show({ settings: last, status: status(state) }).at(-1)!;
        assert.equal(notice.id, 'last');
        assert.match(notice.text, /not live/);
        assert.equal(notice.closable, false);
        assert.equal(
            notice.action,
            state === 'notConnected' ? 'connect' : null
        );
    }

    assert.deepEqual(actions({ settings: last, tab: 'dashboard' }), []);
});

test('a file is always labelled, and there is a way back', () => {
    const [notice] = show({ settings: file, status: status('live') });
    assert.match(notice.text, /a\.ini.*not what is in the bike/);
    assert.equal(notice.closable, false);
    assert.equal(notice.action, 'closeFile');
    const back = [['file', 'showVehicle']];
    assert.deepEqual(
        actions({ settings: { ...file, last: loaded(null) } }),
        back
    );
    assert.deepEqual(
        actions({ settings: { ...file, controller: loaded(null) } }),
        back
    );
});

test('waiting can be cancelled and silence tried again', () => {
    assert.deepEqual(actions({ status: status('connecting') }), [
        ['waiting', 'cancel'],
    ]);
    assert.deepEqual(actions({ status: status('reconnecting') }), [
        ['waiting', 'cancel'],
    ]);
    assert.deepEqual(actions({ status: status('noAnswer') }), [
        ['noAnswer', 'tryAgain'],
    ]);
});

test('closing the list of adapters is not an error', () => {
    const [cancelled] = show({ cancelled: true });
    assert.equal(cancelled.level, 'info');
    assert.equal(cancelled.closable, true);
    const [failed] = show({ cancelled: true, connectError: 'It broke.' });
    assert.deepEqual([failed.level, failed.text], ['error', 'It broke.']);
});

test('a wrong file does not hide the message about the shown one', () => {
    assert.deepEqual(
        actions({ settings: { ...file, fileError: 'x: wrong' } }),
        [
            ['fileError', null],
            ['file', 'closeFile'],
        ]
    );
});

test('tabs without settings say what to do', () => {
    assert.match(text(emptyText('notConnected')), /Connect/);
    assert.match(text(emptyText('noAnswer')), /until the bike answers/);
    assert.doesNotMatch(text(emptyText('reading')), /Connect/);
});

test('keys go to other tabs and around the ends', () => {
    const ids = ['a', 'b', 'c'];
    assert.equal(tabForKey(ids, 'a', 'ArrowRight'), 'b');
    assert.equal(tabForKey(ids, 'c', 'ArrowRight'), 'a');
    assert.equal(tabForKey(ids, 'a', 'ArrowLeft'), 'c');
    assert.equal(tabForKey(ids, 'b', 'Home'), 'a');
    assert.equal(tabForKey(ids, 'b', 'End'), 'c');
    assert.equal(tabForKey(ids, 'b', 'Enter'), null);
});

test('the owner wants these tabs in this order', () => {
    assert.equal(
        tabIds.map((x) => enUS[`tab.${x}`]).join(', '),
        'Dashboard, Basic, Gears, Motor, Ports, File, Dangerous'
    );
    const service = new TabService();
    service.select('ports');
    service.select('nothing');
    assert.equal(service.snapshot(), 'ports');
});

test('tabs only stay in view when there is room for more', () => {
    assert.equal(canPin(98, 568), true);
    assert.equal(canPin(270, 812), true);
    assert.equal(canPin(271, 812), false);
    assert.equal(canPin(88, 360), false, 'landscape');
    assert.equal(canPin(100, 499), false);
    assert.equal(canPin(100, 500), true);
});
