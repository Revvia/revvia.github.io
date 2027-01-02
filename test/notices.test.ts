import { shortTime } from '../src/i18n/format';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { canPin, tabForKey, tabIds } from '../src/controller/tabs';
import { ControllerState } from '../src/services/controller.service';
import { emptyText, NoticeInput, notices } from '../src/controller/notices';
import { enUS } from '../src/lang/en-us';
import { TabService } from '../src/services/tab.service';
import { SERIAL, text, zeros } from './helpers';

const loaded = (file: string | null) => ({
    current: [],
    entries: {},
    original: [],
    source: { file, time: new Date(2026, 0, 1, 18, 49) },
});
const base: NoticeInput = {
    bluetooth: false,
    bridge: null,
    canReconnect: false,
    cancelled: false,
    closing: false,
    connectError: null,
    faults: [],
    settings: {
        controller: null,
        current: false,
        editsNews: null,
        file: null,
        fileError: null,
        last: null,
        view: null,
        viewed: null,
    },
    status: {
        channel: null,
        connection: 0,
        error: null,
        errorTime: null,
        state: 'notConnected',
    },
    showsSettings: true,
    tab: 'basic',
    write: null,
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

test('a locked controller is named, until something is written', () => {
    const settings = (brand: number) => ({
        ...base.settings,
        controller: { ...loaded(null), original: zeros().with(1, brand << 4) },
        current: true,
        view: 'controller' as const,
    });
    const locked = { settings: settings(15), showsLocked: true };
    assert.deepEqual(actions(locked), [['locked', 'showUnlock']]);
    assert.deepEqual(actions({ ...locked, settings: settings(0) }), []);
    assert.deepEqual(actions({ ...locked, showsLocked: false }), []);
    assert.deepEqual(
        actions({
            ...locked,
            settings: { ...locked.settings, current: false },
        }),
        []
    );
    assert.deepEqual(actions({ ...locked, write: 'running' }), [
        ['write', 'showWrite'],
    ]);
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
    assert.match(notice.text, /a\.ini.*The controller may have other/);
    const textFor = (byte: number, value: number) => {
        // With a version, so it isn't from the CAN bus.
        const bytes = new Array(119).fill(0).with(49, 1);
        const of = (x: number[], name: string | null) => ({
            ...loaded(name),
            current: x,
            original: x,
        });
        const viewed = of(bytes.with(byte, value), 'a.ini');

        return show({
            settings: {
                ...file,
                controller: of(bytes, null),
                current: true,
                file: viewed,
                viewed,
            },
            status: status('live'),
        })[0].text;
    };
    assert.match(textFor(0, 0), /a\.ini.*the same/);
    assert.match(textFor(67, 1), /a\.ini.*the same/);
    assert.match(textFor(0, 1), /a\.ini, not the controller/);
    // The CAN bus settings have no field.
    assert.match(textFor(101, 1), /a\.ini, not the controller/);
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
        // Somebody with a silent controller has to find it.
        ['silent', 'showWrite'],
    ]);
    // This adapter never writes without reading.
    assert.deepEqual(actions({ isBridge: true, status: status('noAnswer') }), [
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
    assert.match(text(emptyText('noAnswer')), /until the controller answers/);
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
    // The next tab is on the left in languages from right to left.
    assert.equal(tabForKey(ids, 'a', 'ArrowLeft', true), 'b');
    assert.equal(tabForKey(ids, 'a', 'ArrowRight', true), 'c');
    assert.equal(tabForKey(ids, 'b', 'Home', true), 'a');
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

test('messages that only report something can be closed', () => {
    for (const [id, changes] of [
        ['fileError', { settings: { ...file, fileError: 'x: wrong' } }],
        ['cancelled', { cancelled: true }],
        ['connectError', { connectError: 'It broke.' }],
        ['error', { status: { ...base.status, error: 'It broke.' } }],
    ] as const) {
        const notice = show(changes).find((x) => x.id === id)!;
        assert.equal(notice.closable, true, id);
    }
});

test('what happened to changes is told with their names', () => {
    for (const [id, level, reason] of [
        ['discarded', 'warning', /because the controller has other settings/],
        ['fileDiscarded', 'warning', /file was closed or replaced/],
    ] as const) {
        const editsNews = { fields: ['polePairs' as const], id };
        const [notice] = show({ settings: { ...base.settings, editsNews } });
        assert.deepEqual(
            [notice.id, notice.level, notice.closable],
            ['edits', level, true]
        );
        assert.match(notice.text, reason);
        assert.ok(notice.text.includes(text('field.polePairs')));
    }
});

test('changes from another connection are told next to other news', () => {
    const changed = {
        ...loaded(null),
        current: zeros().map((x, i) => (i === 47 ? 4 : x)),
        entries: {},
        original: zeros(),
    };
    const editsNews = {
        fields: ['softStart' as const],
        id: 'fileDiscarded' as const,
    };

    for (const where of ['controller', 'last'] as const) {
        const of = (kept: boolean) =>
            show({
                settings: {
                    ...base.settings,
                    editsNews,
                    [where]: { ...changed, kept },
                },
            });
        const [news, notice] = of(true);
        assert.equal(news.id, 'edits');
        assert.deepEqual(
            [notice.id, notice.level, notice.closable],
            ['keptEdits', 'info', true]
        );
        assert.match(notice.text, /still here: Pole pairs\..*another contr/);
        assert.equal(of(false).length, 1);
    }
});

test('how old the settings are is only told where they are', () => {
    const input = { settings: last, status: status('noAnswer') };
    assert.deepEqual(
        show(input).map((x) => x.id),
        ['noAnswer', 'silent', 'last']
    );
    assert.deepEqual(
        show({ ...input, showsSettings: false }).map((x) => x.id),
        ['noAnswer']
    );
});

test('waiting for the last cable can be cancelled', () => {
    const [notice, ...others] = show({ closing: true });
    assert.deepEqual([notice.id, notice.action], ['waiting', 'cancel']);
    assert.match(notice.text, /Closing the last connection/);
    assert.deepEqual(others, []);
});

test('settings are from before when the controller does not answer', () => {
    const settings = {
        ...base.settings,
        controller: loaded(null),
        view: 'controller' as const,
        viewed: loaded(null),
    };
    const ids = (current: boolean, state: ControllerState) =>
        show({ settings: { ...settings, current }, status: status(state) }).map(
            (x) => x.id
        );
    assert.deepEqual(ids(false, 'noAnswer'), ['noAnswer', 'last']);
    assert.deepEqual(ids(true, 'live'), []);
    // It is read again right now.
    assert.deepEqual(ids(false, 'reading'), []);
});

test('no answer over Bluetooth can be the wrong connector', () => {
    const of = (bluetooth: boolean) =>
        show({ bluetooth, status: status('noAnswer') })[0].text;
    assert.match(of(true), /No answer from the controller.*serial connector/);
    assert.doesNotMatch(of(false), /Bluetooth/);
});

test('what is open after a write is an error, and the rest a warning', () => {
    for (const [write, level] of [
        ['problem', 'error'],
        ['unreadable', 'error'],
        ['compare', 'warning'],
        ['otherData', 'warning'],
        ['running', 'info'],
    ] as const) {
        const [notice] = show({ write });
        assert.equal(notice.level, level, write);
    }
});

test('silence offers to restart the adapter, when it can do that', () => {
    const input = { isBridge: true, status: status('noAnswer') };
    assert.equal(show(input)[0].other, undefined);
    const [notice] = show({ ...input, canRestartAdapter: true });
    assert.deepEqual(
        [notice.action, notice.other],
        ['tryAgain', 'restartAdapter']
    );
    assert.deepEqual(
        show({ canRestartAdapter: true, status: status('live') }),
        []
    );
});

test('why nothing was restarted can be dismissed', () => {
    const [notice] = show({
        restartError: 'It turns.',
        status: status('live'),
    });
    assert.deepEqual(
        [notice.id, notice.text, notice.closable],
        ['restart', 'It turns.', true]
    );
});

test('a controller on another CAN channel can be moved back', () => {
    const on = (channel: string | null, program: number, more = {}) =>
        show({
            settings: {
                ...base.settings,
                controller: {
                    ...loaded(null),
                    original: SERIAL.with(100, program),
                },
                current: true,
                view: 'controller' as const,
            },
            status: { ...status('live'), channel },
            ...more,
        }).find((x) => x.id === 'channel');
    assert.equal(on('C', 125)?.action, 'moveChannel');
    assert.match(on('C', 125)!.text, /channel C/);
    assert.equal(on('A', 18), undefined);
    assert.equal(on(null, 125), undefined);
    // It only has to restart.
    assert.equal(on('C', 18), undefined);
    assert.equal(on('C', 125, { write: 'running' }), undefined);
});
