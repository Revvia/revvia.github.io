import 'fake-indexeddb/auto';
import assert from 'node:assert/strict';
import { ReportService } from '../src/services/report.service';
import { test } from 'node:test';
import { di } from 'fudgel';
import { EXAMPLE_PAGES } from './helpers';
import { FrameBuffer } from '../src/recording/frames';
import { Problem } from '../src/controller/problem';
import type { RecordingEvent } from '../src/recording/recording';
import { HistoryService } from '../src/services/history.service';
import { ShowKind } from '../src/controller/protocol';
import { ToastService } from '../src/services/toast.service';
import { toSample } from '../src/controller/history';

(globalThis as any).__REVVIA_VERSION__ = 'test';
const { FileService } = await import('../src/services/file.service');
const { RecordingStore } = await import('../src/services/recording-store');
const { SettingsService } = await import('../src/services/settings.service');

interface Saved {
    blob: Blob;
    name: string;
}

// What the browser would save
const saved = (action: () => void): Saved => {
    const results: Saved[] = [];
    const { createElement } = document;
    const { createObjectURL } = URL;
    const { setTimeout } = globalThis;
    // The browser keeps the contents for some seconds. This doesn't wait.
    (globalThis as any).setTimeout = (action: () => void, ms: number) =>
        setTimeout(action, ms).unref();
    let blob: Blob;
    URL.createObjectURL = (x) => {
        blob = x as Blob;

        return 'blob:test';
    };
    (document as any).createElement = (tag: string) => {
        assert.equal(tag, 'a');

        return {
            click() {
                assert.equal(this.href, 'blob:test');
                results.push({ blob, name: this.download });
            },
            download: '',
            href: '',
        };
    };

    try {
        action();
    } finally {
        document.createElement = createElement;
        URL.createObjectURL = createObjectURL;
        globalThis.setTimeout = setTimeout;
    }

    assert.equal(results.length, 1);

    return results[0];
};

// This only shows messages.
di(ToastService).pop = () => {};

const settings = EXAMPLE_PAGES.flat();

test('the backup has every byte that was read', async () => {
    const service = di(SettingsService);
    service.load(settings, { file: null, time: new Date() });
    const { blob, name } = saved(() => di(FileService).saveSettings());
    // A file with changes has another name than a backup.
    assert.match(name, /^revvia-settings-[\dT-]+\d\.ini$/);
    assert.equal(blob.type, 'application/octet-stream');
    // As this app and the original software open it
    const other = new SettingsService();
    await other.openFile(new File([blob], name));
    assert.equal(other.snapshot().fileError, null);
    assert.deepEqual(other.snapshot().viewed!.original, settings);
});

test('saving says what is in the file and what is not', () => {
    const service = di(SettingsService);
    const toasts = di(ToastService) as any;
    const { pop } = toasts;
    let message = '';
    toasts.pop = (x: string) => (message = x);

    try {
        service.load(settings, { file: null, time: new Date() });
        service.setText('polePairs', '17');
        service.setEntry('rateOfRise', 'x');
        const { blob, name } = saved(() => di(FileService).saveSettings());
        assert.match(name, /^revvia-settings-[\dT-]+-changed\.ini$/);
        assert.match(
            message,
            /, with 1 of 2 changes\. The controller is not changed\.$/
        );
        assert.ok(blob.size > 0);
        saved(() => di(FileService).saveReport());
        assert.match(
            message,
            /^Saved revvia-problem-report-\S+ to your downloads$/
        );
    } finally {
        toasts.pop = pop;
        service.revert();
    }
});

test('a file that is saved again is not called a backup', () => {
    const service = di(SettingsService);
    const name = () => saved(() => di(FileService).saveSettings()).name;
    service.load(settings, { file: 'a-changed.ini', time: new Date() });
    assert.match(name(), /^revvia-settings-[\dT-]+-copy\.ini$/);
    service.setText('polePairs', '17');
    assert.match(name(), /^revvia-settings-[\dT-]+-changed\.ini$/);
    service.closeFile();
});

test('the live data is a table', async () => {
    di(HistoryService).history.add(
        toSample(
            {
                controllerTemp: 20,
                faults: 0,
                first: 80,
                flags: 0,
                gear: 0,
                kind: ShowKind.BATTERY,
                motorTemp: 20,
                rpm: 321,
                second: 10,
                status: 0,
            },
            0,
            1
        )
    );
    const { blob, name } = saved(() => di(FileService).saveHistory());
    assert.match(name, /^revvia-history-[\dT-]+\.csv$/);
    assert.equal(blob.type, 'text/csv');
    assert.match(await blob.text(), /^time,.*rpm.*\r\n1970-.*,321,/);
});

test('the problem report has the messages', async () => {
    di(ReportService).note('something odd');
    const { blob, name } = saved(() => di(FileService).saveReport());
    assert.match(name, /^revvia-problem-report-[\dT-]+\.txt$/);
    assert.equal(blob.type, 'text/plain');
    assert.match(await blob.text(), /something odd/);
});

const recording = {
    app: 'x',
    background: 0,
    bitRate: 250,
    damaged: 0,
    ended: 1790000004000,
    frames: 3,
    interrupted: 0,
    lost: 0,
    lostUnknown: 0,
    saved: 1790000004000,
    segments: [{ accuracy: null, drift: 0, offset: 1.79e15 }],
    source: 'Test',
    sourceKind: 'usb' as const,
    started: 1790000000000,
};

// Stores a recording, and saves it as a file.
const saveRecording = async (
    count: number,
    progress: (part: number) => void = () => {},
    changes: { positions?: number; withPositions?: boolean } = {}
) => {
    const { withPositions, ...more } = changes;
    const service = new FileService();
    const store = di(RecordingStore);
    const id = await store.create(recording);
    const buffer = new FrameBuffer();
    const events: RecordingEvent[] = [
        { kind: 'mark', mark: 1, n: 1, text: 'Brake', time: 1790000002500 },
        { kind: 'source', n: 2, text: 'end', time: 1790000003500 },
        ...(more.positions
            ? [
                  {
                      fix: {
                          accuracy: 5,
                          altitude: 100,
                          altitudeAccuracy: 2,
                          derived: true,
                          latitude: 50.1,
                          longitude: 8.2,
                          speed: 3,
                          time: 1790000001500,
                      },
                      kind: 'gps' as const,
                      n: 3,
                      text: '',
                      time: 1790000001500,
                  },
              ]
            : []),
    ];

    for (let i = 1; i <= count; i += 1) {
        buffer.add({ data: Uint8Array.of(i), dlc: 1, id: i, time: i * 1e6 }, 0);
        await store.append({
            events,
            frames: buffer.take(),
            info: { ...recording, frames: i, id },
        });
    }

    await store.update(id, () => ({ ...recording, ...more, id }));
    let result: Saved | null = null;
    // Everything is in place at the end, so only the last step is replaced.
    (service as any)._save = (...values: unknown[]) => {
        result = saved(() =>
            (FileService.prototype as any)._save.apply(service, values)
        );
    };
    const isComplete = await service.saveRecording(
        id,
        (part) => {
            progress(part);

            // Another tab deletes it.
            if (part > 1) {
                void store.remove(id);
            }
        },
        withPositions
    );

    return { isComplete, ...result! };
};

test('saves a recording in parts', async () => {
    const progress: number[] = [];
    const { blob, isComplete, name } = await saveRecording(3, (x) =>
        progress.push(x)
    );
    assert.equal(isComplete, true);
    assert.match(name, /^revvia-can-recording-2026-09-2\dT[\d-]+\.txt$/);
    assert.equal(blob.type, 'text/plain');
    const lines = (await blob.text()).split('\n');
    assert.equal(lines[0], '# Revvia CAN recording, format 1');
    assert.ok(lines.includes('# marks: 1'));
    assert.deepEqual(lines.slice(-6), [
        '(1790000001.000000) can0 001#01',
        '(1790000002.000000) can0 002#02',
        '# (1790000002.500000) mark 1 Brake',
        '(1790000003.000000) can0 003#03',
        '# (1790000003.500000) source end',
        '',
    ]);
    assert.deepEqual(progress, [1 / 3, 2 / 3, 1]);
});

test('saves a recording with positions, or without them', async () => {
    const none = () => {};
    const all = await saveRecording(3, none, { positions: 1 });
    assert.match(all.name, /-with-positions\.txt$/);
    assert.match(
        await all.blob.text(),
        /gps latitude=50.1 longitude=8.2 elevation=100 elevationAccuracy=2 accuracy=5 speed=3 calculated=1\n/
    );
    const shared = await saveRecording(3, none, {
        positions: 1,
        withPositions: false,
    });
    assert.doesNotMatch(shared.name, /positions/);
    const text = await shared.blob.text();
    assert.match(text, /\n# gps: 1, positions and elevations were left out\n/);
    assert.match(text, /gps accuracy=5 speed=3 calculated=1\n/);
    assert.doesNotMatch(text, /itude|50\.1|8\.2/);
});

test('says when a part of a recording is missing', async () => {
    const { blob, isComplete } = await saveRecording(2);
    assert.equal(isComplete, false);
    assert.match(
        await blob.text(),
        /\n# frames: 2\n# incomplete: 3 frames were recorded, but only 2 could/
    );
});

test('a recording that was deleted is not saved', async () => {
    const gone = (error: unknown) =>
        error instanceof Problem && error.id === 'recordingDeleted';
    await assert.rejects(saveRecording(4), gone);
    await assert.rejects(
        new FileService().saveRecording(99, () => {}),
        gone
    );
});
