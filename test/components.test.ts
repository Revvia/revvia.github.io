import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { di, metadata } from 'fudgel';
import { EditService } from '../src/services/edit.service';
import { EXAMPLE_PAGES, tick, valueOf } from './helpers';
import { type FieldName, fields } from '../src/fields';
import { readField, writeField } from '../src/controller/field-values';
import type { Question } from '../src/services/confirm.service';
import { SpeedUnit } from '../src/ride/units';
import { ShowKind } from '../src/controller/protocol';
import { ToastService } from '../src/services/toast.service';
import { toSample } from '../src/controller/history';

// The classes of components, without their templates. What they decide with is
// mostly in pure functions, so this is about what a button does.

(globalThis as any).__REVVIA_VERSION__ = 'test';
const storage = new Map<string, string>();
globalThis.localStorage = {
    getItem: (key: string) => storage.get(key) ?? null,
    removeItem: (key: string) => void storage.delete(key),
    setItem: (key: string, value: string) => void storage.set(key, value),
} as any;
const { AppChangesComponent } = await import('../src/app-changes.component');
const { AppConnectComponent } = await import('../src/app-connect.component');
const { AppControllerComponent } =
    await import('../src/app-controller.component');
const { AppRootComponent } = await import('../src/app-root.component');
const { AppSettingsComponent } = await import('../src/app-settings.component');
const { BusyService } = await import('../src/pwa/busy.service');
const { ReportService } = await import('../src/services/report.service');
const { ChangesBarComponent } = await import('../src/changes-bar.component');
const { ConfirmButtonComponent } =
    await import('../src/shared/confirm-button.component');
const { AfterWriting } = await import('../src/datatypes/after-writing');
const { ConfirmDialogComponent } =
    await import('../src/shared/confirm-dialog.component');
const { ConfirmService } = await import('../src/services/confirm.service');
const { ConnectService } = await import('../src/services/connect.service');
const { ControllerDangerousComponent } =
    await import('../src/controller-dangerous.component');
const { ControllerDashboardComponent } =
    await import('../src/controller-dashboard.component');
const { ControllerFileComponent } =
    await import('../src/controller-file.component');
const { ControllerPortsComponent } =
    await import('../src/controller-ports.component');
const { ControllerService } =
    await import('../src/services/controller.service');
const { ControllerSettingsComponent } =
    await import('../src/controller-settings.component');
const { drawChart } = await import('../src/controller/chart');
const { HistoryChartComponent } =
    await import('../src/history-chart.component');
const { HistoryService } = await import('../src/services/history.service');
const { I18nService } = await import('../src/i18n/i18n.service');
const { metrics } = await import('../src/controller/history');
const { BluetoothService } = await import('../src/services/bluetooth.service');
const { PageNoticesComponent } = await import('../src/page-notices.component');
const { PreferenceService } =
    await import('../src/services/preference.service');
const { settingsTabs } = await import('../src/controller/layout');
const { SettingFieldComponent } =
    await import('../src/setting-field.component');
const { RestartService } = await import('../src/services/restart.service');
const { SerialService } = await import('../src/services/serial.service');
const { SettingsService } = await import('../src/services/settings.service');
const { TabService } = await import('../src/services/tab.service');
const { TemperatureUnit } = await import('../src/controller/temperature');
const { UnsavedService } = await import('../src/services/unsaved.service');
const { TermsService } = await import('../src/services/terms.service');

// This only shows messages.
di(ToastService).pop = () => {};

const components: { onDestroy(): void }[] = [];
const make = <T extends { onDestroy(): void }>(Component: new () => T) => {
    const component = new Component();
    components.push(component);

    return component;
};
const read = () =>
    di(SettingsService).load(EXAMPLE_PAGES.flat(), {
        file: null,
        time: new Date(),
    });
const sample = (rpm: number, time = 0) =>
    toSample(
        {
            controllerTemp: 20,
            faults: 0,
            first: 80,
            flags: 0,
            gear: 0,
            kind: ShowKind.BATTERY,
            motorTemp: 20,
            rpm,
            second: 10,
            status: 0,
        },
        time,
        1
    );

// Replaces the methods of an object, and says which ones were called.
const spy = (target: object, names: string[]) => {
    const calls: string[] = [];

    for (const name of names) {
        (target as any)[name] = () => void calls.push(name);
        restore.push(() => delete (target as any)[name]);
    }

    return calls;
};
const restore: (() => void)[] = [];

// Answers the next questions, and returns them.
const answer = (answers: boolean[]) => {
    const service = di(ConfirmService) as any;
    const questions: Question[] = [];
    service.ask = async (question: Question) => {
        questions.push(question);
        assert.ok(answers.length, `not expected: ${question.title}`);

        return answers.shift();
    };
    restore.push(() => delete service.ask);

    return questions;
};

beforeEach(() => di(TabService).select('dashboard'));
afterEach(() => {
    components.splice(0).forEach((x) => x.onDestroy());
    restore.splice(0).forEach((x) => x());
});

test('a button that asks does nothing until it is confirmed', async () => {
    const button = make(ConfirmButtonComponent);
    const host = new Element();
    let confirmed = 0;
    host.addEventListener('confirm', () => (confirmed += 1));
    (button as any)[metadata] = { host };
    Object.assign(button, {
        action: 'faults.clear',
        label: 'faults.clear',
        question: 'faults.clearQuestion',
    });
    const questions = answer([false, true]);
    await button.ask();
    assert.equal(confirmed, 0);
    assert.match(questions[0].question, /^Clear this list/);
    await button.ask();
    assert.equal(confirmed, 1);
});

test('a question is only answered with yes by its button', () => {
    const answers: unknown[] = [];
    const ask = () => {
        const page = make(ConfirmDialogComponent);
        const host = new Element();
        host.addEventListener('answer', (event) =>
            answers.push((event as CustomEvent).detail)
        );
        (page as any)[metadata] = { host };
        // The browser sends "close" for every way of closing.
        page.dialog = {
            close: () => page.cancel(),
            showModal: () => {},
        } as any;
        page.onViewInit();

        return page;
    };
    const { now } = performance;
    let time = 5000;
    performance.now = () => time;
    restore.push(() => (performance.now = now));
    ask().cancel();
    assert.deepEqual(answers, [false]);
    // The second half of a double tap, or a key that was pressed before
    const page = ask();
    time += 600;
    page.confirm();
    assert.deepEqual(answers, [false]);
    time += 200;
    page.confirm();
    assert.deepEqual(answers, [false, true]);
    const other = ask();
    time += 800;
    other.confirm('other');
    assert.deepEqual(answers, [false, true, 'other']);
});

test('a question with a wait can not be answered early', () => {
    const { now } = performance;
    const { clearInterval: clear, setInterval: set } = globalThis;
    const timers = new Set<() => void>();
    let time = 5000;
    performance.now = () => time;
    globalThis.setInterval = ((run: () => void) => {
        timers.add(run);

        return run;
    }) as any;
    globalThis.clearInterval = ((run: () => void) => timers.delete(run)) as any;
    restore.push(() => {
        performance.now = now;
        Object.assign(globalThis, { clearInterval: clear, setInterval: set });
    });
    const passes = (ms: number) => {
        time += ms;
        [...timers].forEach((run) => run());
    };
    const answers: unknown[] = [];
    const focused: unknown[] = [];
    const ask = () => {
        const page = make(ConfirmDialogComponent);
        const host = new Element();
        host.addEventListener('answer', (event) =>
            answers.push((event as CustomEvent).detail)
        );
        (page as any)[metadata] = { host };
        page.question = { action: '', question: '', title: '', wait: 15 };
        page.dialog = { close: () => {}, showModal: () => {} } as any;
        page.keep = { focus: (x: unknown) => focused.push(x) } as any;
        page.onViewInit();

        return page;
    };
    const page = ask();
    assert.equal(page.left, 15);
    // On Cancel, and the text stays in view
    assert.deepEqual(focused, [{ preventScroll: true }]);
    passes(14900);
    assert.equal(page.left, 1);
    page.confirm();
    assert.deepEqual(answers, []);
    // Cancel works at once.
    page.cancel();
    assert.deepEqual(answers, [false]);
    assert.equal(timers.size, 0);
    // The next one starts again.
    const next = ask();
    assert.equal(next.left, 15);
    passes(1000);
    next.confirm();
    assert.deepEqual(answers, [false]);
    passes(14000);
    assert.equal(next.left, 0);
    assert.equal(timers.size, 0);
    next.confirm();
    assert.deepEqual(answers, [false, true]);
    // Nothing runs on when it is gone.
    const gone = ask();
    assert.equal(timers.size, 1);
    gone.onDestroy();
    assert.equal(timers.size, 0);
});

test('typing on does not end up on a button of a question', () => {
    const page = make(ConfirmDialogComponent);
    let focused = 0;
    page.heading = {
        focus: (options: FocusOptions) => {
            assert.equal(options?.preventScroll, true);
            focused += 1;
        },
    } as any;
    const press = (key: string, modifiers = {}) => {
        const before = focused;
        page.key({ key, ...modifiers } as KeyboardEvent);

        return focused > before;
    };

    for (const key of ['3', '.', 'x', 'Backspace', 'ArrowDown', 'Process']) {
        assert.equal(press(key), true, key);
    }

    // What the buttons need, and shortcuts
    for (const key of ['Tab', 'Shift', 'Enter', ' ', 'Escape', 'F5']) {
        assert.equal(press(key), false, key);
    }

    for (const modifier of ['altKey', 'ctrlKey', 'metaKey']) {
        assert.equal(press('c', { [modifier]: true }), false, modifier);
    }
});

test('the buttons of messages', () => {
    const page = make(PageNoticesComponent);
    const connect = spy(di(ConnectService), ['cancel', 'clear', 'reconnect']);
    const controller = spy(di(ControllerService), [
        'clearError',
        'disconnect',
        'search',
    ]);
    const edit = spy(di(EditService), ['selectUsualChannel']);
    const settings = spy(di(SettingsService), [
        'clearEditsNews',
        'clearFileError',
        'clearKeptEdits',
        'closeFile',
        'showVehicle',
    ]);
    const paths: string[] = [];
    (globalThis as any).history = {
        pushState: (_state: unknown, _title: string, path: string) =>
            paths.push(path),
    };
    restore.push(() => delete (globalThis as any).history);
    const restart = spy(di(RestartService), ['clearError', 'restartAdapter']);
    const calls = [connect, controller, edit, settings, restart, paths];
    const called = (action: () => void) => {
        action();

        return calls.flatMap((x) => x.splice(0));
    };

    for (const [action, expected] of [
        ['cancel', 'cancel'],
        ['closeFile', 'closeFile'],
        ['connect', '/connect'],
        ['reconnect', 'reconnect'],
        ['restartAdapter', 'restartAdapter'],
        ['showVehicle', 'showVehicle'],
        ['tryAgain', 'search'],
    ] as const) {
        assert.deepEqual(
            called(() => page.act(action)),
            [expected]
        );
    }

    assert.deepEqual(
        called(() => page.act('moveChannel')),
        ['selectUsualChannel', '/write']
    );

    for (const [id, expected] of [
        ['cancelled', 'clear'],
        ['connectError', 'clear'],
        ['restart', 'clearError'],
        ['edits', 'clearEditsNews'],
        ['error', 'clearError'],
        ['fileError', 'clearFileError'],
        ['keptEdits', 'clearKeptEdits'],
    ] as const) {
        assert.deepEqual(
            called(() => page.close(id)),
            [expected]
        );
    }

    di(TabService).select('ports');
    page.act('showFaults');
    assert.equal(di(TabService).snapshot(), 'dashboard');
});

test('a tab without settings says so, and others show them', () => {
    const page = make(AppControllerComponent);
    assert.deepEqual([page.empty, page.layouts], [false, []], 'dashboard');
    page.select(settingsTabs[0].id);
    assert.deepEqual([page.empty, page.layouts], [true, []]);
    page.select('ports');
    assert.equal(page.empty, true);
    read();
    assert.equal(page.empty, false);
    page.select(settingsTabs[0].id);
    assert.deepEqual([page.empty, page.layouts], [false, [settingsTabs[0]]]);
});

// What the controller service says, without a connection
const say = (state: string, connection = 1) =>
    (di(ControllerService) as any)._update({ connection, state });
const sayLive = (faults = 0, batteryLevel: number | null = null) =>
    (di(ControllerService) as any)._live.next({
        batteryLevel,
        controllerTemp: 20,
        faults,
        first: 80,
        flags: 0,
        gear: 0,
        kind: ShowKind.BATTERY,
        motorTemp: 20,
        rpm: 0,
        second: 10,
        status: 0,
    });

test('only a Bluetooth adapter can be on the wrong connector', () => {
    const service = di(ConnectService) as any;
    restore.push(() => {
        service._update({ way: null });
        say('notConnected');
    });
    say('noAnswer');

    for (const way of ['bluetooth', 'WEB_SERIAL', 'WEB_USB']) {
        service._update({ way });
        const page = make(PageNoticesComponent);
        page.onInit();
        const [notice] = page.notices;
        assert.equal(notice.id, 'noAnswer');
        assert.equal(
            /serial connector/.test(notice.text),
            way === 'bluetooth',
            way
        );
    }
});

test('writing without reading is not offered with the CAN Bridge', () => {
    const service = di(BluetoothService);
    let isBridge = false;
    Object.defineProperty(service, 'isBridge', {
        configurable: true,
        get: () => isBridge,
    });
    restore.push(() => delete (service as any).isBridge);
    di(SettingsService).dropController();
    say('noAnswer');

    for (const x of [false, true]) {
        isBridge = x;
        const page = make(PageNoticesComponent);
        page.onInit();
        assert.equal(
            page.notices.some(({ id }) => id === 'silent'),
            !x
        );
    }
});

test('the page for connecting says nothing about settings', () => {
    read();
    say('noAnswer');
    di(SettingsService).dropController();
    di(TabService).select('ports');
    restore.push(() => say('notConnected'));
    const ids = (page: string) => {
        const component = make(PageNoticesComponent);
        component.page = page;
        component.onInit();

        return component.notices.map((x) => x.id);
    };
    assert.deepEqual(ids(''), ['noAnswer', 'silent', 'last']);
    assert.deepEqual(ids('connect'), ['noAnswer']);
    // It tells people to press "Try Again".
    assert.ok(ids('write').includes('noAnswer'));
});

test('the dashboard can only be paused while it is live', () => {
    const history = di(HistoryService);
    restore.push(() => {
        say('notConnected');
        history.clear();
    });
    const page = make(ControllerDashboardComponent);

    for (const [state, running, paused] of [
        ['connecting', false, false],
        ['reading', false, false],
        ['live', true, false],
        ['paused', false, true],
        ['live', true, false],
        ['noAnswer', false, false],
        ['reconnecting', false, false],
        ['notConnected', false, false],
    ] as const) {
        say(state);
        assert.deepEqual([page.running, page.paused], [running, paused], state);
    }

    say('live');
    assert.equal(page.live, false, 'nothing arrived');
    sayLive();
    assert.equal(page.live, true);
    say('paused');
    assert.equal(page.live, false);
    say('live');
    assert.equal(page.live, false, 'this is from before the pause');
    sayLive();
    assert.equal(page.live, true);
});

test('the battery level is only shown when the battery sends it', () => {
    const service = di(HistoryService);
    restore.push(() => {
        say('notConnected');
        service.clear();
    });
    const page = make(ControllerDashboardComponent);
    const card = () => page.cards.find((x) => x.id === 'batteryLevel');
    const note = di(I18nService).get('dashboard.batteryLevelNote');
    say('live');
    sayLive();
    assert.equal(card(), undefined);
    assert.ok(!page.graphHelp.includes(note));
    sayLive(0, 66);
    assert.match(card()!.last, /66.*%/);
    assert.ok(card()!.chart);
    assert.equal(card()!.lowest, true);
    assert.ok(page.graphHelp.includes(note));
    // The other cards keep their own graphs.
    assert.deepEqual(
        page.cards.map((x) => x.id),
        metrics.map((x) => x.id)
    );
    sayLive();
    assert.equal(card()!.last, '-', 'an old level is not the one of now');
});

test('the long warning is only for faults that are about wires', () => {
    const history = di(HistoryService);
    restore.push(() => {
        say('notConnected');
        history.clear();
    });
    const page = make(ControllerDashboardComponent);
    say('live');
    // The controller is too hot.
    sayLive(0x1000);
    assert.equal(page.faults.length, 1);
    assert.equal(page.wiring, false);
    // And a wire of the motor is not connected.
    sayLive(0x201000);
    assert.equal(page.wiring, true);
    sayLive(0x1000);
    assert.equal(page.wiring, true, 'it is still in the list');
    page.clearFaults();
    sayLive(0x1000);
    assert.equal(page.wiring, false);
});

test('settings are shown with the changes of the user', () => {
    read();
    const page = make(ControllerSettingsComponent);
    page.layout = settingsTabs.find((tab) =>
        tab.groups.some((x) => x.rows.some((y) => y.field === 'polePairs'))
    )!;
    page.onInit();
    const value = () =>
        page.groups.flatMap((x) => x.rows).find((x) => x.id === 'polePairs')!
            .value;
    const before = value();
    di(SettingsService).setText('polePairs', '23');
    assert.equal(value(), '23');
    di(SettingsService).revert();
    assert.equal(value(), before);
});

test('the axis values are remembered on other pages', () => {
    const page = make(ControllerDashboardComponent);
    assert.equal(page.showAxes, false);
    page.toggleAxes();
    assert.equal(page.showAxes, true);
    assert.equal(make(ControllerDashboardComponent).showAxes, true);
    page.toggleAxes();
    assert.equal(make(ControllerDashboardComponent).showAxes, false);
});

test('arrow keys go through a graph', () => {
    const page = make(HistoryChartComponent);
    const rpm = metrics.find((x) => x.id === 'rpm')!;
    page.format = (value) => `${value} RPM`;
    page.chart = drawChart(
        [sample(100), sample(200, 10000), sample(300, 20000)],
        rpm,
        0,
        20000
    );
    page.onChange('chart');
    const press = (key: string) => {
        let prevented = false;
        page.key({ key, preventDefault: () => (prevented = true) } as any);

        return [page.readout.split(',')[0], prevented];
    };
    assert.deepEqual(press('Tab'), ['', false]);
    assert.deepEqual(press('ArrowLeft'), ['300 RPM', true]);
    assert.deepEqual(press('ArrowLeft'), ['200 RPM', true]);
    assert.deepEqual(press('ArrowLeft'), ['100 RPM', true]);
    assert.deepEqual(press('ArrowLeft'), ['100 RPM', true]);
    assert.deepEqual(press('ArrowRight'), ['200 RPM', true]);
    page.leave();
    assert.equal(page.readout, '');
});

test('a graph says in words when it is in a red or yellow area', () => {
    const page = make(HistoryChartComponent);
    page.label = 'Heat';
    page.format = (value) => `${value}`;
    const read = (value: number) => {
        page.chart = drawChart(
            [{ time: 0 }],
            { minRange: 10, value: () => value },
            0,
            1000,
            {
                zones: {
                    reach: 100,
                    zones: [
                        { from: 80, level: 'warning', to: 90 },
                        { from: 90, level: 'danger', to: Infinity },
                    ],
                },
            }
        );
        page.onChange('chart');
        page.key({ key: 'ArrowLeft', preventDefault: () => {} } as any);

        return [page.description, page.readout, page.danger, page.warning];
    };
    const [calm, , danger, warning] = read(20);
    assert.match(calm, /read values\.$/);
    assert.doesNotMatch(page.readout, /⚠/);
    assert.ok(danger && warning);
    const near = read(85);
    assert.match(near[0], /It reached the yellow area\.$/);
    assert.match(near[1], /, ⚠ yellow area$/);
    const over = read(95);
    assert.match(over[0], /It reached the red area\.$/);
    assert.match(over[1], /, ⚠ red area$/);
});

test('the zones of the dashboard are from the controller, not from changes', () => {
    const settings = di(SettingsService);
    const original = EXAMPLE_PAGES.flat();
    const current = writeField(original, fields.controllerTempLimit, 60);
    const old = settings.snapshot;
    restore.push(() => {
        settings.snapshot = old;
        di(HistoryService).clear();
        say('notConnected');
    });
    const page = make(ControllerDashboardComponent);
    const high = (state: object) => {
        settings.snapshot = () =>
            ({ controller: null, last: null, ...state }) as any;
        page.selectRange('5');

        return page.cards.find((x) => x.id === 'controllerTemp')!.chart!.high;
    };
    say('live');
    sayLive();
    const limit = readField(original, fields.controllerTempLimit);
    assert.equal(high({ controller: { current, original } }), limit + 10);
    assert.equal(high({ last: { current, original } }), limit + 10);
    // A file says nothing about this controller.
    assert.ok(high({ file: { current, original } }) < 50);
});

test('all graphs of a page show the moment that the user points at', () => {
    const rpm = metrics.find((x) => x.id === 'rpm')!;
    const events: (number | null)[] = [];
    const [first, second] = [100, 200].map((x) => {
        const page = make(HistoryChartComponent);
        page.format = (value) => `${value} RPM`;
        page.where = ({ time }) => `after ${time} ms`;
        page.chart = drawChart([sample(x), sample(x + 1, 9000)], rpm, 0, 9000);
        page.onChange('chart');

        return page;
    });
    (first as any)[metadata] = {
        host: { dispatchEvent: (x: any) => events.push(x.detail) },
    };
    const { CustomEvent } = globalThis;
    (globalThis as any).CustomEvent = class {
        detail: unknown;
        constructor(_name: string, options: { detail: unknown }) {
            this.detail = options.detail;
        }
    };
    first.key({ key: 'ArrowLeft', preventDefault: () => {} } as any);
    first.leave();
    globalThis.CustomEvent = CustomEvent;
    delete (first as any)[metadata];
    assert.deepEqual(events, [9000, null]);
    second.selected = 9000;
    second.onChange('selected');
    assert.equal(second.readout, '201 RPM, after 9000 ms');
    // Only the other one is read aloud.
    assert.equal(second.isActive, false);
    second.selected = null;
    second.onChange('selected');
    assert.equal(second.readout, '');
});

test('the preferences are saved', () => {
    const units = make(AppSettingsComponent);
    units.chooseSpeedUnit(SpeedUnit.MPH);
    assert.equal(new PreferenceService('de').speedUnit(), 'mph');
    units.chooseSpeedUnit(SpeedUnit.KMH);
    assert.equal(new PreferenceService('en-US').speedUnit(), 'kmh');
    assert.equal(new PreferenceService('de').afterWriting(), 'restart');
    units.chooseAfterWriting(AfterWriting.ASK);
    assert.equal(new PreferenceService('de').afterWriting(), 'ask');
    units.chooseAfterWriting(AfterWriting.RESTART);
    assert.equal(new PreferenceService('de').needsProof(), false);
    units.chooseProof('on');
    assert.equal(new PreferenceService('de').needsProof(), true);
    units.chooseProof('off');
    assert.equal(new PreferenceService('de').needsProof(), false);
    // GPS stays off until somebody turns it on.
    assert.equal(new PreferenceService('de').gps(), false);
    di(PreferenceService).setGps(true);
    assert.equal(new PreferenceService('de').gps(), true);
    di(PreferenceService).setGps(false);
    const page = make(AppSettingsComponent);
    page.chooseUnit(TemperatureUnit.FAHRENHEIT);
    assert.equal(di(PreferenceService).temperatureUnit(), 'F');
    assert.equal(new PreferenceService('de').temperatureUnit(), 'F');
    assert.equal(make(AppSettingsComponent).unit, 'F');
    page.chooseUnit(TemperatureUnit.CELSIUS);
    assert.equal(new PreferenceService('en-US').temperatureUnit(), 'C');
});

test('erasing the report keeps the live data, and the other way round', () => {
    const { history } = di(HistoryService);
    const page = make(ControllerFileComponent);
    history.add(sample(1));
    di(ReportService).note('something odd');
    page.eraseReport();
    assert.doesNotMatch(di(ReportService).text(), /something odd/);
    assert.equal(history.samples.length, 1);
    di(ReportService).note('something odd');
    page.clearHistory();
    assert.equal(history.samples.length, 0);
    assert.match(di(ReportService).text(), /something odd/);
});

test('another page has its title, and the focus is on its heading', async () => {
    const go = async (
        root: InstanceType<typeof AppRootComponent>,
        path: string
    ) => {
        const focused: unknown[] = [];
        const heading = {
            focus: (options: unknown) => focused.push(options),
            tabIndex: 0,
        };
        root.router = {
            querySelector: (x: string) => (x === 'h1' ? heading : null),
            scrollTo: () => {},
        } as any;
        document.body.dispatchEvent(
            new CustomEvent('routeChange', { detail: path })
        );
        await new Promise((resolve) => setTimeout(resolve, 2));
        await tick();

        return [document.title, focused.length, heading.tabIndex];
    };
    // The page with the terms comes first, so the next one gets the focus.
    const first = make(AppRootComponent);
    assert.match(document.title, /Revvia/);
    di(TermsService).accept();
    assert.deepEqual(await go(first, '/connect'), [
        'Connection - Revvia',
        1,
        -1,
    ]);
    first.onDestroy();
    // The app was opened again.
    const root = make(AppRootComponent);
    assert.deepEqual((await go(root, '/')).slice(1), [0, 0]);
    assert.deepEqual(await go(root, '/controller'), [
        'Controller - Revvia',
        0,
        0,
    ]);
    assert.deepEqual(await go(root, '/about'), ['About - Revvia', 1, -1]);
    assert.deepEqual(await go(root, '/settings'), [
        'App Settings - Revvia',
        1,
        -1,
    ]);
});

// A field on its tab, with a page around it that gives it the new values
const makeField = (id: FieldName) => {
    const page = make(ControllerSettingsComponent);
    page.layout = settingsTabs.find((tab) =>
        tab.groups.some((x) => x.rows.some((y) => y.field === id))
    )!;
    page.onInit();
    const field = make(SettingFieldComponent);
    const focused: string[] = [];
    (field as any)[metadata] = {
        host: {
            querySelector: (x: string) => ({ focus: () => focused.push(x) }),
        },
    };
    const update = () => {
        field.field = page.groups
            .flatMap((x) => x.rows)
            .find((x) => x.id === id)!;
        field.onChange('field');
    };
    update();
    field.onInit();
    const subscription = di(SettingsService).state().subscribe(update);
    restore.push(() => subscription.unsubscribe());

    return { field, focused };
};

const setUp = () => {
    read();
    restore.push(() => di(SettingsService).revert());
};

test('an unfinished number is no problem until the user leaves it', async () => {
    setUp();
    const { field } = makeField('hallShiftAngle');
    field.type('-');
    assert.equal(field.error, '');
    assert.equal(field.field.text, '-');
    await field.commit();
    assert.match(field.error, /^Enter a number/);
    // It stays while the number is still wrong, and goes when it's right.
    field.type('-x');
    assert.match(field.error, /^Enter a number/);
    field.type('-2');
    assert.equal(field.error, '');
    field.type('-200');
    assert.equal(field.error, '');
    await field.commit();
    assert.match(field.error, /-180/);
    // Now something else is wrong with it.
    field.type('-20x');
    assert.match(field.error, /^Enter a number/);
    field.type('-200');
    // Coming back to the tab
    assert.match(makeField('hallShiftAngle').field.error, /-180/);
});

test('undoing a field gives the focus to its name', async () => {
    setUp();
    const { field, focused } = makeField('polePairs');
    field.type('17');
    await field.commit();
    assert.equal(valueOf(di(SettingsService), 'polePairs'), 17);
    assert.equal(field.field.changed, true);
    field.undo();
    assert.equal(field.field.changed, false);
    assert.equal(field.field.text, '16');
    assert.deepEqual(focused, ['.name']);
});

test('the focus is not lost after saying no', async () => {
    setUp();
    const { field, focused } = makeField('overvoltage');
    const page = document as any;
    restore.push(() => delete page.activeElement);
    answer([false, false, true]);
    // The undo button had it, and is gone.
    page.activeElement = document.body;
    field.type('90');
    await field.commit();
    assert.deepEqual(focused, ['.name']);
    // It's somewhere else, so it stays there.
    page.activeElement = {};
    field.type('90');
    await field.commit();
    // And after a yes the button is still there.
    page.activeElement = document.body;
    field.type('90');
    await field.commit();
    assert.deepEqual(focused, ['.name']);
});

test('a remark about a rounded number goes with the next text', async () => {
    setUp();
    // Less than before is asked.
    answer([true]);
    const { field } = makeField('throttleEnd');
    field.type('4.21');
    await field.commit();
    assert.match(field.remark, /4\.22 V/);
    // Leaving the field after the Enter key
    await field.commit();
    assert.match(field.remark, /4\.22 V/);
    field.type('4.3');
    assert.equal(field.remark, '');
});

test('a remark goes when something else changes the number', async () => {
    setUp();
    answer([true, true, true]);
    const { field } = makeField('throttleEnd');
    const round = async (text: string, stored: RegExp) => {
        field.type(text);
        await field.commit();
        assert.match(field.remark, stored);
    };
    await round('4.21', /4\.22 V/);
    // Another field is no reason.
    di(SettingsService).setText('polePairs', '17');
    assert.match(field.remark, /4\.22 V/);
    di(SettingsService).revert();
    assert.equal(field.remark, '');
    // Also when it is still changed after that
    await round('4.21', /4\.22 V/);
    di(SettingsService).setText('throttleEnd', '4');
    assert.equal(field.field.changed, true);
    assert.equal(field.remark, '');
    di(SettingsService).revert();
    // Also when it becomes what it was
    await round('4.3', /4\.31 V/);
    assert.equal(field.field.changed, false);
});

test('text is used when its field goes away without being left', async () => {
    setUp();
    const { field } = makeField('polePairs');
    field.type('20');
    assert.equal(valueOf(di(SettingsService), 'polePairs'), 16);
    field.onDestroy();
    assert.equal(valueOf(di(SettingsService), 'polePairs'), 20);
    // One that never had anything
    new SettingFieldComponent().onDestroy();
});

test('the first tap selects the number, and the next one does not', () => {
    setUp();
    const { field } = makeField('polePairs');
    const page = document as any;
    restore.push(() => delete page.activeElement);
    let selected = 0;
    const input = {
        select: () => (selected += 1),
        selectionEnd: 0,
        selectionStart: 0,
    } as any;
    page.activeElement = document.body;
    field.press(input);
    page.activeElement = input;
    assert.equal(selected, 0, 'the browser still sets the cursor');
    field.tap(input);
    assert.equal(selected, 1);
    // A click without a pointer, such as from a screen reader
    field.tap(input);
    assert.equal(selected, 1);
    field.press(input);
    field.tap(input);
    assert.equal(selected, 1);
    // Selecting a part with the mouse
    page.activeElement = document.body;
    field.press(input);
    input.selectionEnd = 1;
    field.tap(input);
    assert.equal(selected, 1);
});

test('the explanation has what the control may not show', () => {
    setUp();
    const open = (id: FieldName) => makeField(id).field;
    assert.equal(open('defaultGear').full, '');
    assert.equal(open('defaultGear').chosen, 'Mid');
    assert.equal(open('polePairs').full, '');
    assert.equal(open('polePairs').unlimited, true);
    assert.equal(open('maxRpmGear1').unlimited, false);
    assert.equal(open('softStart').unlimited, false);
});

test('the name opens and closes the explanation', () => {
    setUp();
    const { field } = makeField('overvoltage');
    assert.equal(field.open, false);
    field.toggle();
    assert.equal(field.open, true);
    field.toggle();
    assert.equal(field.open, false);
});

test('a switch and a choice are used right away', async () => {
    setUp();
    const settings = di(SettingsService);
    const { field: box } = makeField('softStart');
    const before = valueOf(settings, 'softStart');
    box.check(!before);
    await tick();
    assert.equal(valueOf(settings, 'softStart'), 1 - before);
    const { field: list } = makeField('defaultGear');
    list.point();
    list.choose('1');
    await tick();
    assert.equal(valueOf(settings, 'defaultGear'), 1);
});

test('keys can go past a dangerous choice without a question', async () => {
    setUp();
    const settings = di(SettingsService);
    const { field } = makeField('motorRotationReversed');
    const questions = answer([]);
    field.key('ArrowDown');
    field.choose('1');
    await tick();
    assert.equal(field.field.text, '1', 'it shows what was chosen');
    assert.equal(valueOf(settings, 'motorRotationReversed'), 0);
    field.key('ArrowUp');
    field.choose('0');
    await field.commit();
    assert.equal(questions.length, 0);
    // Stopping there asks.
    const asked = answer([true, false]);
    field.key('r');
    field.choose('1');
    assert.equal(asked.length, 0);
    field.key('Enter');
    await tick();
    assert.equal(asked.length, 1);
    assert.equal(valueOf(settings, 'motorRotationReversed'), 1);
    settings.revert();
    // And so does a mouse or a finger, also after using keys.
    field.key('ArrowDown');
    field.point();
    field.choose('1');
    await tick();
    assert.equal(asked.length, 2);
    assert.equal(valueOf(settings, 'motorRotationReversed'), 0);
});

test('ports keep their order and stay open', () => {
    setUp();
    const settings = di(SettingsService);
    const page = make(ControllerPortsComponent);
    const names = page.ports.map((x) => x.name);
    assert.deepEqual(page.open.Pa11, false);
    page.toggled('Pa11', true);
    settings.setText('portPa11Program', '0');
    settings.setText('portPa11Sw', '1');
    assert.deepEqual(
        page.ports.map((x) => x.name),
        names
    );
    assert.equal(page.open.Pa11, true);
    // Coming back to the tab. The order is that of the controller.
    const again = make(ControllerPortsComponent);
    assert.equal(again.open.Pa11, true);
    assert.equal(again.open.Pb3, false);
    assert.deepEqual(
        again.ports.map((x) => x.name),
        names
    );
});

test('the bar is there as long as there are changes', async () => {
    setUp();
    const settings = di(SettingsService);
    (globalThis as any).location = { pathname: '/controller' };
    restore.push(() => delete (globalThis as any).location);
    const page = make(ChangesBarComponent);
    const state = () => [page.count, page.label, page.canReview, page.hidden];
    assert.deepEqual(state(), [0, '', false, null]);
    settings.setEntry('polePairs', '1');
    assert.deepEqual(state(), [
        1,
        '1 change, not in the controller',
        true,
        null,
    ]);
    // The page for writing has the same list.
    assert.equal(page.reviewUrl, '/write');
    settings.expire();
    assert.equal(page.reviewUrl, '/changes');
    settings.load(EXAMPLE_PAGES.flat(), { file: null, time: new Date() });
    assert.equal(page.reviewUrl, '/write');
    (globalThis as any).location.pathname = '/changes';
    document.body.dispatchEvent(new CustomEvent('routeChange'));
    assert.equal(page.canReview, false);
    // Another set of settings is shown.
    settings.load(EXAMPLE_PAGES.flat(), { file: 'x', time: new Date() });
    assert.deepEqual(state(), [
        0,
        "You also have changes to the controller's settings. They are not in the controller.",
        false,
        'controller',
    ]);
    page.show();
    assert.equal(page.count, 1);
    settings.closeFile();
    // They are not in the controller after disconnecting either.
    settings.dropController();
    assert.equal(settings.snapshot().view, 'last');
    assert.equal(page.label, '1 change, not in the controller');
    answer([false, true]);
    let focused = 0;
    (document as any).querySelector = () => ({ focus: () => (focused += 1) });
    restore.push(() => delete (document as any).querySelector);
    await page.discard();
    assert.deepEqual([page.count, focused], [1, 0]);
    await page.discard();
    assert.equal(focused, 1, 'the button is gone');
    assert.deepEqual(state(), [0, '', false, null]);
});

test('undoing in the review goes on with the next one', () => {
    setUp();
    const settings = di(SettingsService);
    settings.setText('polePairs', '17');
    settings.setText('softStartGrade', '9');
    settings.setText('rateOfRise', '30');
    const page = make(AppChangesComponent);
    const ids = () => page.tabs.flatMap((x) => x.rows).map((x) => x.id);
    const saves = spy((page as any)._fileService, ['saveSettings']);
    page.save();
    assert.deepEqual(saves, ['saveSettings']);
    assert.equal(page.missing, '');
    settings.setEntry('motorKP', 'x');
    assert.match(page.missing, /^Not in the file, .*: Current control KP\.$/);
    settings.revert('motorKP');
    let focused = '';
    const button = (id: string) => ({ focus: () => (focused = id) });
    (page as any)[metadata] = {
        host: {
            querySelector: () => button('back'),
            querySelectorAll: () => ids().map(button),
        },
    };
    assert.deepEqual(ids(), ['rateOfRise', 'softStartGrade', 'polePairs']);
    page.undo('softStartGrade');
    assert.equal(focused, 'polePairs');
    page.undo('polePairs');
    assert.equal(focused, 'rateOfRise');
    page.undo('rateOfRise');
    assert.equal(focused, 'back');
    assert.deepEqual(settings.changes(), []);
});

test('leaving the page warns and updates wait until nothing is lost', async () => {
    setUp();
    const settings = di(SettingsService);
    const window = new EventTarget();
    const saved = [globalThis.addEventListener, globalThis.removeEventListener];
    globalThis.addEventListener = window.addEventListener.bind(window) as any;
    globalThis.removeEventListener = window.removeEventListener.bind(
        window
    ) as any;
    restore.push(() => {
        [globalThis.addEventListener, globalThis.removeEventListener] =
            saved as any;
    });
    const service = new UnsavedService();
    service.listenForEvents();
    const warns = () => {
        const event = new Event('beforeunload', { cancelable: true });
        window.dispatchEvent(event);

        return event.defaultPrevented;
    };
    let updated = 0;
    const update = async () => {
        updated = 0;
        di(BusyService).whenIdle(() => (updated += 1));
        await tick();

        return updated;
    };
    assert.deepEqual([warns(), await update()], [false, 1]);
    // Also for what is only typed
    settings.setEntry('polePairs', 'x');
    assert.deepEqual([warns(), await update()], [true, 0]);
    settings.setEntry('polePairs', '17');
    settings.setText('polePairs', '17');
    assert.equal(service.reason, 'edits');
    // And for changes that are not shown
    settings.load(EXAMPLE_PAGES.flat(), { file: 'x', time: new Date() });
    assert.equal(warns(), true);
    settings.closeFile();
    settings.revert();
    await tick();
    assert.equal(updated, 1, 'the update that waited');
    assert.deepEqual([warns(), await update()], [false, 1]);
});

test('every page says what to press on the adapter', () => {
    const hint = (di(BluetoothService) as any)._bridgeHint;
    restore.push(() => hint.next(null));

    for (const page of ['', 'connect', 'remote', 'ride', 'write']) {
        const component = make(PageNoticesComponent);
        component.page = page;
        component.onInit();
        assert.ok(!component.notices.some((x) => x.id === 'bridge'), page);
        hint.next('vehicle');
        assert.ok(
            component.notices.some((x) => x.id === 'bridge'),
            page
        );
        hint.next(null);
    }
});

test('the buttons to restart are only there when something can', () => {
    const serial = di(SerialService);
    const { isBlueAdapter } = serial;
    let isBlue = true;
    serial.isBlueAdapter = () => isBlue;
    restore.push(() => {
        serial.isBlueAdapter = isBlueAdapter;
        say('notConnected');
    });
    const connect = make(AppConnectComponent);
    const dangerous = make(ControllerDangerousComponent);

    for (const [state, isThere, canUse] of [
        ['notConnected', false, false],
        ['connecting', false, false],
        ['reading', true, true],
        ['noAnswer', true, true],
        ['live', true, true],
        ['paused', true, true],
        ['restarting', true, false],
        ['writing', true, false],
        ['remote', true, false],
    ] as const) {
        say(state);
        assert.deepEqual(
            [connect.hasRestart, connect.canRestart],
            [isThere, canUse],
            state
        );
        assert.deepEqual(
            [dangerous.connected, dangerous.canRestart],
            [isThere, canUse],
            state
        );
    }

    const calls = spy(di(RestartService), [
        'restartAdapter',
        'restartController',
    ]);
    connect.restartAdapter();
    dangerous.restart();
    assert.deepEqual(calls, ['restartAdapter', 'restartController']);

    // Every controller has the command, but only one adapter.
    isBlue = false;
    say('live');
    assert.equal(connect.hasRestart, false);
    assert.equal(dangerous.connected, true);
});

test('only pages without the button offer it with the message', () => {
    const serial = di(SerialService);
    const { isBlueAdapter } = serial;
    serial.isBlueAdapter = () => true;
    restore.push(() => {
        serial.isBlueAdapter = isBlueAdapter;
        say('notConnected');
    });
    say('noAnswer');

    for (const [name, other] of [
        ['', 'restartAdapter'],
        ['connect', undefined],
    ] as const) {
        const page = make(PageNoticesComponent);
        page.page = name;
        page.onInit();
        assert.equal(page.notices[0].other, other, name);
    }
});

test('the page for writing says by itself why nothing was restarted', () => {
    const errors = (di(RestartService) as any)._error;
    say('live');
    errors.next('It turns.');
    restore.push(() => {
        errors.next(null);
        say('notConnected');
    });

    for (const [name, isShown] of [
        ['', true],
        ['connect', true],
        ['write', false],
    ] as const) {
        const page = make(PageNoticesComponent);
        page.page = name;
        page.onInit();
        assert.equal(
            page.notices.some((x) => x.text === 'It turns.'),
            isShown,
            name
        );
    }
});
