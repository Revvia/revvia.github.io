import assert from 'node:assert/strict';
import { ReportService } from '../src/services/report.service';
import { test } from 'node:test';
import { di } from 'fudgel';
import { EXAMPLE_PAGES } from './helpers';
import { HistoryService } from '../src/services/history.service';
import { ShowKind } from '../src/controller/protocol';
import { ToastService } from '../src/services/toast.service';
import { toSample } from '../src/controller/history';

(globalThis as any).__REVVIA_VERSION__ = 'test';
const { FileService } = await import('../src/services/file.service');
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
