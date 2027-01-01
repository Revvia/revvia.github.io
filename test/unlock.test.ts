import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { beginTest, EXAMPLE, endTest, start, verdictOf } from './write-tab';
import {
    cannotUnlock,
    limitRange,
    unlocked,
    unlockPlan,
} from '../src/controller/unlock';
import { di } from 'fudgel';
import { FieldName, fieldNames, fields } from '../src/fields';
import { isSameSettings } from '../src/controller/write-order';
import { PreferenceService } from '../src/services/preference.service';
import { readField, writeField } from '../src/controller/field-values';
import { SELF_LEARNING } from '../src/controller/risks';
import { SimulatedController } from './write-controller';

// Ending the factory mode, with a simulated controller that has it like the firmware 94
// or 30, see docs/read-only-settings.md.

beforeEach(beginTest);
afterEach(() => {
    di(PreferenceService).setNeedsProof(false);
    endTest();
});

const LIMIT = 550;
const set = (settings: readonly number[], name: FieldName, value: number) =>
    writeField(settings, fields[name], value);
const withBrand = (settings: readonly number[], brand: number) =>
    settings.with(1, (settings[1] & 15) | (brand << 4));
const sport = (settings: readonly number[]) =>
    readField(settings, fields.sportCurrentLimit);
// 250 A are stored, and the hidden limit is 120 A. So a usual write would cut them.
const OPEN = set(
    set(withBrand(EXAMPLE, 0), 'busCurrentLimit', 250),
    'sportCurrentLimit',
    250
);
const LOCKED = withBrand(OPEN, 15);
const GOAL = unlocked(LOCKED);

const begin = async (version: SimulatedController['version'] = '94') => {
    const tab = await start(LOCKED);
    tab.device.version = version;
    tab.device.setsFault = true;
    tab.device.limits = { 2: 860, 7: 120, 9: 9960, 17: 120, 22: 3000 };

    return tab;
};
type Begun = Awaited<ReturnType<typeof begin>>;
const resultOf = ({ write }: Begun) => write.snapshot().unlock?.result;
const isSame = (a: readonly number[], b: readonly number[]) =>
    assert.ok(isSameSettings(a, b), `${a}\n${b}`);
const undervoltages = ({ device }: Begun) =>
    device.pages
        .filter((x) => x.page === 1)
        .map(({ bytes }) => bytes[11] * 256 + bytes[12]);

test('ends the factory mode of version 94, and nothing else changes', async () => {
    const t = await begin();
    await t.write.unlock(LOCKED, LIMIT);
    assert.equal(t.write.snapshot().failure, null);
    assert.equal(resultOf(t), 'unlocked');
    isSame(t.device.memory, GOAL);
    isSame(t.settings.snapshot().controller!.original, GOAL);
    assert.equal(t.device.resets, 3);
    assert.equal(t.device.pages.length, 21);
    assert.deepEqual(undervoltages(t).slice(0, 2), [
        undervoltages(t)[0],
        undervoltages(t)[0],
    ]);
    assert.equal(undervoltages(t)[2], 21);
    assert.deepEqual([t.device.limits[7], t.device.limits[17]], [LIMIT, LIMIT]);
    assert.equal(verdictOf(t.write), 'kept');
    assert.equal(t.write.snapshot().task, null);

    // One backup, and nobody can open the 2.1 V later.
    const { backups } = t.write.snapshot();
    assert.equal(backups.length, 1);
    isSame(backups[0].before!, LOCKED);
    isSame(backups[0].sent, GOAL);

    // Now it stores settings, up to the new limit.
    t.settings.setText('sportCurrentLimit', '400');
    await t.write.write(t.plan(), undefined, true);
    assert.equal(verdictOf(t.write), 'kept');
    assert.equal(sport(t.device.memory), 400);
});

test('version 30 never gets an undervoltage of 2.1 V', async () => {
    const t = await begin('30');
    await t.write.unlock(LOCKED, LIMIT);
    assert.equal(resultOf(t), 'unlocked');
    isSame(t.device.memory, GOAL);
    assert.equal(t.device.resets, 2);
    assert.ok(!undervoltages(t).includes(21));
    assert.equal(verdictOf(t.write), 'kept');
});

test('when 2.1 V are stored after all, the right value goes back at once', async () => {
    const t = await begin('other');
    await t.write.unlock(LOCKED, LIMIT);
    assert.equal(undervoltages(t).length, 4);
    assert.equal(undervoltages(t)[2], 21);
    assert.equal(readField(t.device.memory, fields.underVoltage), 55);
    // It keeps the brand, and nothing else is wrong.
    isSame(t.device.memory, LOCKED);
    assert.equal(resultOf(t), 'locked');
});

test('wherever the connection ends, no setting changes', async () => {
    const isDone = (settings: readonly number[]) =>
        isSameSettings(settings, LOCKED) || isSameSettings(settings, GOAL);

    for (const version of ['94', '30'] as const) {
        const count = version === '94' ? 21 : 14;

        for (let pages = 1; pages <= count; pages += 1) {
            beginTest();
            const t = await begin(version);
            t.device.before = (_count, command) => {
                if (
                    command.startsWith('P') &&
                    t.device.pages.length === pages - 1
                ) {
                    setTimeout(t.disconnect);
                }
            };
            await t.write.unlock(LOCKED, LIMIT);
            assert.equal(resultOf(t), 'failed', `${version}, ${pages}`);
            t.device.restart();
            assert.ok(isDone(t.device.memory), `${version}, ${pages}`);
            assert.equal(
                readField(t.write.snapshot().record!.wanted, fields.brand),
                0
            );
            t.write.closeUnlock();
            endTest();
        }
    }
});

test('when the 2.1 V stay because the connection ended, the way back is known', async () => {
    const t = await begin('other');
    t.device.before = () => {
        if (t.device.pages.length === 20) {
            setTimeout(t.disconnect);
        }
    };
    await t.write.unlock(LOCKED, LIMIT);
    assert.equal(resultOf(t), 'failed');
    t.device.before = () => {};
    t.device.restart();
    assert.equal(readField(t.device.memory, fields.underVoltage), 2.1);
    await t.connect(t.device);
    const { id } = t.write.snapshot().record!;
    await t.write.answer(id, true, true);
    const { record, task } = t.write.snapshot();
    assert.equal(task, 'problem');
    isSame(record!.wanted, GOAL);
});

test('without a sign of a restart, it stops after the first write', async () => {
    const t = await begin();
    t.device.obeysReset = false;
    await t.write.unlock(LOCKED, LIMIT);
    assert.equal(resultOf(t), 'notRestarted');
    assert.equal(t.device.pages.length, 7);
    assert.equal(t.device.resets, 1);
    t.device.restart();
    isSame(t.device.memory, LOCKED);
});

test('without the memory fault, the first and the last restart are still seen', async () => {
    const t = await begin();
    t.device.setsFault = false;
    await t.write.unlock(LOCKED, LIMIT);
    assert.equal(resultOf(t), 'unlocked');
    // In version 30, nothing shows the second one.
    beginTest();
    const old = await begin('30');
    old.device.setsFault = false;
    await old.write.unlock(LOCKED, LIMIT);
    assert.equal(resultOf(old), 'notRestarted');
    assert.ok(!undervoltages(old).includes(21));
});

test('it stops when something else changes', async () => {
    const t = await begin();
    t.device.rebooted = () => {
        t.device.restart();
        t.device.memory = [...set(t.device.memory, 'polePairs', 17)];
        t.device.running = [...t.device.memory];
    };
    await t.write.unlock(LOCKED, LIMIT);
    assert.equal(resultOf(t), 'different');
    assert.equal(t.device.pages.length, 7);
    assert.equal(t.write.snapshot().task, 'problem');
});

test('a motor that starts to turn ends it before the next write', async () => {
    const t = await begin();
    t.device.rebooted = () => {
        t.device.restart();
        t.device.rpm = 20;
    };
    await t.write.unlock(LOCKED, LIMIT);
    assert.equal(resultOf(t), 'failed');
    assert.equal(t.device.pages.length, 7);
    assert.match(t.write.snapshot().failure!.text, /REV_4706/);
});

test('nothing is sent when it does not fit any more', async () => {
    const t = await begin();
    // The user saw something else.
    await t.write.unlock(set(LOCKED, 'polePairs', 17), LIMIT);
    assert.equal(resultOf(t), 'failed');

    for (const [settings, limit, error] of [
        [LOCKED, 250, /REV_4750/],
        [LOCKED, 1001, /REV_4750/],
        [LOCKED, 300.5, /REV_4750/],
        [OPEN, LIMIT, /REV_4751/],
    ] as const) {
        t.write.closeUnlock();
        await t.write.unlock(settings, limit);
        assert.match(t.write.snapshot().failure!.text, error);
    }

    assert.equal(t.device.pages.length, 0);
    assert.equal(t.write.snapshot().backups.length, 0);
});

test('it refuses what it can not keep or what is dangerous', () => {
    const cannot = (settings: readonly number[], isBridge = false) =>
        cannotUnlock(settings, null, isBridge);
    assert.equal(cannot(LOCKED), null);
    assert.equal(cannot(OPEN), 'notLocked');
    assert.equal(cannot(LOCKED, true), 'adapter');
    // As from the CAN bus
    assert.equal(
        cannot(LOCKED.with(0, 0).with(49, 0).with(50, 0).with(101, 0)),
        'adapter'
    );
    const port = fieldNames.find((x) => x.endsWith('Program'))!;
    assert.equal(cannot(set(LOCKED, port, SELF_LEARNING)), 'learning');

    for (const [name, value] of [
        ['underVoltage', 2.1],
        ['overvoltage', 200.1],
        ['phaseCurrentMax', 12451],
        ['busCurrentLimit', 1000],
        ['sportCurrentLimit', 1001],
    ] as const) {
        assert.equal(cannot(set(LOCKED, name, value)), 'unusual', name);
    }

    assert.equal(cannot(set(LOCKED, 'sportCurrentLimit', 1000)), null);
});

test('the limit is above both currents', () => {
    assert.deepEqual(limitRange(LOCKED), { max: 1000, min: 251 });
    assert.deepEqual(limitRange(set(LOCKED, 'sportCurrentLimit', 300)), {
        max: 1000,
        min: 300,
    });
    assert.deepEqual(unlockPlan('undervoltage', LOCKED, LOCKED, 300).fields, [
        'brand',
        'busCurrentLimit',
        'underVoltage',
    ]);
});
