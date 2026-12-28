import assert from 'node:assert/strict';
import { test } from 'node:test';
import { valueOf, zeros } from './helpers';
import {
    LoadedSettings,
    SettingsService,
} from '../src/services/settings.service';
import { parseIni, toIni } from '../src/controller/ini';

const COUNT = 119;
const fromController = () => ({ file: null, time: new Date() });
const file = (contents: string, name = 'my.ini', size = contents.length) => ({
    name,
    size,
    text: async () => contents,
});

// The settings a 2021 Metacycle leaves the factory with, from
// https://metacyclopedia.github.io/ (Factory 2021 Metacycle Settings.ini)
const FACTORY = [
    20, 2, 3, 92, 2, 58, 10, 0, 120, 34, 96, 2, 38, 5, 210, 0, 81, 0, 220, 80,
    75, 100, 11, 184, 46, 224, 23, 112, 132, 37, 8, 120, 30, 10, 0, 120, 140,
    175, 180, 0, 105, 36, 84, 36, 212, 10, 112, 16, 25, 232, 113, 6, 12, 204, 3,
    232, 4, 176, 81, 68, 20, 1, 44, 19, 136, 0, 40, 10, 192, 0, 192, 0, 200,
    128, 192, 11, 192, 37, 195, 17, 192, 0, 200, 0, 10, 192, 0, 192, 15, 192,
    138, 194, 9, 193, 16, 194, 7, 192, 0, 203, 146, 32, 58, 199, 15, 223, 82,
    20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
];

const loaded = (bytes: number[] = FACTORY) => {
    const service = new SettingsService();
    service.load(bytes, fromController());

    return service;
};

test('a file is written like the original software does', () => {
    const contents = toIni(FACTORY);
    assert.match(contents, /^20\r\n2\r\n3\r\n92\r\n/);
    assert.match(contents, /\r\n0\r\n$/);
    assert.equal(contents.split('\r\n').length, COUNT + 1);
    assert.doesNotMatch(contents.replaceAll('\r\n', ''), /[\r\n]/);
    assert.deepEqual(parseIni(contents), FACTORY);
});

test('ini files may have other line endings and blank lines', () => {
    // Other programs write the same bytes with a sign.
    const signed = FACTORY.map((x) => (x > 127 ? x - 256 : x));
    assert.ok(signed.some((x) => x < 0));
    assert.deepEqual(parseIni(signed.join('\n')), FACTORY);
    assert.deepEqual(parseIni(FACTORY.join('\n')), FACTORY);
    assert.deepEqual(
        parseIni(`\ufeff${FACTORY.join('\r\n')}\r\n\r\n`),
        FACTORY
    );
});

for (const bad of ['12.5', '12abc', '0x10', '1e2', '-129', '256', 'abc']) {
    test(`ini rejects ${bad}`, async () => {
        const lines: (number | string)[] = zeros();
        lines[5] = bad;
        assert.throws(() => parseIni(lines.join('\n')), /REV_7315 Line 6 /);
        const service = new SettingsService();
        await service.openFile(file(lines.join('\n')));
        assert.match(service.snapshot().fileError!, /Line 6 .*REV_7315/);
        assert.equal(service.snapshot().viewed, null);
        assert.throws(() => service.toIni(), /REV_4641/);
    });
}

test('rejects the wrong number of settings', () => {
    assert.throws(() => parseIni('1\n2\n3'), /REV_3229/);
    assert.throws(() => parseIni([...FACTORY, 0].join('\n')), /REV_3229/);
    const service = new SettingsService();

    for (const bad of [
        FACTORY.slice(1),
        [...FACTORY, 0],
        [...FACTORY.slice(1), 256],
        [...FACTORY.slice(1), -1],
        [...FACTORY.slice(1), 1.5],
        [...FACTORY.slice(1), NaN],
    ]) {
        assert.throws(() => service.load(bad, fromController()), /REV_1793/);
    }

    assert.equal(service.snapshot().viewed, null);
});

test('a wrong file is refused without repeating what is in it', async () => {
    const service = loaded();
    await service.openFile(file(FACTORY.join('\n'), 'good.ini'));
    await service.openFile(file('wifi password: hunter2', 'secret.txt'));
    const { fileError, viewed } = service.snapshot();
    assert.match(
        fileError!,
        /^secret\.txt: .*not a settings file.*Nothing was changed/
    );
    assert.doesNotMatch(fileError!, /hunter2|wifi/);
    assert.equal(viewed!.source.file, 'good.ini');
    service.clearFileError();
    assert.equal(service.snapshot().fileError, null);
});

test('a big file is refused before reading it', async () => {
    const service = new SettingsService();
    let read = false;
    await service.openFile({
        name: 'movie.mp4',
        size: 4097,
        text: async () => ((read = true), ''),
    });
    assert.equal(read, false);
    assert.match(service.snapshot().fileError!, /Too big.*REV_4031/);
    await service.openFile(file(FACTORY.join('\r\n'), 'my.ini', 4096));
    assert.equal(service.snapshot().fileError, null);
    assert.ok(service.snapshot().viewed);
});

test('an unreadable file is a problem and not a crash', async () => {
    const service = new SettingsService();
    await service.openFile({
        name: 'x.ini',
        size: 5,
        text: () => Promise.reject(new Error('NotReadableError')),
    });
    assert.match(service.snapshot().fileError!, /could not be read/);
});

test('changes keep the original and the bytes without a field', () => {
    // Every byte is different from its neighbors.
    const bytes = zeros().map((_zero, i) => (i * 37 + 11) & 0xff);
    const service = loaded(bytes);
    const before = service.snapshot().viewed!;
    service.setText('overvoltage', '86.4');
    service.setText(
        'cruiseControl',
        valueOf(service, 'cruiseControl') ? '0' : '1'
    );
    const { current, original } = service.snapshot().viewed!;
    assert.deepEqual(original, bytes);
    assert.deepEqual(
        before.current,
        bytes,
        'what was handed out never changes'
    );
    const expected = [...bytes];
    expected[2] = 0x03;
    expected[3] = 0x60;
    expected[51] ^= 0x08;
    assert.deepEqual(current, expected);
    assert.throws(() => ((current as number[])[0] = 1), TypeError);
    assert.throws(() => ((original as number[])[0] = 1), TypeError);
    assert.deepEqual(
        service.changes().map((x) => x.field),
        ['overvoltage', 'cruiseControl']
    );
    assert.deepEqual(service.changes()[0], {
        field: 'overvoltage',
        from: ((bytes[2] << 8) | bytes[3]) / 10,
        to: 86.4,
    });
    assert.deepEqual(parseIni(service.toIni()), expected);
});

test('a refused change changes nothing', () => {
    const service = loaded();
    const before = service.snapshot().viewed;
    assert.throws(() => service.setText('voltage', '31'), /REV_4023/);
    assert.throws(() => service.setText('overvoltage', 'NaN'), /REV_4026/);
    assert.throws(() => service.setText('softwareVersion', '2.4'), /REV_4021/);
    assert.equal(service.snapshot().viewed, before);
    assert.throws(
        () => new SettingsService().setText('overvoltage', '1'),
        /REV_4641/
    );
});

test('changes can be undone for one field or all', () => {
    // A level that can't be chosen, but that a controller may have
    const bytes = [...FACTORY];
    bytes[30] = 200;
    const service = loaded(bytes);
    service.setText('softStartGrade', '3');
    service.setText('softStart', '0');
    service.setText('polePairs', '4');
    service.revert('softStartGrade');
    assert.deepEqual(
        service.changes().map((x) => x.field),
        ['softStart', 'polePairs']
    );
    assert.equal(valueOf(service, 'softStartGrade'), 200);
    service.revert();
    assert.deepEqual(service.changes(), []);
    assert.deepEqual(service.snapshot().viewed!.current, bytes);
});

test('a read does not replace a file that is shown', async () => {
    const service = new SettingsService();
    const other = [...FACTORY];
    other[47] = 9;
    await service.openFile(file(other.join('\n')));
    service.setText('softStartGrade', '5');
    service.load(FACTORY, fromController());
    assert.equal(service.snapshot().view, 'file');
    assert.equal(valueOf(service, 'polePairs'), 9);
    assert.equal(service.changes().length, 1);
    service.show('controller');
    assert.equal(valueOf(service, 'polePairs'), 16);
    assert.deepEqual(service.changes(), []);
    service.show('file');
    assert.equal(valueOf(service, 'softStartGrade'), 5);
    service.closeFile();
    assert.equal(service.snapshot().view, 'controller');
    service.show('file');
    assert.equal(service.snapshot().view, 'controller', 'there is no file');
});

test('the last settings that were read stay after the connection ends', () => {
    const service = loaded();
    const { controller } = service.snapshot();
    service.dropController();
    const { last, view, viewed } = service.snapshot();
    assert.equal(service.snapshot().controller, null);
    assert.equal(view, 'last');
    assert.equal(viewed, last);
    assert.equal(last, controller, 'with the time of reading');
    assert.deepEqual(parseIni(service.toIni()), FACTORY);
    // Connecting drops nothing more, whatever else happens.
    service.dropController();
    assert.equal(service.snapshot().last, last);
});

test('changes survive a short drop when the settings are the same', () => {
    for (const when of ['before', 'during']) {
        const service = loaded();
        const change = () => service.setText('polePairs', '4');

        if (when === 'before') {
            change();
        }

        service.dropController();

        if (when === 'during') {
            change();
        }

        assert.equal(service.changes().length, 1, 'still shown');
        // Bytes without a field are different every time.
        const again = [...FACTORY];
        again[118] = 99;
        service.load(again, fromController());
        const { controller, editsNews, last, view, viewed } =
            service.snapshot();
        assert.equal(last, null);
        assert.equal(view, 'controller');
        assert.equal(viewed, controller);
        assert.deepEqual(controller!.original, again);
        assert.equal(controller!.current[118], 99);
        assert.deepEqual(service.changes(), [
            { field: 'polePairs', from: 16, to: 4 },
        ]);
        assert.equal(editsNews, null, 'nothing to tell');
    }
});

test('changes that were written are not kept for a new connection', () => {
    const service = loaded();
    service.setText('polePairs', '4');
    service.expectWritten(['polePairs']);
    service.dropController();
    service.load(FACTORY.with(47, 4), fromController(), false);
    assert.deepEqual(service.changes(), []);
    assert.equal(service.snapshot().controller!.kept, false);
});

test('changes that are kept for a new connection are reported', () => {
    const service = loaded();
    service.setText('polePairs', '4');
    service.dropController();
    service.load(FACTORY, fromController(), false);
    assert.equal(service.changes().length, 1);
    const kept = () => service.snapshot().controller!.kept;
    assert.equal(kept(), true);
    assert.equal(service.snapshot().viewed!.kept, true);
    // Reading them again doesn't tell which controller this is.
    service.load(FACTORY, fromController());
    assert.equal(kept(), true);
    service.dropController();
    assert.equal(service.snapshot().last!.kept, true);
    service.load(FACTORY, fromController());
    assert.equal(kept(), true);
    service.clearKeptEdits();
    assert.equal(kept(), false);
    service.load(FACTORY, fromController());
    assert.equal(kept(), false, 'the user knows');
    service.load(FACTORY, fromController(), false);
    assert.equal(kept(), true, 'a new connection');
    service.dropController();
    service.clearKeptEdits();
    assert.equal(service.snapshot().last!.kept, false);
    // Without changes there is nothing to report.
    service.revert();
    service.load(FACTORY, fromController(), false);
    assert.equal(kept(), false);
});

test('changes from another connection are known for as long as they exist', async () => {
    const service = loaded();
    service.setText('polePairs', '4');
    service.setText('softStart', '0');
    service.dropController();
    service.load(FACTORY, fromController(), false);
    const kept = () => service.snapshot().controller!.kept;
    // News about a file has nothing to do with it.
    await service.openFile(file(FACTORY.join('\n')));
    service.setText('polePairs', '5');
    service.closeFile();
    assert.equal(service.snapshot().editsNews!.id, 'fileDiscarded');
    assert.equal(kept(), true);
    service.clearEditsNews();
    assert.equal(kept(), true);
    service.revert('polePairs');
    assert.equal(kept(), true, 'one is left');
    service.revert('softStart');
    assert.equal(kept(), false);
    service.setText('polePairs', '4');
    assert.equal(kept(), false, 'this one is new');
});

test('changes are never discarded silently', async () => {
    const other = [...FACTORY];
    other[14] = 211;

    for (const dropped of [false, true]) {
        const service = loaded();
        service.setText('polePairs', '4');
        service.setText('softStart', '0');

        if (dropped) {
            service.dropController();
        }

        service.load(other, fromController());
        assert.deepEqual(service.changes(), []);
        assert.deepEqual(service.snapshot().viewed!.current, other);
        const news = {
            fields: ['softStart', 'polePairs'],
            id: 'discarded' as const,
        };
        assert.deepEqual(service.snapshot().editsNews, news);
        // It stays until the user has seen it.
        service.load(other, fromController());
        assert.deepEqual(service.snapshot().editsNews, news);
    }

    for (const action of ['close', 'replace']) {
        const service = new SettingsService();
        await service.openFile(file(FACTORY.join('\n')));
        service.setText('polePairs', '4');

        if (action === 'close') {
            service.closeFile();
        } else {
            await service.openFile(file(FACTORY.join('\n')));
        }

        assert.deepEqual(service.snapshot().editsNews, {
            fields: ['polePairs'],
            id: 'fileDiscarded',
        });
    }
});

test('settings are only current while the controller answers', async () => {
    const service = new SettingsService();
    assert.equal(service.snapshot().current, false);
    await service.openFile(file(FACTORY.join('\n')));
    assert.equal(service.snapshot().current, false, 'a file never is');
    service.load(FACTORY, fromController());
    assert.equal(service.snapshot().current, true);
    service.show('controller');
    service.setText('polePairs', '4');
    service.expire();
    assert.equal(service.snapshot().current, false);
    assert.equal(valueOf(service, 'polePairs'), 4, 'the changes stay');
    service.load(FACTORY, fromController());
    assert.equal(service.snapshot().current, true);
    assert.equal(valueOf(service, 'polePairs'), 4);
    service.dropController();
    assert.equal(service.snapshot().current, false);
});

test('text that was not changed keeps the value', () => {
    const bytes = [...FACTORY];
    // 3300, which is shown as 10, the same as 3276
    bytes.splice(52, 2, 0x0c, 0xe4);
    const service = loaded(bytes);
    const field = 'movingVehicleBoosterSpeed';
    service.setText(field, '10');
    assert.deepEqual(service.changes(), []);
    service.setText(field, '20');
    assert.equal(valueOf(service, field), 6553);
    service.setText(field, ' 10 ');
    assert.deepEqual(service.changes(), [], 'also after changing it back');
    assert.throws(() => service.setText(field, 'ten'), /REV_4026/);
});

test('a file stays when the connection ends', async () => {
    const service = new SettingsService();
    const other = [...FACTORY];
    other[47] = 9;
    await service.openFile(file(other.join('\n')));
    service.load(FACTORY, fromController());
    service.dropController();
    assert.equal(service.snapshot().view, 'file');
    assert.equal(valueOf(service, 'polePairs'), 9);
    service.showVehicle();
    assert.equal(service.snapshot().view, 'last');
    assert.equal(valueOf(service, 'polePairs'), 16);
    service.show('file');
    service.closeFile();
    assert.equal(service.snapshot().view, 'last');
    assert.equal(service.snapshot().file, null);
    // Another file is not from the controller either.
    await service.openFile(file(other.join('\n')));
    assert.ok(service.snapshot().last);
    service.load(FACTORY, fromController());
    assert.equal(service.snapshot().view, 'file');
    service.showVehicle();
    assert.equal(service.snapshot().view, 'controller');
});

test('without a controller there is nothing to go back to', async () => {
    const service = new SettingsService();
    await service.openFile(file(FACTORY.join('\n')));
    service.showVehicle();
    assert.equal(service.snapshot().view, 'file');
    service.closeFile();
    assert.equal(service.snapshot().view, null);
});

test('reading the same settings again keeps the changes', () => {
    const service = loaded();
    service.setText('polePairs', '4');
    const again = [...FACTORY];
    // Bytes without a field are different every time.
    again[112] = 99;
    again[118] = 7;
    service.load(again, fromController());
    assert.deepEqual(service.changes(), [
        { field: 'polePairs', from: 16, to: 4 },
    ]);
    const { current } = service.snapshot().viewed!;
    assert.equal(current[112], 99);
    assert.equal(current[118], 7);
});

test('reading other settings drops the changes', () => {
    const service = loaded();
    service.setText('polePairs', '4');
    const other = [...FACTORY];
    other[14] = 211;
    service.load(other, fromController());
    assert.deepEqual(service.changes(), []);
    assert.deepEqual(service.snapshot().viewed!.current, other);
});

test('observers get every change', () => {
    const service = new SettingsService();
    const seen: (LoadedSettings | null)[] = [];
    service.state().subscribe(({ viewed }) => seen.push(viewed));
    service.load(FACTORY, fromController());
    service.setText('polePairs', '4');
    assert.equal(seen.length, 3);
    assert.equal(seen[1]!.current[47], 16);
    assert.equal(seen[2]!.current[47], 4);
});
