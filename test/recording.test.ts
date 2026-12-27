import 'fake-indexeddb/auto';
import assert from 'node:assert/strict';
import { IDBFactory } from 'fake-indexeddb';
import { afterEach, test } from 'node:test';
import { BehaviorSubject } from 'rxjs';
import { CanFrame, FRAME_BYTES, readFrame } from '../src/recording/frames';
import { di } from 'fudgel';
import { frame } from './recording-devices';
import { headerText, RecordingWriter } from '../src/recording/recording-text';
import {
    isMark,
    RecordingEvent,
    RecordingInfo,
} from '../src/recording/recording';
import { Problem } from '../src/controller/problem';
import type { RecordingPart } from '../src/services/recording-store';
import { ReportService } from '../src/services/report.service';
import type { SourceSink } from '../src/recording/source';
import { steadyNow } from '../src/controller/clock';
import { tick, until, wait } from './helpers';
import { WakeLockService } from '../src/services/wake-lock.service';

Object.assign(globalThis, {
    __BUILD_DATE__: '2026-12-26',
    __REVVIA_VERSION__: 'test',
});

const { RecordingService } = await import('../src/services/recording.service');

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
        this.writes += 1;
        await this._look(part.info.id);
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

    async text(id: number) {
        const info = this.info.get(id)!;
        const events = await this.events(id);
        const writer = new RecordingWriter(info.segments, events);
        let text = headerText(info, events.filter(isMark).length);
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

const setVisible = (isVisible: boolean) => {
    (document as any).visibilityState = isVisible ? 'visible' : 'hidden';
    document.dispatchEvent(new Event('visibilitychange'));
};

const setup = (store = new TestStore()) => {
    const status = new BehaviorSubject({ state: 'notConnected' });
    const calls: string[] = [];
    let readDone = () => {};
    const controller = {
        read: () => {
            calls.push('read');

            return new Promise<void>((resolve) => (readDone = resolve));
        },
        snapshot: () => status.getValue(),
        startLive: () => calls.push('live'),
        status: () => status,
    };
    const source = {
        answer: async (): Promise<string | null> => 'Test',
        finish: async () => void calls.push('finish'),
        sink: null as unknown as SourceSink,
        start: (_bitRate: number, sink: SourceSink) => {
            source.sink = sink;
            calls.push('start');

            return source.answer();
        },
        stop: async () => void calls.push('stop'),
        supported: () => true,
    };
    const service = new RecordingService(
        { bluetooth: source, usb: source },
        store as any,
        controller as any
    );
    Object.assign(service.timing, {
        maxFrames: 100,
        quiet: 60,
        stop: 200,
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
        controller,
        events,
        readDone: () => readDone(),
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
    await t.service.start('usb', 250);
    assert.equal(t.service.snapshot().quiet, false);
    await until('quiet', () => t.service.snapshot().quiet);
    assert.equal(t.service.snapshot().busErrors, false);
    t.source.sink.busErrors(3);
    t.source.sink.busErrors(4);
    await until('errors', () => t.service.snapshot().busErrors);
    t.send(frame(1));
    await until('frames', () => !t.service.snapshot().quiet);
    assert.equal(t.service.snapshot().busErrors, false);
    await t.service.stop();
    assert.ok((await t.events()).includes('errors 7 errors on the bus'));
});

test('counts the frames per second', async () => {
    const t = setup();
    await t.service.start('usb', 250);

    for (let i = 0; i < 20; i += 1) {
        t.send(frame(1), frame(1));
        await wait(5);
    }

    const { rate } = t.service.snapshot();
    assert.ok(rate > 40 && rate < 1500, `${rate}`);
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
    t.source.sink.restarted();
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
    assert.match(error!, /no space left/);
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
    assert.match(t.service.snapshot().error!, /no space left/);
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
    t.service.timing.maxWaiting = 3;
    await t.service.start('usb', 250);

    for (let i = 0; i < 10; i += 1) {
        t.service.mark();
        await wait(3);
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
    await wait(5);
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
});

test('guided steps set marks', async () => {
    const t = setup();
    const notes = () => t.service.snapshot().marks.map((x) => x.text);
    t.service.startStep('quiet');
    assert.deepEqual(notes(), []);
    await t.service.start('usb', 250);
    t.service.startStep('quiet');
    const { ends, id } = t.service.snapshot().step!;
    assert.equal(id, 'quiet');
    assert.ok(Math.abs(ends! - steadyNow() - 60000) < 500);
    t.service.startStep('actions');
    assert.equal(t.service.snapshot().step!.ends, null);
    // Not without a controller
    t.service.startStep('settings');
    t.service.startStep('live');
    t.service.startStep('unknown');
    t.service.endStep();
    t.service.endStep();
    assert.deepEqual(notes(), [
        'Start: Quiet minute',
        'End: Quiet minute',
        'Start: Brake, mode and battery',
        'End: Brake, mode and battery',
    ]);
    assert.deepEqual(t.calls, ['start']);

    t.status.next({ state: 'live' });
    t.service.startStep('settings');
    assert.equal(t.calls.at(-1), 'read');
    // With the controller, it isn't quiet.
    t.service.startStep('quiet');
    await wait(10);
    assert.equal(t.service.snapshot().step!.id, 'settings');
    t.readDone();
    await until('it ended', () => !t.service.snapshot().step);
    t.service.startStep('live');
    assert.equal(t.calls.at(-1), 'live');
    const { now } = Date;

    try {
        Date.now = () => now() + 61000;
        await until('it ended', () => !t.service.snapshot().step);
    } finally {
        Date.now = now;
    }

    // Reading the settings can end after another step began.
    t.service.startStep('settings');
    t.service.startStep('program');
    t.readDone();
    await wait(5);
    assert.equal(t.service.snapshot().step!.id, 'program');
    await t.service.stop();
    assert.equal(notes().at(-1), 'End: Another program');
    assert.equal(
        (await t.store.events(1)).filter(isMark).length,
        notes().length
    );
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
    assert.match(error!, /no space left/);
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
    await t.service.stop();
    assert.equal(t.service.snapshot().result, 'stored');
    assert.equal(t.store.info.get(1)!.lostUnknown, 1);
    assert.match((await t.events()).join(), /lost an unknown number of frames/);

    const second = setup();
    second.service.timing.write = 30;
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
    await other.service.remove(1, true);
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
    await t.service.markExported(1);
    assert.equal(t.service.listSnapshot().all![0].exported, true);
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

    await t.service.stop();
    const { damaged, lost, lostUnknown } = t.store.info.get(1)!;
    assert.deepEqual([damaged, lost, lostUnknown], [1000, 2000, 1000]);
    const events = await t.events();
    assert.ok(events.length < 30, `${events.length}`);
    assert.ok(events.includes('damaged 1000 messages'));
    assert.ok(
        events.includes(
            'lost 1980 frames, maybe more, in several places before this'
        )
    );

    // Its clock starts over all the time.
    await t.service.start('usb', 250);

    for (let i = 0; i < 1100; i += 1) {
        t.source.sink.restarted();
        t.source.sink.clock(i, Date.now() * 1000);
    }

    await until('it ended', () => t.service.snapshot().phase === 'idle');
    assert.match(t.service.snapshot().error!, /software of the adapter/);
});

test('marks, clocks and warnings begin again with each recording', async () => {
    const t = setup();
    await t.service.start('usb', 250);
    t.service.mark();
    t.service.mark();
    await until('quiet', () => t.service.snapshot().quiet);
    t.source.sink.busErrors(1);
    await until('errors', () => t.service.snapshot().busErrors);
    // An old error doesn't mean that the speed is wrong.
    await until('it is over', () => !t.service.snapshot().busErrors);
    assert.equal(t.service.snapshot().quiet, true);
    await t.service.stop();
    await t.service.start('usb', 250);
    t.service.mark();
    assert.equal(t.service.snapshot().marks[0].mark, 1);
    const now = Date.now() * 1000;
    t.source.sink.frames([{ ...frame(1), time: 5e9 }], now);
    t.source.sink.restarted();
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

    for (let i = 0; i < 50; i += 1) {
        t.send(frame(i));
    }

    await wait(5);
    assert.ok(t.store.writes - writes <= 2, `${t.store.writes - writes}`);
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
        t.service.mark();
        assert.deepEqual(times, [50]);
    } finally {
        delete (navigator as any).vibrate;
    }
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
    const { writes } = t.store;
    assert.ok(writes > 1 && writes <= (performance.now() - start) / 25 + 2);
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
