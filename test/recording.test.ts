import 'fake-indexeddb/auto';
import assert from 'node:assert/strict';
import { IDBFactory } from 'fake-indexeddb';
import { afterEach, test } from 'node:test';
import { BehaviorSubject, Subject } from 'rxjs';
import { CanFrame, FRAME_BYTES, readFrame } from '../src/recording/frames';
import { di } from 'fudgel';
import type { Fix } from '../src/ride/ride';
import { GpsService } from '../src/services/gps.service';
import { I18nService } from '../src/i18n/i18n.service';
import { frame } from './recording-devices';
import { LiveData, ShowKind } from '../src/controller/protocol';
import { Sample, toSample } from '../src/controller/history';
import { headerText, RecordingWriter } from '../src/recording/recording-text';
import {
    isMark,
    recordingBytes,
    RecordingEvent,
    RecordingInfo,
} from '../src/recording/recording';
import { PreferenceService } from '../src/services/preference.service';
import { Problem } from '../src/controller/problem';
import type { RecordingPart } from '../src/services/recording-store';
import { ReportService } from '../src/services/report.service';
import type { AskToAgree, SourceSink } from '../src/recording/source';
import { showRecording } from '../src/recording/show-recording';
import { steadyNow } from '../src/controller/clock';
import { stopClocks, text, tick, until, wait } from './helpers';
import { WakeLockService } from '../src/services/wake-lock.service';

Object.assign(globalThis, {
    __BUILD_DATE__: '2026-12-26',
    __REVVIA_VERSION__: 'test',
});

const { RecordingService } = await import('../src/services/recording.service');

const { RideService } = await import('../src/services/ride.service');

const { RecordingStore } = await import('../src/services/recording-store');

// The real one with a database in memory. It can fail, and it says what is
// stored.
class TestStore extends RecordingStore {
    chunks = new Map<number, Map<number, Uint8Array>>();
    fails: Error | null = null;
    hold_: Promise<void> | null = null;
    info = new Map<number, RecordingInfo>();
    left: number | null = 1e9;
    saved = new Map<number, Map<number, RecordingEvent>>();
    writes = 0;

    constructor() {
        super();
        globalThis.indexedDB = new IDBFactory();
        // It stays with this database.
        void super.list();
    }

    override async append(part: RecordingPart) {
        await this._before();
        await super.append(part);
        await this._look(part.info.id);
        this.writes += 1;
    }

    override async create(info: Omit<RecordingInfo, 'id'>) {
        await this._before();
        const id = await super.create(info);
        await this._look(id);

        return id;
    }

    frames(id: number) {
        return [...this.chunks.get(id)!.values()].flatMap((x) =>
            Array.from({ length: x.length / FRAME_BYTES }, (_unused, i) =>
                readFrame(x, i)
            )
        );
    }

    override async remove(
        id: number,
        condition?: (x: RecordingInfo) => boolean
    ) {
        await super.remove(id, condition);
        await this._look(id);
    }

    override async space() {
        return this.left;
    }

    async text(id: number, withPositions = true) {
        const info = this.info.get(id)!;
        const events = await this.events(id);
        const writer = new RecordingWriter(
            info.segments,
            events,
            withPositions
        );
        let text = headerText(
            info,
            events.filter(isMark).length,
            info.frames,
            withPositions
        );
        await this.forEachChunk(id, (x) => (text += writer.add(x)));

        return text + writer.end();
    }

    override async update(
        ...values: Parameters<InstanceType<typeof RecordingStore>['update']>
    ) {
        await this._before();
        const info = await super.update(...values);
        await this._look(values[0]);

        return info;
    }

    private async _before() {
        await this.hold_;

        if (this.fails) {
            throw this.fails;
        }
    }

    // A copy of what is stored now, to look at it without waiting
    private async _look(id: number) {
        const info = await this.get(id);

        if (!info) {
            this.info.delete(id);

            return;
        }

        const chunks = new Map<number, Uint8Array>();
        await this.forEachChunk(id, (x) => chunks.set(chunks.size, x));
        const events = await this.events(id);
        this.chunks.set(id, chunks);
        this.saved.set(id, new Map(events.map((x) => [x.n, x])));
        this.info.set(id, info);
    }
}

const ends: (() => Promise<void>)[] = [];
afterEach(async () => {
    for (const end of ends.splice(0)) {
        await end();
    }
});

// Locks need a moment.
const untilHeld = async (store: TestStore, ...ids: number[]) => {
    let held: number[] = [];
    let isSame = false;
    const look = async () => {
        while (!isSame) {
            held = await store.held();
            isSame = held.join() === ids.join();
            await tick();
        }
    };
    look();
    await until(`held: ${ids}`, () => isSame);
};

const setVisible = (isVisible: boolean) => {
    (document as any).visibilityState = isVisible ? 'visible' : 'hidden';
    document.dispatchEvent(new Event('visibilitychange'));
};

const setup = (store = new TestStore()) => {
    const status = new BehaviorSubject({ state: 'notConnected' });
    const calls: string[] = [];
    const live = new Subject<LiveData>();
    const controller = {
        live: () => live,
        snapshot: () => ({ ...status.getValue(), connection: 1 }),
        status: () => status,
    };
    const source = {
        answer: async (): Promise<string | null> => 'Test',
        finish: async () => void calls.push('finish'),
        agree: null as unknown as AskToAgree,
        sink: null as unknown as SourceSink,
        start: (_bitRate: number, sink: SourceSink, agree: AskToAgree) => {
            source.agree = agree;
            source.sink = sink;
            calls.push('start');

            return source.answer();
        },
        stop: async () => void calls.push('stop'),
        supported: () => true,
    };
    const service = new RecordingService(
        { bluetooth: source, usb: source, usbSerial: source },
        store as any,
        controller as any
    );
    Object.assign(service.timing, {
        maxFrames: 100,
        space: 20,
        store: 25,
        tick: 5,
    });
    let device = 1e6;
    const send = (...frames: CanFrame[]) => {
        const received = Date.now() * 1000;
        source.sink.frames(
            frames.map((x) => ({ ...x, time: (device += 100) })),
            received
        );
    };
    const events = async (id = 1) =>
        (await store.events(id)).map((x) => `${x.kind} ${x.text}`.trim());
    ends.push(() => service.stop());

    return {
        calls,
        events,
        live,
        send,
        service,
        source,
        status,
        store,
    };
};

test('records frames, marks and messages of the controller', async () => {
    const t = setup();
    assert.equal(t.service.snapshot().phase, 'idle');
    t.service.mark();
    const started = t.service.start('usb', 250);
    assert.equal(t.service.snapshot().phase, 'connecting');
    // Frames can come before everything is ready.
    t.send(frame(1, 1));
    await started;
    assert.equal(t.service.snapshot().phase, 'recording');
    t.send(frame(2, 2), frame(3, 3));
    t.service.mark('', Date.now() - 50);
    di(ReportService).data('TX', '01 02');
    di(ReportService).data('RX', '03 04');
    di(ReportService).note('not for this file');
    t.status.next({ state: 'live' });
    t.status.next({ state: 'live' });
    await until('stored', () => t.store.frames(1).length === 3);
    await t.service.stop();
    const { error, info, marks, phase } = t.service.snapshot();
    assert.deepEqual(
        [error, phase, info!.frames, marks.length],
        [null, 'idle', 3, 1]
    );
    assert.ok(info!.ended! >= info!.started);
    assert.deepEqual(t.store.info.get(1), info);
    assert.deepEqual(await t.events(), [
        'source Test',
        'controller notConnected',
        'mark',
        'sent 01 02',
        'received 03 04',
        'controller live',
    ]);
    const text = await t.store.text(1);
    assert.match(text, /\n# clock 1: time = adapter/);
    assert.match(text, /\n\(\d{10}\.\d{6}\) can0 001#01\n/);
    assert.doesNotMatch(text, /not for this/);
    assert.deepEqual(await t.store.held(), []);
    // Nothing after the end
    t.send(frame(4));
    di(ReportService).data('TX', '05');
    t.service.mark();
    await wait(40);
    assert.equal((await t.events()).length, 6);
    assert.equal(t.store.frames(1).length, 3);
    assert.deepEqual(t.calls, ['start', 'finish']);
});

test('a mark is stored right away', async () => {
    const t = setup();
    t.service.timing.store = 1e9;
    await t.service.start('usb', 250);
    await tick();
    t.send(frame(1));
    const time = Date.now() - 5;
    t.service.mark('Brake', time);
    await until('stored', () => t.store.saved.get(1)!.size > 2);
    // As if the page crashed now
    const [mark] = (await t.store.events(1)).filter(isMark);
    assert.deepEqual([mark.mark, mark.text, mark.time], [1, 'Brake', time]);
    assert.equal(t.store.frames(1).length, 1);
});

test('marks can be changed, also after the end', async () => {
    const t = setup();
    t.service.timing.store = 1e9;
    await t.service.start('usb', 250);
    t.service.mark();
    t.service.mark();
    t.service.mark();
    await t.service.setNote(1, 'Brake');
    await t.service.setUndone(2, true);
    // Stored right away, too
    await until('the note is stored', () =>
        [...t.store.saved.get(1)!.values()].some((x) => x.text === 'Brake')
    );
    assert.equal(
        (await t.store.events(1)).find((x) => x.mark === 1)!.text,
        'Brake'
    );
    t.service.mark();
    await t.service.stop();
    await t.service.setNote(4, 'Last');
    await t.service.setNote(99, 'x');
    const marks = (await t.store.events(1)).filter(isMark);
    assert.deepEqual(
        marks.map((x) => [x.mark, x.text, !!x.undone]),
        [
            [1, 'Brake', false],
            [2, '', true],
            [3, '', false],
            [4, 'Last', false],
        ]
    );
    assert.deepEqual(t.service.snapshot().marks, marks);
    await t.service.setUndone(2, false);

    // Another one, and then this one is opened again.
    await t.service.start('usb', 250);
    await t.service.open(1);
    assert.equal(t.service.snapshot().info!.id, 2);
    await t.service.stop();
    assert.deepEqual(t.service.snapshot().marks, []);
    await t.service.open(1);
    assert.equal(t.service.snapshot().marks[1].undone, false);
    await t.service.setNote(3, 'Later');
    assert.match(await t.store.text(1), /mark 3 Later/);
});

test('tells that nothing or only errors are received', async () => {
    const t = setup();
    const time = stopClocks();
    const look = () => {
        (t.service as any)._tick();
        const { busErrors, quiet } = t.service.snapshot();

        return [quiet, busErrors];
    };

    try {
        await t.service.start('usb', 250);
        time.pass(2999);
        assert.deepEqual(look(), [false, false]);
        time.pass(1);
        assert.deepEqual(look(), [true, false]);
        t.source.sink.busErrors(3);
        t.source.sink.busErrors(4);
        assert.deepEqual(look(), [true, true]);
        t.send(frame(1));
        assert.deepEqual(look(), [false, false]);

        // While it is disconnected, the bus isn't quiet.
        t.source.sink.interrupted();
        time.pass(5000);
        look();
        t.source.sink.resumed();
        assert.equal(t.service.snapshot().quiet, false);
        time.pass(2999);
        assert.deepEqual(look(), [false, false]);
    } finally {
        time.restore();
    }

    await t.service.stop();
    assert.ok((await t.events()).includes('errors 7 errors on the bus'));
});

test('counts the frames per second', async () => {
    const t = setup();
    // Only when this test says so
    t.service.timing.tick = 1e6;
    const time = stopClocks();

    try {
        await t.service.start('usb', 250);

        for (let i = 0; i < 20; i += 1) {
            t.send(frame(1), frame(1));
            time.pass(500);
            (t.service as any)._tick();
        }

        assert.equal(t.service.snapshot().rate, 4);
    } finally {
        time.restore();
    }
});

test('everything that can be missing is counted and written down', async () => {
    const t = setup();
    await t.service.start('bluetooth', 250);
    const { sink } = t.source;
    t.send(frame(1));
    sink.lost(7, 1e6 + 150);
    sink.lost(null, null);
    sink.damaged();
    sink.interrupted();
    assert.equal(t.service.snapshot().interrupted, true);
    assert.equal(t.service.snapshot().info!.interrupted, 1);
    sink.resumed();
    assert.equal(t.service.snapshot().interrupted, false);
    t.send(frame(2));
    setVisible(false);
    setVisible(true);
    await t.service.stop();
    const info = t.store.info.get(1)!;
    assert.deepEqual(
        [
            info.lost,
            info.lostUnknown,
            info.damaged,
            info.interrupted,
            info.background,
        ],
        [7, 1, 1, 1, 1]
    );
    assert.deepEqual((await t.events()).slice(2), [
        'lost 7 frames',
        'lost an unknown number of frames',
        'interrupted',
        'damaged 1 messages',
        'resumed',
        'background',
        'foreground',
    ]);
    // Where it belongs, and not when it was noticed
    assert.match(
        await t.store.text(1),
        /001#\n# \([\d.]+\) lost 7 frames\n(# .*\n)*\([\d.]+\) can0 002#/
    );
    // The next one starts without them.
    await t.service.start('usb', 250);
    await t.service.stop();
    assert.equal(t.store.info.get(2)!.lost, 0);
});

test('hiding the page stores everything', async () => {
    const t = setup();
    t.service.timing.store = 1e9;
    await t.service.start('usb', 250);
    t.send(frame(1));
    let count = 0;
    const end = t.service.onClosing(() => (count += 1));
    setVisible(false);
    assert.equal(count, 1);
    end();
    await until('stored', () => t.store.frames(1).length === 1);
    setVisible(true);
});

test('many frames are stored early', async () => {
    const t = setup();
    t.service.timing.store = 1e9;
    await t.service.start('usb', 250);

    for (let i = 0; i < 250; i += 1) {
        t.send(frame(i));
    }

    await until('stored', () => t.store.frames(1).length >= 200);
    assert.equal(t.store.frames(1).length, 200);
    await t.service.stop();
    assert.deepEqual(
        t.store.frames(1).map((x) => x.id),
        Array.from({ length: 250 }, (_unused, i) => i)
    );
});

test('a restart of the adapter begins another clock', async () => {
    const t = setup();
    await t.service.start('usb', 250);
    const now = Date.now() * 1000;
    t.source.sink.frames([{ ...frame(1), time: 5e9 }], now);
    t.source.sink.restarted(true);
    t.source.sink.frames([{ ...frame(2), time: 1000 }], now + 1e6);
    await t.service.stop();
    const { lostUnknown, segments } = t.store.info.get(1)!;
    assert.deepEqual([segments.length, lostUnknown], [2, 1]);
    assert.deepEqual(
        t.store.frames(1).map((x) => x.segment),
        [0, 1]
    );
    const times = [...(await t.store.text(1)).matchAll(/^\((\d+)\.(\d+)\)/gm)];
    assert.deepEqual(
        times.map((x) => +(x[1] + x[2])),
        [now, now + 1e6]
    );
});

test('a change of the clock of the phone begins another one', async () => {
    const t = setup();
    await t.service.start('usb', 250);
    t.send(frame(1));
    const { now } = Date;

    try {
        Date.now = () => now() + 3600000;
        t.send(frame(2));
        t.send(frame(3));
    } finally {
        Date.now = now;
    }

    await t.service.stop();
    assert.deepEqual(
        t.store.frames(1).map((x) => x.segment),
        [0, 1, 1]
    );
    assert.match(
        (await t.events()).join(),
        /clock was set: (3599|3600)\d\d\d ms/
    );
});

test('full storage ends the recording and keeps what is stored', async () => {
    const t = setup();
    await t.service.start('usb', 250);
    t.send(frame(1), frame(2));
    await until('stored', () => t.store.frames(1).length === 2);
    t.store.fails = new Problem('storageFull', 'REV_6401 test');
    t.send(frame(3));
    await until('it ended', () => t.service.snapshot().phase === 'idle');
    const { error, info } = t.service.snapshot();
    assert.match(error!, /device is full/);
    assert.equal(info!.frames, 2);
    assert.equal(info!.ended, t.store.info.get(1)!.saved);
    assert.deepEqual(t.calls, ['start', 'stop']);
    assert.deepEqual(await t.store.held(), []);
    // Even its end could not be stored, so it can be recovered.
    t.store.fails = null;
    await t.service.refresh();
    assert.deepEqual(
        t.service.listSnapshot().unfinished.map((x) => x.id),
        [1]
    );
    t.service.clearError();
    assert.equal(t.service.snapshot().error, null);
});

test('storage that is full from the start', async () => {
    const t = setup();
    t.store.fails = new Problem('storageFull', 'REV_6401 test');
    await t.service.start('usb', 250);
    assert.equal(t.service.snapshot().phase, 'idle');
    assert.match(t.service.snapshot().error!, /device is full/);
    assert.deepEqual(t.calls, ['start', 'stop']);
});

test('storage that is too slow ends the recording', async () => {
    const t = setup();
    t.service.timing.maxWaiting = 3;
    await t.service.start('usb', 250);
    await wait(5);
    let release = () => {};
    t.store.hold_ = new Promise((resolve) => (release = resolve));

    for (let i = 0; i < 4; i += 1) {
        t.service.mark();
    }

    assert.equal(t.service.snapshot().phase, 'stopping');
    release();
    await until('it ended', () => t.service.snapshot().phase === 'idle');
    assert.match(t.service.snapshot().error!, /could not store/);
});

test('storage that keeps up never ends the recording', async () => {
    const t = setup();
    // Only the marks are stored.
    Object.assign(t.service.timing, { maxWaiting: 3, store: 1e9 });
    await t.service.start('usb', 250);
    await until('the start is stored', () => t.store.writes > 0);

    for (let i = 0; i < 10; i += 1) {
        const { writes } = t.store;
        t.service.mark();
        await until('it is stored', () => t.store.writes > writes);
    }

    assert.equal(t.service.snapshot().phase, 'recording');
});

test('an old recording can not write into the next one', async () => {
    const t = setup();
    await t.service.start('usb', 250);
    const old = t.source.sink;
    await t.service.stop();
    await t.service.start('usb', 250);
    old.frames([{ ...frame(9), time: 5 }], Date.now() * 1000);
    old.lost(5, null);
    old.failed(new Error('old'));
    assert.equal(t.service.snapshot().phase, 'recording');
    await t.service.stop();
    const { error, info } = t.service.snapshot();
    assert.deepEqual([error, info!.frames, info!.lost], [null, 0, 0]);
});

test('warns when there is little space', async () => {
    const t = setup();
    t.store.left = 5e6;
    await t.service.start('usb', 250);
    await until('the warning', () => t.service.snapshot().lowSpace);
    await t.service.stop();

    // Some browsers don't tell.
    t.store.left = null;
    await t.service.start('usb', 250);
    await wait(30);
    assert.equal(t.service.snapshot().lowSpace, false);
});

test('a recording that was cut off can be kept or deleted', async () => {
    const t = setup();
    t.service.timing.store = 1;
    await t.service.start('usb', 250);
    t.send(frame(1));
    await until('stored', () => t.store.frames(1).length === 1);
    await t.service.refresh();
    assert.deepEqual(t.service.listSnapshot().unfinished, []);

    // Another tab must neither offer nor delete it.
    const other = setup(t.store);
    await other.service.refresh();
    assert.deepEqual(other.service.listSnapshot().unfinished, []);
    assert.deepEqual(other.service.listSnapshot().held, [1]);
    await other.service.remove(1);
    assert.equal(t.store.info.size, 1);

    // The first tab crashed.
    (t.service as any)._release();
    (t.service as any)._broken = true;
    await untilHeld(t.store);
    await other.service.refresh();
    assert.equal(other.service.listSnapshot().unfinished.length, 1);
    await other.service.keep(1);
    assert.deepEqual(other.service.listSnapshot().unfinished, []);
    const kept = other.service.listSnapshot().all![0];
    assert.deepEqual([kept.unfinished, kept.ended], [true, kept.saved]);
    assert.match(await t.store.text(1), /, cut off\n/);
    await other.service.open(1);
    await other.service.remove(1);
    assert.equal(t.store.info.size, 0);
    assert.equal(other.service.snapshot().info, null);
});

test('deletes many recordings, but none that is being made', async () => {
    const t = setup();
    const other = setup(t.store);

    for (let i = 0; i < 4; i += 1) {
        await t.service.start('usb', 250);
        t.send(frame(i));
        await t.service.stop();
    }

    // The fifth is being made, and the fourth came after the question.
    await t.service.open(1);
    await t.service.start('usb', 250);
    t.send(frame(1));
    await until('stored', () => t.store.frames(5).length === 1);
    await untilHeld(t.store, 5);
    await other.service.open(1);
    await t.service.removeAll([5, 3, 1]);
    await other.service.removeAll([5]);
    assert.deepEqual(
        t.service.listSnapshot().all!.map((x) => x.id),
        [5, 4, 2]
    );
    assert.equal(t.service.snapshot().phase, 'recording');
    // Nothing is left of the deleted ones, and the others have everything.
    assert.deepEqual(await t.store.events(3), []);
    await t.store.forEachChunk(3, () => assert.fail('has frames'));
    assert.equal(t.store.frames(2).length, 1);

    // The shown one is gone too.
    await t.service.stop();
    assert.equal(t.service.snapshot().info!.id, 5);
    await t.service.removeAll([5, 4, 2]);
    assert.deepEqual(t.service.listSnapshot().all, []);
    assert.equal(t.service.snapshot().info, null);
    await t.service.removeAll([]);
    assert.equal(t.service.snapshot().error, null);
});

test('says when not all recordings could be deleted', async () => {
    const t = setup();

    for (let i = 0; i < 3; i += 1) {
        await t.service.start('usb', 250);
        await t.service.stop();
    }

    const remove = t.store.remove.bind(t.store);
    t.store.remove = async (id, condition) => {
        if (id === 2) {
            throw new Problem('storageFailed', 'REV_6402 test');
        }

        await remove(id, condition);
    };
    await t.service.removeAll([3, 2, 1]);
    assert.match(t.service.snapshot().error!, /could not store/);
    assert.deepEqual(
        t.service.listSnapshot().all!.map((x) => x.id),
        [2]
    );
});

test('says when the list can not be read', async () => {
    const t = setup();
    t.store.list = async () => {
        throw new Problem('storageFailed', 'REV_6402 test');
    };
    await t.service.refresh();
    assert.match(t.service.listSnapshot().error!, /could not store/);
});

test('cancelling, failing, and starting twice', async () => {
    const t = setup();
    t.source.answer = async () => null;
    await t.service.start('usb', 250);
    assert.deepEqual(
        [t.service.snapshot().phase, t.service.snapshot().error],
        ['idle', null]
    );
    t.source.answer = async () => {
        throw new Problem('usbBusy', 'REV_6306 test');
    };
    await t.service.start('usb', 250);
    assert.match(t.service.snapshot().error!, /gs_usb/);

    let give = (_x: string) => {};
    t.source.answer = () => new Promise((resolve) => (give = resolve));
    const first = t.service.start('usb', 250);
    assert.equal(t.service.snapshot().error, null);
    await t.service.start('usb', 250);
    assert.equal(t.calls.filter((x) => x === 'start').length, 3);
    await t.service.stop();
    assert.equal(t.service.snapshot().phase, 'idle');
    give('too late');
    await first;
    assert.equal(t.service.snapshot().phase, 'idle');
    assert.equal(t.store.info.size, 0);
});

test('stopping while the recording is made leaves nothing', async () => {
    const t = setup();
    const { create } = t.store;
    let stopped: Promise<void>;
    t.store.create = async function (info) {
        const id = await create.call(this, info);
        stopped = t.service.stop();

        return id;
    };
    await t.service.start('usb', 250);
    await stopped!;
    assert.equal(t.service.snapshot().phase, 'idle');
    assert.equal(t.store.info.size, 0);
});

test('the source can end the recording, also at once', async () => {
    const t = setup();
    await t.service.start('usb', 250);
    t.send(frame(1));
    t.source.sink.failed(new Problem('usbLost', 'REV_6303 test'));
    await until('it ended', () => t.service.snapshot().phase === 'idle');
    assert.match(t.service.snapshot().error!, /was lost/);
    assert.equal(t.store.info.get(1)!.frames, 1);
    assert.notEqual(t.store.info.get(1)!.ended, null);

    const started = t.service.start('usb', 250);
    t.source.sink.failed(new Problem('usbLost', 'REV_6303 test'));
    await started;
    assert.equal(t.service.snapshot().phase, 'idle');
    assert.match(t.service.snapshot().error!, /was lost/);

    // What came first is the reason.
    await t.service.start('usb', 250);
    t.source.sink.failed(new Problem('usbLost', 'REV_6303 test'));
    t.source.sink.failed(new Problem('storageFull', 'REV_6401 test'));
    await until('it ended', () => t.service.snapshot().phase === 'idle');
    assert.match(t.service.snapshot().error!, /was lost/);
});

const notes = (service: InstanceType<typeof RecordingService>) =>
    service
        .snapshot()
        .marks.map(({ text, undone }) => `${undone ? '-' : ''}${text}`);

test('marks get the lines of the script, in English because files are', async () => {
    const i18n = di(I18nService);
    await i18n.choose('tr');

    try {
        const t = setup();
        t.service.chooseScript('brakes');
        await t.service.markNext();
        assert.equal(t.service.snapshot().script.next, 0);
        await t.service.start('usb', 250);
        await t.service.markNext();
        await t.service.markNext();
        // A wrong press: the line comes again.
        await t.service.scriptBack();
        assert.equal(t.service.snapshot().script.next, 1);
        await t.service.markNext();
        t.service.scriptSkip();
        await t.service.markNext();
        // The script is over, and marks only have numbers.
        t.service.scriptSkip();
        await t.service.markNext();
        const all = [
            'Press the front brake',
            '-Release the front brake',
            'Release the front brake',
            'Release the rear brake',
            '',
        ];
        assert.deepEqual(notes(t.service), all);
        // That mark wasn't for a line.
        await t.service.scriptBack();
        assert.equal(t.service.snapshot().script.next, 4);
        assert.deepEqual(notes(t.service), all);
        await t.service.stop();
        assert.match(await t.store.text(1), /mark-undone 2 Release the front/);

        // The next recording starts at the first line.
        await t.service.start('usb', 250);
        const { id, marks, next } = t.service.snapshot().script;
        assert.deepEqual([id, marks, next], ['brakes', [], 0]);
    } finally {
        await i18n.choose(null);
    }
});

test('a line that was skipped comes back without a mark', async () => {
    const t = setup();
    t.service.chooseScript('brakes');
    await t.service.start('usb', 250);
    await t.service.markNext();
    t.service.scriptSkip();
    await t.service.scriptBack();
    assert.equal(t.service.snapshot().script.next, 1);
    assert.deepEqual(notes(t.service), ['Press the front brake']);
    await t.service.scriptBack();
    await t.service.scriptBack();
    assert.equal(t.service.snapshot().script.next, 0);
    assert.deepEqual(notes(t.service), ['-Press the front brake']);
});

test('the user can write a script, also while it runs', async () => {
    const t = setup();
    t.service.chooseScript('own');
    t.service.setOwnScript(' One \r\n\n Two\n');
    await t.service.start('usb', 250);
    await t.service.markNext();
    await t.service.markNext();
    await t.service.markNext();
    // It goes on with what is new.
    t.service.setOwnScript('One\nTwo\nThree');
    await t.service.markNext();
    await t.service.scriptBack();
    assert.equal(t.service.snapshot().script.next, 2);
    assert.deepEqual(notes(t.service), ['One', 'Two', '', '-Three']);
    // Without lines, there is nothing to go back to.
    await t.service.markNext();
    t.service.setOwnScript('');
    await t.service.scriptBack();
    assert.deepEqual(notes(t.service).at(-1), 'Three');
    // Again from the start
    t.service.setOwnScript('One');
    t.service.chooseScript('own');
    await t.service.markNext();
    assert.equal(notes(t.service).at(-1), 'One');
    await t.service.stop();

    // It is still there after the page was loaded again.
    assert.deepEqual(setup().service.snapshot().script.lines, [
        { text: 'One' },
    ]);
    t.service.chooseScript('none');
    assert.deepEqual(setup().service.snapshot().script.lines, []);
});

test('asks once for each speed, also after the page was loaded again', async () => {
    const start = async (bitRate: number, answer: 'continue' | 'none') => {
        const t = setup();
        t.source.answer = async () => {
            await t.source.agree(bitRate);

            return 'Test';
        };
        const started = t.service.start('usbSerial', bitRate);
        await tick();
        const { question } = t.service.snapshot();

        if (answer === 'continue') {
            t.service.agree(bitRate);
        }

        await started;
        assert.equal(t.service.snapshot().info!.confirmsFrames, true);
        assert.equal(t.service.snapshot().question, null);

        return question;
    };
    assert.deepEqual(await start(250, 'continue'), { bitRate: 250 });
    assert.equal(await start(250, 'none'), null);
    // The danger is another one.
    assert.deepEqual(await start(500, 'continue'), { bitRate: 500 });
    assert.equal(await start(250, 'none'), null);
});

test('the choices of the user are still there after the page was loaded again', () => {
    const stored = new Map<string, string>();
    const { getItem, setItem } = localStorage;
    localStorage.getItem = (key) => stored.get(key) ?? null;
    localStorage.setItem = (key, value) => void stored.set(key, value);

    try {
        const first = new PreferenceService();
        first.agreeBitRate(250);
        first.setGps(true);
        first.setCaptureGps(true);
        first.setCaptureScript('own');
        first.setCaptureOwnScript('One\nTwo');
        const again = new PreferenceService();
        // Another speed is another danger.
        assert.deepEqual(
            [125, 250, 500, 1000].map((x) => again.hasAgreedBitRate(x)),
            [false, true, false, false]
        );
        assert.equal(again.captureGps(), true);
        assert.equal(again.captureScript(), 'own');
        assert.equal(again.captureOwnScript(), 'One\nTwo');
        // Off for the whole app, and then on for something else
        again.setGps(false);
        again.setGps(true);
        assert.equal(new PreferenceService().captureGps(), false);
    } finally {
        Object.assign(localStorage, { getItem, setItem });
    }
});

test('a mark has the time of the press, not of storing it', async () => {
    const t = setup();
    await t.service.start('usb', 250);
    const time = steadyNow() - 700;
    await t.service.markNext(time);
    assert.equal(t.service.snapshot().marks[0].time, time);
    await t.service.stop();
});

test('the size and the buttons also fit recordings from before live data', async () => {
    const t = setup();
    await t.service.start('usb', 250);
    await t.service.stop();
    const { live, positions, ...old } = t.store.info.get(1)!;
    const size = (info: RecordingInfo) => recordingBytes(info);
    assert.ok(Number.isFinite(size(old)));
    assert.equal(size({ ...old, live: 10, positions: 10 }), size(old) + 8000);
    const shown = showRecording(old, false, text);
    assert.doesNotMatch(shown.details, /NaN/);
    // If the page is wrong about it, the file has none.
    assert.deepEqual(shown.saves, [
        { label: 'capture.save', withPositions: false },
    ]);
    assert.match(
        showRecording({ ...old, exportedPart: true }, false, text)
            .deleteDetails,
        /only saved it without positions/
    );
});

const LIVE: LiveData = {
    controllerTemp: 40,
    faults: 0,
    first: 80.1,
    flags: 0,
    gear: 2,
    kind: ShowKind.BATTERY,
    motorTemp: 50,
    rpm: 1200,
    second: 12.3,
    status: 3,
};

test('a stored recording from before the battery level can be saved', () => {
    const sample = toSample(LIVE, 0, 1);
    const line = () => {
        const event = {
            kind: 'live',
            n: 1,
            sample,
            text: '',
            time: 0,
        } as const;

        return new RecordingWriter([], [event]).end();
    };
    assert.ok(!line().includes('batteryLevel'));
    sample.batteryLevel = 66;
    assert.match(line(), / faults=0 batteryLevel=66\n/);
    // As older versions stored it
    delete sample.batteryLevel;
    assert.match(line(), / faults=0\n/);
});

test('axis values are plain numbers in a recording, also in an older one', () => {
    const line = (changes: Partial<Sample>) => {
        const sample = { ...toSample(LIVE, 0, 1), ...changes };
        const event = {
            kind: 'live',
            n: 1,
            sample,
            text: '',
            time: 0,
        } as const;

        return new RecordingWriter([], [event]).end();
    };
    const expected = / qCurrentRaw=500 dCurrentRaw=-3 rpm=/;
    assert.match(line({ dCurrentRaw: -3, qCurrentRaw: 500 }), expected);
    // Older versions stored a tenth, and not the other ones.
    const old = { dCurrent: -0.3, qCurrent: 50 };
    const none = { dCurrentRaw: undefined, qCurrentRaw: undefined };
    assert.match(line({ ...old, ...none } as Partial<Sample>), expected);
});

test('live data and positions are in the recording, with its clock', async () => {
    const gps = di(GpsService);
    const preferences = di(PreferenceService);
    const fixes = (gps as any)._fixes as Subject<Fix>;
    const users = (gps as any)._users as Set<string>;
    const fix = (): Fix => ({
        accuracy: 4.5,
        altitude: 112.3,
        altitudeAccuracy: 3,
        derived: false,
        latitude: 50.1234567,
        longitude: -8.7654321,
        speed: 11.25,
        time: steadyNow(),
    });
    const t = setup();
    // Of the last visit. Nothing before it starts.
    t.service.setGps(true);
    assert.equal(users.has('recording'), false);
    fixes.next(fix());
    t.live.next(LIVE);
    await t.service.start('usb', 250);
    assert.equal(users.has('recording'), true);
    t.send(frame(1));
    await wait(3);
    t.live.next(LIVE);
    fixes.next(fix());
    await wait(3);
    await t.service.markNext();
    t.send(frame(2));
    // The speedometer uses it too, but this recording doesn't any more.
    t.service.setGps(false);
    assert.equal(users.has('recording'), false);
    fixes.next(fix());
    // Off for the whole app
    t.service.setGps(true);
    gps.setEnabled(false);
    fixes.next(fix());
    t.service.setGps(true);
    fixes.next(fix());
    await t.service.stop();
    assert.equal(users.has('recording'), false);
    // Also while it is stopping
    fixes.next(fix());
    const info = t.store.info.get(1)!;
    assert.deepEqual([info.live, info.positions], [1, 2]);

    const lines = (await t.store.text(1)).split('\n');
    assert.ok(lines.includes('# live data: 1'));
    assert.ok(lines.includes('# gps: 2'));
    const kinds = lines.flatMap(
        (x) => /^# \([\d.]+\) (live|gps) /.exec(x)?.[1] ?? []
    );
    assert.deepEqual(kinds, ['live', 'gps', 'gps']);
    const line = (kind: string) => lines.find((x) => x.includes(`) ${kind} `))!;
    assert.match(
        line('live'),
        /^# \(\d+\.\d{6}\) live connection=1 voltage=80.1 current=12.3 rpm=1200 controllerTemp=40 motorTemp=50 gear=2 flags=0 status=3 faults=0$/
    );
    assert.match(
        line('gps'),
        /gps latitude=50.1234567 longitude=-8.7654321 elevation=112.3 elevationAccuracy=3 accuracy=4.5 speed=11.25$/
    );
    // Programs that read the log of candump see the same as before.
    const frames = lines.filter((x) => x && !x.startsWith('#'));
    assert.equal(frames.length, 2);
    frames.forEach((x) => assert.match(x, /^\(\d+\.\d{6}\) can0 \w+#\w*$/));

    // Nothing that shows where it was
    const shared = await t.store.text(1, false);
    assert.doesNotMatch(shared, /itude|elevation=|50\.1234|8\.7654|112\.3/);
    assert.match(
        shared,
        /\n# gps: 2, positions and elevations were left out\n/
    );
    assert.match(shared, /gps accuracy=4.5 speed=11.25\n/);

    // Saving that isn't enough before it is deleted.
    await t.service.markExported(1, false);
    const stored = () => t.service.listSnapshot().all![0];
    assert.deepEqual(
        [stored().exported, stored().exportedPart],
        [undefined, true]
    );
    // The file doesn't have a mark that was changed later.
    await t.service.open(1);
    const { marks } = t.service.snapshot();
    assert.equal(marks.length, 1);
    await t.service.setNote(1, 'Later');
    assert.deepEqual(
        [stored().exported, stored().exportedPart],
        [false, false]
    );
    await t.service.markExported(1, false);
    assert.deepEqual([stored().exported, stored().exportedPart], [false, true]);
    await t.service.markExported(1);
    assert.deepEqual([stored().exported, stored().exportedPart], [true, false]);
    await t.service.markExported(1, false);
    assert.deepEqual([stored().exported, stored().exportedPart], [true, false]);
    t.service.setGps(false);
    gps.setEnabled(false);
    assert.equal(preferences.captureGps(), false);
});

test('a ride brings its positions into the recording', async () => {
    const fixes = (di(GpsService) as any)._fixes as Subject<Fix>;
    const rides = (di(RideService) as any)._state as BehaviorSubject<any>;
    const before = rides.getValue();
    const fix = {
        accuracy: 5,
        altitude: null,
        altitudeAccuracy: null,
        derived: false,
        latitude: 50,
        longitude: 8,
        speed: null,
    };
    const t = setup();
    assert.equal(t.service.wantsGps(), false);
    await t.service.start('usb', 250);
    // Only the speedometer uses the GPS.
    fixes.next({ ...fix, time: steadyNow() });
    rides.next({ ...before, phase: 'recording' });
    fixes.next({ ...fix, time: steadyNow() });
    rides.next(before);
    fixes.next({ ...fix, time: steadyNow() });
    await t.service.stop();
    assert.equal(t.store.info.get(1)!.positions, 1);
    assert.match(
        await t.store.text(1),
        / gps latitude=50 longitude=8 accuracy=5\n/
    );
});

test('turning the GPS off is for recordings too, until the user wants it again', () => {
    const gps = di(GpsService);
    const preferences = di(PreferenceService);
    const { service } = setup();
    service.setGps(true);
    assert.equal(service.wantsGps(), true);
    gps.setEnabled(false);
    // The speedometer
    gps.setEnabled(true);
    assert.equal(service.wantsGps(), false);
    // It was on before, so it stays on.
    service.setGps(true);
    service.setGps(false);
    assert.equal(preferences.gps(), true);
    // Another tab turned it off.
    service.setGps(true);
    const { getItem } = localStorage;

    for (const stored of ['[1,false]', '[1,true]']) {
        localStorage.getItem = (key) => (key === 'gps' ? stored : null);
        preferences.readGps();
    }

    localStorage.getItem = getItem;
    assert.equal(preferences.gps(), true);
    assert.equal(service.wantsGps(), false);
    // It was only on for recordings.
    gps.setEnabled(false);
    service.setGps(true);
    service.setGps(false);
    assert.equal(preferences.gps(), false);
});

test('without the GPS, a recording is like before', async () => {
    const t = setup();
    assert.equal(t.service.wantsGps(), false);
    await t.service.start('usb', 250);
    t.send(frame(1));
    await t.service.stop();
    assert.doesNotMatch(await t.store.text(1), /gps|live/);
    // One of an older version doesn't have the numbers.
    const { live: _live, positions: _positions, ...old } = t.store.info.get(1)!;
    assert.equal(headerText(old, 0), headerText(t.store.info.get(1)!, 0));
});

test('the browser asks for the location again when the recording starts', async () => {
    const watched: ((x: unknown) => void)[] = [];
    let refuse = (_x: unknown) => {};
    const { geolocation, permissions } = navigator;
    const define = (name: string, value: unknown) =>
        Object.defineProperty(navigator, name, { configurable: true, value });
    define('permissions', { query: async () => ({ state: 'prompt' }) });
    define('geolocation', {
        clearWatch: () => {},
        watchPosition: (done: () => void, failed: typeof refuse) => {
            refuse = failed;

            return watched.push(done);
        },
    });
    const gps = di(GpsService);
    const preferences = di(PreferenceService);
    const t = setup();

    try {
        // From the last visit
        preferences.setCaptureGps(true);
        preferences.setGps(true);
        gps.use('page');
        await until('it is known', () => gps.snapshot().signal === 'off');
        assert.equal(watched.length, 0);
        await t.service.start('usb', 250);
        await until('the browser asks', () => watched.length === 1);
        // The recording goes on without it.
        refuse({ code: 1 });
        assert.equal(gps.snapshot().signal, 'denied');
        t.send(frame(1));
        await wait(10);
        assert.equal(t.service.snapshot().phase, 'recording');
        assert.equal(watched.length, 1);
        await t.service.stop();
        assert.equal(t.store.info.get(1)!.frames, 1);
    } finally {
        gps.release('page');
        t.service.setGps(false);
        gps.setEnabled(false);
        define('permissions', permissions);
        define('geolocation', geolocation);
    }
});

test('keeps the screen on while recording', async () => {
    const users: string[] = [];
    const lock = di(WakeLockService);
    lock.request = (user) => void users.push(`on ${user}`);
    lock.release = (user) => void users.push(`off ${user}`);
    const t = setup();
    await t.service.start('usb', 250);
    assert.deepEqual(users, ['on recording']);
    await t.service.stop();
    assert.deepEqual(users, ['on recording', 'off recording']);
});

test('the user knows when the last part could not be stored', async () => {
    const t = setup();
    t.service.timing.store = 1e9;
    await t.service.start('usb', 250);
    t.send(frame(1));
    t.service.mark('first');
    await until('stored', () => t.store.frames(1).length === 1);
    t.source.finish = async () => {
        t.send(frame(2), frame(3));
        t.store.fails = new Problem('storageFull', 'REV_6401 test');
    };
    await t.service.stop();
    const { error, failed, info, phase, result } = t.service.snapshot();
    assert.match(error!, /device is full/);
    assert.deepEqual(
        [failed, phase, result, info!.frames, info!.unfinished],
        ['recording', 'idle', 'short', 1, true]
    );
    assert.equal(t.store.info.get(1)!.ended, null);
    t.service.clearError();
    // The page still shows what there is.
    assert.deepEqual(
        [t.service.snapshot().failed, t.service.snapshot().result],
        [null, 'short']
    );
});

test('a file that ended because storage failed says so', async () => {
    const t = setup();
    t.service.timing.store = 1e9;
    await t.service.start('usb', 250);
    await until('stored', () => !!t.store.saved.get(1)?.size);
    const { append } = t.store;
    // A large part doesn't fit, but a small one does.
    t.store.append = async () => {
        throw new Problem('storageFull', 'REV_6401 test');
    };
    t.service.mark('last');
    await until('it ended', () => t.service.snapshot().phase === 'idle');
    t.store.append = append;
    assert.equal(t.service.snapshot().info!.unfinished, true);
    const text = await t.store.text(1);
    assert.match(text, /\n# ended: .*, cut off\n/);
    assert.match(text, /mark 1 last\n/);
    assert.match(text, /source the recording ended because of a problem\n$/);
    assert.deepEqual(t.calls, ['start', 'stop']);
});

test('nothing hangs when the source or the storage does', async () => {
    const t = setup();
    await t.service.start('usb', 250);
    t.send(frame(1));
    t.source.finish = () => new Promise(() => {});
    t.service.timing.stop = 50;
    await t.service.stop();
    assert.equal(t.service.snapshot().result, 'stored');
    assert.equal(t.store.info.get(1)!.lostUnknown, 1);
    assert.match((await t.events()).join(), /lost an unknown number of frames/);

    const second = setup();
    Object.assign(second.service.timing, { quiet: 50, write: 30 });
    await second.service.start('usb', 250);
    await until('stored', () => !!second.store.saved.get(1)?.size);
    let release = () => {};
    second.store.hold_ = new Promise((resolve) => (release = resolve));
    second.send(frame(1));
    await second.service.stop();
    assert.match(second.service.snapshot().error!, /could not store/);
    release();
    // The slow part came after all.
    await until('stored', () => !!second.store.info.get(1)!.unfinished);
    assert.equal(second.store.info.get(1)!.frames, 1);
    assert.equal(second.store.frames(1).length, 1);
});

test('everything is recorded until the source has stopped', async () => {
    const t = setup();
    await t.service.start('usb', 250);
    let release = () => {};
    t.source.finish = () =>
        new Promise<undefined>(
            (resolve) => (release = () => resolve(undefined))
        );
    const stopped = t.service.stop();
    assert.equal(t.service.snapshot().phase, 'stopping');
    di(ReportService).data('RX', 'aa');
    t.send(frame(1));
    setVisible(false);
    setVisible(true);
    // It reports something at the last moment.
    t.source.sink.failed(new Problem('usbLost', 'REV_6303 test'));
    release();
    await stopped;
    t.send(frame(2));
    assert.deepEqual((await t.events()).slice(2), [
        'received aa',
        'background',
        'foreground',
        'source the recording ended because of a problem',
    ]);
    assert.equal(t.store.frames(1).length, 1);
    assert.match(t.service.snapshot().error!, /was lost/);
});

test('a recording that failed to start is not one that ended', async () => {
    const t = setup();
    t.source.answer = async () => {
        throw new Problem('usbBusy', 'REV_6306 test');
    };
    await t.service.start('usb', 250);
    const { failed, result } = t.service.snapshot();
    assert.deepEqual([failed, result], ['start', null]);
});

test('only one tab uses the Bluetooth adapter', async () => {
    const t = setup();
    const other = setup(t.store);
    await t.service.start('bluetooth', 250);
    await other.service.start('bluetooth', 250);
    assert.match(other.service.snapshot().error!, /Another tab/);
    assert.equal(other.calls.includes('start'), false);
    await t.service.stop();
    await other.service.start('bluetooth', 250);
    assert.equal(other.service.snapshot().phase, 'recording');
    await other.service.stop();

    // Cancelled while it waits
    await t.service.start('bluetooth', 250);
    const started = other.service.start('bluetooth', 250);
    await other.service.stop();
    await started;
    assert.equal(other.service.snapshot().error, null);
});

test('keep and delete look at what is stored now', async () => {
    const t = setup();
    const other = setup(t.store);
    await t.service.start('usb', 250);
    t.send(frame(1));
    await until('stored', () => t.store.frames(1).length === 1);
    // It looked in the moment before the recording was held.
    t.store.held = async () => [];
    await other.service.refresh();
    assert.equal(other.service.listSnapshot().unfinished.length, 1);
    delete (t.store as any).held;
    await other.service.keep(1);
    assert.equal(t.store.info.get(1)!.ended, null);
    await t.service.stop();
    const { ended } = t.store.info.get(1)!;
    await other.service.keep(1);
    assert.deepEqual(
        [t.store.info.get(1)!.ended, t.store.info.get(1)!.frames],
        [ended, 1]
    );
    assert.equal(t.store.info.get(1)!.unfinished, undefined);
    assert.equal(t.store.info.get(1)!.segments.length, 1);

    // A note doesn't bring back what another tab deleted.
    await other.service.remove(1);
    t.service.clearError();
    assert.equal(t.service.snapshot().info!.id, 1);
    await t.service.setNote(1, 'x');
    await t.service.markExported(1);
    assert.equal(t.store.info.size, 0);
    assert.deepEqual(
        [t.service.snapshot().info, t.service.snapshot().result],
        [null, null]
    );
});

test('knows which recordings were saved as files', async () => {
    const t = setup();
    await t.service.start('usb', 250);
    await t.service.stop();
    const exported = () => t.service.listSnapshot().all![0].exported;
    assert.equal(exported(), undefined);
    await t.service.markExported(1);
    assert.equal(exported(), true);

    // The file doesn't have what is changed later.
    await t.service.start('usb', 250);
    t.service.mark();
    await t.service.stop();
    await t.service.setNote(1, 'x');
    assert.equal(exported(), undefined);
    await t.service.markExported(2);
    await t.service.setNote(1, 'y');
    assert.equal(exported(), false);
});

test('a broken adapter can not fill the storage', async () => {
    const t = setup();
    t.service.timing.store = 1e9;
    await t.service.start('usb', 250);

    for (let i = 0; i < 1000; i += 1) {
        t.source.sink.damaged();
        t.source.sink.lost(2, null);
        t.source.sink.lost(null, null);
    }

    // Two parts are stored after it, but only one has the sum.
    t.service.mark();
    t.service.mark();
    await t.service.stop();
    const { damaged, lost, lostUnknown } = t.store.info.get(1)!;
    assert.deepEqual([damaged, lost, lostUnknown], [1000, 2000, 1000]);
    const events = await t.events();
    assert.ok(events.length < 30, `${events.length}`);
    assert.ok(events.includes('damaged 1000 messages'));
    assert.deepEqual(
        events.filter((x) => /several places/.test(x)),
        ['lost 1980 frames, maybe more, in several places before this']
    );

    // Its clock starts over all the time.
    await t.service.start('usb', 250);

    for (let i = 0; i < 1100; i += 1) {
        t.source.sink.restarted(true);
        t.source.sink.clock(i, Date.now() * 1000);
    }

    await until('it ended', () => t.service.snapshot().phase === 'idle');
    assert.match(t.service.snapshot().error!, /adapter software/);
});

test('marks, clocks and warnings begin again with each recording', async () => {
    const t = setup();
    await t.service.start('usb', 250);
    t.service.mark();
    t.service.mark();
    const time = stopClocks();

    try {
        time.pass(5000);
        t.source.sink.busErrors(1);
        (t.service as any)._tick();
        assert.equal(t.service.snapshot().busErrors, true);
        // An old error doesn't mean that the speed is wrong.
        time.pass(3000);
        (t.service as any)._tick();
        const { busErrors, quiet } = t.service.snapshot();
        assert.deepEqual([busErrors, quiet], [false, true]);
        t.source.sink.busErrors(1);
    } finally {
        time.restore();
    }

    await t.service.stop();
    await t.service.start('usb', 250);
    assert.equal((t.service as any)._lastBusError, -Infinity);
    t.service.mark();
    assert.equal(t.service.snapshot().marks[0].mark, 1);
    const now = Date.now() * 1000;
    t.source.sink.frames([{ ...frame(1), time: 5e9 }], now);
    t.source.sink.restarted(true);
    t.source.sink.lost(3, 500);
    t.source.sink.frames([{ ...frame(2), time: 1000 }], now + 1e6);
    await t.service.stop();
    // The loss belongs to the second clock.
    assert.match(
        await t.store.text(2),
        /001#\n(#.*\n)*# \([\d.]+\) lost 3 frames\n(#.*\n)*.* 002#/
    );
    const lost = (await t.store.events(2)).find((x) => x.kind === 'lost')!;
    assert.deepEqual(lost.device, { segment: 1, time: 500 });
});

test('stores in parts, not each packet, and when the page is closed', async () => {
    const t = setup();
    t.service.timing.store = 100;
    await t.service.start('usb', 250);
    await until('stored', () => t.store.writes > 0);
    await wait(120);
    const { writes } = t.store;
    const start = performance.now();

    for (let i = 0; i < 50; i += 1) {
        t.send(frame(i));
    }

    await wait(5);
    const count = t.store.writes - writes;
    // On a slow computer, more time passes, or some were waiting.
    const waiting = (t.service as any).timing.maxWaiting;
    assert.ok(
        count <= (performance.now() - start) / 100 + 2 && count < waiting,
        `${count}`
    );
});

test('closing the page stores everything', async () => {
    const closing: (() => void)[] = [];
    const { addEventListener } = globalThis;
    (globalThis as any).addEventListener = (type: string, x: () => void) =>
        type === 'pagehide' && closing.push(x);
    const t = setup();
    globalThis.addEventListener = addEventListener;
    t.service.timing.store = 1e9;
    await t.service.start('usb', 250);
    t.service.mark();
    await until('stored', () => t.store.saved.get(1)?.size === 3);
    t.send(frame(1));
    const { writes } = t.store;
    const end = t.service.onClosing(() => t.service.setNote(1, 'half'));
    // Only the first part gets through.
    const { append } = t.store;
    t.store.append = async (part) => {
        t.store.append = () => new Promise(() => {});
        await append.call(t.store, part);
    };
    t.service.timing.stop = t.service.timing.write = 20;
    closing.forEach((x) => x());
    await until('stored', () => t.store.writes > writes);
    assert.equal(t.store.frames(1).length, 1);
    assert.match((await t.events()).join(), /half/);
    end();
    t.service.mark('other');
    closing.forEach((x) => x());
    assert.equal(t.service.snapshot().marks[0].text, 'half');
});

test('the phone vibrates for a mark, and only for one', async () => {
    const times: number[] = [];
    (navigator as any).vibrate = (x: number) => times.push(x);

    try {
        const t = setup();
        t.service.mark();
        await t.service.start('usb', 250);
        assert.deepEqual(times, []);
        await t.service.mark();
        assert.deepEqual(times, [50]);
        t.store.fails = new Error('full');
        await t.service.mark();
        assert.deepEqual(times, [50]);
    } finally {
        delete (navigator as any).vibrate;
    }
});

test('a mark is confirmed when it is stored, and not before', async () => {
    const t = setup();
    t.service.timing.store = 1e9;
    await t.service.start('usb', 250);
    const lastSet = () => {
        const { lastSet } = t.service.snapshot();

        return lastSet && lastSet.mark;
    };
    let release = () => {};
    t.store.hold_ = new Promise((resolve) => (release = resolve));
    const first = t.service.mark();
    const second = t.service.mark();
    await wait(20);
    assert.equal(lastSet(), null);
    release();
    await first;
    assert.equal(lastSet(), 1);
    await second;
    assert.equal(lastSet(), 2);

    t.store.fails = new Error('full');
    await t.service.mark();
    assert.equal(lastSet(), 2);
    await until('it ended', () => t.service.snapshot().phase === 'idle');

    // The next recording starts without one.
    t.store.fails = null;
    await t.service.start('usb', 250);
    assert.equal(lastSet(), null);
});

test('a mark that is stored too late is not confirmed in the next recording', async () => {
    const t = setup();
    Object.assign(t.service.timing, { quiet: 20, store: 1e9, write: 20 });
    await t.service.start('usb', 250);
    await until('the start is stored', () => t.store.writes > 0);
    let release = () => {};
    t.store.hold_ = new Promise((resolve) => (release = resolve));
    const late = t.service.mark();
    await t.service.stop();
    await until('it ended', () => t.service.snapshot().phase === 'idle');
    t.store.hold_ = null;
    await t.service.start('usb', 250);
    assert.equal(t.service.snapshot().phase, 'recording');
    release();
    await late;
    assert.equal(t.service.snapshot().lastSet, null);
});

test('a small change of the clock counts as well', async () => {
    const t = setup();
    await t.service.start('usb', 250);
    t.send(frame(1));
    const { now } = Date;

    try {
        Date.now = () => now() + 500;
        t.send(frame(2));
    } finally {
        Date.now = now;
    }

    await t.service.stop();
    assert.deepEqual(
        t.store.frames(1).map((x) => x.segment),
        [0, 1]
    );
});

test('looks often, but stores only now and then', async () => {
    const t = setup();
    Object.assign(t.service.timing, { store: 25, tick: 1 });
    await t.service.start('usb', 250);
    const start = performance.now();
    await wait(150);
    await until('stored', () => t.store.writes > 1);
    const { writes } = t.store;
    assert.ok(writes <= (performance.now() - start) / 25 + 2);
});

test('a note that is written while it stops is stored', async () => {
    const t = setup();
    t.service.timing.store = 1e9;
    await t.service.start('usb', 250);
    t.service.mark();
    await until('stored', () => t.store.saved.get(1)?.size === 3);
    let release = () => {};
    t.store.hold_ = new Promise((resolve) => (release = resolve));
    const { append } = t.store;
    let count = 0;
    t.store.append = async (part) => {
        count += 1;
        await (count > 1 && wait(40));
        await append.call(t.store, part);
    };
    const stopped = t.service.stop();
    await wait(5);
    // What comes now is after the end.
    t.send(frame(1));
    await t.service.setNote(1, 'late');
    release();
    await stopped;
    assert.match((await t.events()).join(), /late/);
    assert.equal(t.service.snapshot().info!.frames, 0);
});

test('the one that just ended is not used any more', async () => {
    const t = setup();
    await t.service.start('usb', 250);
    // The browser takes a moment to give the lock back.
    t.store.held = async () => [1];
    await t.service.stop();
    const { held, all } = t.service.listSnapshot();
    assert.deepEqual([held, all!.length], [[], 1]);
    await t.service.remove(1);
    assert.equal(t.store.info.size, 0);
});

test('nothing of a failed recording gets into the next one', async () => {
    const t = setup();
    t.service.timing.store = 1e9;
    await t.service.start('usb', 250);
    await until('stored', () => t.store.writes > 0);
    t.source.sink.damaged();
    t.source.sink.lost(5, null);
    // It is broken before these are written down.
    (t.service as any)._broken = true;
    await t.service.stop();
    (t.service as any)._damaged = 3;
    await t.service.start('usb', 250);
    await t.service.stop();
    assert.equal((await t.store.text(2)).includes('damaged 3'), false);
});

// Reads a file like somebody who only has /docs/en/files/recordings/. Gives each frame
// with its time on the adapter's clock, in seconds.
const readFile = (file: string) => {
    const clocks = new Map<number, { add: number; times: number }>();
    const frames: { clock: number; device: number; id: string }[] = [];
    let clock = 1;
    let host = 0;

    for (const line of file.split('\n').slice(0, -1)) {
        const isFrame = /^\((\d+\.\d{6})\) can0 (\w+)#/.exec(line);
        const isEvent = /^# \((\d+\.\d{6})\) (\S+) ?(.*)$/.exec(line);
        const isClock =
            /^# clock (\d+): time = adapter \* ([\d.]+) \+ ([\d.]+), /.exec(
                line
            );

        if (isFrame) {
            const { add, times } = clocks.get(clock)!;
            host = +isFrame[1];
            frames.push({
                clock,
                device: (host - add) / times,
                id: isFrame[2],
            });
        } else if (isEvent?.[2] === 'clock') {
            clock = parseInt(isEvent[3], 10);
        } else if (isClock) {
            clocks.set(+isClock[1], { add: +isClock[3], times: +isClock[2] });
        } else {
            assert.ok(isEvent || /^# [\w -]+: |^# Revvia CAN/.test(line), line);
        }
    }

    return frames;
};

test('the description is enough to know the clock of each frame', async () => {
    const t = setup();
    const time = stopClocks();
    const expected: { clock: number; device: number; id: string }[] = [];
    let id = 0x100;
    const send = (clock: number, ...times: number[]) => {
        const frames = times.map((x) => ({
            ...frame((id += 1)),
            time: x * 1e6,
        }));
        t.source.sink.frames(frames, steadyNow() * 1000);
        frames.forEach((x) =>
            expected.push({
                clock,
                device: x.time / 1e6,
                id: x.id.toString(16).toUpperCase(),
            })
        );
    };

    try {
        await t.service.start('bluetooth', 250);
        send(1, 100, 100.1);
        time.pass(1000);
        send(1, 101);
        // It started again a while ago, and has everything since then.
        t.source.sink.interrupted();
        t.service.mark('while it is away');
        time.pass(9000);
        t.source.sink.restarted(true);
        t.source.sink.clock(8e6, steadyNow() * 1000);
        t.source.sink.lost(3, 0.5e6);
        t.source.sink.resumed();
        time.pass(100);
        // The part with the event is stored already.
        await until('it is stored', () =>
            [...t.store.saved.get(1)!.values()].some(
                (x) => x.kind === 'resumed'
            )
        );
        send(2, 0.5, 0.6);
        send(2, 3);
        send(2, 8.1);
        // A clock without frames, and two restarts without anything between them
        t.source.sink.restarted(true);
        t.source.sink.clock(1e6, steadyNow() * 1000);
        time.pass(5000);
        t.source.sink.restarted(true);
        t.source.sink.restarted(false);
        send(4, 0.2, 4);
        // The clock of the phone was set. The packet that shows it has the first
        // frames of the next clock.
        time.pass(60000, false);
        send(5, 4.1, 4.2, 4.3);
        // The last one has no frames at all.
        time.pass(1000);
        t.source.sink.restarted(true);
    } finally {
        time.restore();
    }

    await t.service.stop();
    const file = await t.store.text(1);
    const frames = readFile(file);
    assert.deepEqual(
        frames.map((x) => [x.id, x.clock]),
        expected.map((x) => [x.id, x.clock])
    );
    frames.forEach((x, i) =>
        assert.ok(Math.abs(x.device - expected[i].device) < 1e-5, file)
    );
    // The event has the time of the first frame after it.
    const pairs = [
        ...file.matchAll(/# \(([\d.]+)\) clock .*\n\(([\d.]+)\) can0/g),
    ];
    assert.deepEqual(
        pairs.map((x) => x[1]),
        pairs.map((x) => x[2])
    );
    assert.equal(pairs.length, 3);
    assert.match(file, /clock 4 the adapter started again, or the clock of/);
});

test('a ride gets everything that the adapter hears', async () => {
    const t = setup();
    const { can } = di(RideService);
    const added: unknown[] = [];
    can.add = (_source, frames) => added.push(...frames.map((x) => x.id));
    can.lose = (count) => added.push(`lost ${count}`);
    can.restart = () => added.push('restarted');
    await t.service.start('usb', 250);
    // It can be another adapter than the last time.
    assert.equal(added[0], 'restarted');
    added.length = 0;
    const sink = (t.service as any)._sink((t.service as any)._attempt);
    const received = steadyNow() * 1000;
    sink.frames([frame(1), frame(2)], received);
    sink.lost(3, null);
    sink.lost(null, null);
    sink.restarted(true);
    sink.frames([frame(4)], received);
    assert.deepEqual(added, [1, 2, 'lost 3', 'lost 1', 'restarted', 4]);
    await t.service.stop();

    for (const name of ['add', 'lose', 'restart'] as const) {
        delete (can as any)[name];
    }
});
