import assert from 'node:assert/strict';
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

// Like RecordingStore, but in memory
class MemoryStore {
    chunks = new Map<number, Map<number, Uint8Array>>();
    fails: Error | null = null;
    hold_: Promise<void> | null = null;
    holds = new Set<number>();
    info = new Map<number, RecordingInfo>();
    left: number | null = 1e9;
    saved = new Map<number, Map<number, RecordingEvent>>();
    writes = 0;
    private _next = 1;

    async append({ events, frames, info }: RecordingPart) {
        await this.hold_;
        await tick();

        if (this.fails) {
            throw this.fails;
        }

        this.writes += 1;
        this.info.set(info.id, structuredClone(info));

        if (frames?.length) {
            const chunks = this.chunks.get(info.id)!;
            assert.equal(chunks.has(info.frames), false, 'never overwritten');
            chunks.set(info.frames, frames);
        }

        events.forEach((x) =>
            this.saved.get(info.id)!.set(x.n, structuredClone(x))
        );
    }

    async create(info: Omit<RecordingInfo, 'id'>) {
        await tick();

        if (this.fails) {
            throw this.fails;
        }

        const id = this._next++;
        this.info.set(id, { ...info, id });
        this.chunks.set(id, new Map());
        this.saved.set(id, new Map());

        return id;
    }

    async events(id: number) {
        return [...this.saved.get(id)!.values()].sort((a, b) => a.n - b.n);
    }

    async forEachChunk(id: number, action: (x: Uint8Array) => void) {
        this.chunks.get(id)!.forEach(action);
    }

    frames(id: number) {
        return [...this.chunks.get(id)!.values()].flatMap((x) =>
            Array.from({ length: x.length / FRAME_BYTES }, (_unused, i) =>
                readFrame(x, i)
            )
        );
    }

    async held() {
        return [...this.holds];
    }

    hold(id: number) {
        this.holds.add(id);

        return () => this.holds.delete(id);
    }

    async list() {
        return [...this.info.values()].reverse();
    }

    async protect() {}

    async remove(id: number) {
        this.info.delete(id);
        this.chunks.delete(id);
        this.saved.delete(id);
    }

    async space() {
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

const setup = (store = new MemoryStore()) => {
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
    assert.equal(t.store.holds.size, 0);
    // Nothing after the end
    t.send(frame(4));
    di(ReportService).data('TX', '05');
    t.service.mark();
    await wait(40);
    assert.equal((await t.events()).length, 6);
    assert.equal(t.store.frames(1).length, 3);
    assert.deepEqual(t.calls, ['start', 'stop']);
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
        'damaged',
        'interrupted',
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
    setVisible(false);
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
    assert.equal(t.store.holds.size, 0);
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
    t.store.holds.clear();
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
