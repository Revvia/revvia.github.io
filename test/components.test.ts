import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { di, metadata } from 'fudgel';
import { EXAMPLE_PAGES, tick } from './helpers';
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
const { AppControllerComponent } =
    await import('../src/app-controller.component');
const { AppRootComponent } = await import('../src/app-root.component');
const { AppSettingsComponent } = await import('../src/app-settings.component');
const { CaptureService } = await import('../src/services/capture.service');
const { ConfirmButtonComponent } =
    await import('../src/shared/confirm-button.component');
const { ConnectService } = await import('../src/services/connect.service');
const { ControllerDashboardComponent } =
    await import('../src/controller-dashboard.component');
const { ControllerFileComponent } =
    await import('../src/controller-file.component');
const { ControllerService } =
    await import('../src/services/controller.service');
const { ControllerSettingsComponent } =
    await import('../src/controller-settings.component');
const { drawChart } = await import('../src/controller/chart');
const { HistoryChartComponent } =
    await import('../src/history-chart.component');
const { HistoryService } = await import('../src/services/history.service');
const { metrics } = await import('../src/controller/history');
const { PageNoticesComponent } = await import('../src/page-notices.component');
const { PreferenceService } =
    await import('../src/services/preference.service');
const { settingsTabs } = await import('../src/controller/layout');
const { SettingsService } = await import('../src/services/settings.service');
const { TabService } = await import('../src/services/tab.service');
const { TemperatureUnit } = await import('../src/controller/temperature');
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

beforeEach(() => di(TabService).select('dashboard'));
afterEach(() => {
    components.splice(0).forEach((x) => x.onDestroy());
    restore.splice(0).forEach((x) => x());
});

test('a button that asks does nothing until it is confirmed', () => {
    const button = make(ConfirmButtonComponent);
    const host = new Element();
    const events: string[] = [];
    host.addEventListener('confirm', () => events.push('confirm'));
    (button as any)[metadata] = { host };
    button.dialog = {
        close: () => events.push('close'),
        showModal: () => events.push('open'),
    } as any;
    button.ask();
    assert.deepEqual(events, ['open']);
    button.close();
    assert.deepEqual(events, ['open', 'close']);
    button.ask();
    button.confirm();
    assert.deepEqual(events, ['open', 'close', 'open', 'close', 'confirm']);
});

test('the buttons of messages', () => {
    const page = make(PageNoticesComponent);
    const connect = spy(di(ConnectService), ['cancel', 'clear', 'reconnect']);
    const controller = spy(di(ControllerService), [
        'clearError',
        'disconnect',
        'read',
    ]);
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
    const calls = [connect, controller, settings, paths];
    const called = (action: () => void) => {
        action();

        return calls.flatMap((x) => x.splice(0));
    };

    for (const [action, expected] of [
        ['cancel', 'cancel'],
        ['closeFile', 'closeFile'],
        ['connect', '/connect'],
        ['reconnect', 'reconnect'],
        ['showVehicle', 'showVehicle'],
        ['tryAgain', 'read'],
    ] as const) {
        assert.deepEqual(
            called(() => page.act(action)),
            [expected]
        );
    }

    for (const [id, expected] of [
        ['cancelled', 'clear'],
        ['connectError', 'clear'],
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
const sayLive = (faults = 0) =>
    (di(ControllerService) as any)._live.next({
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
    assert.deepEqual(ids(''), ['noAnswer', 'last']);
    assert.deepEqual(ids('connect'), ['noAnswer']);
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
    di(SettingsService).setField('polePairs', 23);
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

test('the preferences are saved', () => {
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
    di(CaptureService).note('something odd');
    page.eraseReport();
    assert.doesNotMatch(di(CaptureService).text(), /something odd/);
    assert.equal(history.samples.length, 1);
    di(CaptureService).note('something odd');
    page.clearHistory();
    assert.equal(history.samples.length, 0);
    assert.match(di(CaptureService).text(), /something odd/);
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
