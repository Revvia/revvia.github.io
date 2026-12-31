import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import type { Backup } from '../src/services/write-store';
import { di } from 'fudgel';
import { EXAMPLE_PAGES, text } from './helpers';
import { fields } from '../src/fields';
import {
    comparable,
    compareSettings,
    controllerText,
    matchText,
} from '../src/controller/show-saved';
import { TemperatureUnit } from '../src/controller/temperature';
import { ToastService } from '../src/services/toast.service';
import { writeField } from '../src/controller/field-values';

// Settings that are saved under a name, and comparing them

Object.assign(globalThis, {
    __BUILD_DATE__: '2026-12-31',
    __REVVIA_VERSION__: 'test',
});
const stored = new Map<string, string>();
let isFull = false;
globalThis.localStorage = {
    getItem: (key: string) => stored.get(key) ?? null,
    removeItem: (key: string) => void stored.delete(key),
    setItem: (key: string, value: string) => {
        if (isFull) {
            throw new DOMException('Full', 'QuotaExceededError');
        }

        stored.set(key, value);
    },
} as any;
let onStorage = (_event: { key: string | null }) => {};
(globalThis as any).addEventListener = (type: string, listener: any) => {
    if (type === 'storage') {
        onStorage = listener;
    }
};
const { SAVED_KEY, SavedSettingsService } =
    await import('../src/services/saved-settings.service');
// The listeners of other services aren't for this.
const makeService = () => {
    const service = new SavedSettingsService();

    return { onStorage, service };
};
const { AppSavedComponent } = await import('../src/app-saved.component');
const { ControllerFileComponent } =
    await import('../src/controller-file.component');
const { FileService } = await import('../src/services/file.service');
const { SettingsService } = await import('../src/services/settings.service');

di(ToastService).pop = () => {};

const example = EXAMPLE_PAGES.flat();
const other = writeField(
    writeField(example, fields.softStartGrade, 9),
    fields.overvoltage,
    90
);
const CELSIUS = TemperatureUnit.CELSIUS;
const names = (service: InstanceType<typeof SavedSettingsService>) =>
    service.snapshot().map((x) => x.name);
const read = (settings: readonly number[] = example) =>
    di(SettingsService).load(settings, { file: null, time: new Date() });
const components: { onDestroy(): void }[] = [];
const make = <T extends { onDestroy(): void }>(Component: new () => T) => {
    const component = new Component();
    components.push(component);

    return component;
};
const clear = () => {
    const service = di(SavedSettingsService);
    service.snapshot().forEach((x) => service.remove(x.id));
    stored.clear();
};

beforeEach(() => {
    isFull = false;
    clear();
});
afterEach(() => components.splice(0).forEach((x) => x.onDestroy()));

test('saved settings are still there after a reload', () => {
    const { service } = makeService();
    assert.equal(service.add('  Start ', ' first one ', example), null);
    assert.equal(service.add('Later', '', other), null);
    // The last one is the first.
    assert.deepEqual(names(service), ['Later', 'Start']);
    const again = makeService().service.snapshot();
    assert.deepEqual(again, service.snapshot());
    assert.equal(again[1].note, 'first one');
    assert.deepEqual(again[1].settings, example);
    assert.deepEqual(again[0].settings, other);
});

test('names are needed, and are different', () => {
    const { service } = makeService();
    assert.equal(service.add('  ', '', example), 'noName');
    assert.equal(service.add('One', '', example), null);
    assert.equal(service.add('One ', '', other), 'nameTaken');
    assert.equal(service.add('Two', '', other), null);
    const [two, one] = service.snapshot();
    assert.equal(service.rename(two.id, 'One', ''), 'nameTaken');
    assert.equal(service.rename(two.id, ' ', ''), 'noName');
    // Only the note
    assert.equal(service.rename(one.id, 'One', 'new'), null);
    assert.deepEqual(names(service), ['Two', 'One']);
    assert.equal(service.snapshot()[1].note, 'new');
    assert.deepEqual(service.snapshot()[1].settings, example);
    assert.equal(service.rename(-1, 'Three', ''), 'gone');
    service.add('n'.repeat(80), 'n'.repeat(900), example);
    assert.equal(service.snapshot()[0].name.length, 60);
    assert.equal(service.snapshot()[0].note.length, 500);
});

test('nothing is said to be stored when it is not', () => {
    const { service } = makeService();
    service.add('One', '', example);
    const [{ id }] = service.snapshot();
    isFull = true;
    assert.equal(service.add('Two', '', other), 'failed');
    assert.equal(service.rename(id, 'Two', ''), 'failed');
    assert.equal(service.remove(id), false);
    assert.deepEqual(names(service), ['One']);
    isFull = false;
    assert.equal(service.remove(id), true);
    assert.deepEqual(names(service), []);
});

test('what another tab does is kept and shown', () => {
    const first = makeService();
    const second = makeService();
    first.service.add('One', '', example);
    // It didn't hear of the other one yet.
    second.service.add('Two', '', other);
    assert.deepEqual(names(second.service), ['Two', 'One']);
    assert.deepEqual(names(first.service), ['One']);
    first.onStorage({ key: 'something' });
    assert.deepEqual(names(first.service), ['One']);
    first.onStorage({ key: SAVED_KEY });
    assert.deepEqual(names(first.service), ['Two', 'One']);
    stored.clear();
    first.onStorage({ key: null });
    assert.deepEqual(names(first.service), []);
});

test('entries of a newer version are never deleted', () => {
    const strange = { id: 5, name: 'New', note: '', settings: 'x', time: 1 };
    stored.set(SAVED_KEY, JSON.stringify([1, [strange]]));
    const { service } = makeService();
    assert.deepEqual(names(service), []);
    assert.equal(service.add('One', '', example), null);
    assert.deepEqual(JSON.parse(stored.get(SAVED_KEY)!)[1][1], strange);
    const newer = JSON.stringify([2, [strange]]);
    stored.set(SAVED_KEY, newer);
    assert.equal(service.add('Two', '', example), 'unreadable');
    assert.equal(make(AppSavedComponent).listText, 'saved.unreadable');
    assert.equal(stored.get(SAVED_KEY), newer);
});

test('comparing shows exactly what is different, with both values', () => {
    const { count, tabs } = compareSettings(example, other, CELSIUS, text);
    assert.equal(count, 2);
    assert.deepEqual(
        tabs.flatMap((x) => x.rows.map((y) => [y.label, y.from, y.to])),
        [
            ['Overvoltage limit', '86.0 V', '90.0 V'],
            ['Soft start level', '8', '9'],
        ]
    );
    const back = compareSettings(other, example, CELSIUS, text);
    assert.equal(back.tabs[0].rows[0].from, '90.0 V');
    assert.deepEqual(compareSettings(example, example, CELSIUS, text), {
        count: 0,
        ignored: [],
        tabs: [],
    });
});

test('data without a known meaning is compared, but not the leftovers', () => {
    const change = (index: number) =>
        example.map((x, i) => (i === index ? x ^ 1 : x));
    // The last bytes are different each time that they are read, and nobody knows
    // what the other one has after a write. See write-order.ts.
    for (const index of [67, 112, 118]) {
        const same = compareSettings(example, change(index), CELSIUS, text);
        assert.equal(same.count, 0);
        // But the user is told.
        assert.deepEqual(same.ignored, [index]);
    }

    // The CAN bus settings
    const { count, tabs } = compareSettings(
        example,
        change(101),
        CELSIUS,
        text
    );
    assert.equal(count, 1);
    assert.equal(tabs[0].id, 'unknown');
    const [{ from, label, to }] = tabs[0].rows;
    assert.equal(label, 'Byte 101');
    assert.match(from, /channel A.*250 kbit/);
    assert.match(to, /33/);
});

test('which saved settings the controller has', () => {
    const service = di(SavedSettingsService);
    const settings = new SettingsService();
    const say = () => matchText(settings.snapshot(), service.snapshot(), text);
    service.add('Start', '', example);
    // Nothing was read.
    assert.equal(say(), '');
    settings.load(example, { file: null, time: new Date() });
    assert.equal(say(), 'The controller has the same settings as: Start.');
    service.add('Copy', '', example);
    service.add('Changed', '', other);
    assert.match(say(), /as: Copy, Start\.$/);
    assert.deepEqual(
        service
            .snapshot()
            .map((x) => controllerText(settings.snapshot(), x, text)),
        [
            'Different from the controller: 2',
            'Same as the controller',
            'Same as the controller',
        ]
    );
    // Changes of the user are not in the controller, and a file isn't either.
    settings.setText('softStartGrade', '12');
    settings.load(other, { file: 'a.ini', time: new Date() });
    assert.match(say(), /as: Copy, Start\.$/);
    // None of them. This is about the last one that was saved.
    settings.load(writeField(other, fields.softStartGrade, 10), {
        file: null,
        time: new Date(),
    });
    assert.match(say(), /"Changed": 1\.$/);
    // Silent or disconnected, nobody knows what it has now.
    const [saved] = service.snapshot();
    settings.expire();
    assert.equal(say(), '');
    assert.equal(controllerText(settings.snapshot(), saved, text), '');
    settings.dropController();
    assert.equal(say(), '');
});

test('everything can be compared: controller, file, saved and backups', () => {
    const service = di(SavedSettingsService);
    const settings = new SettingsService();
    service.add('Start', '', example);
    settings.load(example, { file: null, time: new Date() });
    settings.load(other, { file: 'a.ini', time: new Date() });
    // Only what was read or opened, without changes
    settings.setText('softStartGrade', '12');
    const backup: Backup = {
        before: example,
        controller: 1,
        fields: ['softStartGrade'],
        id: 7,
        sent: other,
        time: Date.now(),
    };
    const all = comparable(
        settings.snapshot(),
        service.snapshot(),
        [{ ...backup, before: null, id: 8 }, backup],
        CELSIUS,
        text
    );
    assert.deepEqual(
        all.map((x) => x.id),
        ['controller', 'file', `saved-${service.snapshot()[0].id}`, 'backup-7']
    );
    assert.deepEqual(
        all.map((x) => x.settings),
        [example, other, example, example]
    );
    assert.match(all[0].label, /^Controller, read at /);
    assert.equal(all[1].label, 'File: a.ini');
    assert.equal(all[2].label, 'Start');
    assert.match(all[3].label, /^Backup: .*Soft start level: .*8.*9/);
});

test('the page saves, compares, renames and deletes, and sends nothing', () => {
    const service = di(SavedSettingsService);
    const page = make(AppSavedComponent);
    assert.equal(page.canSave, false);
    assert.equal(page.choices.length, 0);
    read();
    assert.equal(page.canSave, true);
    page.add();
    assert.equal(page.error, 'Enter a name.');
    page.typeName('Start');
    page.typeNote('of the day');
    page.add();
    assert.equal(page.error + page.name + page.note, '');
    assert.equal(page.saved[0].note, 'of the day');
    // The saved ones and the controller are chosen by themselves.
    assert.equal(page.first, `saved-${page.saved[0].id}`);
    assert.equal(page.second, 'controller');
    assert.equal(page.result, 'No differences');

    di(SettingsService).setText('softStartGrade', '9');
    assert.equal(page.changes, 'With your 1 change.');
    di(SettingsService).setEntry('overvoltage', 'abc');
    assert.match(page.changes, /change\. Not included.*Overvoltage limit/);
    page.typeName('Changed');
    page.add();
    const [changed, start] = page.saved;
    assert.equal(changed.controller, 'Different from the controller: 1');
    // What was chosen stays.
    assert.equal(page.first, `saved-${start.id}`);
    page.compare(changed.id);
    assert.equal(page.first, `saved-${changed.id}`);
    assert.equal(page.second, 'controller');
    assert.equal(page.result, 'Differences: 1');
    assert.equal(page.tabs[0].rows[0].from, '9');
    assert.equal(page.tabs[0].rows[0].to, '8');
    page.chooseSecond(`saved-${start.id}`);
    assert.equal(page.result, 'Differences: 1');
    page.chooseFirst(`saved-${start.id}`);
    assert.equal(page.result, 'No differences');

    page.edit(changed.id);
    assert.equal(page.editedName, 'Changed');
    page.typeEditedName('Start');
    page.rename();
    assert.equal(page.editError, 'This name is already used.');
    assert.equal(page.edited, changed.id);
    page.typeEditedName('Better');
    page.typeEditedNote('note');
    page.rename();
    assert.equal(page.edited, 0);
    assert.deepEqual(names(service), ['Better', 'Start']);

    page.remove(start.id);
    assert.deepEqual(names(service), ['Better']);
    // Two others are chosen now, and never the same one twice.
    assert.deepEqual(
        new Set([page.first, page.second]),
        new Set([`saved-${changed.id}`, 'controller'])
    );
    isFull = true;
    page.remove(changed.id);
    assert.match(page.listError, /could not be stored/);
    isFull = false;
    page.remove(changed.id);
    assert.equal(page.listError, '');
    assert.equal(page.tabs.length, 0);
    di(SettingsService).revert();
});

test('the same settings are never chosen twice, also without a controller', () => {
    const service = di(SavedSettingsService);
    const settings = di(SettingsService) as any;
    settings._update({
        controller: null,
        current: false,
        file: null,
        last: null,
        view: null,
    });
    ['One', 'Two', 'Three'].forEach((x) => service.add(x, '', example));
    const page = make(AppSavedComponent);
    const [three, two, one] = page.saved.map((x) => x.id);
    page.chooseFirst(`saved-${one}`);
    page.chooseSecond(`saved-${two}`);
    page.compare(two);
    assert.equal(page.first, `saved-${two}`);
    assert.notEqual(page.second, page.first);
    page.chooseFirst(`saved-${two}`);
    page.chooseSecond(`saved-${three}`);
    page.remove(two);
    assert.deepEqual(
        [page.first, page.second],
        [one, three].map((x) => `saved-${x}`)
    );
    // Renamed after another tab deleted it
    page.edit(one);
    stored.clear();
    page.rename();
    assert.match(page.listError, /another tab/);
    assert.equal(page.edited, 0);
});

test('a file that can not be opened is not ignored', async () => {
    const page = make(AppSavedComponent);
    const files = di(FileService) as any;
    files.openSettings = () =>
        di(SettingsService).openFile(new File(['no'], 'bad.ini'));
    await page.openFile();
    delete files.openSettings;
    assert.match(page.listError, /^bad\.ini: /);
    di(SettingsService).clearFileError();
});

test('saved settings are opened like a file, and saved as one', () => {
    const service = di(SavedSettingsService);
    const page = make(AppSavedComponent);
    const files: unknown[][] = [];
    (di(FileService) as any)._save = (...args: unknown[]) => files.push(args);
    const paths: string[] = [];
    globalThis.history = {
        pushState: (_state: unknown, _title: string, path: string) =>
            paths.push(path),
    } as any;
    const { now } = Date;
    Date.now = () => new Date(2020, 5, 5).getTime();
    service.add('Größe 2/3: "*', '', other);
    Date.now = now;
    const [{ id }] = service.snapshot();
    page.save(id);
    assert.equal(files[0][5], '-Größe-2-3');
    assert.match(String(files[0][6]), /^2020-/);
    assert.equal(files[0][2], other.map((x) => `${x}\r\n`).join(''));
    page.open(id);
    assert.deepEqual(paths, ['/controller']);
    const { file, view } = di(SettingsService).snapshot();
    assert.equal(view, 'file');
    assert.equal(file!.source.file, 'Größe 2/3: "*');
    assert.deepEqual(file!.original, other);
    assert.equal(file!.source.time.getFullYear(), 2020);
    di(SettingsService).closeFile();
});

test('the File tab says what the controller has', () => {
    const tab = make(ControllerFileComponent);
    read();
    assert.equal(tab.match, '');
    di(SavedSettingsService).add('Start', '', example);
    assert.equal(tab.match, 'The controller has the same settings as: Start.');
    read(other);
    assert.match(tab.match, /"Start": 2\.$/);
});
