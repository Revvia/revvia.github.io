import 'fake-indexeddb/auto';
import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { BehaviorSubject } from 'rxjs';
import { di } from 'fudgel';
import type { GpsState } from '../src/services/gps.service';
import { rideToText } from '../src/ride/ride-file';
import { simulateRide } from './ride-simulation';
import { SpeedUnit } from '../src/ride/units';
import { text, until } from './helpers';

// The classes of the Ride page, without their templates

Object.assign(globalThis, {
    __BUILD_DATE__: '2026-12-26',
    __REVVIA_VERSION__: 'test',
});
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
    const file = JSON.parse(rideToText(simulateRide({ seconds }), true));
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
    assert.equal(page.withPositions, false);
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
    const saved: boolean[] = [];
    di(FileService).saveRide = async (ride, withPositions) => {
        assert.equal((await store.get(ride))!.note, 'typed');
        saved.push(withPositions);
    };
    page.type('typed ');
    await page.save();
    page.includePositions(true);
    await page.save();
    assert.deepEqual(saved, [false, true]);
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

test('a saved file only has positions when they were asked for', async () => {
    const files = new FileService() as any;
    const saved: any[][] = [];
    files._save = (...values: any[]) => saved.push(values);
    const id = await open(60, () => {});
    await service.setNote(id, 'x');
    await files.saveRide(id, false);
    assert.equal((await store.get(id))!.exported, true);
    await files.saveRide(id, true);
    const [without, positions] = saved;
    assert.doesNotMatch(without[2], /latitude/);
    assert.match(positions[2], /latitude/);
    assert.equal(without[5], '');
    assert.equal(positions[5], '-with-positions');
    // The local time would say roughly where it was.
    assert.equal(without[6], '2026-12-26T18-50-00Z');
    await store.remove(id);
    await files.saveRide(id, false);
    assert.equal(saved.length, 2);
    service.clearError();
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
