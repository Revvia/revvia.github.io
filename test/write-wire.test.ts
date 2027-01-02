import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { ControllerService } from '../src/services/controller.service';
import { fields } from '../src/fields';
import { fromHex, until, wait } from './helpers';
import {
    beginTest,
    endTest,
    EXAMPLE,
    openTab,
    start,
    verdictOf,
} from './write-tab';
import { SimulatedController, without } from './write-controller';
import { WriteService } from '../src/services/write.service';
import { writeField } from '../src/controller/field-values';

// The bytes on the wire. The frames are written by hand from the protocol page
// and /docs/en/revvia/writing/, and not made by the app's code.

beforeEach(beginTest);
afterEach(endTest);

// The settings of the example, as they are written. Byte 67, the last one of
// page 4, is where the calibration for flux weakening goes. It is 03 when it is
// read, and the calibration, 0a, is the last one of page 5.
const FRAMES = [
    'c9 14 02 50 01 14 02 03 5c 02 3a 0a 00 78 22 60 02 26 05 d2 00 51 6d 0d',
    'c9 14 02 50 02 00 dc 50 4b 64 0b b8 2e e0 17 70 04 25 08 78 1e 0a 71 0d',
    'c9 14 02 50 03 00 78 8c af b4 00 69 24 54 24 d4 0a 70 10 19 e8 71 60 0d',
    'c9 14 02 50 04 04 0c cc 03 e8 04 b0 51 44 14 01 2c 13 88 00 28 0a 85 0d',
    'c9 14 02 50 05 c0 00 c0 00 c8 80 c0 0b c0 25 c3 11 c0 00 58 00 0a ac 0d',
    'c9 14 02 50 06 c0 00 c0 0f c0 8a c2 09 c1 10 c2 07 c0 00 cb 92 60 ea 0d',
    'c9 14 02 50 07 3a c7 0f df 52 14 00 00 00 00 00 00 00 00 00 00 00 e3 0d',
];
// 16 pole pairs (10) are 17 (11)
const PAGE_3_WITH_17 =
    'c9 14 02 50 03 00 78 8c af b4 00 69 24 54 24 d4 0a 70 11 19 e8 71 61 0d';
// The new calibration is 0c, and page 5 still has the old one.
const PAGE_4_WITH_12 =
    'c9 14 02 50 04 04 0c cc 03 e8 04 b0 51 44 14 01 2c 13 88 00 28 0c 83 0d';
// Without a known old one, it is in both.
const PAGE_5_WITH_12 =
    'c9 14 02 50 05 c0 00 c0 00 c8 80 c0 0b c0 25 c3 11 c0 00 58 00 0c aa 0d';
// Channel B and 500 kbit/s
const PAGE_6_WITH_CAN =
    'c9 14 02 50 06 c0 00 c0 0f c0 8a c2 09 c1 10 c2 07 c0 00 cb 92 11 9b 0d';

// The last bytes of page 7 come from the last answer of the controller.
const LEFTOVERS = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];
const framesOf = ({ received }: SimulatedController) =>
    received
        .filter((x) => x[3] === 0x50)
        .map((x) =>
            x[4] === 7
                ? x.map((y, i) => (i > 10 && LEFTOVERS.includes(i) ? 0 : y))
                : x
        );
const expected = (changes: Record<number, string> = {}) =>
    FRAMES.map((x, i) => fromHex(changes[i + 1] ?? x)).map((x, i) =>
        i === 6 ? x.with(22, 0) : x
    );
const openFile = (
    { settings }: Pick<ReturnType<typeof openTab>, 'settings'>,
    bytes: readonly number[]
) => settings.load(bytes, { file: 'x.ini', time: new Date() });

test('one changed setting', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    await write.write(plan());
    assert.deepEqual(framesOf(device), expected({ 3: PAGE_3_WITH_17 }));
    assert.equal(verdictOf(write), 'stored');
    // The calibration is still what it was, also in the app.
    assert.equal(device.memory[84], 0x0a);
    assert.equal(settings.snapshot().controller!.original[84], 0x0a);
});

// The original software writes the highest 4 bits of all ports as c, so it changes
// this one with every write.
test('ports keep the bits that the original software changes', async () => {
    const { device, plan, settings, write } = await start();
    assert.equal(EXAMPLE[82], 0x58);
    settings.setText('softStartGrade', '9');
    await write.write(plan());
    const [page] = framesOf(device).filter((x) => x[4] === 5);
    assert.equal(page[5 + 82 - 68], 0x58);
    assert.equal(device.memory[82], 0x58);
    assert.equal(verdictOf(write), 'stored');
});

test('a changed calibration goes to its place for writing', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('weakFluxCalibration', '12');
    await write.write(plan());
    assert.deepEqual(framesOf(device), expected({ 4: PAGE_4_WITH_12 }));
    // It is compared where it is read.
    assert.equal(verdictOf(write), 'stored');
    assert.equal(device.memory[84], 12);
    assert.deepEqual(settings.changes(), []);
});

test('a controller that takes it from the other place is noticed', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('weakFluxCalibration', '12');
    device.stores = (next, now) => next.with(84, now[84]);
    await write.write(plan());
    assert.equal(verdictOf(write), 'old');
});

test('whatever is read at the unknown byte is no failure', async () => {
    for (const flux of [
        (written: number) => written,
        (_written: number, now: number) => now,
        () => 0xee,
    ]) {
        const { device, plan, settings, write } = await start();
        device.flux = flux;
        settings.setText('weakFluxCalibration', '12');
        await write.write(plan());
        assert.equal(verdictOf(write), 'stored');
    }
});

test('a file has the same places as what is read', async () => {
    const tab = await start();
    // A file of the original software, saved after the calibration was changed.
    // Opening it there has the same result: the old value.
    openFile(tab, EXAMPLE.with(67, 12));
    assert.equal(tab.form().cannot, 'noChanges');
    openFile(tab, EXAMPLE.with(84, 12));
    assert.equal(tab.form().cannot, 'noChanges');
    assert.ok(tab.form().calibration);
    await tab.write.write(tab.plan({ withCalibration: true }));
    assert.deepEqual(framesOf(tab.device), expected({ 4: PAGE_4_WITH_12 }));
    assert.equal(verdictOf(tab.write), 'stored');
});

test('a backup is written back the same way', async () => {
    const tab = await start();
    tab.settings.setText('weakFluxCalibration', '12');
    await tab.write.write(tab.plan());
    const before = tab.write.snapshot().record!.base;
    tab.device.received = [];
    openFile(tab, before!);
    await tab.write.write(tab.plan({ withCalibration: true }));
    const back = framesOf(tab.device);
    assert.equal(back[3][21], 0x0a);
    // What it had before this write
    assert.equal(back[4][21], 0x0c);
    assert.deepEqual(without(tab.device.memory), without(EXAMPLE));
});

test('without reading first', async () => {
    const tab = await start();
    tab.settings.setText('weakFluxCalibration', '12');
    tab.device.silent = true;
    await until(
        'silence',
        () => tab.controller.snapshot().state === 'noAnswer'
    );
    await tab.blindly();
    assert.deepEqual(
        framesOf(tab.device),
        expected({ 4: PAGE_4_WITH_12, 5: PAGE_5_WITH_12 })
    );
});

test('CAN bus settings only when they are wanted', async () => {
    const tab = await start();
    openFile(tab, EXAMPLE.with(101, 0x11).with(47, 17));
    assert.match(tab.form().can, /channel B, 500 kbit\/s/);
    assert.deepEqual(
        tab.form().checks.map((x) => x.id),
        []
    );
    await tab.write.write(tab.plan());
    assert.deepEqual(framesOf(tab.device), expected({ 3: PAGE_3_WITH_17 }));
    tab.device.received = [];
    openFile(tab, EXAMPLE.with(101, 0x11).with(47, 17));
    // Nothing else is different now.
    assert.equal(tab.form().cannot, 'noChanges');
    const { checks } = tab.form({ withCan: true });
    assert.deepEqual(
        checks.map((x) => x.id),
        ['canSetting']
    );
    assert.match(checks[0].text, /channel A, 250 kbit\/s.*channel B, 500/);
    await tab.write.write(tab.plan({ withCan: true }));
    assert.deepEqual(
        framesOf(tab.device),
        expected({ 3: PAGE_3_WITH_17, 6: PAGE_6_WITH_CAN })
    );
    assert.equal(verdictOf(tab.write), 'stored');
    assert.equal(tab.device.memory[101], 0x11);
});

test('CAN bus settings that change by themselves are noticed', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    // Not only another channel, because that one is of the blue adapter.
    device.stores = (next) => next.with(101, 0x10);
    await write.write(plan());
    assert.equal(verdictOf(write), 'memory');
    await write.check(true);
    assert.equal(verdictOf(write), 'otherData');
});

test('live data is asked for with the calibration of the controller', async () => {
    // Different numbers in every place that could be mixed up
    const memory = EXAMPLE.with(33, 1).with(67, 2).with(84, 5);
    const { controller, device } = await start(memory);
    let count = 0;
    controller.live().subscribe(() => (count += 1));
    await until('live data', () => count > 2);
    const show = device.received.findLast((x) => x[3] === 0x53);
    assert.deepEqual(
        show,
        fromHex(
            'c9 14 02 53 48 4f 57 00 00 00 00 00 aa 00 00 00 05 aa 05 d2 00 51 5f 0d'
        )
    );
});

test('the times that were not changed for tests', async () => {
    const { timing } = new ControllerService();
    const { presence, timing: standard } = new WriteService();
    assert.equal(standard.pause, 100);
    assert.equal(standard.answer, 3000);
    assert.deepEqual(presence.timing, {
        gone: 3000,
        slept: 30000,
    });
    assert.equal(standard.reads, 6);
    assert.equal(standard.silentReads, 3);
    assert.equal(timing.writeTimeout, 2000);
    assert.equal(timing.channel, 500);
    // Most updates of the firmware are finished before the adapter changes its channel.
    assert.ok(timing.readAttempts * timing.readTimeout >= 9000);
    const { device, plan, settings, write } = await start();
    // This one says when pages come faster than from the original software.
    device.gap = 100;
    write.timing.pause = standard.pause;
    settings.setText('polePairs', '17');
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    assert.deepEqual(device.wrong, []);
});

test('the simulated controller notices mistakes', async () => {
    const device = new SimulatedController(EXAMPLE);
    const send = (x: string) =>
        device.port.sendBytes(Uint8Array.from(fromHex(x)));
    device.gap = 100;
    await send(FRAMES[0]);
    await send(FRAMES[1]);
    // With another calibration
    await send(
        'c9 14 02 53 48 4f 57 00 00 00 00 00 aa 00 00 00 05 aa 05 d2 00 51 5f 0d'
    );
    await send(
        'c9 14 02 4c 44 47 45 54 01 00 00 00 00 00 00 00 00 00 00 00 00 00 80 0d'
    );
    assert.match(device.wrong[0], /too early/);
    assert.match(device.wrong[1], /other calibration/);
    assert.match(device.wrong[2], /LDGET with something else/);
    await wait(2);
    assert.equal(writeField(EXAMPLE, fields.polePairs, 17)[47], 17);
});
