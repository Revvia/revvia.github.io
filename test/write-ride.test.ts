import 'fake-indexeddb/auto';
import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { di } from 'fudgel';
import { fields } from '../src/fields';
import { readField } from '../src/controller/field-values';
import { SettingsService } from '../src/services/settings.service';
import { until, wait } from './helpers';
import { beginTest, endTest, start, verdictOf, whenDone } from './write-tab';

// A ride and a CAN bus recording that go on during a write

Object.assign(globalThis, { __BUILD_DATE__: 'x', __REVVIA_VERSION__: 'test' });
const { RideService } = await import('../src/services/ride.service');
const { RideStore } = await import('../src/services/ride-store');
const { HistoryService } = await import('../src/services/history.service');
const { RecordingService } = await import('../src/services/recording.service');
const { RecordingStore } = await import('../src/services/recording-store');
const { frame } = await import('./recording-devices');

beforeEach(beginTest);
afterEach(endTest);

const startAll = async () => {
    const tab = await start();
    const rides = new RideStore();
    const ride = new RideService(
        rides,
        tab.controller,
        new HistoryService(tab.controller)
    );
    // The settings of this tab
    di(SettingsService).snapshot = () => tab.settings.snapshot();
    const adapter = {
        finish: async () => {},
        sink: null as any,
        start: async (_bitrate: number, sink: unknown) => {
            adapter.sink = sink;

            return 'Test';
        },
        stop: async () => {},
        supported: () => true,
    };
    const recordings = new RecordingStore();
    const recording = new RecordingService(
        { bluetooth: adapter, usb: adapter } as any,
        recordings,
        tab.controller
    );
    await ride.start();
    await recording.start('usb', 250);
    assert.equal(recording.snapshot().phase, 'recording');
    const timer = setInterval(
        () =>
            adapter.sink.frames(
                [{ ...frame(1), time: Date.now() * 1000 }],
                Date.now() * 1000
            ),
        3
    );
    whenDone(() => clearInterval(timer));
    // The first live data of the ride
    await wait(50);

    return {
        ...tab,
        finish: async () => {
            await wait(60);
            clearInterval(timer);
            const id = (await ride.stop())!;
            await recording.stop();
            const [{ frames, id: recorded }] = await recordings.list();
            const events = (await rides.events(id)) as any[];

            return {
                frames,
                polePairs: events
                    .filter((x) => x.kind === 'settings')
                    .map((x) => readField(x.settings, fields.polePairs)),
                recorded: (await recordings.events(recorded)).map(
                    (x: any) => `${x.kind} ${x.text}`
                ),
            };
        },
        ride,
    };
};
const pagesIn = (events: string[]) =>
    events
        .filter((x) => x.startsWith('sent 02 50 '))
        .map((x) => Number(x.slice(11, 13)));

test('they have the settings from before and after a write', async () => {
    const { finish, plan, settings, write } = await startAll();
    settings.setText('polePairs', '17');
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    const { frames, polePairs, recorded } = await finish();
    assert.deepEqual(polePairs, [16, 17]);
    assert.deepEqual(pagesIn(recorded), [1, 2, 3, 4, 5, 6, 7]);
    const states = recorded.filter((x) => x.startsWith('controller '));
    const at = states.indexOf('controller writing');
    assert.ok(at >= 0, `${states}`);
    assert.equal(states[at + 1], 'controller live');
    assert.ok(frames > 5);
});

test('they go on when the write is interrupted', async () => {
    const {
        connect,
        controller,
        device,
        finish,
        isSame,
        plan,
        ride,
        settings,
        write,
    } = await startAll();
    settings.setText('polePairs', '17');
    device.before = (_count, command) => {
        if (command.startsWith('P\u0004')) {
            device.ready.next(false);
        }
    };
    await write.write(plan());
    device.before = () => {};
    assert.equal(verdictOf(write), 'unknown');
    assert.equal(ride.snapshot().phase, 'recording');
    await connect(device);
    await until('live', () => controller.snapshot().state === 'live');
    await wait(30);
    await isSame();
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    const { polePairs, recorded } = await finish();
    assert.equal(polePairs.at(-1), 17);
    // The one that was cut off isn't known to have been sent.
    assert.deepEqual(pagesIn(recorded).slice(-7), [1, 2, 3, 4, 5, 6, 7]);
});
