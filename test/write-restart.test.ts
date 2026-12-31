import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import {
    beginTest,
    endTest,
    EXAMPLE,
    outcomeOf,
    start,
    verdictOf,
} from './write-tab';
import { fields } from '../src/fields';
import { di } from 'fudgel';
import { isRestartReply } from '../src/controller/protocol';
import { mayRestart } from '../src/controller/write-plan';
import { PreferenceService } from '../src/services/preference.service';
import { readField, writeField } from '../src/controller/field-values';
import { text, until } from './helpers';
import { WriteService } from '../src/services/write.service';

// Restarting the controller after a write, and what counts as a proof of it. The
// simulated one answers RESET before it restarts, and until then it returns what
// was sent, like the firmware.

beforeEach(() => {
    beginTest();
    // Most of these are about the proof. Usually, matching settings are enough.
    di(PreferenceService).setNeedsProof(true);
});
afterEach(() => {
    di(PreferenceService).setNeedsProof(false);
    endTest();
});

const commandsOf = (received: number[][]) =>
    received.map((x) =>
        x[3] === 0x50 ? `P${x[4]}` : String.fromCharCode(...x.slice(3, 7))
    );
const PAGES = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7'];

const begin = async () => {
    const tab = await start();
    tab.device.setsFault = true;
    tab.settings.setText('polePairs', '17');

    return tab;
};
type Begun = Awaited<ReturnType<typeof begin>>;

// Everything as after a write without a restart, and nothing was sent twice.
const isLeftToTheUser = (
    { device, write }: Begun,
    resets: number,
    failureId: string | undefined = resets ? undefined : 'notRestarted'
) => {
    const { failure, record } = write.snapshot();
    assert.equal(failure?.id, failureId);
    assert.equal(record!.isRestarted, false);
    assert.notEqual(outcomeOf(write)!.level, 'ok');
    assert.match(outcomeOf(write)!.steps.join(), /Turn the vehicle off, give/);
    assert.equal(device.resets, resets);
    assert.equal(device.pages.length, 7);
};

test('only the whole answer to RESET counts', () => {
    assert.ok(isRestartReply([0x0d, 0xfe, 0xef, 0]));

    for (const near of [
        [0x0c, 0xfe, 0xef],
        [0x0d, 0x50, 0xef],
        [0x0d, 0xfe, 0x00],
    ]) {
        assert.ok(!isRestartReply(near));
    }
});

test('writes, restarts and compares, each once and in this order', async () => {
    const { device, plan, settings, write } = await begin();
    device.received = [];
    const phases: string[] = [];
    write
        .state()
        .subscribe(
            ({ phase }) => phase === phases.at(-1) || phases.push(phase)
        );
    await write.write(plan(), undefined, true);
    assert.equal(write.snapshot().failure, null);
    assert.deepEqual(phases, [
        'idle',
        'reading',
        'sending',
        'verifying',
        'restarting',
        'verifying',
        'idle',
    ]);
    assert.equal(verdictOf(write), 'kept');
    assert.equal(outcomeOf(write)!.level, 'ok');
    assert.equal(readField(device.memory, fields.polePairs), 17);
    assert.equal(
        readField(settings.snapshot().controller!.original, fields.polePairs),
        17
    );
    const commands = commandsOf(device.received);
    const first = commands.indexOf('P1');
    assert.deepEqual(commands.slice(first, first + 17), [
        ...PAGES,
        ...['LDGE', 'LDGE', 'SHOW'],
        // The motor stands still, right before it
        ...['LDGE', 'SHOW', 'RESE'],
        // The proof, and then the comparison
        ...['LDGE', 'SHOW', 'LDGE', 'LDGE'],
    ]);
    assert.equal(device.resets, 1);
    assert.equal(device.pages.length, 7);
    assert.deepEqual(
        device.received.find((x) => x[3] === 0x52),
        [
            ...[0xc9, 0x14, 2, 0x52, 0x45, 0x53, 0x45, 0x54],
            ...new Array(14).fill(0),
            ...[0x8a, 0x0d],
        ]
    );
});

test('gives the controller time to store, and to restart', async () => {
    const { device, plan, write } = await begin();
    write.timing.store = 60;
    write.timing.start = 80;
    const times: [string, number][] = [];
    device.before = (_count, command) =>
        void times.push([command, performance.now()]);
    await write.write(plan(), undefined, true);
    const at = times.findIndex(([x]) => x === 'RESET');
    const stored = times.findLastIndex(([x]) => x.startsWith('P'));
    assert.ok(times[at][1] - times[stored][1] >= 58);
    assert.ok(times[at + 1][1] - times[at][1] >= 78);
});

test('without the user wanting it, nothing is restarted', async () => {
    const { device, plan, write } = await begin();
    await write.write(plan());
    assert.equal(device.resets, 0);
    assert.equal(verdictOf(write), 'memory');
});

test('a late restart is waited for', async () => {
    const { device, plan, write } = await begin();
    device.rebootDelay = 45;
    write.timing.looks = 30;
    await write.write(plan(), undefined, true);
    assert.equal(verdictOf(write), 'kept');
    assert.equal(device.resets, 1);
});

test('the answer alone is no proof', async () => {
    const t = await begin();
    // It answers, but what was sent is still there, and so is the fault.
    t.device.forgets = true;
    t.device.rebooted = () => {};
    await t.write.write(t.plan(), undefined, true);
    assert.equal(verdictOf(t.write), 'memory');
    isLeftToTheUser(t, 1);
    // The way with the switch still finds the truth.
    t.device.restart();
    await t.write.check(true);
    assert.equal(verdictOf(t.write), 'old');
});

test('a refusal and a fault that was never there are no proof', async () => {
    const refused = await begin();
    refused.device.obeysReset = false;
    await refused.write.write(refused.plan(), undefined, true);
    isLeftToTheUser(refused, 1);
    beginTest();
    const silent = await begin();
    silent.device.setsFault = false;
    await silent.write.write(silent.plan(), undefined, true);
    assert.equal(verdictOf(silent.write), 'stored');
    assert.equal(silent.write.snapshot().record!.isRestarted, false);
    // Many never report it. So that is no failure, and the page says what is known.
    assert.equal(silent.write.snapshot().failure, null);
    const { buttons, details, level } = outcomeOf(silent.write)!;
    assert.equal(level, 'warning');
    assert.ok(buttons.includes('anyway'));
    assert.ok(details.includes(text('write.stored.unproven')));
    assert.equal(silent.device.resets, 1);
});

test('a drive that starts clears the fault, and is no proof', async () => {
    const t = await begin();
    t.device.rebooted = () => {
        t.device.faults = 0;
        t.device.rpm = 40;
    };
    await t.write.write(t.plan(), undefined, true);
    assert.equal(t.write.snapshot().record!.isRestarted, false);
    assert.equal(t.write.snapshot().failure, null);
    assert.equal(t.device.resets, 1);
});

test('nothing is restarted while the motor turns', async () => {
    const t = await begin();
    t.device.before = (_count, command) => {
        if (command.startsWith('P') && command[1] === '\x07') {
            t.device.rpm = 300;
        }
    };
    await t.write.write(t.plan(), undefined, true);
    assert.match(t.write.snapshot().failure!.text, /REV_4735/);
    isLeftToTheUser(t, 0);
});

test('without live data, nothing is restarted', async () => {
    const t = await begin();
    let isSent = false;
    t.device.before = (_count, command) => {
        isSent ||= command.startsWith('P');
    };
    t.device.loss = (_way, x) => (isSent && x[3] === 0x59 ? 'lost' : 'ok');
    await t.write.write(t.plan(), undefined, true);
    assert.match(t.write.snapshot().failure!.text, /REV_4734/);
    assert.equal(t.device.resets, 0);
});

test('the connection ends with the restart', async () => {
    const t = await begin();
    t.device.rebooted = () => {
        t.device.restart();
        t.unplug();
    };
    await t.write.write(t.plan(), undefined, true);
    isLeftToTheUser(t, 1, 'restart');
    assert.equal(t.write.snapshot().phase, 'idle');
    // The next connection sends nothing of it again, and the user is asked.
    await t.connect(t.device);
    assert.ok(t.asked());
    const { id } = t.write.snapshot().record!;
    await t.write.answer(id, true, true);
    assert.equal(verdictOf(t.write), 'kept');
    assert.equal(t.device.resets, 1);
    assert.equal(t.device.pages.length, 7);
});

test('it never answers again', async () => {
    const t = await begin();
    t.controller.timing.readTimeout = 20;
    t.device.rebooted = () => {
        t.device.restart();
        t.device.silent = true;
    };
    await t.write.write(t.plan(), undefined, true);
    assert.match(t.write.snapshot().failure!.text, /REV_4722/);
    isLeftToTheUser(t, 1, 'restart');
});

test('settings that are not kept are noticed', async () => {
    const lost = await begin();
    lost.device.forgets = true;
    await lost.write.write(lost.plan(), undefined, true);
    assert.equal(lost.write.snapshot().failure, null);
    assert.equal(verdictOf(lost.write), 'old');
    assert.notEqual(outcomeOf(lost.write)!.level, 'ok');
    assert.equal(lost.device.pages.length, 7);
    beginTest();
    const limited = await begin();
    limited.device.limits[2] = 870;
    limited.settings.setText('overvoltage', '90');
    await limited.write.write(limited.plan(), undefined, true);
    assert.equal(verdictOf(limited.write), 'partly');
    assert.equal(outcomeOf(limited.write)!.level, 'problem');
    // A value that the firmware cuts to its hidden limit is named as that.
    assert.ok(
        outcomeOf(limited.write)!.steps.includes(text('write.step.limited'))
    );
    assert.equal(limited.device.resets, 1);
});

test('an interrupted write is not restarted', async () => {
    const t = await begin();
    t.device.before = (_count, command) => {
        if (command.startsWith('P') && command[1] === '\x04') {
            t.unplug();
        }
    };
    await t.write.write(t.plan(), undefined, true);
    assert.equal(t.write.snapshot().failure!.id, 'interrupted');
    assert.equal(t.device.resets, 0);
});

test('the user can restart it later', async () => {
    const t = await begin();
    await t.write.write(t.plan());
    await t.write.restart();
    assert.equal(t.write.snapshot().failure, null);
    assert.equal(verdictOf(t.write), 'kept');
    assert.equal(t.device.resets, 1);
    assert.equal(t.device.pages.length, 7);
});

test('another controller is not restarted', async () => {
    const t = await begin();
    await t.write.write(t.plan());
    await t.turnsOff();
    await t.write.restart();
    assert.match(t.write.snapshot().failure!.text, /REV_4733/);
    assert.equal(t.device.resets, 0);
});

test('the factory mode and self-learning are left to the user', async () => {
    const { device, plan, settings, write } = await begin();
    const usual = plan();
    assert.equal(mayRestart(usual, null), true);
    const { before, desired } = usual;
    const locked = before.with(1, before[1] | 0xf0);
    const learning = writeField(before, fields.portPa11Program, 21);
    const low = writeField(before, fields.underVoltage, 2.1);

    for (const x of [locked, learning, low]) {
        // Also when a write ends it, because that may not be stored
        assert.equal(mayRestart({ ...usual, before: x }, null), false);

        // Or what is known from an earlier write
        for (const name of ['base', 'now', 'wanted']) {
            const known = { base: null, now: null, wanted: before };
            const record = { ...known, [name]: x } as any;
            assert.equal(mayRestart(usual, record), false, name);
            assert.equal(mayRestart(null, record), false, name);
        }
    }

    assert.equal(
        mayRestart(
            {
                ...usual,
                desired: writeField(desired, fields.underVoltage, 2.1),
                fields: ['underVoltage'],
            },
            null
        ),
        false
    );
    // Self-learning ends with this one, and that may not be stored.
    assert.equal(
        mayRestart(
            { ...usual, before: learning, fields: ['portPa11Program'] },
            null
        ),
        false
    );
    settings.setText('underVoltage', '2.1');
    const factory = plan();
    await write.write(
        { ...factory, factory: factory.desired },
        undefined,
        true
    );
    assert.equal(device.pages.length, 7);
    assert.equal(device.resets, 0);
    assert.equal(write.snapshot().failure, null);
});

test('the fault that is gone is the proof, also without an answer to RESET', async () => {
    // Like version 94 through the blue adapter
    const t = await begin();
    t.device.answersReset = false;
    await t.write.write(t.plan(), undefined, true);
    assert.equal(t.write.snapshot().failure, null);
    assert.equal(verdictOf(t.write), 'kept');
    assert.equal(outcomeOf(t.write)!.level, 'ok');
    beginTest();
    const lost = await begin();
    lost.device.answersReset = false;
    lost.device.forgets = true;
    await lost.write.write(lost.plan(), undefined, true);
    assert.equal(verdictOf(lost.write), 'old');
    assert.equal(lost.write.snapshot().record!.isRestarted, true);
    assert.equal(lost.asked(), null);
});

test('without the need for a proof, matching settings are enough', async () => {
    for (const setsFault of [true, false]) {
        di(PreferenceService).setNeedsProof(false);
        const t = await begin();
        t.device.setsFault = setsFault;
        t.device.obeysReset = false;
        await t.write.write(t.plan(), undefined, true);
        assert.equal(t.write.snapshot().failure, null);
        assert.equal(t.write.snapshot().task, null);
        assert.equal(verdictOf(t.write), 'unproven');
        const { buttons, level, steps, title } = outcomeOf(t.write)!;
        assert.equal(title, text('write.verdict.unproven'));
        // The fault that stays shows that it didn't restart.
        assert.equal(level, setsFault ? 'warning' : 'ok');
        assert.deepEqual(steps, [
            ...(setsFault ? [text('write.step.restartNow')] : []),
            text('write.step.test'),
        ]);
        assert.equal(buttons[0], 'close');
        assert.equal(t.device.resets, 1);
        // It stays like that, and a restart by hand is still the better proof.
        await t.write.check();
        assert.equal(verdictOf(t.write), 'unproven');
        t.device.restart();
        await t.write.check(true);
        assert.equal(verdictOf(t.write), 'kept');
        beginTest();
    }
});

test('without the need for a proof, other values are still not fine', async () => {
    di(PreferenceService).setNeedsProof(false);
    const good = await begin();
    await good.write.write(good.plan(), undefined, true);
    // It is still used when there is one.
    assert.equal(verdictOf(good.write), 'kept');
    beginTest();
    const lost = await begin();
    lost.device.forgets = true;
    lost.device.setsFault = false;
    await lost.write.write(lost.plan(), undefined, true);
    assert.equal(verdictOf(lost.write), 'old');
    // It had the new ones before, so it did restart. Nothing is left to compare.
    assert.equal(lost.write.snapshot().task, null);
    assert.equal(outcomeOf(lost.write)!.buttons[0], 'wanted');
});

test('the user can go on without the proof', async () => {
    const t = await begin();
    t.device.rebooted = () => {};
    await t.write.write(t.plan(), undefined, true);
    isLeftToTheUser(t, 1);
    assert.ok(outcomeOf(t.write)!.buttons.includes('anyway'));
    await t.write.checkAnyway();
    assert.equal(t.write.snapshot().failure, null);
    assert.equal(verdictOf(t.write), 'unproven');
    assert.ok(
        outcomeOf(t.write)!.steps.includes(text('write.step.restartNow'))
    );
    assert.ok(!outcomeOf(t.write)!.buttons.includes('anyway'));
    assert.equal(t.device.resets, 1);
    // The next write needs its own answer.
    t.settings.setText('polePairs', '18');
    await t.write.write(t.plan({ faults: [9] }));
    assert.equal(verdictOf(t.write), 'memory');
});

test('another tab turned on self-learning meanwhile', async () => {
    const t = await begin();
    await t.write.write(t.plan());
    const { record } = t.write.snapshot();
    (t.write as any)._store.put({
        ...record!,
        wanted: writeField(record!.wanted, fields.portPa11Program, 21),
    });
    await t.write.restart();
    assert.match(t.write.snapshot().failure!.text, /REV_4737/);
    assert.equal(t.write.snapshot().failure!.id, 'notRestarted');
    assert.equal(t.device.resets, 0);
});

test('a long silence during the restart is still the same controller', async () => {
    const t = await begin();
    await t.write.write(t.plan());
    let isCurrent = true;
    t.device.rebooted = () => {
        t.passes(9000);
        t.device.restart();
        // What was read before must not be used for live data any more.
        isCurrent = t.controller.settingsAreCurrent();
    };
    await t.write.restart();
    assert.equal(isCurrent, false);
    assert.equal(verdictOf(t.write), 'kept');
});

test('the usual waiting times', async () => {
    const { controller, settings, tabLock } = await begin();
    const { timing } = new WriteService(controller, settings, tabLock);
    // Storing takes about 0.6 s, and a restart can begin 1 s after the answer.
    assert.equal(timing.store, 1000);
    assert.equal(timing.start, 4000);
    assert.equal(timing.look, 2000);
    assert.equal(timing.looks, 4);
});

test('looks again after a pause, as long as the fault is there', async () => {
    const t = await begin();
    t.write.timing.look = 60;
    t.device.rebooted = () => {};
    const reads: number[] = [];
    t.device.before = (_count, command) => {
        if (command === 'LDGET' && t.device.resets) {
            reads.push(performance.now());
        }
    };
    await t.write.write(t.plan(), undefined, true);
    // The last two compare.
    const looks = reads.slice(0, 3);
    assert.ok(reads.length >= looks.length + 2);
    looks.slice(1).forEach((x, i) => assert.ok(x - looks[i] >= 58));
    assert.ok(reads[looks.length] - looks.at(-1)! < 58);
});

test('the factory mode may still be stored, until a restart', async () => {
    const t = await start(EXAMPLE.with(1, EXAMPLE[1] | 0xf0));
    t.settings.load(EXAMPLE, { file: 'x', time: new Date() });
    await t.write.write(t.plan(), undefined, true);
    assert.equal(t.device.running[1] >> 4, EXAMPLE[1] >> 4);

    // Nothing shows it any more, also after more than one write.
    for (const value of ['17', '18', '19']) {
        t.settings.setText('polePairs', value);
        await t.write.write(t.plan(), undefined, true);
        await t.write.checkAnyway();
    }

    assert.equal(t.device.resets, 0);
    // The user turned it off and on. It has the 15 again.
    t.device.restart();
    await t.write.check(true);
    assert.equal(t.device.running[1] >> 4, 15);
    assert.equal(mayRestart(null, t.write.snapshot().record), false);
});

test('usually, nothing is left to compare after a write, whatever restarts it', async () => {
    di(PreferenceService).setNeedsProof(false);

    for (const setsFault of [true, false]) {
        const t = await begin();
        t.device.setsFault = setsFault;
        // Without the command to restart, such as "Done" in the question after it
        await t.write.write(t.plan());
        const says = () => {
            const { buttons, level, steps } = outcomeOf(t.write)!;
            assert.ok(!buttons.includes('restarted'));

            return [level, steps.includes(text('write.step.restartNow'))];
        };
        assert.equal(t.write.snapshot().task, null);
        assert.deepEqual(says(), ['warning', true]);
        t.device.restart();
        await t.turnsOff();
        // It was off, and nobody has to say so.
        assert.equal(t.asked(), null);
        assert.deepEqual(says(), [setsFault ? 'warning' : 'ok', false]);
        t.disconnect();
        beginTest();
        di(PreferenceService).setNeedsProof(false);
    }
});

test('leaving the page ends a result that is done, and nothing else', async () => {
    const t = await begin();
    await t.write.write(t.plan(), undefined, true);
    assert.equal(outcomeOf(t.write)!.isDone, true);
    t.write.leave(false);
    assert.ok(t.write.snapshot().record);
    t.write.leave(true);
    await until('it is gone', () => !t.write.snapshot().record);
    // The next write is about the same controller, and asks nothing.
    assert.equal(t.asked(), null);
    t.settings.setText('polePairs', '18');
    t.device.rpm = 50;
    await t.write.write(t.plan(), undefined, true);
    assert.equal(t.write.snapshot().failure!.id, 'refused');
    t.write.leave(false);
    assert.equal(t.write.snapshot().failure, null);
    assert.equal(t.device.pages.length, 7);
});
