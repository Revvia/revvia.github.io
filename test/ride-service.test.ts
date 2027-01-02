import 'fake-indexeddb/auto';
import assert from 'node:assert/strict';
import { IDBFactory } from 'fake-indexeddb';
import { afterEach, beforeEach, test } from 'node:test';
import { BehaviorSubject, Subject } from 'rxjs';
import { di } from 'fudgel';
import { EXAMPLE_PAGES, stopClocks, text, tick, until } from './helpers';
import type { Fix, RideChunk, RideEvent, RideInfo } from '../src/ride/ride';
import { LiveData, ShowKind } from '../src/controller/protocol';
import { parseRide, rideToText } from '../src/ride/ride-file';
import { Bridge } from '../src/services/bridge';
import { frame } from './recording-devices';
import { MAX_CLOCKS } from '../src/recording/clock-relation';
import { SimBridge } from './bridge-device';
import { readFrame } from '../src/recording/frames';
import { simulateRide } from './ride-simulation';

Object.assign(globalThis, {
    __BUILD_DATE__: '2026-12-26',
    __REVVIA_VERSION__: 'test',
});

const pageHide: (() => void)[] = [];
const storage: ((event: { key: string | null }) => void)[] = [];
(globalThis as any).addEventListener = (name: string, action: () => void) => {
    if (name === 'pagehide') {
        pageHide.push(action);
    } else if (name === 'storage') {
        storage.push(action);
    }
};

// A phone that can be moved
class Phone {
    asked = 0;
    options: PositionOptions | undefined;
    private _fail: PositionErrorCallback | null | undefined;
    private _receive: PositionCallback | null = null;

    get isWatched() {
        return !!this._receive;
    }

    clearWatch() {
        this._receive = null;
    }

    error(code: number) {
        this._fail?.({ code } as GeolocationPositionError);
    }

    move(
        changes: Partial<GeolocationCoordinates> = {},
        timestamp = Date.now()
    ) {
        this._receive?.({
            coords: {
                accuracy: 5,
                altitude: 200,
                altitudeAccuracy: 4,
                heading: 90,
                latitude: 40,
                longitude: -90,
                speed: 10,
                ...changes,
            },
            timestamp,
        } as GeolocationPosition);
    }

    watchPosition(
        receive: PositionCallback,
        fail?: PositionErrorCallback | null,
        options?: PositionOptions
    ) {
        this.asked += 1;
        this._receive = receive;
        this._fail = fail;
        this.options = options;

        return 1;
    }
}

const { BluetoothService } = await import('../src/services/bluetooth.service');
const { GpsService } = await import('../src/services/gps.service');
const { HistoryService } = await import('../src/services/history.service');
const { PreferenceService } =
    await import('../src/services/preference.service');
const { RecordingStore } = await import('../src/services/recording-store');
const { cutOffNews, RideService } =
    await import('../src/services/ride.service');
const { ReportService } = await import('../src/services/report.service');
const { RideStore } = await import('../src/services/ride-store');
const { SettingsService } = await import('../src/services/settings.service');
const { WakeLockService } = await import('../src/services/wake-lock.service');

class TestStore extends RideStore {
    fails: Error | null = null;
    failsOnce = false;
    writes = 0;

    override async append(
        info: RideInfo,
        rows: RideChunk,
        events: RideEvent[]
    ) {
        if (this.fails) {
            const error = this.fails;
            this.fails = this.failsOnce ? null : error;
            throw error;
        }

        await super.append(info, rows, events);
        this.writes += 1;
    }
}

const settings = EXAMPLE_PAGES.flat();
const live: LiveData = {
    controllerTemp: 40,
    faults: 0,
    first: 80,
    flags: 0,
    gear: 1,
    kind: ShowKind.BATTERY,
    motorTemp: 50,
    rpm: 1000,
    second: 10,
    status: 3,
} as LiveData;

let permission: PermissionState | Error;
let phone: Phone;
let clocks: ReturnType<typeof stopClocks>;
let store: TestStore;
let controller: {
    data: Subject<LiveData>;
    status_: BehaviorSubject<{ connection: number; state: string }>;
};
let services: InstanceType<typeof RideService>[] = [];
const gps = di(GpsService);
gps.timing.tick = 2;

const makeService = () => {
    const data = new Subject<LiveData>();
    const status_ = new BehaviorSubject({ connection: 1, state: 'live' });
    const fake = {
        data,
        live: () => data.asObservable(),
        snapshot: () => status_.getValue(),
        status: () => status_.asObservable(),
        status_,
    };
    controller = fake;
    const service = new RideService(
        store,
        fake as any,
        new HistoryService(fake as any)
    );
    // Only when a test says so
    service.timing.store = 1e6;
    services.push(service);

    return service;
};
const hide = (state: 'hidden' | 'visible') => {
    (document as any).visibilityState = state;
    document.dispatchEvent(new Event('visibilitychange'));
};
// Like the timer that stores
const storeNow = async (service: InstanceType<typeof RideService>) => {
    (service as any)._save();
    await (service as any)._writing;
};
const send = (changes: Partial<LiveData> = {}) =>
    controller.data.next({ ...live, ...changes } as LiveData);
// The permission of the browser is asked for first.
const start = async (service: InstanceType<typeof RideService>) => {
    await service.start();
    await tick();
};
const use = async (user: string) => {
    gps.use(user);
    await tick();
};
// It was turned on during an earlier visit.
const reload = () => {
    gps.setEnabled(false);
    di(PreferenceService).setGps(true);
};
const drive = (seconds: number) => {
    for (let i = 0; i < seconds; i += 1) {
        clocks.pass(1000);
        send();
        phone.move();
    }
};

const says = (service: InstanceType<typeof RideService>, id: string) =>
    assert.ok(service.snapshot().error?.startsWith(text(id)), id);

beforeEach(() => {
    globalThis.indexedDB = new IDBFactory();
    phone = new Phone();
    permission = 'granted';
    Object.defineProperty(globalThis.navigator, 'permissions', {
        configurable: true,
        value: {
            query: async () => {
                if (permission instanceof Error) {
                    throw permission;
                }

                return { state: permission };
            },
        },
    });
    Object.defineProperty(globalThis.navigator, 'geolocation', {
        configurable: true,
        value: phone,
    });
    clocks = stopClocks();
    store = new TestStore();
    di(SettingsService).snapshot = () =>
        ({ controller: { original: settings } }) as any;
    gps.setEnabled(true);
});
afterEach(async () => {
    for (const service of services) {
        await service.stop();
    }

    services = [];
    gps.release('test');
    gps.setEnabled(false);
    (document as any).visibilityState = 'visible';
    clocks.restore();
});

test('asks for the position only when it is turned on and needed', async () => {
    gps.setEnabled(false);
    await use('test');
    assert.equal(phone.asked, 0);
    assert.equal(gps.snapshot().signal, 'off');
    gps.setEnabled(true);
    assert.equal(phone.asked, 1);
    assert.deepEqual(phone.options, {
        enableHighAccuracy: true,
        maximumAge: 0,
    });
    // Someone else needs it too.
    await use('other');
    gps.release('test');
    assert.equal(phone.asked, 1);
    assert.equal(phone.isWatched, true);
    gps.release('other');
    assert.equal(phone.isWatched, false);
});

test('never makes the browser ask without saying what for', async () => {
    reload();
    // It was only allowed for one visit.
    permission = 'prompt';
    await use('test');
    assert.equal(phone.asked, 0);
    assert.equal(gps.snapshot().signal, 'off');
    // Someone else doesn't change that.
    await use('other');
    assert.equal(phone.asked, 0);
    // The button below the explanation
    gps.setEnabled(true);
    assert.equal(phone.asked, 1);
    assert.equal(gps.snapshot().signal, 'waiting');
    gps.release('test');
    gps.release('other');
    assert.equal(phone.isWatched, false);
    // The user turned it on, so it doesn't go off when changing the page.
    assert.equal(gps.snapshot().signal, 'waiting');
    gps.use('ride');
    assert.equal(phone.asked, 2);
    phone.move();
    gps.release('ride');
    gps.use('ride');
    assert.equal(phone.asked, 3);
    // Until it is refused
    phone.error(1);
    gps.release('ride');
    await use('test');
    assert.equal(phone.asked, 3);
    assert.equal(gps.snapshot().signal, 'off');
    gps.release('test');

    // This browser doesn't say if it would ask.
    permission = new Error('unknown');
    reload();
    await use('test');
    assert.equal(phone.asked, 3);
    gps.release('test');

    // Then it doesn't ask, and the page says how to allow it.
    permission = 'denied';
    await use('test');
    phone.error(1);
    assert.equal(gps.snapshot().signal, 'denied');
});

test('the user can be faster than the browser', async () => {
    reload();
    permission = 'prompt';
    gps.use('test');
    gps.setEnabled(true);
    assert.equal(phone.asked, 1);
    await tick();
    assert.equal(phone.isWatched, true);
    assert.equal(gps.snapshot().signal, 'waiting');
    // It isn't needed any more when the answer comes.
    gps.release('test');
    reload();
    permission = 'granted';
    gps.use('test');
    gps.release('test');
    await tick();
    assert.equal(phone.isWatched, false);
});

test('knows before a ride if there will be positions', async () => {
    const check = async (state: PermissionState | Error) => {
        reload();
        permission = state;
        gps.check();
        assert.equal(gps.snapshot().signal, 'checking');
        await tick();

        return gps.snapshot().signal;
    };
    assert.equal(await check('granted'), 'waiting');
    assert.equal(await check(new Error('unknown')), 'off');
    assert.equal(await check('denied'), 'denied');
    assert.equal(await check('prompt'), 'off');
    // It was allowed in the settings of the browser meanwhile.
    permission = 'granted';
    gps.check();
    await tick();
    assert.equal(gps.snapshot().signal, 'waiting');
    assert.equal(phone.asked, 0);
    // Someone else needs it too, and that interrupts nothing.
    await use('ride');
    phone.move();
    gps.use('speedometer');
    assert.equal(gps.snapshot().signal, 'good');
    gps.release('ride');
    gps.release('speedometer');
    // It is still refused after a ride that found it out.
    await check('denied');
    await use('ride');
    phone.error(1);
    gps.release('ride');
    await tick();
    assert.equal(gps.snapshot().signal, 'denied');
    phone.asked = 0;
    // The button also helps after a refusal.
    await check('denied');
    gps.setEnabled(true);
    assert.equal(gps.snapshot().signal, 'waiting');
    // In another tab, it was turned off and on again.
    permission = 'prompt';
    const { getItem } = localStorage;

    try {
        for (const value of ['[1,false]', '[1,true]']) {
            localStorage.getItem = (key) => (key === 'gps' ? value : null);
            storage.forEach((x) => x({ key: 'gps' }));
        }

        phone.asked = 0;
        await use('test');
        assert.equal(gps.snapshot().signal, 'off');
        assert.equal(phone.asked, 0);
    } finally {
        localStorage.getItem = getItem;
    }
});

test('a ride has GPS right after it was turned on', async () => {
    // The browser would ask again, although it was allowed for this visit.
    permission = 'prompt';
    await use('speedometer');
    phone.move();
    gps.release('speedometer');
    const service = makeService();
    await start(service);
    drive(2);
    const ride = (await service.load((await service.stop())!))!;
    assert.equal(ride.fixes.length, 2);
});

test('turning GPS off in another tab is for this one too', async () => {
    await use('test');
    assert.equal(phone.isWatched, true);
    const { getItem } = localStorage;
    localStorage.getItem = (key) => (key === 'gps' ? '[1,false]' : null);

    try {
        storage.forEach((x) => x({ key: 'other' }));
        assert.equal(phone.isWatched, true);
        storage.forEach((x) => x({ key: 'gps' }));
        assert.equal(phone.isWatched, false);
        assert.equal(gps.snapshot().signal, 'off');

        // Everything was removed there.
        localStorage.getItem = getItem;
        gps.setEnabled(true);
        assert.equal(phone.isWatched, true);
        localStorage.getItem = () => null;
        storage.forEach((x) => x({ key: null }));
        assert.equal(phone.isWatched, false);
    } finally {
        localStorage.getItem = getItem;
    }
});

test('says how good the signal is', async () => {
    await use('test');
    assert.equal(gps.snapshot().signal, 'waiting');
    phone.move();
    assert.deepEqual(
        [gps.snapshot().signal, gps.snapshot().speed],
        ['good', 10]
    );
    clocks.pass(1000);
    phone.move({ accuracy: 21 });
    assert.deepEqual(
        [gps.snapshot().signal, gps.snapshot().speed],
        ['weak', 10]
    );
    clocks.pass(1000);
    phone.move({ accuracy: 51 });
    assert.deepEqual(
        [gps.snapshot().signal, gps.snapshot().speed],
        ['weak', null]
    );
    clocks.pass(1000);
    phone.move();
    // A tunnel. The last speed must not stay.
    clocks.pass(4000);
    await tick();
    assert.equal(gps.snapshot().signal, 'good');
    clocks.pass(1);
    await until('no signal', () => gps.snapshot().signal === 'lost');
    assert.equal(gps.snapshot().speed, null);
    // A device that repeats itself has no news.
    phone.move({}, Date.now() - 4001);
    assert.equal(gps.snapshot().signal, 'lost');
    phone.move();
    assert.equal(gps.snapshot().signal, 'good');
});

test('a refused permission is not the end', async () => {
    await use('test');
    // Without a position for now. It keeps trying.
    phone.error(2);
    assert.equal(gps.snapshot().signal, 'waiting');
    phone.error(1);
    assert.equal(gps.snapshot().signal, 'denied');
    gps.setEnabled(true);
    assert.equal(phone.asked, 2);
    assert.equal(gps.snapshot().signal, 'waiting');
    phone.move();
    assert.equal(gps.snapshot().signal, 'good');
});

test('a browser without location says so', async () => {
    Object.defineProperty(globalThis.navigator, 'geolocation', {
        configurable: true,
        value: undefined,
    });
    await use('test');
    assert.equal(gps.snapshot().signal, 'unsupported');
});

test('works out a speed only from good positions', async () => {
    const fixes: Fix[] = [];
    const subscription = gps.fixes().subscribe((x) => fixes.push(x));
    await use('test');
    const metersNorth = (m: number) => 40 + m / 111195;
    const walk = (accuracy: number, metersPerSecond: number) => {
        const from = fixes.length;

        for (let i = 0; i < 12; i += 1) {
            clocks.pass(1000);
            phone.move({
                accuracy,
                latitude: metersNorth(i * metersPerSecond),
                speed: null,
            });
        }

        return fixes.slice(from);
    };
    const good = walk(3, 10);
    // It needs 4 s.
    assert.deepEqual(
        good.map((x) => x.derived),
        [...Array(4).fill(false), ...Array(8).fill(true)]
    );
    assert.equal(good[3].speed, null);
    assert.ok(Math.abs(good[11].speed! - 10) < 0.01);
    // Positions that differ less than their error are standing.
    clocks.pass(10000);
    assert.equal(walk(3, 0.5)[11].speed, 0);
    // 2 positions that are 12 m off each, 8 s apart, are too bad.
    clocks.pass(10000);
    const bad = walk(12, 10);
    assert.ok(bad.every((x) => x.speed === null && !x.derived));
    // Not real positions
    phone.move({ latitude: NaN });
    phone.move({ longitude: 181 }, 5);
    assert.equal(fixes.length, 36);
    // The device's own speed is always better.
    phone.move({ speed: 7 }, 6);
    assert.deepEqual([fixes[36].speed, fixes[36].derived], [7, false]);
    subscription.unsubscribe();
});

test('records a ride with everything and stores it while riding', async () => {
    const service = makeService();
    const wake = di(WakeLockService);
    const calls: string[] = [];
    wake.request = ((x: string) => calls.push(`+${x}`)) as any;
    wake.release = ((x: string) => calls.push(`-${x}`)) as any;
    di(PreferenceService).weight.setItem(200);
    await start(service);
    assert.equal(service.snapshot().phase, 'recording');
    assert.ok(calls.includes('+ride'));
    // Another start changes nothing.
    await service.start();
    drive(5);
    await storeNow(service);
    // Before it ends, it is all there.
    const [info] = await store.list();
    assert.deepEqual([info.rows, info.fixes, info.ended], [10, 5, null]);
    drive(5);
    assert.equal(await service.stop(), info.id);
    assert.ok(calls.includes('-ride'));
    assert.equal(phone.isWatched, false);
    const ride = (await service.load(info.id))!;
    assert.equal(ride.samples.length, 10);
    assert.equal(ride.fixes.length, 10);
    assert.deepEqual(ride.events, [
        {
            connection: 1,
            kind: 'settings',
            n: 1,
            settings,
            time: ride.samples[0].time,
        },
    ]);
    assert.equal(ride.info.unfinished, false);
    assert.equal(ride.info.ended! - ride.info.started, 10000);
    // 10 positions at 10 m/s, and 9 s at 800 W
    assert.equal(ride.info.distance, 90);
    assert.equal(ride.info.positive!.toFixed(9), '2.000000000');
    assert.equal(service.snapshot().phase, 'idle');
    delete (wake as any).request;
    delete (wake as any).release;
});

test('stores by itself every few seconds', async () => {
    const service = makeService();
    service.timing.store = 2;
    await start(service);
    drive(1);
    await until('it is stored', () => store.writes > 2);
    const [{ rows }] = await store.list();
    assert.equal(rows, 2);
});

test('works without a controller, and without GPS', async () => {
    const service = makeService();
    await start(service);
    clocks.pass(1000);
    phone.move();
    const onlyGps = (await service.load((await service.stop())!))!;
    assert.deepEqual([onlyGps.samples, onlyGps.events], [[], []]);
    assert.equal(onlyGps.info.positive, null);

    gps.setEnabled(false);
    await start(service);
    send();
    clocks.pass(1000);
    send();
    const onlyController = (await service.load((await service.stop())!))!;
    assert.equal(onlyController.fixes.length, 0);
    assert.equal(onlyController.info.distance, null);
    assert.equal(onlyController.samples.length, 2);

    // Without both, there is no ride.
    await start(service);
    assert.equal(await service.stop(), null);
    assert.equal((await store.list()).length, 2);
});

test('keeps the settings of each connection, or none', async () => {
    const service = makeService();
    await start(service);
    send();
    send();
    // Another one after a dropped connection, whose settings are different
    controller.status_.next({ connection: 2, state: 'live' });
    const other = settings.map((x, i) => (i ? x : 21));
    di(SettingsService).snapshot = () =>
        ({ controller: { original: other } }) as any;
    send();
    controller.status_.next({ connection: 3, state: 'live' });
    di(SettingsService).snapshot = () => ({ controller: null }) as any;
    send();
    const ride = (await service.load((await service.stop())!))!;
    assert.deepEqual(
        ride.events.map((x: any) => [x.connection, x.settings[0]]),
        [
            [1, settings[0]],
            [2, 21],
        ]
    );
    assert.deepEqual(
        ride.samples.map((x) => x.connection),
        [1, 1, 2, 3]
    );
});

test('says when the page was hidden, and stores before', async () => {
    const service = makeService();
    await start(service);
    drive(2);
    hide('hidden');
    await until('it is stored', () => store.writes === 1);
    clocks.pass(60000);
    hide('visible');
    drive(2);
    const ride = (await service.load((await service.stop())!))!;
    assert.deepEqual(
        ride.events.slice(1).map((x) => x.kind),
        ['hidden', 'shown']
    );
    assert.equal(ride.events[2].time - ride.events[1].time, 60000);
    assert.equal(ride.info.hidden, 1);
    // Nothing is made up for the minute.
    assert.equal(ride.info.distance, 20);
});

test('stores everything when the page is closed', async () => {
    const service = makeService();
    await start(service);
    drive(3);
    pageHide.at(-1)!();
    await until('it is stored', () => store.writes === 1);
    assert.equal((await store.list())[0].rows, 6);
});

test('says when the clock was changed', async () => {
    const service = makeService();
    await start(service);
    drive(1);
    await storeNow(service);
    // Forward by an hour
    clocks.pass(3600000, false);
    drive(1);
    await storeNow(service);
    clocks.pass(-3600000, false);
    drive(1);
    const ride = (await service.load((await service.stop())!))!;
    // Backward is no jump: the time only stood still.
    assert.equal(ride.info.clockJumps, 1);
    const times = ride.samples.map((x) => x.time);
    assert.deepEqual(times, [...times].sort());
    // Never two positions with less than 5 s between them
    assert.equal(ride.info.distance, null);
});

test('a ride survives a crash', async () => {
    const service = makeService();
    await start(service);
    drive(5);
    await storeNow(service);
    drive(1);
    // Everything ends without a word. The browser gives the lock back.
    (service as any)._subscriptions.unsubscribe();
    (service as any)._release();
    services = [];
    clocks.pass(3600000);
    const next = makeService();

    for (;;) {
        await next.refresh();

        if (next.listSnapshot().all![0].ended !== null) {
            break;
        }

        await tick();
    }

    const [info] = next.listSnapshot().all!;
    assert.equal(info.unfinished, true);
    // Until the user closes it, also when the page is loaded once more
    assert.equal(info.cutOffNews, true);
    const later = makeService();
    await later.refresh();
    assert.equal(cutOffNews(later.listSnapshot()).length, 1);
    await later.clearCutOff();
    assert.deepEqual(cutOffNews(later.listSnapshot()), []);
    assert.equal((await store.get(info.id))!.unfinished, true);
    assert.equal(info.ended! - info.started, 5000);
    assert.equal((await next.load(info.id))!.samples.length, 5);
});

test('a new ride is the answer to one that was cut off', async () => {
    const id = await store.create({
        ...simulateRide({ seconds: 5 }).info,
        cutOffNews: true,
    });
    const service = makeService();
    await service.refresh();
    assert.equal(cutOffNews(service.listSnapshot()).length, 1);
    await start(service);
    assert.equal((await store.get(id))!.cutOffNews, false);
    // A ride that ends as it should is no news.
    drive(1);
    const own = (await service.stop())!;
    assert.equal((await store.get(own))!.cutOffNews, false);
});

test('nothing happens after the end of a ride', async () => {
    const service = makeService();
    await start(service);
    drive(5);
    await storeNow(service);
    // The phone slept, and the clock goes on between two looks at it.
    const { now } = Date;
    let looks = 0;
    Date.now = () => now() + 60000 + looks++;
    const stopping = service.stop();
    Date.now = now;
    clocks.pass(60100);
    hide('hidden');
    hide('visible');
    // The page is closed, and the clock jumped once more.
    Date.now = () => now() + 120000;
    pageHide.forEach((x) => x());
    Date.now = now;
    const id = (await stopping)!;
    await (service as any)._writing;
    const ride = (await service.load(id))!;
    assert.deepEqual(
        ride.events.map((x) => x.kind),
        ['settings', 'clock']
    );
    assert.ok(ride.events[1].time <= ride.info.ended!);
    assert.equal(ride.info.hidden, 0);
    const read = parseRide(rideToText(ride, { hills: true, positions: true }));
    assert.deepEqual(read.events.slice(1), ride.events.slice(1));
});

test('a jump of the clock from 1 s on counts', async () => {
    const service = makeService();
    await start(service);
    drive(1);
    clocks.pass(1000, false);
    await storeNow(service);
    assert.equal(service.snapshot().info!.clockJumps, 0);
    clocks.pass(1001, false);
    await storeNow(service);
    assert.equal(service.snapshot().info!.clockJumps, 1);
});

test('a ride of another tab is left alone', async () => {
    const service = makeService();
    await start(service);
    drive(1);
    await storeNow(service);
    const { id } = service.snapshot().info!;
    const other = makeService();

    while (!(await store.held()).includes(id)) {
        await tick();
    }

    await other.refresh();
    assert.equal(other.listSnapshot().all![0].ended, null);
    assert.deepEqual(other.listSnapshot().held, [id]);
    await other.remove(id);
    await service.remove(id);
    assert.ok(await store.get(id));
    await service.stop();
    await service.remove(id);
    assert.equal(await store.get(id), null);
});

test('full storage ends the ride and keeps what is there', async () => {
    const { Problem } = await import('../src/controller/problem');
    const service = makeService();
    await start(service);
    drive(4);
    await storeNow(service);
    store.fails = new Problem('storageFull', 'REV_6401');
    drive(2);
    await storeNow(service);
    await until('it ended', () => service.snapshot().phase === 'idle');
    await until('it says why', () => !!service.snapshot().error);
    says(service, 'problem.storageFull');
    assert.equal(phone.isWatched, false);
    await service.refresh();
    const [info] = service.listSnapshot().all!;
    assert.deepEqual([info.unfinished, info.rows], [true, 8]);
    const ride = (await service.load(info.id))!;
    assert.equal(ride.samples.length, 4);
    // The next one works again.
    store.fails = null;
    await start(service);
    assert.equal(service.snapshot().error, null);
    drive(1);
    assert.ok(await service.stop());
});

test('nothing is stored after a part that is missing', async () => {
    const service = makeService();
    await start(service);
    drive(1);
    await storeNow(service);
    store.fails = new Error('test');
    store.failsOnce = true;
    drive(1);
    (service as any)._save();
    drive(1);
    (service as any)._save();
    await until('it ended', () => service.snapshot().phase === 'idle');
    await service.refresh();
    const [info] = service.listSnapshot().all!;
    assert.equal(store.writes, 1);
    assert.deepEqual([info.unfinished, info.rows], [true, 2]);
});

test('a problem while stopping is not a complete ride', async () => {
    const service = makeService();
    await start(service);
    drive(2);
    await storeNow(service);
    store.fails = new Error('test');
    drive(1);
    const id = (await service.stop())!;
    await until('it says why', () => !!service.snapshot().error);

    for (;;) {
        await service.refresh();

        if (service.listSnapshot().all![0].unfinished) {
            break;
        }

        await tick();
    }

    assert.equal((await service.load(id))!.samples.length, 2);
});

test('note, weight and file', async () => {
    const service = makeService();
    await start(service);
    drive(1);
    const id = (await service.stop())!;
    await service.markExported(id);
    assert.equal((await store.get(id))!.exported, true);
    // The file isn't up to date any more.
    await service.setNote(id, 'x');
    assert.deepEqual(
        [(await store.get(id))!.note, (await store.get(id))!.exported],
        ['x', false]
    );
    const { weight } = di(PreferenceService);
    const set: (number | string)[] = [];
    weight.setItem = (x) => set.push(x);
    weight.reset = () => set.push('reset');
    await service.setWeight(id, 190);
    await service.setWeight(id, null);
    assert.deepEqual(set, [190, 'reset']);
    assert.equal((await store.get(id))!.weight, null);
    // It was deleted in another tab. Nothing of it stays, also no positions.
    await store.remove(id);
    assert.deepEqual(await store.events(id), []);
    await store.forEachChunk(id, () => assert.fail('It is still there'));
    await service.setNote(id, 'y');
    says(service, 'problem.recordingDeleted');
    assert.equal(await store.get(id), null);
    service.clearError();
    assert.equal(await service.load(id), null);
    says(service, 'problem.recordingDeleted');
});

test('opens a file with a long ride, or stores nothing of it', async () => {
    const service = makeService();
    const ride = simulateRide({ seconds: 1500 });
    const contents = rideToText(ride, { hills: true, positions: true });
    const file = (value: string, size = value.length) => ({
        size,
        text: () => Promise.resolve(value),
    });
    const id = (await service.openFile(file(contents)))!;
    const stored = (await service.load(id))!;
    assert.deepEqual(stored.samples, ride.samples);
    assert.equal(stored.fixes.length, 1501);
    assert.equal(stored.events.length, 1);
    assert.equal(stored.info.rows, 6001 + 1501);
    assert.equal(stored.info.imported, true);

    for (const [bad, problem] of [
        [file('{}'), 'rideFile'],
        [file(contents, 200e6 + 1), 'rideFileSize'],
        [{ size: 1, text: () => Promise.reject(new Error('no')) }, 'fileRead'],
    ] as const) {
        assert.equal(await service.openFile(bad), null);
        says(service, `problem.${problem}`);
    }

    // No space for the second part
    const { append } = store;
    let parts = 0;
    store.append = (...values) => {
        parts += 1;

        return parts > 1
            ? Promise.reject(new Error('full'))
            : append.apply(store, values);
    };
    assert.equal(await service.openFile(file(contents)), null);
    assert.equal((await store.list()).length, 1);
});

test('a file that was only stored in part does not stay', async () => {
    const service = makeService();
    const contents = rideToText(simulateRide({ seconds: 1500 }), {
        hills: true,
        positions: true,
    });
    const { append } = store;
    let goOn = () => {};
    let parts = 0;
    store.append = async (...values) => {
        parts += 1;
        // Before the first part, it must not look complete either.
        assert.equal((await store.get(values[0].id))!.ended, null);

        if (parts > 1) {
            await new Promise<void>((resolve) => (goOn = resolve));
        }

        await append.apply(store, values);
    };
    const file = { size: 1, text: () => Promise.resolve(contents) };
    const opening = service.openFile(file);
    await until('the second part', () => parts === 2);
    // Looking at the list meanwhile leaves it alone.
    await service.refresh();
    const [{ ended, id }] = await store.list();
    assert.equal(ended, null);
    // It isn't a ride to look at yet.
    assert.deepEqual(service.listSnapshot().all, []);
    // Other tabs know that it isn't cut off.
    assert.deepEqual(await store.held(), [id]);
    // This one knows it in browsers without locks too.
    const { held } = store;
    store.held = async () => [];
    await service.refresh();
    assert.ok(await store.get(id));
    store.held = held;
    goOn();
    assert.equal(await opening, id);
    assert.equal(
        (await store.get(id))!.ended,
        simulateRide().info.started + 1500000
    );
    assert.deepEqual(service.listSnapshot().held, []);

    // The page is closed before the second part.
    parts = 0;
    const lost = makeService();
    void lost.openFile(file);
    await until('the second part', () => parts === 2);
    const [{ id: part }] = await store.list();
    (lost as any)._importing = null;
    store.held = async () => [];
    const next = makeService();
    await next.refresh();
    assert.equal(await store.get(part), null);
    assert.deepEqual(
        next.listSnapshot().all!.map((x) => x.id),
        [id]
    );
});

test('only one file is opened at a time', async () => {
    const service = makeService();
    const contents = (seconds: number) => ({
        size: 1,
        text: async () =>
            rideToText(simulateRide({ seconds }), {
                hills: true,
                positions: true,
            }),
    });
    const states: boolean[] = [];
    service.state().subscribe((x) => states.push(x.isOpening));
    const first = service.openFile(contents(1500));
    assert.equal(service.snapshot().isOpening, true);
    assert.equal(await service.openFile(contents(5)), null);
    const id = (await first)!;
    assert.equal(service.snapshot().isOpening, false);
    assert.equal((await service.load(id))!.samples.length, 6001);
    assert.equal((await store.list()).length, 1);
    // Also after one that can't be opened
    assert.equal(await service.openFile({ ...contents(5), size: 1e9 }), null);
    assert.equal(service.snapshot().isOpening, false);
    says(service, 'problem.rideFileSize');
    assert.ok(await service.openFile(contents(5)));
});

test('a ride that is gone while its file is opened does not come back', async () => {
    const service = makeService();
    const ride = simulateRide({ seconds: 3000 });
    const file = {
        size: 1,
        text: async () => rideToText(ride, { hills: true, positions: true }),
    };

    // Before the first part, in the middle, and before the last one
    for (const last of [0, 1, 2]) {
        const { append } = store;
        let parts = 0;
        store.append = async (...values) => {
            if (parts === last) {
                // Another tab looked just before this one had its lock.
                await store.remove(values[0].id, (x) => x.ended === null);
            }

            parts += 1;
            await append.apply(store, values);
        };
        assert.equal(await service.openFile(file), null);
        store.append = append;
        assert.equal(parts, last + 1);
        says(service, 'problem.rideOpening');
        assert.deepEqual(await store.list(), []);
        // Nothing is left without a ride either.
        await store.forEachChunk(last + 1, () => assert.fail('It is there'));
        assert.deepEqual(await store.events(last + 1), []);
    }

    // Not even until the service cleans up
    const { fixes, info, samples } = ride;
    await assert.rejects(
        store.append({ ...info, id: 9, imported: true }, { fixes, samples }, [])
    );
    assert.equal(await store.get(9), null);
});

test('another tab never removes a ride that was just completed', async () => {
    const make = async (imported: boolean) => {
        const { id: _id, ...info } = simulateRide({ seconds: 5 }).info;

        return store.create({ ...info, ended: null, imported });
    };
    const imported = await make(true);
    const recorded = await make(false);
    const cut = await make(true);
    const other = makeService();
    const { held } = store;
    // Between reading the list and changing it, the first tab gets ready.
    store.held = async () => {
        for (const id of [imported, recorded]) {
            await store.update(id, (x) => ({ ...x, ended: 5 }));
        }

        return [];
    };
    await other.refresh();
    store.held = held;

    for (const id of [imported, recorded]) {
        const info = (await store.get(id))!;
        assert.deepEqual([info.ended, info.unfinished], [5, false]);
    }

    assert.equal(await store.get(cut), null);
    assert.deepEqual(
        other.listSnapshot().all!.map((x) => x.id),
        [recorded, imported]
    );
});

test('opening a file forgets the last problem', async () => {
    const service = makeService();
    await service.load(99);
    says(service, 'problem.recordingDeleted');
    const contents = rideToText(simulateRide({ seconds: 5 }), {
        hills: false,
        positions: false,
    });
    await service.openFile({
        size: 1,
        text: () => Promise.resolve(contents),
    });
    assert.equal(service.snapshot().error, null);
});

test('rides do not touch the recordings of the live version', async () => {
    // As version 42e80ef makes it
    const open = indexedDB.open('revvia-recordings', 1);
    const old = await new Promise<IDBDatabase>((resolve) => {
        open.onupgradeneeded = () => {
            const database = open.result;
            database.createObjectStore('info', {
                autoIncrement: true,
                keyPath: 'id',
            });
            database.createObjectStore('frames');
            database.createObjectStore('events');
        };
        open.onsuccess = () => resolve(open.result);
    });
    const change = old.transaction(['info', 'frames', 'events'], 'readwrite');
    const info = { app: 'old', ended: 5, frames: 1, started: 1 };
    change.objectStore('info').add(info);
    change.objectStore('frames').put(Uint8Array.of(1, 2, 3), [1, 1]);
    change.objectStore('events').put({ kind: 'mark', n: 1 }, [1, 1]);
    await new Promise((resolve) => (change.oncomplete = resolve));

    // An old tab can still be open.
    const service = makeService();
    await start(service);
    drive(1);
    const id = (await service.stop())!;
    assert.equal(id, 1);
    const recordings = new RecordingStore();
    const read = async () => {
        const chunks: number[][] = [];
        await recordings.forEachChunk(1, (x) => chunks.push([...x]));

        return [await recordings.list(), chunks, await recordings.events(1)];
    };
    const expected = [
        [{ ...info, id: 1 }],
        [[1, 2, 3]],
        [{ kind: 'mark', n: 1 }],
    ];
    assert.deepEqual(await read(), expected);
    // The same ID in the other database
    await service.remove(id);
    assert.deepEqual(await store.list(), []);
    assert.deepEqual(await read(), expected);
    old.close();
});

// Everything that a ride has, as it is stored
const storedFrames = async (id: number) => {
    const all: string[] = [];
    await store.forEachChunk(id, ({ frames }) => {
        for (let i = 0; i < (frames?.length ?? 0) / 24; i += 1) {
            const { data, id, segment, time } = readFrame(frames!, i);
            all.push(`${segment} ${time} ${id.toString(16)} ${[...data]}`);
        }
    });

    return all;
};

test('keeps everything that the controller and the CAN adapters say', async () => {
    const service = makeService();
    const bluetooth = di(BluetoothService);
    const heard: boolean[] = [];
    bluetooth.hearAll = (x) => heard.push(x);
    const packets = (bluetooth as any)._canPackets as Subject<any>;
    const report = di(ReportService);
    const receive = (source: object, time: number, lost = 0) =>
        packets.next({
            frames: [{ ...frame(0x3fe, 1, 2), time }],
            lost,
            received: Date.now() * 1000,
            source,
        });
    const [first, second] = [{}, {}];
    receive(first, 1);
    report.data('RX', '0a');
    await start(service);
    assert.deepEqual(heard, [true]);
    report.data('TX', '02 53');
    report.data('RX', '0d 59 42');
    receive(first, 1000);
    // What the Capture page records meanwhile
    service.can.add(service, [{ ...frame(5), time: 10 }], Date.now() * 1000);
    drive(1);
    await storeNow(service);
    receive(first, 2000, 3);
    // It connected again.
    receive(second, 50);
    const id = (await service.stop())!;
    assert.deepEqual(heard, [true, false]);
    // Nothing gets in after the end.
    receive(second, 60);
    report.data('RX', '0b');
    const expected = [
        '0 1000 3fe 1,2',
        '1 10 5 ',
        '0 2000 3fe 1,2',
        '2 50 3fe 1,2',
    ];
    assert.deepEqual(await storedFrames(id), expected);
    const ride = (await service.load(id, true))!;
    const { info, raw } = ride;
    assert.deepEqual(
        raw!.messages.map((x) => [x.bytes, x.isSent]),
        [
            ['0253', true],
            ['0d5942', false],
        ]
    );
    assert.deepEqual(
        [info.frames, info.messages, info.rows, info.clocks!.length],
        [4, 2, 2, 3]
    );
    assert.deepEqual(
        ride.events.flatMap((x) => (x.kind === 'lost' ? [x.count] : [])),
        [3]
    );
    // The screen doesn't need it.
    assert.equal((await service.load(id))!.raw, undefined);

    // It is all there again after it was a file.
    const contents = rideToText(ride, { hills: true, positions: true });
    const file = { size: 1, text: async () => contents };
    const copy = (await service.openFile(file))!;
    assert.notEqual(copy, id);
    assert.deepEqual(await storedFrames(copy), expected);
    const again = (await service.load(copy, true))!;
    assert.deepEqual(again.raw, raw);
    assert.deepEqual(again.fixes, ride.fixes);
    assert.deepEqual(again.info.ended, ride.info.ended);
    assert.deepEqual(
        [again.info.frames, again.info.messages, again.info.rows],
        [4, 2, 2]
    );

    // Nothing stays of a file whose messages are damaged.
    const damaged = JSON.parse(contents);
    damaged.can.count = 5;
    const text_ = JSON.stringify(damaged);
    assert.equal(
        await service.openFile({ size: 1, text: async () => text_ }),
        null
    );
    says(service, 'problem.rideFile');
    assert.equal((await store.list()).length, 2);
    delete (bluetooth as any).hearAll;
});

test('CAN messages alone are a ride too, and questions are none', async () => {
    const service = makeService();
    gps.setEnabled(false);
    await start(service);
    di(ReportService).data('TX', '02');
    assert.equal(await service.stop(), null);
    assert.deepEqual(await store.list(), []);
    await start(service);
    service.can.add(service, [frame(5)], Date.now() * 1000);
    const id = (await service.stop())!;
    assert.deepEqual(await storedFrames(id), ['0 0 5 ']);
    assert.ok(
        rideToText((await service.load(id, true))!, {
            hills: true,
            positions: true,
        })
    );
});

test('a clock that jumps makes new clocks for the adapters', async () => {
    const service = makeService();
    await start(service);
    const add = (time: number) =>
        service.can.add(service, [{ ...frame(1), time }], Date.now() * 1000);
    add(10);
    add(20);
    clocks.pass(1000, false);
    add(30);
    service.can.restart(service);
    add(5);
    const id = (await service.stop())!;
    assert.deepEqual(
        (await storedFrames(id)).map((x) => x[0]),
        ['0', '0', '1', '2']
    );
});

test('rides from before all of this still open', async () => {
    const service = makeService();
    const { events, fixes, info, samples } = simulateRide({ seconds: 10 });
    fixes.forEach((x) => {
        delete x.heading;
        delete x.measured;
    });
    const { id: _id, ...rest } = info;
    const id = await store.create(rest);
    await store.append({ ...info, id }, { fixes, samples }, events);
    const ride = (await service.load(id, true))!;
    assert.deepEqual(ride.fixes, fixes);
    // Nobody knows what was said, which is not the same as nothing.
    assert.equal(ride.raw, undefined);
    const contents = rideToText(ride, { hills: true, positions: true });
    const file = JSON.parse(contents);
    assert.deepEqual([file.can, file.messages], [undefined, undefined]);
    const copy = (await service.openFile({
        size: 1,
        text: async () => contents,
    }))!;
    const again = (await service.load(copy, true))!;
    assert.equal(again.samples.length, samples.length);
    assert.deepEqual([again.raw, again.info.messages], [undefined, undefined]);
    assert.equal(rideToText(again, { hills: true, positions: true }), contents);
});

test('messages that are missing at the very end do not break the file', async () => {
    const service = makeService();
    await start(service);
    service.can.add(service, [frame(5)], Date.now() * 1000);
    service.can.lose(1);
    const { can } = service;
    const take = can.take.bind(can);
    // Storing takes some time.
    can.take = () => {
        clocks.pass(5);

        return take();
    };
    const id = (await service.stop())!;
    const ride = (await service.load(id, true))!;
    const contents = rideToText(ride, { hills: true, positions: true });
    assert.deepEqual(parseRide(contents).raw, ride.raw);
});

test('an adapter whose clock starts over all the time only loses messages', async () => {
    const service = makeService();
    await start(service);

    for (let i = 0; i < MAX_CLOCKS + 2; i += 1) {
        service.can.restart(service);
        service.can.add(service, [frame(5)], Date.now() * 1000);
    }

    const id = (await service.stop())!;
    const { events, info } = (await service.load(id))!;
    assert.deepEqual([info.clocks!.length, info.frames], [1000, 1000]);
    assert.deepEqual(
        events.flatMap((x) => (x.kind === 'lost' ? [x.count] : [])),
        [2]
    );
});

test('reads many parts of a ride in order, one after the other', async () => {
    const service = makeService();
    const { info } = simulateRide({ seconds: 1 });
    const { id: _id, ...rest } = info;
    const id = await store.create(rest);

    for (let rows = 1; rows <= 120; rows += 1) {
        await store.append(
            { ...info, id, rows },
            { fixes: [{ time: rows } as Fix], samples: [] },
            []
        );
    }

    const times: number[] = [];
    let running = 0;
    await store.forEachChunk(id, async ({ fixes }) => {
        running += 1;
        assert.equal(running, 1);
        await tick();
        times.push(...fixes.map((x) => x.time));
        running -= 1;
    });
    assert.deepEqual(
        times,
        Array.from({ length: 120 }, (_x, i) => i + 1)
    );
    assert.equal((await service.load(id))!.fixes.length, 120);
});

test('a ride has all that the CAN Bridge hears, and then it is quiet again', async () => {
    clocks.restore();
    const { timing } = Bridge;
    Bridge.timing = { ...timing, leave: 3000, retry: 2, traffic: 2 };
    const bridge = new SimBridge();
    bridge.unpaired = 0;
    Object.defineProperty(globalThis.navigator, 'bluetooth', {
        configurable: true,
        value: { requestDevice: async () => bridge },
    });
    const bluetooth = di(BluetoothService);
    const commands = () =>
        bridge.commands.map(([x]) => x).filter((x) => x === 7 || x === 10);
    const service = makeService();

    try {
        await start(service);
        // It connects during the ride.
        await bluetooth.connect();
        assert.deepEqual(commands(), [7]);
        bridge.receive(0x9026105a, [1, 2]);
        bridge.lose(4);
        bridge.receive(0x3fe, [3]);
        await until('both', () => (service.can as any)._buffer.count === 2);
        const id = (await service.stop())!;
        await until('the filter', () => commands().length === 2);
        assert.deepEqual(commands(), [7, 10]);
        assert.deepEqual(
            (await storedFrames(id)).map((x) => x.split(' ').slice(2)),
            [
                ['9026105a', '1,2'],
                ['3fe', '3'],
            ]
        );
        const { events } = (await service.load(id))!;
        assert.deepEqual(
            events.flatMap((x) => (x.kind === 'lost' ? [x.count] : [])),
            [4]
        );

        // And when it was connected before
        await start(service);
        await until('everything', () => commands().length === 3);
        assert.deepEqual(commands(), [7, 10, 7]);
        await service.stop();
    } finally {
        await bluetooth.disconnect();
        Bridge.timing = timing;
        delete (globalThis.navigator as any).bluetooth;
    }

    assert.deepEqual(bridge.wrong.filter(Boolean), []);
});
