import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import {
    beginTest,
    EXAMPLE,
    endTest,
    openTab,
    outcomeOf,
    start,
    storage,
    stored,
    verdictOf,
} from './write-tab';
import {
    afterStep,
    cannotUnlock,
    limitRange,
    StepOutcome,
    unlocked,
    unlockPlan,
    UnlockStep,
} from '../src/controller/unlock';
import { BLUE_ADAPTER } from '../src/controller/can-setting';
import { di } from 'fudgel';
import { FieldName, fieldNames, fields } from '../src/fields';
import { isSameSettings } from '../src/controller/write-order';
import { PreferenceService } from '../src/services/preference.service';
import { readField, writeField } from '../src/controller/field-values';
import type { ControllerRecord } from '../src/controller/write-state';
import { SELF_LEARNING } from '../src/controller/risks';
import { until } from './helpers';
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

const sentPages = ({ device }: Begun) => device.pages.length;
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
    assert.equal(t.device.resets, 4);
    assert.equal(t.device.pages.length, 28);
    assert.deepEqual(undervoltages(t), [550, 550, 550, 21]);
    assert.deepEqual([t.device.limits[7], t.device.limits[17]], [LIMIT, LIMIT]);
    assert.equal(verdictOf(t.write), 'kept');
    assert.equal(t.write.snapshot().task, null);

    // One backup, and nobody can open the 2.1 V later.
    const { backups } = t.write.snapshot();
    assert.equal(backups.length, 1);
    isSame(backups[0].before!, LOCKED);
    isSame(backups[0].sent, GOAL);
    assert.deepEqual(backups[0].fields, ['brand']);
    assert.ok(outcomeOf(t.write)!.details.some((x) => /Brand: .*→/.test(x)));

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
    assert.deepEqual([t.device.limits[7], t.device.limits[17]], [LIMIT, LIMIT]);
});

test('version 30 does not get it either when it did not store the brand', async () => {
    const t = await begin('30');
    // For whatever reason
    t.device.before = () => {
        t.device.forgets = sentPages(t) >= 7 && sentPages(t) < 14;
    };
    await t.write.unlock(LOCKED, LIMIT);
    assert.equal(resultOf(t), 'unlocked');
    isSame(t.device.memory, GOAL);
    assert.deepEqual(undervoltages(t), [550, 550, 550]);

    // Or when it never took it
    beginTest();
    const other = await begin('30');
    other.device.stores = (next) => withBrand(next, 15);
    await other.write.unlock(LOCKED, LIMIT);
    assert.equal(resultOf(other), 'locked');
    assert.ok(!undervoltages(other).includes(21));
});

test('when 2.1 V are stored after all, the right value goes back at once', async () => {
    const t = await begin('other');
    await t.write.unlock(LOCKED, LIMIT);
    assert.deepEqual(undervoltages(t), [550, 550, 550, 21, 550]);
    assert.equal(readField(t.device.memory, fields.underVoltage), 55);
    // It keeps the brand, and nothing else is wrong.
    isSame(t.device.memory, LOCKED);
    assert.equal(resultOf(t), 'locked');
});

test('it also goes back when the controller did not restart', async () => {
    for (const version of ['94', 'other'] as const) {
        beginTest();
        const t = await begin(version);
        t.device.before = () => {
            t.device.obeysReset = sentPages(t) !== 28;
        };
        await t.write.unlock(LOCKED, LIMIT);
        assert.deepEqual(undervoltages(t), [550, 550, 550, 21, 550]);
        isSame(t.device.memory, version === '94' ? GOAL : LOCKED);
        assert.equal(resultOf(t), version === '94' ? 'unlocked' : 'locked');
    }
});

test('leaving the page does not change a running unlock', async () => {
    const t = await begin();
    const seen: unknown[] = [];
    t.device.before = () => {
        t.write.closeUnlock();
        seen.push(t.write.snapshot().unlock);
    };
    await t.write.unlock(LOCKED, LIMIT);
    assert.ok(seen.length > 28 && seen.every(Boolean));
    assert.equal(resultOf(t), 'unlocked');
    t.write.closeUnlock();
    assert.equal(t.write.snapshot().unlock, null);
});

test('a backup that is gone or different after a step stops the next one', async () => {
    for (const change of [
        () => stored.delete('writeBackups'),
        () =>
            stored.set(
                'writeBackups',
                JSON.stringify(
                    JSON.parse(stored.get('writeBackups')!),
                    (name, x) => (name === 'sent' ? x.with(30, x[30] ^ 1) : x)
                )
            ),
    ]) {
        beginTest();
        const t = await begin();
        t.device.rebooted = () => {
            t.device.restart();
            change();
        };
        await t.write.unlock(LOCKED, LIMIT);
        assert.equal(resultOf(t), 'failed');
        assert.equal(sentPages(t), 7);
    }
});

test('a wrong backup stops it before the first byte', async () => {
    const t = await begin();
    const { setItem } = storage;
    // One byte of the only way back is different there.
    storage.setItem = (key: string, value: string) =>
        setItem(
            key,
            key === 'writeBackups'
                ? JSON.stringify(JSON.parse(value), (name, x) =>
                      name === 'before' ? x.with(30, x[30] ^ 1) : x
                  )
                : value
        );

    try {
        await t.write.unlock(LOCKED, LIMIT);
    } finally {
        storage.setItem = setItem;
    }

    assert.equal(resultOf(t), 'notStarted');
    assert.equal(sentPages(t), 0);
    assert.match(t.write.snapshot().failure!.text, /REV_4711/);
});

test('a fault stops it, and the text is not about the page for writing', async () => {
    const t = await begin();
    t.device.faults = 1 << 9;
    await t.write.unlock(LOCKED, LIMIT);
    assert.equal(resultOf(t), 'notStarted');
    assert.equal(sentPages(t), 0);
    assert.match(
        t.write.snapshot().failure!.text,
        /So Revvia stopped\. \(REV_4752/
    );
});

test('after a write without a restart, it asks for one first', async () => {
    const t = await begin();
    t.device.setsFault = false;
    t.settings.setText('overvoltage', '60');
    const plan = t.plan();
    await t.write.write({ ...plan, factory: plan.desired });
    const shown = t.settings.snapshot().controller!.original;
    assert.equal(readField(shown, fields.overvoltage), 60);
    assert.equal(t.write.cannotUnlock(shown), 'restart');
    await t.write.unlock(shown, LIMIT);
    assert.equal(sentPages(t), 7);
    assert.equal(resultOf(t), 'notStarted');
    t.write.closeUnlock();

    // The vehicle was turned off and on.
    t.disconnect();
    t.device.restart();
    await t.connect(t.device);
    assert.equal(
        t.write.cannotUnlock(t.settings.snapshot().controller!.original),
        'which'
    );
    await t.write.answer(t.write.snapshot().record!.id, true, true);
    const now = t.settings.snapshot().controller!.original;
    isSame(now, LOCKED);
    assert.equal(t.write.cannotUnlock(now), null);
    await t.write.unlock(now, LIMIT);
    isSame(t.device.memory, GOAL);
});

test('a message that was closed is no dead end', async () => {
    for (const isLost of [false, true]) {
        beginTest();
        di(PreferenceService).setNeedsProof(false);
        const t = await begin();
        const original = () => t.settings.snapshot().controller!.original;

        if (isLost) {
            // A write that never arrived. It has the settings from before, and nothing
            // is left to do but to restart it.
            t.device.setsFault = false;
            t.device.loss = (direction, bytes) =>
                direction === 'in' && bytes[3] === 0x50 && bytes[4] === 1
                    ? 'lost'
                    : 'ok';
            await t.write.unlock(LOCKED, LIMIT);
            assert.equal(resultOf(t), 'notRestarted');
            t.write.closeUnlock();
            t.device.loss = () => 'ok';
        } else {
            t.settings.setText('overvoltage', '60');
            const plan = t.plan();
            await t.write.write({ ...plan, factory: plan.desired });
        }

        await t.write.close();
        t.disconnect();
        t.device.restart();
        await t.connect(t.device);
        // What the page for writing asks by itself
        assert.equal(t.asked(false), null);
        assert.equal(
            t.write.cannotUnlock(original()),
            isLost ? 'restart' : 'which'
        );
        t.write.showObstacle(original());
        await until('the question', () => !!t.asked(false));
        const { id } = t.asked(false)!;
        await t.write.answer(id, true, true);
        assert.equal(t.write.cannotUnlock(original()), null);
        await t.write.unlock(original(), LIMIT);
        assert.equal(resultOf(t), 'unlocked');
        isSame(t.device.memory, GOAL);
    }
});

test('when nothing is left to do, it asks once more', async () => {
    const t = await begin();
    t.device.setsFault = false;
    t.settings.setText('overvoltage', '60');
    const plan = t.plan();
    await t.write.write({ ...plan, factory: plan.desired });
    await t.write.checkAnyway();
    assert.equal(verdictOf(t.write), 'unproven');
    const { original } = t.settings.snapshot().controller!;

    for (const isClosed of [false, true]) {
        if (isClosed) {
            // Nobody is faster than the page.
            await new Promise((resolve) => setTimeout(resolve, 50));
            await t.write.close();
            await until('closed', () => t.write.snapshot().records[0].isClosed);
        }

        t.disconnect();
        await t.connect(t.device);
        assert.equal(t.asked(false), null);
        assert.equal(t.write.cannotUnlock(original), 'restart');
        t.write.showObstacle(original);
        await until('the question', () => !!t.asked(false));
        // The page shows what it is about.
        await until('the record', () => !!t.write.snapshot().record);
        assert.equal(t.write.snapshot().record!.isClosed, false);
    }

    t.device.restart();
    await t.write.answer(t.asked(false)!.id, true, true);
    const now = t.settings.snapshot().controller!.original;
    isSame(now, LOCKED);
    assert.equal(t.write.cannotUnlock(now), null);
});

test('it can be done when another program locked the controller', async () => {
    const other = await start([...OPEN]);
    other.device.setsFault = true;
    other.settings.setText('polePairs', '17');
    await other.write.write(other.plan(), undefined, true);
    assert.equal(verdictOf(other.write), 'kept');
    other.disconnect();
    other.device.version = '94';
    other.device.limits = { 7: 250, 17: 250 };
    other.device.memory = [...withBrand(other.device.memory, 15)];
    other.device.restart();
    await other.connect(other.device);
    await other.write.answer(other.write.snapshot().record!.id, true, true);
    const now = other.settings.snapshot().controller!.original;
    assert.equal(other.write.cannotUnlock(now), null);
    await other.write.unlock(now, LIMIT);
    assert.equal(resultOf(other), 'unlocked');
    isSame(other.device.memory, unlocked(now));
});

test('wherever the connection ends, no setting changes', async () => {
    const isDone = (settings: readonly number[]) =>
        isSameSettings(settings, LOCKED) || isSameSettings(settings, GOAL);

    for (const version of ['94', '30'] as const) {
        const count = version === '94' ? 28 : 14;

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
        if (t.device.pages.length === 27) {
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

test('silence after the restart message is no proof', async () => {
    const t = await begin();
    t.device.setsFault = false;
    t.device.rebooted = () => {
        t.device.silent = true;
        setTimeout(() => (t.device.silent = false), 500);
    };
    await t.write.unlock(LOCKED, LIMIT);
    assert.equal(resultOf(t), 'notRestarted');
    assert.equal(sentPages(t), 7);
});

test('it is not restarted when a port has self-learning by then', async () => {
    const t = await begin();
    const port = fieldNames.find((x) => x.endsWith('Program'))!;
    t.device.stores = (next) => [...set(next, port, SELF_LEARNING)];
    await t.write.unlock(LOCKED, LIMIT);
    assert.equal(resultOf(t), 'failed');
    assert.equal(t.device.resets, 0);
    assert.match(t.write.snapshot().failure!.text, /REV_4737/);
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
    assert.equal(resultOf(t), 'unstored');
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
    assert.equal(resultOf(t), 'notStarted');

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
    const cannot = (
        settings: readonly number[],
        changes: Partial<Parameters<typeof cannotUnlock>[1]> = {}
    ) =>
        cannotUnlock(settings, {
            faults: [],
            isAsked: false,
            isBridge: false,
            known: null,
            ...changes,
        });
    assert.equal(cannot(LOCKED), null);
    assert.equal(cannot(OPEN), 'notLocked');
    assert.equal(cannot(LOCKED, { isBridge: true }), 'adapter');
    assert.equal(cannot(LOCKED, { isAsked: true }), 'which');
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
        ['phaseCurrentMax', 15001],
        ['busCurrentLimit', 1000],
        ['sportCurrentLimit', 1001],
    ] as const) {
        assert.equal(cannot(set(LOCKED, name, value)), 'unusual', name);
    }

    // 5001, more than anybody can type
    assert.equal(cannot(LOCKED.with(22, 19).with(23, 137)), 'unusual');
    assert.equal(cannot(set(LOCKED, 'sportCurrentLimit', 1000)), null);

    // The blue adapter shows 12450 for everything above it.
    const blue = BLUE_ADAPTER.reduce(
        (x, [at, value]) => x.with(at, value),
        [...LOCKED]
    );
    assert.equal(cannot(set(LOCKED, 'phaseCurrentMax', 12450)), null);
    assert.equal(cannot(set(blue, 'phaseCurrentMax', 12450)), 'unusual');
    assert.equal(cannot(set(blue, 'phaseCurrentMax', 12449)), null);

    // What a write left, until the controller was restarted
    const known = {
        faultStays: false,
        isRestarted: true,
        isUnread: false,
        now: LOCKED,
    } as unknown as ControllerRecord;
    assert.equal(cannot(LOCKED, { known }), null);

    for (const change of [
        { isRestarted: false },
        { mayBeMixed: true },
        { isUnread: true },
        { now: OPEN },
    ]) {
        assert.equal(
            cannot(LOCKED, { known: { ...known, ...change } }),
            'restart'
        );
    }

    assert.equal(cannot(LOCKED, { faults: [9], known }), 'restart');
    assert.equal(
        cannot(LOCKED, { faults: [9], known: { ...known, faultStays: true } }),
        'fault'
    );
    assert.equal(cannot(LOCKED, { faults: [5] }), 'fault');
    assert.equal(cannot(LOCKED, { faults: [0] }), null);
});

test('not through Revvia CAN Bridge', () => {
    const tab = (isBridge: boolean) =>
        openTab(navigator.locks, { isBridge: () => isBridge });
    assert.equal(tab(true).write.cannotUnlock(LOCKED), 'adapter');
    assert.equal(tab(false).write.cannotUnlock(LOCKED), null);
});

test('what comes after each step', () => {
    const sent = (step: UnlockStep) =>
        unlockPlan(step, LOCKED, LOCKED, LIMIT).desired;
    const after = (step: UnlockStep, changes: Partial<StepOutcome> = {}) =>
        afterStep(step, {
            before: LOCKED,
            isRestarted: true,
            limit: LIMIT,
            now: LOCKED,
            shown: sent(step),
            ...changes,
        });
    const WRONG = set(LOCKED, 'polePairs', 17);
    const MAGIC = set(LOCKED, 'underVoltage', 2.1);
    assert.equal(after('limits'), 'brand');
    assert.equal(after('brand'), 'brandAgain');
    assert.equal(after('brandAgain'), 'undervoltage');
    assert.equal(after('undervoltage'), 'locked');
    assert.equal(after('restore'), 'locked');

    for (const step of [
        'limits',
        'brand',
        'brandAgain',
        'undervoltage',
        'restore',
    ] as const) {
        assert.equal(after(step, { now: GOAL }), 'unlocked');
        assert.equal(after(step, { isRestarted: false }), 'notRestarted');
        assert.equal(
            after(step, { isRestarted: false, now: GOAL }),
            'notRestarted'
        );
        assert.equal(
            after(step, { now: WRONG }),
            step === 'limits' ? 'unstored' : 'different'
        );
        assert.equal(after(step, { shown: LOCKED }), 'locked');

        // Only this one can be why it is there.
        for (const isRestarted of [true, false]) {
            assert.equal(
                after(step, { isRestarted, now: MAGIC }) === 'restore',
                step === 'undervoltage'
            );
        }
    }

    // It kept the limit as a setting, so this isn't the factory mode.
    assert.equal(after('limits', { now: sent('limits') }), 'different');
});

test('the limit is above both currents', () => {
    assert.deepEqual(limitRange(LOCKED), { max: 1000, min: 251 });
    assert.deepEqual(limitRange(set(LOCKED, 'sportCurrentLimit', 300)), {
        max: 1000,
        min: 300,
    });
    assert.deepEqual(unlockPlan('limits', LOCKED, LOCKED, 300).fields, [
        'busCurrentLimit',
    ]);
    assert.deepEqual(unlockPlan('brandAgain', LOCKED, LOCKED, 300).fields, [
        'brand',
    ]);
    assert.deepEqual(unlockPlan('undervoltage', LOCKED, LOCKED, 300).fields, [
        'brand',
        'busCurrentLimit',
        'underVoltage',
    ]);
});
