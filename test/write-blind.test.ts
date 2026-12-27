import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import {
    beginTest,
    endTest,
    EXAMPLE,
    openTab,
    outcomeOf,
    start,
    verdictOf,
} from './write-tab';
import { SimulatedController, without } from './write-controller';
import { text, until, wait } from './helpers';
import { WriteJournal } from '../src/services/write-journal';
import { writeField } from '../src/controller/field-values';
import { fields } from '../src/fields';

// Writing without a backup is only for a controller that says nothing at all, and
// writing with a fault only for the one that was confirmed.

beforeEach(beginTest);
afterEach(endTest);

const silent = async () => {
    const tab = await start();
    tab.settings.setText('polePairs', '17');
    tab.device.silent = true;
    await until(
        'silence',
        () => tab.controller.snapshot().state === 'noAnswer'
    );
    const { work } = tab.form({ blind: true });
    assert.ok(work?.kind === 'blind');

    return {
        ...tab,
        // The settings that the page had when the user pressed the button
        send: () => tab.write.writeBlind(work.settings, work.before),
    };
};

for (const [name, error, change] of [
    [
        'its settings arrive',
        /REV_4714/,
        (x: SimulatedController) => (x.silent = false),
    ],
    [
        'only its live data arrives',
        /REV_4714/,
        (x: SimulatedController) => {
            x.silent = false;
            x.loss = (way, y) =>
                way === 'in' || y[3] === 0x59 ? 'ok' : 'lost';
        },
    ],
    [
        'the motor turns',
        /REV_4713/,
        (x: SimulatedController) => {
            x.silent = false;
            x.rpm = 1;
            x.loss = (way, y) =>
                way === 'in' || y[3] === 0x59 ? 'ok' : 'lost';
        },
    ],
    [
        'the motor turns backwards',
        /REV_4713/,
        (x: SimulatedController) => {
            x.silent = false;
            x.rpm = -1;
            x.loss = (way, y) =>
                way === 'in' || y[3] === 0x59 ? 'ok' : 'lost';
        },
    ],
    [
        'one page of its settings arrives',
        /REV_4714/,
        (x: SimulatedController) => {
            x.silent = false;
            x.loss = (way, y) =>
                way === 'in' || (y[3] === 0x52 && y[4] === 3) ? 'ok' : 'lost';
        },
    ],
    [
        'it answers the third time',
        /REV_4714/,
        (x: SimulatedController) => {
            let count = 0;
            x.before = () => {
                count += 1;
                x.silent = count < 3;
            };
        },
    ],
] as [string, RegExp, (x: SimulatedController) => void][]) {
    test(`nothing is replaced when ${name}`, async () => {
        const { device, send, write } = await silent();
        change(device);
        await send();
        const { failure, record } = write.snapshot();
        assert.match(failure!.text, error);
        assert.equal(failure!.id, 'refused');
        assert.equal(record, null);
        assert.deepEqual(device.pages, []);
        assert.deepEqual(new WriteJournal().records(), []);
    });
}

test('an unknown calibration is not sent to one that answers', async () => {
    const { controller, device, settings, write } = await start();
    settings.setText('weakFluxCalibration', '12');
    device.silent = true;
    await until('silence', () => controller.snapshot().state === 'noAnswer');
    const { current } = settings.snapshot().viewed!;
    device.silent = false;
    // The simulated controller complains about it.
    await write.writeBlind(current, EXAMPLE);
    assert.equal(write.snapshot().failure!.id, 'refused');
    assert.deepEqual(device.wrong, []);
});

test('then the normal way is open, and stores a backup', async () => {
    const { controller, device, plan, send, write } = await silent();
    device.silent = false;
    await send();
    await until('live', () => controller.snapshot().state === 'live');
    await write.write(plan());
    assert.equal(verdictOf(write), 'stored');
    assert.deepEqual(
        without(write.snapshot().record!.before!),
        without(EXAMPLE)
    );
});

test('nothing known before, and what is said after it', async () => {
    const device = new SimulatedController(EXAMPLE);
    device.silent = true;
    const tab = openTab();
    await tab.connect(device);
    await until(
        'silence',
        () => tab.controller.snapshot().state === 'noAnswer'
    );
    tab.settings.load(writeField(EXAMPLE, fields.polePairs, 17), {
        file: 'x.ini',
        time: new Date(),
    });
    const { checks, source, tabs } = tab.form({ blind: true });
    assert.deepEqual(
        checks.map((x) => x.id),
        ['unknown', 'sameController', 'backup', 'canSetting', 'standing']
    );
    assert.match(checks[3].text, /from Unknown to channel A, 250/);
    assert.match(source, /EM-100S.*1\.13.*2\.32/);
    const rows = tabs.flatMap((x) => x.rows);
    assert.ok(rows.length > 100);
    assert.ok(rows.every((x) => !x.from && x.to));
    device.stores = (next) => {
        device.silent = false;

        return next;
    };
    await tab.blindly();
    assert.equal(verdictOf(tab.write), 'stored');
    const { steps } = outcomeOf(tab.write)!;
    assert.ok(steps.includes(text('write.step.canId')));
    assert.equal(tab.write.snapshot().record!.before, null);
});

test('a limit that is dangerous on its own needs a tick', async () => {
    const device = new SimulatedController(EXAMPLE);
    device.silent = true;
    const tab = openTab();
    await tab.connect(device);
    const ticksWith = (percent: number) => {
        tab.settings.load(
            writeField(EXAMPLE, fields.reverseSpeedMax, percent),
            {
                file: 'x.ini',
                time: new Date(),
            }
        );

        return tab.form({ blind: true }).ticks;
    };
    assert.ok(!ticksWith(20).includes('field:reverseSpeedMax'));
    assert.ok(ticksWith(40).includes('field:reverseSpeedMax'));
});

test('a fault only allows writing when exactly that was confirmed', async () => {
    const { device, form, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.faults = ((1 << 5) | (1 << 23)) >>> 0;

    for (const faults of [[], [5], [23], [8, 9]]) {
        await write.write(plan({ faults }));
        assert.match(write.snapshot().failure!.text, /REV_4707/);
        assert.deepEqual(device.pages, []);
    }

    const { checks } = form({ faults: [5, 23] });
    assert.equal(checks[0].id, 'fault');
    assert.ok(checks[0].text.includes(text('fault.5')));
    assert.ok(checks[0].text.includes(text('fault.23')));
    await write.write(plan({ faults: [5, 23] }));
    assert.equal(verdictOf(write), 'stored');
});

test('the memory fault can be accepted, but is still reported', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.faults = 1 << 9;
    await write.write(plan({ faults: [9] }));
    assert.equal(device.pages.length, 7);
    assert.equal(verdictOf(write), 'memory');
});

test('a restart is needed for a message about it', async () => {
    const { connect, device, send, unplug, write } = await silent();
    await send();
    assert.equal(verdictOf(write), 'unknown');
    unplug();
    device.silent = false;
    await wait(20);
    await connect(device);
    await write.check();
    assert.equal(verdictOf(write), 'stored');
});
