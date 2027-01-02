import 'fake-indexeddb/auto';
import assert from 'node:assert/strict';
import { afterEach, mock, test } from 'node:test';
import { BehaviorSubject } from 'rxjs';
import { di, metadata } from 'fudgel';
import { frame } from './recording-devices';
import { FrameBuffer } from '../src/recording/frames';
import type { GpsState } from '../src/services/gps.service';
import { rideToText } from '../src/ride/ride-file';
import { showRide } from '../src/ride/show-ride';
import { simulateRide } from './ride-simulation';
import { SpeedUnit } from '../src/ride/units';
import { TemperatureUnit } from '../src/controller/temperature';
import { text, until } from './helpers';

// The classes of the Ride page, without their templates

Object.assign(globalThis, {
    __BUILD_DATE__: '2026-12-26',
    __REVVIA_VERSION__: 'test',
});
const { AppRideComponent } = await import('../src/app-ride.component');
const { ControllerService } =
    await import('../src/services/controller.service');
const { RideBarComponent } = await import('../src/ride-bar.component');
const { RideControlsComponent } =
    await import('../src/ride-controls.component');
const { FileService } = await import('../src/services/file.service');
const { GpsService } = await import('../src/services/gps.service');
const { PreferenceService } =
    await import('../src/services/preference.service');
const { RideCompareComponent } = await import('../src/ride-compare.component');
const { RideListComponent } = await import('../src/ride-list.component');
const { RideService } = await import('../src/services/ride.service');
const { RideSpeedometerComponent } =
    await import('../src/ride-speedometer.component');
const { RideStore } = await import('../src/services/ride-store');
const { RideViewComponent } = await import('../src/ride-view.component');
const { ToastService } = await import('../src/services/toast.service');
const { UnsavedService } = await import('../src/services/unsaved.service');

di(ToastService).pop = () => {};
di(PreferenceService).setSpeedUnit(SpeedUnit.KMH);
const ALL = { hills: true, positions: true };
const NOTHING = { hills: false, positions: false };
const service = di(RideService);
const store = di(RideStore);
const components: { onDestroy(): void }[] = [];
const make = <T extends { onDestroy(): void }>(Component: new () => T) => {
    const component = new Component();
    components.push(component);

    return component;
};
afterEach(() => components.splice(0).forEach((x) => x.onDestroy()));

const open = async (seconds: number, change: (file: any) => void) => {
    const file = JSON.parse(rideToText(simulateRide({ seconds }), ALL));
    change(file);
    const contents = JSON.stringify(file);

    return (await service.openFile({
        size: 1,
        text: () => Promise.resolve(contents),
    }))!;
};
const show = async (id: number) => {
    const page = make(RideViewComponent);
    page.ride = id;
    page.onChange('ride');
    await until('it is shown', () => !!page.title);

    return page;
};

test('the speedometer shows what the GPS says, or nothing', () => {
    const gps = di(GpsService);
    const states = new BehaviorSubject<GpsState>({
        fix: null,
        signal: 'off',
        speed: null,
    });
    const users: string[] = [];
    gps.state = () => states.asObservable();
    gps.use = (x) => users.push(`+${x}`);
    gps.release = (x) => users.push(`-${x}`);
    const page = make(RideSpeedometerComponent);
    assert.equal(page.hasDial, false);
    const fix = {
        accuracy: 5,
        altitude: null,
        altitudeAccuracy: null,
        derived: true,
        latitude: 40,
        longitude: -90,
        speed: 10,
        time: 0,
    };
    states.next({ fix, signal: 'good', speed: 10 });
    assert.deepEqual(
        [page.speed, page.unit, page.accuracy, page.derived],
        ['36', 'km/h', 'position ± 5 m', true]
    );
    assert.equal(page.signalClass, '');
    states.next({ fix, signal: 'weak', speed: null });
    assert.equal(page.speed, '–');
    assert.match(page.signalText, /unknown/);
    // Not announced each time
    assert.equal(page.announcement, text('gps.signal.good'));
    states.next({ fix, signal: 'lost', speed: null });
    assert.deepEqual(
        [page.speed, page.accuracy, page.derived, page.signalClass],
        ['–', '', false, 'none']
    );
    assert.equal(page.announcement, text('gps.signal.lost'));
    // The place for the speed stays, so nothing jumps.
    states.next({ fix: null, signal: 'checking', speed: null });
    assert.deepEqual([page.hasDial, page.speed], [true, '–']);
    // Without a controller, there are no numbers from it.
    assert.deepEqual(page.numbers, []);
    page.onDestroy();
    assert.deepEqual(users.slice(0, 2), ['+speedometer', '-speedometer']);
    components.length = 0;
    for (const name of ['state', 'use', 'release']) {
        delete (gps as any)[name];
    }
});

test('one ride: note, weight, graphs and file', async () => {
    const id = await open(600, (x) => (x.note = 'first'));
    const page = await show(id);
    assert.equal(page.note, 'first');
    assert.equal(page.charts.length, 8);
    assert.equal(page.hasPlaces, true);
    // Never without asking
    assert.equal(page.hasHills, true);
    assert.deepEqual(page.places, NOTHING);
    assert.equal(page.toText, '10:00');
    page.pick(5);
    page.chooseAxis('distance');
    assert.equal(page.toText, '12.0 km');
    assert.equal(page.selected, null);

    await page.enterWeight('19');
    assert.match(page.weightError, /from 20 to 5000 kg/);
    await page.enterWeight('x');
    assert.ok(page.weightError);
    assert.equal((await store.get(id))!.weight, null);
    await page.enterWeight(' 200,5 ');
    assert.equal(page.weightError, '');
    assert.equal((await store.get(id))!.weight, 200.5);
    assert.equal(page.weight, '200.5');
    await page.enterWeight('');
    assert.equal((await store.get(id))!.weight, null);

    // The file has the note that was just typed.
    const saved: unknown[] = [];
    let isSaving = false;
    di(FileService).saveRide = async (ride, places) => {
        isSaving = page.isSaving;
        assert.equal((await store.get(ride))!.note, 'typed');
        saved.push(places);
        await service.markExported(ride);
    };
    const notInFile = text('ride.notExported');
    page.type('typed ');
    await page.storeNote();
    assert.ok(page.deleteDetails.includes(notInFile));
    await page.save();
    assert.deepEqual([isSaving, page.isSaving], [true, false]);
    // The question before deleting knows it right away.
    assert.ok(!page.deleteDetails.includes(notInFile));
    // Each one is only for the next file.
    page.include('positions', true);
    assert.deepEqual(page.places, { hills: false, positions: true });
    await page.save();
    assert.deepEqual(page.places, NOTHING);
    await page.save();
    page.include('hills', true);
    page.include('positions', true);
    page.include('positions', false);
    await page.save();
    assert.deepEqual(saved, [
        NOTHING,
        { hills: false, positions: true },
        NOTHING,
        { hills: true, positions: false },
    ]);
    // Also for the next ride in the same view
    page.include('hills', true);
    const other = await open(60, () => {});
    page.ride = other;
    page.onChange('ride');
    await until('it is shown', () => page.toText !== '12.0 km');
    assert.deepEqual(page.places, NOTHING);
    await store.remove(other);
    page.ride = id;
    page.onChange('ride');
    await until('it is shown', () => page.note === 'typed');
    delete (di(FileService) as any).saveRide;

    // Leaving the page stores it too.
    page.type('last');
    page.onDestroy();
    components.length = 0;
    let note = '';
    await until('it is stored', () => {
        void store.get(id).then((x) => (note = x!.note));

        return note === 'last';
    });
    // A note doesn't bring back a deleted ride.
    const again = await show(id);
    again.type('gone');
    await again.remove();
    again.onDestroy();
    await service.refresh();
    assert.equal(service.snapshot().error, null);
    components.length = 0;
    assert.equal(await store.get(id), null);
});

test('a saved file only has hills and positions when they were asked for', async () => {
    const files = new FileService() as any;
    const saved: any[][] = [];
    files._save = (...values: any[]) => saved.push(values);
    const id = await open(60, () => {});
    await service.setNote(id, 'x');
    await files.saveRide(id, NOTHING);
    assert.equal((await store.get(id))!.exported, true);
    await files.saveRide(id, { hills: false, positions: true });
    await files.saveRide(id, { hills: true, positions: false });
    await files.saveRide(id, ALL);
    assert.deepEqual(
        saved.map((x) => [
            /latitude/.test(x[2]),
            /"elevation"/.test(x[2]),
            x[5],
        ]),
        [
            [false, false, ''],
            [true, false, '-with-positions'],
            [false, true, '-with-hills'],
            [true, true, '-with-hills-with-positions'],
        ]
    );
    // The local time would say roughly where it was.
    assert.equal(saved[0][6], '2026-12-26T18-50-00Z');
    await store.remove(id);
    await files.saveRide(id, NOTHING);
    assert.equal(saved.length, 4);
    service.clearError();
});

test('a saved file has all that was said, and the list knows its size', async () => {
    const files = new FileService() as any;
    let contents = '';
    files._save = (_name: string, _type: string, x: string) => (contents = x);
    const id = await open(60, () => {});
    const info = (await store.get(id))!;
    const frames = new FrameBuffer();
    frames.add(frame(0x3fe, 1), 0);
    await store.append(
        {
            ...info,
            clocks: [{ accuracy: null, drift: 0, offset: 0 }],
            frames: 1,
            messages: 1,
        },
        {
            fixes: [],
            frames: frames.take(),
            messages: [{ bytes: '0a', isSent: true, time: info.started }],
            samples: [],
        },
        []
    );
    await files.saveRide(id, NOTHING);
    const { can, messages } = JSON.parse(contents);
    assert.deepEqual([can.count, messages.rows], [1, [[0, 'sent', '0a']]]);
    await store.remove(id);

    // An hour with CAN messages
    const hour = { ...info, frames: 440000, messages: 43200, rows: 18000 };
    const { details } = showRide(hour, false, {
        speedUnit: SpeedUnit.KMH,
        temperatureUnit: TemperatureUnit.CELSIUS,
        text,
    });
    assert.match(details, /, 7\.\d MB/);
});

test('the list has the newest first, and compares', async () => {
    const newer = await open(600, () => {});
    const older = await open(300, (x) => {
        x.started = '2026-12-01T10:00:00Z';
        x.settings[0].bytes[8] = 100;
    });
    const list = make(RideListComponent);
    await until('it was read', () => list.rides.length === 2);
    assert.deepEqual(
        list.rides.map((x) => x.id),
        [newer, older]
    );
    assert.match(list.rides[1].details, /^5:00, 6\.0 km, 83\.3 Wh, 0\.\d MB/);

    const page = await show(newer);
    assert.deepEqual(
        page.others.map((x) => x.id),
        [`${older}`]
    );
    assert.equal(page.other, `${older}`);

    const both = make(RideCompareComponent);
    both.rides = [newer, older];
    both.onChange('rides');
    await until('it is shown', () => both.titles.length === 2);
    // The older one is the first, and its settings are too.
    const rows = both.changes.flatMap((x) => x.rows);
    assert.deepEqual(
        rows.map((x) => [x.from, x.to]),
        [['100 A', '120 A']]
    );
    const duration = both.groups[0].rows[0];
    assert.deepEqual([duration.first, duration.second], ['5:00', '10:00']);
    assert.equal(both.charts.length, 8);
    for (const { charts } of both.charts) {
        assert.equal(charts[0].chart!.high, charts[1].chart!.high);
        assert.equal(charts[0].chart!.low, charts[1].chart!.low);
    }

    // What is missing is next to the numbers.
    assert.deepEqual(
        both.titles.map((x) => x.warnings),
        [[], []]
    );
    assert.equal(
        both.groups.find((x) => x.id === 'energy')!.help,
        text('ride.help.energy', { distance: 'km' })
    );
    const partly = await open(600, (x) => {
        x.cutOff = true;
        x.controller.rows.splice(800, 1000);
    });
    const missing = make(RideCompareComponent);
    missing.rides = [newer, partly];
    missing.onChange('rides');
    await until('it is shown', () => missing.titles.length === 2);
    const { warnings } = missing.titles[1];
    assert.equal(warnings.length, 2);
    assert.equal(warnings[0], text('ride.warning.cutOff'));
    assert.match(warnings[1], /energy only counts 5:49 of 10:00/);
    await store.remove(partly);

    const without = await open(60, (x) => (x.settings = []));
    const unknown = make(RideCompareComponent);
    unknown.rides = [newer, without];
    unknown.onChange('rides');
    await until('it is shown', () => unknown.titles.length === 2);
    assert.equal(unknown.settingsText, text('ride.settingsUnknown'));
    assert.deepEqual(unknown.changes, []);
});

test('the browser asks before a ride is lost', async () => {
    const unsaved = new UnsavedService();
    unsaved.listenForEvents();
    assert.equal(unsaved.reason, null);
    await service.start();
    assert.equal(unsaved.reason, 'recording');
    await service.stop();
    assert.equal(unsaved.reason, null);
});

test('hills and positions can only be chosen when a ride has them', async () => {
    const id = await open(60, () => {});
    const other = await open(60, (file) => {
        const { columns, rows } = file.gps;
        const i = columns.indexOf('elevation');
        rows.forEach((row: unknown[]) => (row[i] = null));
    });
    const all = await show(id);
    assert.deepEqual([all.hasHills, all.hasPlaces], [true, true]);
    const flat = await show(other);
    assert.deepEqual([flat.hasHills, flat.hasPlaces], [false, true]);
    await store.remove(id);
    await store.remove(other);
});

test('it takes two buttons to stop a ride', async () => {
    const page = make(RideControlsComponent);
    page.start();
    await until('it records', () => page.phase === 'recording');
    page.ask();
    assert.equal(page.isAsking, true);
    assert.equal(service.snapshot().phase, 'recording');
    page.keep();
    assert.equal(page.isAsking, false);
    assert.equal(service.snapshot().phase, 'recording');

    // Without an answer, it goes on.
    mock.timers.enable({ apis: ['setTimeout'] });

    try {
        const focused: string[] = [];
        const button = (name: string) =>
            ({ focus: () => focused.push(name) }) as any;
        page.keepButton = button('keep');
        page.stopButton = button('stop');
        page.storeButton = button('store');
        page.ask();
        mock.timers.tick(1);
        // Pressing the same key twice changes nothing.
        assert.deepEqual(focused, ['keep']);
        mock.timers.tick(19998);
        assert.equal(page.isAsking, true);
        (document as any).activeElement = page.storeButton;
        mock.timers.tick(1);
        assert.equal(page.isAsking, false);
        mock.timers.tick(1);
        assert.deepEqual(focused, ['keep', 'stop']);
        // Not when the user is somewhere else
        page.ask();
        mock.timers.tick(1);
        (document as any).activeElement = null;
        mock.timers.tick(20001);
        assert.deepEqual(focused, ['keep', 'stop', 'keep']);
        // The time starts again for each question.
        page.ask();
        mock.timers.tick(15000);
        page.keep(false);
        page.ask();
        mock.timers.tick(15000);
        assert.equal(page.isAsking, true);
        page.keep(false);
        // The page scrolls, so that both buttons are there.
        const scrolled: unknown[] = [];
        page.question = {
            scrollIntoView: (x: unknown) => scrolled.push(x),
        } as any;
        page.ask();
        mock.timers.tick(1);
        assert.deepEqual(scrolled, [{ block: 'nearest' }]);
        // So a second tap can hit the other button.
        mock.timers.tick(698);
        void page.stop();
        assert.equal(service.snapshot().phase, 'recording');
        assert.equal(page.isAsking, true);
        page.keep(false);
    } finally {
        mock.timers.reset();
        delete (document as any).activeElement;
    }

    assert.equal(service.snapshot().phase, 'recording');
    // Nobody knows the distance and the energy yet.
    assert.deepEqual(
        page.numbers.slice(1).map((x) => x.value),
        ['-', '-']
    );
    // It ended by itself because of a problem.
    page.ask();
    const state = service.snapshot();
    (service as any)._state.next({ ...state, phase: 'stopping' });
    assert.equal(page.isAsking, false);
    (service as any)._state.next(state);
    mock.timers.enable({ apis: ['setTimeout'] });
    page.ask();
    mock.timers.tick(700);
    mock.timers.reset();
    await page.stop();
    assert.equal(page.isAsking, false);
    assert.equal(service.snapshot().phase, 'idle');
    // Nothing was connected here.
    assert.equal(page.result, text('ride.empty'));
    assert.equal(page.stored, 0);
});

test('a stored ride can be shown until it is deleted', async () => {
    const id = await open(5, () => {});
    const page = make(RideControlsComponent);
    service.stop = async () => id;
    let focused = 0;
    page.resultText = { focus: () => (focused += 1) } as any;
    await page.stop();
    delete (service as any).stop;
    // The button that had it is gone.
    assert.equal(focused, 1);
    assert.equal(page.result, text('ride.stored'));
    assert.equal(page.stored, id);
    // It is about the last ride, and not about the next one.
    service.start = async () => {};
    page.start();
    delete (service as any).start;
    assert.deepEqual([page.stored, page.result], [0, '']);
    page.stored = id;
    await service.remove(id);
    assert.equal(page.stored, 0);
});

test('the bar and the controls say that a ride was cut off', async () => {
    const id = await store.create({
        ...simulateRide({ seconds: 5 }).info,
        ended: null,
    });
    // It looks by itself.
    const bar = make(RideBarComponent);
    await until('it was found', () => !!bar.label);
    assert.deepEqual(
        [bar.label, bar.isProblem, bar.time],
        [text('ride.bar.cutOff'), true, '']
    );
    const controls = make(RideControlsComponent);
    assert.equal(controls.cutOff, true);
    // The controls say more.
    assert.equal(bar.label, '');
    controls.onDestroy();
    components.pop();
    assert.equal(bar.label, text('ride.bar.cutOff'));
    await service.clearCutOff();
    assert.equal(bar.label, '');
    await store.remove(id);
});

test('the bar is there next to another ride', async () => {
    const bar = make(RideBarComponent);
    assert.equal(bar.label, '');
    await service.start();
    // On any page, as long as nothing else shows the ride
    assert.equal(bar.label, text('ride.bar'));
    assert.equal(bar.isProblem, false);
    const page = make(AppRideComponent);
    page.show(1);
    assert.equal(page.tab, 'rides');
    bar.show();
    assert.deepEqual([page.tab, page.ride], ['speedometer', 0]);
    await service.stop();
    assert.equal(bar.label, '');
});

test('the controls say what is recorded', () => {
    const gps = di(GpsService);
    const states = new BehaviorSubject<GpsState>({
        fix: null,
        signal: 'off',
        speed: null,
    });
    const { status } = di(ControllerService);
    const connection = new BehaviorSubject({ state: 'disconnected' });
    gps.state = () => states.asObservable();
    di(ControllerService).status = () => connection as any;

    try {
        const page = make(RideControlsComponent);
        // How many rows there are of the GPS and of the controller, in a ride
        const hint = (
            signal: GpsState['signal'],
            state: string,
            rows?: [number, number]
        ) => {
            const [fixes, samples] = rows ?? [0, 0];
            (service as any)._state.next({
                ...service.snapshot(),
                info: rows && {
                    ...simulateRide({ seconds: 1 }).info,
                    fixes,
                    rows: fixes + samples,
                },
                phase: rows ? 'recording' : 'idle',
            });
            connection.next({ state });
            states.next({ fix: null, signal, speed: null });

            return page.hint;
        };
        const no = 'disconnected';
        assert.equal(hint('off', no), text('ride.nothing'));
        // It is on, so that isn't what helps.
        assert.equal(hint('denied', no), text('ride.nothing.denied'));
        assert.equal(hint('unsupported', no), text('ride.nothing.unsupported'));
        assert.equal(page.isNotice, true);
        assert.match(hint('good', no), /only GPS is recorded, with your pos/);
        assert.match(hint('good', 'live'), /A ride also has your positions/);
        assert.equal(hint('off', 'live'), text('ride.onlyController'));
        assert.equal(page.isNotice, false);
        // Nobody knows yet if there will be positions.
        assert.equal(hint('checking', 'live'), '');
        assert.equal(hint('checking', no), '');
        assert.equal(page.isNotice, false);
        // Before a ride, nothing listens to the GPS.
        assert.equal(hint('waiting', no), text('ride.onlyGps'));

        // While recording: what was there is gone.
        for (const [signal, state] of [
            ['lost', no],
            ['off', no],
            ['waiting', 'reconnecting'],
            // Connected, but without data
            ['lost', 'noAnswer'],
        ] as const) {
            assert.equal(hint(signal, state, [5, 5]), text('ride.lost'));
            assert.equal(page.isNotice, true);
        }

        assert.equal(hint('good', no, [5, 5]), text('ride.lost.controller'));
        assert.equal(hint('weak', no, [5, 1]), text('ride.lost.controller'));
        assert.equal(page.isNotice, true);
        // There was no controller, so none is lost.
        assert.equal(hint('good', no, [5, 0]), text('ride.onlyGps'));
        assert.equal(hint('lost', 'live', [5, 5]), text('ride.noSignal'));
        assert.equal(hint('waiting', 'live', [0, 0]), text('ride.noSignal'));
        assert.equal(hint('good', 'live', [5, 5]), text('ride.withGps'));
        assert.equal(hint('off', 'live', [0, 5]), text('ride.onlyController'));
        // Nothing was recorded yet, and nothing is now.
        assert.equal(hint('waiting', no, [0, 0]), text('ride.nothing.waiting'));
        assert.equal(hint('off', no, [0, 0]), text('ride.nothing'));
        assert.equal(page.isNotice, true);
    } finally {
        (service as any)._state.next({
            ...service.snapshot(),
            info: null,
            phase: 'idle',
        });
        delete (gps as any).state;
        di(ControllerService).status = status;
    }
});

test('going back from the comparison is no problem', async () => {
    const [first, second] = [await open(60, () => {}), await open(5, () => {})];
    const page = make(AppRideComponent);
    const compare = make(RideCompareComponent);
    // Like the template: only something new is given to the component.
    const show = () => {
        if (compare.rides !== page.rides) {
            compare.rides = page.rides;
            compare.onChange('rides');
        }
    };
    page.show(first);
    page.compare(second);
    show();
    await until('it is shown', () => compare.titles.length === 2);
    assert.deepEqual(page.rides, [first, second]);
    compare.back();
    page.compare(0);
    show();
    assert.deepEqual([page.ride, page.other], [first, 0]);
    // Reading a ride would take this long.
    await service.load(first);
    await service.load(first);
    assert.equal(service.snapshot().error, null);
    await store.remove(first);
    await store.remove(second);
});

test('the list says that a file is being opened', async () => {
    const list = make(RideListComponent);
    let scrolled = 0;
    const shown: number[] = [];
    list.show = (id) => shown.push(id);
    (list as any)[metadata] = {
        host: { scrollIntoView: () => (scrolled += 1) },
    };
    const files = di(FileService);
    const contents = rideToText(simulateRide({ seconds: 5 }), NOTHING);
    let file = { size: 1, text: async () => contents };
    files.openRide = () => service.openFile(file);

    try {
        assert.deepEqual([list.isOpening, list.opening], [false, '']);
        const opening = list.openFile();
        assert.deepEqual(
            [list.isOpening, list.opening],
            [true, text('ride.opening')]
        );
        await opening;
        assert.deepEqual([list.isOpening, list.opening], [false, '']);
        assert.deepEqual([shown.length, scrolled], [1, 0]);
        // The reason is at the top.
        file = { ...file, size: 1e9 };
        await list.openFile();
        assert.deepEqual([shown.length, scrolled], [1, 1]);
        service.clearError();
        await store.remove(shown[0]);
    } finally {
        delete (files as any).openRide;
    }
});
