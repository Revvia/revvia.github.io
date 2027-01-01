import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { BluetoothSource } from '../src/recording/bluetooth-source';
import { CanFrame, EXTENDED } from '../src/recording/frames';
import { frame, framePacket, SimAdapter, SimUsb } from './recording-devices';
import { Problem } from '../src/controller/problem';
import { RecordingSource, SourceSink } from '../src/recording/source';
import { steadyNow } from '../src/controller/clock';
import { stopClocks, until, wait } from './helpers';
import { UsbSource } from '../src/recording/usb-source';

const running: RecordingSource[] = [];
afterEach(async () => {
    for (const source of running.splice(0)) {
        await source.stop();
    }
});

const setNavigator = (values: object) =>
    Object.defineProperty(globalThis, 'navigator', {
        configurable: true,
        value: values,
    });

// Writes down what a source says
const record = () => {
    const events: string[] = [];
    const frames: CanFrame[] = [];
    const clocks: { device: number; received: number; sent?: number }[] = [];
    const failures: Error[] = [];
    // Where they are, on the adapter's clock
    const losses: (number | null)[] = [];
    const sink: SourceSink = {
        busErrors: (count) => events.push(`errors ${count}`),
        clock: (device, received, sent) =>
            clocks.push({ device, received, sent }),
        damaged: () => events.push('damaged'),
        failed: (error) => {
            events.push('failed');
            failures.push(error);
        },
        frames: (more) => {
            events.push(...more.map((x) => `${x.id}`));
            // Before the memory is used for something else
            frames.push(...more.map((x) => ({ ...x, data: x.data.slice() })));
        },
        interrupted: () => events.push('interrupted'),
        lost: (count, before) => {
            events.push(`lost ${count}`);
            losses.push(before);
        },
        restarted: (isCertain) =>
            events.push(isCertain ? 'restarted' : 'maybe restarted'),
        resumed: () => events.push('resumed'),
    };

    return { clocks, events, failures, frames, losses, sink };
};

const problem = (id: string) => (error: unknown) =>
    error instanceof Problem && error.id === id
        ? true
        : assert.fail(`${id}: ${error}`);

const bluetooth = (adapter = new SimAdapter()) => {
    const requests: any[] = [];
    setNavigator({
        bluetooth: {
            requestDevice: async (options: any) => {
                requests.push(options);

                return adapter;
            },
        },
    });
    const source = new BluetoothSource();
    // The limits are long, because the computer can be slow. A test that waits for
    // one makes it short.
    Object.assign(source.timing, {
        answer: 3000,
        connect: 3000,
        drain: 3000,
        measure: 20,
        pairing: 3000,
        retry: 5,
        settings: 3000,
        silence: 20,
    });
    running.push(source);

    return { adapter, requests, source, ...record() };
};

test('the adapter records over Bluetooth', async () => {
    const { adapter, clocks, events, frames, losses, requests, sink, source } =
        bluetooth();
    adapter.lostEarly = 5;
    adapter.busErrors = 6;
    adapter.unpaired = 2;
    // These were on the bus before.
    adapter.receive([frame(1)]);
    assert.equal(source.supported(), true);
    assert.equal(
        await source.start(250, sink),
        'Bluetooth adapter, firmware 1.0.0, features 0x3'
    );
    assert.deepEqual(requests[0].filters, [{ name: 'Revvia CAN Bridge' }]);
    adapter.receive([frame(2, 1, 2), frame(EXTENDED + 3)]);
    assert.deepEqual(events, ['2', `${EXTENDED + 3}`]);
    assert.deepEqual([...frames[0].data], [1, 2]);
    // The speed and the filter were right already.
    assert.deepEqual(adapter.commands.slice(0, 2), [[1], [3, 0]]);
    await until('it asked for the clock', () => clocks.some((x) => x.sent));

    for (const { device, received, sent } of clocks.filter((x) => x.sent)) {
        const host = steadyNow() * 1000 - (adapter.time - device);
        assert.ok(sent! <= host + 50000 && received >= host - 50000);
    }

    adapter.receive([frame(4)], 1);
    adapter.receive([frame(5)], 1);
    adapter.receive([frame(6)]);
    adapter.sendRaw(new DataView(new ArrayBuffer(5)));
    adapter.lostEarly = 8;
    adapter.busErrors = 9;
    adapter.sendStatus();
    adapter.sendStatus();
    assert.deepEqual(events.slice(2), [
        'lost 2',
        '6',
        'damaged',
        'errors 3',
        'lost 3',
    ]);
    // Right before the next frame
    assert.equal(losses[0], frames[2].time);
    // Another program clears the counters.
    adapter.lostEarly = 2;
    adapter.busErrors = 0;
    adapter.sendStatus();
    assert.deepEqual(events.slice(7), ['lost 2']);
    await source.stop();
    assert.deepEqual(adapter.commands.at(-1), [4]);
    assert.equal(adapter.gatt.connected, false);
    assert.equal(events.includes('interrupted'), false);

    // It remembers the adapter.
    await source.start(500, sink);
    assert.equal(requests.length, 1);
    assert.equal(adapter.bitRate, 500);
});

test('the adapter gets other settings only when needed', async () => {
    const { adapter, sink, source } = bluetooth();
    adapter.filtered = true;
    await source.start(1000, sink);
    assert.deepEqual(adapter.commands.slice(0, 4), [
        [1],
        [2, 0xe8, 3],
        [7],
        [3, 0],
    ]);
    // Never anything that could send
    assert.ok(adapter.commands.every(([x]) => [1, 2, 3, 4, 7].includes(x)));
});

test('nothing is recorded with an adapter that is not right', async () => {
    const attempt = async (id: string, change: (x: SimAdapter) => void) => {
        const { adapter, events, sink, source } = bluetooth();
        source.timing.settings = 30;
        source.timing.pairing = id === 'notPaired' ? 100 : 3000;
        change(adapter);
        await assert.rejects(source.start(250, sink), problem(id));
        assert.equal(adapter.gatt.connected, false, id);
        assert.deepEqual(events, [], id);
        assert.ok(!adapter.commands.some(([x]) => x === 3), id);
    };
    await attempt('notListening', (x) => (x.sending = true));
    await attempt('adapterSettings', (x) => (x.running = false));
    await attempt('adapterSettings', (x) => {
        x.bitRate = 125;
        x.isDeaf = true;
    });
    await attempt('adapterSettings', (x) => (x.mtuTooSmall = true));
    await attempt('adapterSettings', (x) => {
        x.filtered = true;
        x.isDeaf = true;
    });
    await attempt('adapterSettings', (x) => (x.result = 2));
    await attempt('notRecordingAdapter', (x) => (x.isOther = true));
    await attempt('adapterFormat', (x) => {
        x.status = () => new DataView(new ArrayBuffer(43));
    });
    await attempt('notPaired', (x) => (x.unpaired = 1e9));
    await attempt('bridgeUnreachable', (x) => (x.failures = 2));
});

test('it changes nothing for another tab that uses the adapter', async () => {
    const { adapter, sink, source } = bluetooth();
    adapter.sending = true;
    await assert.rejects(source.start(250, sink), problem('notListening'));
    assert.deepEqual(adapter.commands, []);
    adapter.sending = false;
    await source.start(250, sink);
});

test('it does not confuse closing the list with a problem', async () => {
    const { requests, sink, source } = bluetooth();
    const answer = (message: string) => {
        (navigator as any).bluetooth.requestDevice = async () => {
            requests.push(1);
            throw new DOMException(message, 'NotFoundError');
        };
    };
    answer('User cancelled the requestDevice() chooser.');
    assert.equal(await source.start(250, sink), null);
    answer('Bluetooth adapter not available.');
    await assert.rejects(
        source.start(250, sink),
        problem('bluetoothUnavailable')
    );
});

test('after a failure, the user can choose another adapter', async () => {
    const { adapter, requests, sink, source } = bluetooth();
    adapter.failures = 2;
    await assert.rejects(source.start(250, sink));
    await source.start(250, sink);
    assert.equal(requests.length, 2);
});

test('the first attempt to connect can fail', async () => {
    const { adapter, requests, sink, source } = bluetooth();
    adapter.failures = 1;
    await source.start(250, sink);
    assert.equal(requests.length, 1);
});

test('does not try again after it was stopped', async () => {
    const { adapter, sink, source } = bluetooth();
    source.timing.retry = 50;
    adapter.failures = 1;
    const starting = source.start(250, sink);
    await until('the first attempt', () => !adapter.failures);
    await source.stop();
    assert.equal(await starting, null);
    assert.equal(adapter.gatt.connected, false);
    assert.equal(adapter.connects, 1);
});

test('a drop while it is starting is not an interruption', async () => {
    for (const command of [1, 3]) {
        const { adapter, events, sink, source } = bluetooth();
        adapter.dropsAt = command;
        source.timing.answer = 100;
        await assert.rejects(
            source.start(250, sink),
            problem('bridgeUnreachable')
        );
        await wait(30);
        assert.deepEqual(events, []);
        assert.equal(adapter.connects, 1);
    }
});

test('a question only counts for the next status', async () => {
    const { adapter, clocks, sink, source } = bluetooth();
    await source.start(250, sink);
    await until('it asked for the clock', () => clocks.some((x) => x.sent));
    clocks.splice(0);
    adapter.sendStatus();
    adapter.sendStatus();
    assert.deepEqual(
        clocks.map((x) => x.sent),
        [undefined, undefined]
    );
});

test('it gets missed frames after an interruption, once', async () => {
    const { adapter, events, sink, source } = bluetooth();
    await source.start(250, sink);
    adapter.receive([frame(1)]);
    adapter.receive([frame(2)]);
    adapter.failures = 2;
    adapter.drop();
    adapter.receive([frame(3)]);
    adapter.receive([frame(4)]);
    await until('it is back', () => events.includes('resumed'));
    adapter.receive([frame(5)]);
    assert.deepEqual(
        events.filter((x) => x !== 'resumed'),
        ['1', '2', 'interrupted', '3', '4', '5']
    );

    // Again, now that old frames came last
    adapter.drop();
    await until('it is back again', () => events.at(-1) === 'resumed');
    assert.equal(events.includes('restarted'), false);
    assert.equal(events.filter((x) => /^lost/.test(x)).length, 0);
});

test('it notices what the memory of the adapter did not keep', async () => {
    const { adapter, events, sink, source } = bluetooth();
    await source.start(250, sink);
    adapter.receive([frame(1)]);
    adapter.drop();

    for (let i = 0; i < 4100; i += 1) {
        adapter.receive([frame(2)]);
    }

    await until('it is back', () => events.includes('resumed'));
    assert.equal(events[2], 'lost 4');
    assert.equal(events.filter((x) => x === '2').length, 4096);
});

test('it notices when the adapter started again', async () => {
    const { adapter, clocks, events, sink, source } = bluetooth();
    await source.start(500, sink);
    adapter.busErrors = 2;
    adapter.receive([frame(1), frame(2)]);
    adapter.sendStatus();
    adapter.restart();
    // More than before, so that only the clock says it
    adapter.lostEarly = 1;
    adapter.busErrors = 2;
    adapter.receive([frame(3), frame(4), frame(5)]);
    clocks.splice(0);
    await until('it is back', () => events.includes('resumed'));
    assert.deepEqual(
        events.filter((x) => x !== 'resumed'),
        [
            '1',
            '2',
            'errors 2',
            'interrupted',
            'restarted',
            'errors 2',
            'lost 1',
            '3',
            '4',
            '5',
        ]
    );
    // It always starts with 250.
    assert.equal(adapter.bitRate, 500);
    assert.ok(clocks[0].device < 3e6);
});

test('a status that was handled late is no restart', async () => {
    const { adapter, events, sink, source } = bluetooth();
    await source.start(250, sink);
    adapter.receive([frame(1), frame(2)]);
    // The page was frozen, and gets the status and the drop together.
    const late = adapter.status();
    const { status } = adapter;
    const time = stopClocks();

    try {
        time.pass(3500);
        adapter.status = () => late;
        adapter.sendStatus();
        adapter.status = status;
        adapter.drop();
        await until('it is back', () => events.includes('resumed'));
        assert.deepEqual(events, ['1', '2', 'interrupted', 'resumed']);
    } finally {
        time.restore();
    }
});

test('a clock of the phone that was set may be a restart', async () => {
    const { adapter, events, sink, source } = bluetooth();
    const time = stopClocks();

    try {
        adapter.receive([frame(77), frame(78)]);
        adapter.busErrors = 3;
        time.pass(5);
        await source.start(250, sink);

        // The second time, no frame came since the first one.
        for (let i = 0; i < 2; i += 1) {
            events.splice(0);
            adapter.sendStatus();
            adapter.drop();
            time.pass(60000, false);
            await until('it is back', () => events.includes('resumed'));
            // Nothing from before the recording, and no old errors
            assert.deepEqual(events, [
                'interrupted',
                'maybe restarted',
                'resumed',
            ]);
        }

        // The connection loses one, and only that one is still in the memory.
        time.pass(5);
        adapter.receive([frame(0)], 1);
        (adapter as any)._memory.splice(0, 2);
        time.pass(5);
        adapter.receive([frame(1), frame(2)]);
        adapter.sendStatus();
        events.splice(0);
        adapter.drop();
        time.pass(5);
        adapter.receive([frame(3)]);
        time.pass(60000, false);
        await until('it is back', () => events.includes('resumed'));
        await until('the rest', () => events.includes('3'));
        // The known ones don't come twice, and nothing older after them.
        assert.deepEqual(
            events.filter((x) => x !== 'resumed'),
            ['interrupted', 'maybe restarted', '3']
        );
    } finally {
        time.restore();
    }
});

test('it notices a restart while the phone slept', async () => {
    const { adapter, events, sink, source } = bluetooth();
    const time = stopClocks();

    try {
        await source.start(250, sink);
        adapter.receive([frame(1), frame(2)]);
        adapter.sendStatus();
        events.splice(0);
        adapter.failures = 1e9;
        adapter.restart();
        // Earlier on its clock than the start of the recording
        time.pass(1000);
        adapter.receive([frame(3), frame(4), frame(5)]);
        // More time and more frames than before, and performance.now() stands
        // still while the phone sleeps.
        (adapter as any)._born -= 100000;
        time.pass(300000, false);
        adapter.failures = 0;
        await until('the frames', () => events.includes('5'));
        assert.deepEqual(
            events.filter((x) => x !== 'resumed'),
            ['interrupted', 'maybe restarted', '3', '4', '5']
        );
    } finally {
        time.restore();
    }
});

test('it notices two restarts right after each other', async () => {
    const { adapter, events, sink, source } = bluetooth();
    await source.start(250, sink);
    adapter.restart();
    const twenty = Array.from({ length: 20 }, () => frame(20));
    adapter.receive(twenty);
    await until('it is back', () => events.includes('resumed'));
    adapter.sendStatus();
    events.splice(0);
    adapter.failures = 1e9;
    adapter.restart();
    // Later than the last status, and more frames than before it
    await wait(150);
    adapter.receive([...twenty, ...twenty]);
    adapter.failures = 0;
    await until('it is back again', () => events.includes('resumed'));
    assert.deepEqual(
        events.filter((x) => x !== 'resumed'),
        ['interrupted', 'restarted', ...Array(40).fill('20')]
    );
});

test('it notices a restart that only its counters show', async () => {
    const { adapter, events, sink, source } = bluetooth();
    await source.start(250, sink);
    adapter.restart();
    adapter.receive([frame(1), frame(2), frame(3)]);
    await until('it is back', () => events.includes('resumed'));
    adapter.sendStatus();
    events.splice(0);
    adapter.failures = 1e9;
    adapter.restart();
    await wait(100);
    adapter.failures = 0;
    await until('it is back again', () => events.includes('resumed'));
    assert.deepEqual(events, ['interrupted', 'restarted', 'resumed']);
});

// Connects again after the adapter was away, with what it says then.
const comesBack = async (
    t: ReturnType<typeof bluetooth>,
    meanwhile: () => void
) => {
    t.events.splice(0);
    t.adapter.failures = 1e9;
    t.adapter.drop();
    meanwhile();
    t.adapter.failures = 0;
    await until('it is back', () => t.events.includes('resumed'));

    return t.events.includes('restarted');
};

test('it notices a restart by the time since the start', async () => {
    // Nothing was on the bus, so there is only the clock.
    const t = bluetooth();
    t.adapter.restart();
    await t.source.start(250, t.sink);
    await wait(60);
    t.adapter.sendStatus();
    assert.equal(await comesBack(t, () => t.adapter.restart()), true);

    // Longer than before, but not as long as the time that passed
    const time = stopClocks();

    try {
        t.adapter.sendStatus();
        const restarted = await comesBack(t, () => {
            time.pass(3000);
            t.adapter.restart();
            time.pass(2000);
        });
        assert.equal(restarted, true);
    } finally {
        time.restore();
    }
});

test('a status can be a bit old, also when connecting again', async () => {
    const t = bluetooth();
    const time = stopClocks();

    try {
        await t.source.start(250, t.sink);
        t.adapter.sendStatus();
        const { status } = t.adapter;
        // Read 1 second after the adapter made it
        const old = t.adapter.status();
        await comesBack(t, () => {
            time.pass(1000);
            let count = 0;
            t.adapter.status = () =>
                (count += 1) === 1 ? old : status.call(t.adapter);
        });
        assert.deepEqual(t.events, ['interrupted', 'resumed']);
    } finally {
        time.restore();
    }
});

test('a late status does not hide a restart', async () => {
    const t = bluetooth();
    const clocks = stopClocks();

    try {
        await t.source.start(250, t.sink);
        t.adapter.sendStatus();
        const late = t.adapter.status();
        const { status } = t.adapter;
        // It looks as if the adapter was started 4 seconds later than it was.
        clocks.pass(4000);
        t.adapter.status = () => late;
        t.adapter.sendStatus();
        t.adapter.status = status;
        const restarted = await comesBack(t, () => {
            // Its new time is after the late one, and 2 seconds behind the real
            // one.
            clocks.pass(2000);
            const { time } = t.adapter;
            Object.defineProperty(t.adapter, 'time', { value: time - 2.2e6 });
        });
        assert.equal(restarted, true);
    } finally {
        clocks.restore();
    }
});

test('frames from before the recording stay out', async () => {
    const { adapter, events, sink, source } = bluetooth();
    adapter.receive([frame(77), frame(78)]);
    await wait(5);
    await source.start(250, sink);
    adapter.drop();
    adapter.receive([frame(1)]);
    await until('it is back', () => events.includes('1'));
    assert.deepEqual(
        events.filter((x) => x !== 'resumed'),
        ['interrupted', '1']
    );

    // This time the memory is too small for all since the start.
    const second = bluetooth();
    second.adapter.receive([frame(77)]);
    await second.source.start(250, second.sink);
    second.adapter.drop();
    second.adapter.receive(Array.from({ length: 4097 }, () => frame(2)));
    await until('it is back', () => second.events.includes('2'));
    assert.deepEqual(second.events.slice(0, 3), [
        'interrupted',
        'lost null',
        '2',
    ]);
});

test('it starts the frames again when another program stopped them', async () => {
    const { adapter, events, sink, source } = bluetooth();
    await source.start(250, sink);
    adapter.receive([frame(1)]);
    adapter.command([4]);
    adapter.receive([frame(2)]);
    adapter.sendStatus();
    await until('it is back', () => events.includes('resumed'));
    adapter.receive([frame(3)]);
    adapter.sendStatus();
    assert.deepEqual(
        events.filter((x) => x !== 'resumed'),
        ['1', 'interrupted', '2', '3']
    );
    assert.equal(adapter.connects, 1);

    // It connects again when that does not work.
    source.timing.answer = 100;
    adapter.isDead = true;
    adapter.streaming = false;
    adapter.sendStatus();
    await until('it dropped', () => !adapter.gatt.connected);
    source.timing.answer = 3000;
    adapter.isDead = false;
    adapter.receive([frame(4)]);
    await until('it is back', () => events.includes('4'));
});

test('it asks for the memory unless the adapter says it can not', async () => {
    for (const { features, says } of [
        { features: null, says: '' },
        { features: 0x82, says: ', features 0x82' },
        { features: 0, says: ', features 0x0' },
        { features: 0x81, says: ', features 0x81' },
    ]) {
        const { adapter, events, sink, source } = bluetooth();
        const hasHistory = features === null || !!(features & 2);
        adapter.features = features;
        assert.equal(
            await source.start(250, sink),
            `Bluetooth adapter, firmware 1.0.0${says}`
        );
        adapter.receive([frame(1)]);
        adapter.drop();
        adapter.receive([frame(2)]);
        await until('it is back', () => events.includes('resumed'));
        adapter.receive([frame(3)]);
        // Another program stops the frames.
        adapter.command([4]);
        adapter.receive([frame(4)]);
        adapter.sendStatus();
        await until(
            'it is back again',
            () => events.filter((x) => x === 'resumed').length === 2
        );
        adapter.receive([frame(5)]);
        const missed = (id: string) => (hasHistory ? id : 'lost 1');
        assert.deepEqual(
            events.filter((x) => x !== 'resumed'),
            [
                '1',
                'interrupted',
                missed('2'),
                '3',
                'interrupted',
                missed('4'),
                '5',
            ]
        );
        const last = hasHistory ? 1 : 0;
        assert.deepEqual(
            adapter.commands.filter(([x]) => x === 3),
            [
                [3, 0],
                [3, last],
                [3, last],
            ]
        );
        // It didn't have to connect again for the second one.
        assert.equal(adapter.connects, 2);
    }
});

test('it goes on without the memory when the adapter refuses it', async () => {
    for (const features of [null, 3]) {
        const { adapter, events, sink, source } = bluetooth();
        adapter.features = features;
        adapter.refusesHistory = true;
        await source.start(250, sink);
        adapter.receive([frame(1)]);
        const starts = () => adapter.commands.filter(([x]) => x === 3);

        // The first time in this connection, and then the second one
        for (const count of [1, 2]) {
            adapter.command([4]);
            adapter.receive([frame(9)]);
            adapter.sendStatus();
            await until(
                'it is back',
                () => events.filter((x) => x === 'resumed').length === count
            );
            adapter.receive([frame(2)]);
        }

        assert.deepEqual(starts(), [
            [3, 0],
            [3, 1],
            [3, 0],
            [3, 0],
        ]);
        assert.equal(adapter.connects, 1);

        // Another connection tries it again, only once.
        adapter.drop();
        adapter.receive([frame(9)]);
        await until(
            'it connected again',
            () => events.filter((x) => x === 'resumed').length === 3
        );
        adapter.receive([frame(3)]);
        assert.equal(adapter.connects, 2);
        assert.deepEqual(starts().slice(4), [
            [3, 1],
            [3, 0],
        ]);
        assert.deepEqual(
            events.filter((x) => x !== 'resumed'),
            [
                '1',
                'interrupted',
                'lost 1',
                '2',
                'interrupted',
                'lost 1',
                '2',
                'interrupted',
                'lost 1',
                '3',
            ]
        );
    }
});

test('without the memory, a drop before the first frame may lose nothing', async () => {
    for (const hasStatus of [true, false]) {
        for (const missed of [0, 1]) {
            const { adapter, events, sink, source } = bluetooth();
            const { sendStatus } = adapter;
            adapter.features = 1;
            // These were on the bus before.
            adapter.receive([frame(8), frame(8)]);

            if (!hasStatus) {
                adapter.sendStatus = () => {};
            }

            await source.start(250, sink);
            adapter.drop();
            adapter.sendStatus = sendStatus;
            adapter.receive(Array(missed).fill(frame(9)));
            await until('it is back', () => events.includes('resumed'));
            adapter.receive([frame(1)]);
            assert.deepEqual(events, [
                'interrupted',
                'resumed',
                ...(missed ? ['lost null'] : []),
                '1',
            ]);
        }
    }
});

test('it asks for the features again after a reconnect', async () => {
    const { adapter, events, sink, source } = bluetooth();
    const starts = () => adapter.commands.filter(([x]) => x === 3);
    await source.start(250, sink);
    const back = async (count: number) =>
        until(
            'it is back',
            () => events.filter((x) => x === 'resumed').length === count
        );
    adapter.drop();
    adapter.features = 1;
    adapter.firmware = [1, 1, 0];
    await back(1);
    assert.deepEqual(starts().at(-1), [3, 0]);
    assert.equal((source as any)._version.firmware, '1.1.0');
    adapter.drop();
    adapter.features = 3;
    await back(2);
    assert.deepEqual(starts().at(-1), [3, 1]);
});

test('it ends when another program changed the settings', async () => {
    for (const change of [
        (x: SimAdapter) => (x.bitRate = 500),
        (x: SimAdapter) => (x.filtered = true),
        (x: SimAdapter) => (x.mtuTooSmall = true),
    ]) {
        const { adapter, events, failures, sink, source } = bluetooth();
        await source.start(250, sink);
        change(adapter);
        adapter.sendStatus();
        assert.deepEqual(events, ['lost null', 'failed']);
        assert.ok(problem('adapterChanged')(failures[0]));
    }
});

test('the bus can be closed for a moment, but not for long', async () => {
    const { adapter, events, failures, sink, source } = bluetooth();
    const time = stopClocks();

    try {
        await source.start(250, sink);
        // Another program sets the same bit rate.
        adapter.command([2, 250, 0]);
        adapter.sendStatus();
        adapter.sendStatus();
        assert.deepEqual(events, ['lost null']);
        adapter.running = false;
        adapter.sendStatus();
        time.pass(source.timing.settings);
        adapter.sendStatus();
        assert.deepEqual(events, ['lost null', 'lost null']);
        time.pass(1);
        adapter.sendStatus();
        assert.ok(problem('adapterChanged')(failures[0]));
    } finally {
        time.restore();
    }
});

test('the page can stand still while the adapter takes the settings', async () => {
    const { adapter, sink, source } = bluetooth();
    const { command, status } = adapter;
    const time = stopClocks();
    adapter.command = (bytes) => {
        const old = adapter.status();
        command.call(adapter, bytes);

        if (bytes[0] === 2) {
            // Read just before it has them, and handled much later
            adapter.status = () => {
                adapter.status = status;
                adapter.closed = 0;
                time.pass(10000);

                return old;
            };
        }
    };

    try {
        await source.start(500, sink);
        assert.equal(adapter.bitRate, 500);
    } finally {
        time.restore();
    }
});

test('it notices that the first frames are missing', async () => {
    const { adapter, events, losses, sink, source } = bluetooth();
    adapter.receive([frame(77)]);
    await source.start(250, sink);
    adapter.receive([frame(1)], 1);
    adapter.receive([frame(2)], 1);
    adapter.receive([frame(3)]);
    adapter.receive([frame(4)]);
    assert.deepEqual(events, ['lost null', '3', '4']);
    assert.equal(losses.length, 1);
});

test('it notices when another program cleared the memory', async () => {
    const { adapter, events, sink, source } = bluetooth();
    await source.start(250, sink);
    adapter.receive([frame(1)]);
    adapter.sendStatus();
    adapter.command([5]);
    adapter.sendStatus();
    assert.deepEqual(events, ['1', 'lost null']);
});

test('an old question does not disturb a new connection', async () => {
    const { adapter, events, sink, source } = bluetooth();
    source.timing.answer = 100;
    await source.start(250, sink);
    adapter.isDead = true;
    const { length } = adapter.commands;
    await until('it asked', () => adapter.commands.length > length);
    source.timing.answer = 3000;
    adapter.drop();
    adapter.isDead = false;
    // The first question of the new connection waits until the old one is over.
    const { command } = adapter;
    let answer: (() => void) | null = null;
    adapter.command = (bytes) => (answer = () => command.call(adapter, bytes));
    await until('it asks again', () => !!answer);
    await wait(200);
    adapter.command = command;
    answer!();
    await until('it is back', () => events.includes('resumed'));
    assert.equal(adapter.connects, 2);

    // The same when it wanted to start the frames again
    source.timing.answer = 100;
    adapter.command([4]);
    adapter.isDead = true;
    adapter.sendStatus();
    const count = adapter.commands.length;
    // A question about the clock can come first.
    await until('it starts them', () =>
        adapter.commands.slice(count).some((x) => x[0] === 3)
    );
    adapter.drop();
    adapter.isDead = false;
    source.timing.answer = 3000;
    await until('it is back again', () => events.at(-1) === 'resumed');
    await wait(200);
    assert.equal(adapter.connects, 3);
});

test('a question that never ends does not keep it from coming back', async () => {
    const { adapter, events, sink, source } = bluetooth();
    const { setTimeout } = globalThis;
    const NEVER = 1e6;
    // It must not keep this file from ending either.
    (globalThis as any).setTimeout = (action: () => void, ms: number) => {
        const timer = setTimeout(action, ms);

        return ms === NEVER ? timer.unref() : timer;
    };

    try {
        await source.start(250, sink);
        source.timing.answer = NEVER;
        // This one would end the question as well.
        source.timing.pairing = NEVER;
        adapter.isDead = true;
        const { length } = adapter.commands;
        // The second one has the new limit for certain.
        adapter.isDead = false;
        await until('it asked', () => adapter.commands.length > length + 1);
        adapter.isDead = true;
        const count = adapter.commands.length;
        await until('it asked again', () => adapter.commands.length > count);
        adapter.drop();
        adapter.isDead = false;
        await until('it is back', () => events.includes('resumed'));
    } finally {
        globalThis.setTimeout = setTimeout;
        source.timing.answer = 3000;
        source.timing.pairing = 3000;
    }
});

test('silence is not the end after the memory was cleared', async () => {
    const { adapter, events, sink, source } = bluetooth();
    await source.start(250, sink);
    adapter.receive([frame(1), frame(2)]);
    adapter.sendStatus();
    adapter.command([5]);
    adapter.sendStatus();
    assert.deepEqual(events, ['1', '2', 'lost null']);
    // Bluetooth stands still, and the count is lower than the numbers.
    adapter.receive([frame(3)], 1);
    source.timing.drain = 100;
    await source.finish();
    assert.deepEqual(events, ['1', '2', 'lost null', 'lost null']);
});

test('a newer frame is the end after the memory was cleared', async () => {
    const { adapter, events, sink, source } = bluetooth();
    await source.start(250, sink);
    adapter.receive([frame(1), frame(2)]);
    adapter.sendStatus();
    adapter.command([5]);
    adapter.sendStatus();
    const timer = setInterval(() => adapter.receive([frame(3)]), 5);

    try {
        await source.finish();
    } finally {
        clearInterval(timer);
    }

    assert.equal(events.filter((x) => x.startsWith('lost')).length, 1);
});

test('at the end, it gets what the adapter still has', async () => {
    const { adapter, events, sink, source } = bluetooth();
    source.timing.drain = 1e5;
    await source.start(250, sink);
    adapter.receive([frame(1)]);
    adapter.isSlow = true;
    adapter.receive([frame(2), frame(3)]);
    let isDone = false;
    const finished = source.finish().then(() => (isDone = true));
    // Longer than the silence that is enough otherwise
    await wait(80);
    assert.equal(isDone, false);
    adapter.flush();
    await finished;
    assert.deepEqual(events, ['1', '2', '3']);
    assert.deepEqual(adapter.commands.at(-1), [4]);
    assert.equal(adapter.gatt.connected, false);
});

test('on a busy bus, a newer frame shows that all came', async () => {
    const { adapter, events, sink, source } = bluetooth();
    source.timing.silence = 1e6;
    source.timing.drain = 1e5;
    await source.start(250, sink);
    adapter.receive([frame(1)]);
    const timer = setInterval(() => adapter.receive([frame(2)]), 5);
    let isDone = false;
    source.finish().then(() => (isDone = true));

    try {
        await until('it is done', () => isDone);
    } finally {
        clearInterval(timer);
    }

    assert.equal(events.includes('lost null'), false);
});

test('at the end, a restart that is not sure counts no frames', async () => {
    for (const { features, missed, says } of [
        // Nothing is missing, and nothing says how much could be.
        { features: 1, missed: 0, says: [] },
        // This one came after the restart, and the connection lost it.
        { features: 1, missed: 1, says: ['lost 1'] },
        // The memory was asked for, and nothing of it came.
        { features: 3, missed: 0, says: ['lost null'] },
    ]) {
        const { adapter, events, sink, source } = bluetooth();
        source.timing.drain = 150;
        adapter.features = features;
        // These were on the bus before.
        adapter.receive(Array(52).fill(frame(8)));
        const time = stopClocks();

        try {
            await source.start(250, sink);
            adapter.isSlow = true;
            adapter.drop();
            time.pass(60000, false);
            await until('it is back', () => events.includes('resumed'));
        } finally {
            time.restore();
        }

        adapter.receive(Array(missed).fill(frame(9)));
        await source.finish();
        assert.deepEqual(events, [
            'interrupted',
            'maybe restarted',
            'resumed',
            ...says,
        ]);
    }
});

test('at the end, it says what did not come in time', async () => {
    // Nothing comes, and the adapter knows how much.
    const first = bluetooth();
    first.source.timing.drain = 150;
    await first.source.start(250, first.sink);
    first.adapter.isSlow = true;
    first.adapter.receive([frame(1), frame(2), frame(3)]);
    await first.source.finish();
    assert.deepEqual(first.events, ['lost 3']);

    // It doesn't answer.
    const second = bluetooth();
    await second.source.start(250, second.sink);
    second.source.timing.answer = 100;
    const { length } = second.adapter.commands;
    // The second one has the new limit for certain.
    await until('it asked', () => second.adapter.commands.length > length + 1);
    second.adapter.isDead = true;
    await second.source.finish();
    assert.deepEqual(second.events, ['lost null']);
    assert.equal(second.adapter.gatt.connected, false);

    // It drops meanwhile.
    const third = bluetooth();
    await third.source.start(250, third.sink);
    third.adapter.isSlow = true;
    third.adapter.receive([frame(1)]);
    third.adapter.failures = 1e9;
    const finished = third.source.finish();
    third.adapter.drop();
    await finished;
    await wait(20);
    assert.deepEqual(third.events, ['interrupted']);

    // A quiet bus has nothing to wait for.
    const fourth = bluetooth();
    fourth.adapter.receive([frame(1)]);
    await fourth.source.start(250, fourth.sink);
    await fourth.source.finish();
    assert.deepEqual(fourth.events, []);
});

test('at the end, only what did not come until it stopped is lost', async () => {
    for (const [arrive, expected] of [
        [3, ['1', '2', '3']],
        [1, ['1', 'lost 2']],
    ] as const) {
        const { adapter, events, sink, source } = bluetooth();
        source.timing.drain = 100;
        await source.start(250, sink);
        adapter.isSlow = true;
        [1, 2, 3].forEach((x) => adapter.receive([frame(x)]));
        const { command } = adapter;
        adapter.command = (bytes) => {
            if (bytes[0] === 4) {
                (adapter as any)._backlog.splice(arrive);
                adapter.flush();
                // After the end was asked for, so nobody misses it.
                adapter.receive([frame(4)]);
            }

            command.call(adapter, bytes);
        };
        await source.finish();
        assert.deepEqual(events, expected);
    }
});

test('at the end, a status from before the question says nothing', async () => {
    const { adapter, events, sink, source } = bluetooth();
    source.timing.drain = 1e5;
    source.timing.measure = 1000;
    await source.start(250, sink);
    adapter.receive([frame(1)]);
    const { command } = adapter;
    let answer: (() => void) | null = null;
    adapter.command = (bytes) => (answer = () => command.call(adapter, bytes));
    let isDone = false;
    const finished = source.finish().then(() => (isDone = true));
    adapter.sendStatus();
    await until('it asked', () => !!answer);
    await wait(100);
    assert.equal(isDone, false);
    adapter.isSlow = true;
    adapter.receive([frame(2)]);
    adapter.command = command;
    answer!();
    await wait(50);
    adapter.flush();
    await finished;
    assert.deepEqual(events, ['1', '2']);
});

test('after a restart, it waits for everything since then', async () => {
    const { adapter, events, sink, source } = bluetooth();
    source.timing.drain = 1e5;
    adapter.receive([frame(77), frame(78), frame(79)]);
    await source.start(250, sink);
    adapter.isSlow = true;
    adapter.restart();
    adapter.receive([frame(1)]);
    await until('it is back', () => events.includes('resumed'));
    let isDone = false;
    const finished = source.finish().then(() => (isDone = true));
    await wait(100);
    assert.equal(isDone, false);
    adapter.flush();
    await finished;
    assert.deepEqual(events, ['interrupted', 'restarted', 'resumed', '1']);
});

test('the recording begins when the adapter says so', async () => {
    const { adapter, events, sink, source } = bluetooth();
    const { command } = adapter;
    const time = stopClocks();
    // Between the last question and the start
    adapter.command = (bytes) => {
        if (bytes[0] === 3 && !bytes[1]) {
            time.pass(1);
            adapter.receive([frame(77)]);
            time.pass(1);
        }

        command.call(adapter, bytes);
    };

    try {
        await source.start(250, sink);
        const from = adapter.time;
        // Its memory comes in one packet, with that frame and one from after it.
        adapter.isSlow = true;
        time.pass(1);
        adapter.receive([frame(1)]);
        (adapter as any)._backlog = [];
        adapter.drop();
        await until('it is back', () => events.includes('resumed'));
        adapter.sendRaw(
            framePacket(0, [
                { ...frame(76), time: from - 2000 },
                { ...frame(77), time: from - 1000 },
                { ...frame(1), time: from + 1000 },
            ])
        );
        assert.deepEqual(events, ['interrupted', 'resumed', '1']);
        // Also when its first number isn't 0
        const second = bluetooth(new SimAdapter());
        second.adapter.receive([frame(75)]);
        time.pass(1);
        await second.source.start(250, second.sink);
        const start = second.adapter.time;
        second.adapter.isSlow = true;
        second.adapter.drop();
        await until('it is back', () => second.events.includes('resumed'));
        second.adapter.sendRaw(
            framePacket(5, [
                { ...frame(77), time: start - 1000 },
                { ...frame(1), time: start + 1000 },
            ])
        );
        assert.deepEqual(second.events, ['interrupted', 'resumed', '1']);
    } finally {
        time.restore();
    }
});

test('the time of a question is from before it was sent', async () => {
    const { adapter, clocks, sink, source } = bluetooth();
    await source.start(250, sink);
    const { command } = adapter;
    let asked = Infinity;
    adapter.command = (bytes) => {
        // The way there takes time.
        const end = performance.now() + 20;
        asked = Math.min(asked, steadyNow() * 1000);

        while (performance.now() < end);

        command.call(adapter, bytes);
    };
    await until('it asked', () => asked < Infinity);
    clocks.splice(0);
    asked = Infinity;
    await until('it asked again', () => clocks.some((x) => x.sent));
    assert.ok(clocks.find((x) => x.sent)!.sent! <= asked);
});

test('it never continues with an adapter that may send', async () => {
    const { adapter, events, failures, sink, source } = bluetooth();
    await source.start(250, sink);
    adapter.sending = true;
    adapter.sendStatus();
    assert.deepEqual(events, ['failed']);
    assert.ok(problem('notListening')(failures[0]));

    const second = bluetooth();
    await second.source.start(250, second.sink);
    second.source.timing.settings = 30;
    second.adapter.sending = true;
    second.adapter.drop();
    await until('it gave up', () => second.events.includes('failed'));
    assert.deepEqual(second.events, ['interrupted', 'failed']);
});

test('stopping ends connecting and reconnecting', async () => {
    const { adapter, events, sink, source } = bluetooth();
    adapter.unpaired = 1e9;
    const started = source.start(250, sink);
    await wait(15);
    await source.stop();
    assert.equal(await started, null);
    adapter.unpaired = 0;
    await source.start(250, sink);
    adapter.failures = 1e9;
    adapter.drop();
    await wait(20);
    await source.stop();
    const { connects } = adapter;
    await wait(30);
    assert.equal(adapter.connects, connects);
    assert.deepEqual(events, ['interrupted']);
});

const usb = (device = new SimUsb()) => {
    const requests: any[] = [];
    const bus = new EventTarget();
    setNavigator({
        usb: Object.assign(bus, {
            requestDevice: async (options: any) => {
                requests.push(options);

                return device;
            },
        }),
    });
    const source = new UsbSource();
    Object.assign(source.timing, { answer: 3000, drain: 20, measure: 10 });
    running.push(source);

    return { bus, device, requests, source, ...record() };
};

test('the USB adapter records, and only listens', async () => {
    const { clocks, device, events, frames, losses, sink, source } = usb();
    // Its clock starts over soon.
    device.offset = 2 ** 32 - 30000;
    assert.match(
        (await source.start(250, sink))!,
        /^CAN adapter USB 1d50:606f, gs_usb protocol, times from the adapter, sample point 87.5 %, /
    );
    assert.equal(device.reads, 30);
    const modes = device.messages.filter(([x]) => x === 2);
    assert.deepEqual(modes, [
        [2, 0, 0, 0],
        [2, 0, 1, 0b10001],
    ]);
    const requests = device.messages.map(([x]) => x);
    assert.deepEqual(requests.slice(0, 5), [0, 4, 2, 1, 2]);
    assert.deepEqual(device.messages[0], [0, 1, 0xbeef]);
    assert.deepEqual(device.messages[3], [1, 0, 6, 7, 2, 1, 12]);

    for (let i = 0; i < 100; i += 1) {
        device.receive(frame(i, i));
    }

    await wait(60);
    device.receive(frame(100, 100));
    await until('all arrived', () => frames.length === 101);
    assert.deepEqual(
        frames.map((x) => [x.id, x.data[0]]),
        Array.from({ length: 101 }, (_unused, i) => [i, i])
    );
    assert.equal(device.reads, 30);
    const passed = frames[100].time - frames[0].time;
    assert.ok(passed > 55000 && passed < 30e6, `${passed}`);
    await until('it measured the clock', () => clocks.length > 2);
    assert.ok(clocks.every((x) => x.sent! < x.received));
    // An empty packet, an echo, an error, a loss and a damaged one
    device.receiveRaw(new DataView(new ArrayBuffer(0)));
    device.receive(frame(200), 0, 5);
    device.receive(frame(0x20000000));
    device.receive(frame(201), 1);
    device.receiveRaw(new DataView(new ArrayBuffer(3)));
    await until('the last', () => events.includes('damaged'));
    assert.deepEqual(events.slice(101), [
        'errors 1',
        'lost null',
        '201',
        'damaged',
    ]);
    assert.deepEqual(losses, [frames.at(-1)!.time]);
    await source.stop();
    assert.deepEqual(device.messages.at(-1), [2, 0, 0, 0]);
    assert.equal(device.opened, false);
    await wait(20);
    assert.equal(events.includes('failed'), false);
});

test('the USB adapter works without a clock', async () => {
    const { clocks, device, frames, sink, source } = usb();
    device.features = 1;
    assert.match(
        (await source.start(500, sink))!,
        /times from when frames arrived/
    );
    device.receive(frame(5, 1));
    await until('it arrived', () => frames.length === 1);
    assert.ok(Math.abs(frames[0].time - steadyNow() * 1000) < 30e6);
    await wait(15);
    assert.deepEqual(clocks, []);
});

test('it asks an adapter for its clock only when it can say it', async () => {
    const { clocks, device, sink, source } = usb();
    const { controlTransferIn } = device;
    let asked = 0;
    let fails = true;
    device.controlTransferIn = async (...values) => {
        if (values[0].request === 6) {
            asked += 1;

            if (fails) {
                throw new DOMException('stall', 'NetworkError');
            }
        }

        return controlTransferIn.apply(device, values);
    };
    await source.start(250, sink);
    await wait(50);
    assert.equal(asked, 1);
    await source.stop();

    // One that answered before is asked again.
    fails = false;
    await source.start(250, sink);
    await until('it answered', () => clocks.length > 0);
    fails = true;
    const before = asked;
    await until('it was asked again', () => asked > before + 1);
    await source.stop();
});

test('says why the USB adapter can not be used', async () => {
    const attempt = async (id: string, change: (x: SimUsb) => void) => {
        const { device, requests, sink, source } = usb();
        change(device);
        await assert.rejects(source.start(250, sink), problem(id));
        assert.equal(device.opened, false, id);
        // It was never switched on.
        assert.ok(
            !device.messages.some(([request, , on]) => request === 2 && on),
            id
        );
        await assert.rejects(source.start(250, sink));
        assert.equal(requests.length, 2, 'can choose another');
    };
    await attempt('usbAccess', (x) => (x.canOpen = false));
    await attempt('usbBusy', (x) => (x.canClaim = false));
    await attempt('usbNotSilent', (x) => (x.features = 0b110010));
    await attempt('usbBitRate', (x) => (x.clock = 1234567));
    await attempt('usbUnknown', (x) => {
        x.config = { interfaces: [] };
    });
});

test('says when the USB adapter was unplugged', async () => {
    const { bus, device, events, failures, requests, sink, source } = usb();
    await source.start(250, sink);
    device.unplug();
    bus.dispatchEvent(Object.assign(new Event('disconnect'), { device }));
    await until('it noticed', () => events.includes('failed'));
    assert.deepEqual(events, ['failed']);
    assert.ok(problem('usbLost')(failures[0]));
    await source.stop();
    await source.start(250, sink);
    assert.equal(requests.length, 2);
});

test('a loss that the USB adapter reports, and an endpoint that fails', async () => {
    const { device, events, sink, source } = usb();
    await source.start(250, sink);
    // CAN_ERR_CRTL with CAN_ERR_CRTL_RX_OVERFLOW
    device.receive(frame(0x20000004, 0, 1, 0, 0, 0, 0, 0, 0));
    await until('the loss', () => events.length === 1);
    assert.deepEqual(events, ['lost null']);
    device.receiveRaw(new DataView(new ArrayBuffer(0)), 'stall');
    await until('it ended', () => events.includes('failed'));
    assert.deepEqual(events, ['lost null', 'failed']);
});

test('a USB adapter that was allowed before needs no list', async () => {
    const { device, requests, sink, source } = usb();
    const other = { productId: 1, vendorId: 1 };
    let known: unknown[] = [other, device];
    (navigator as any).usb.getDevices = async () => known;
    assert.ok(await source.start(250, sink));
    await source.stop();
    assert.equal(requests.length, 0);
    known = [device, device];
    const second = new UsbSource();
    running.push(second);
    assert.ok(await second.start(250, sink));
    assert.equal(requests.length, 1);
    await second.stop();

    // When that one doesn't work, the user can choose.
    known = [device];
    const third = new UsbSource();
    running.push(third);
    const { open } = device as any;
    (device as any).open = async () => {
        throw new Error('Not possible');
    };
    await assert.rejects(third.start(250, sink));
    assert.equal(requests.length, 1);
    (device as any).open = open;
    assert.ok(await third.start(250, sink));
    assert.equal(requests.length, 2);
});

test('closing the list of USB devices is no problem', async () => {
    const { sink, source } = usb();
    (navigator as any).usb.requestDevice = async () => {
        throw new DOMException('No device selected.', 'NotFoundError');
    };
    assert.equal(await source.start(250, sink), null);
});

test('an adapter that hangs does not keep it from stopping', async () => {
    const { device, events, sink, source } = usb();
    source.timing.measure = 1000;
    await source.start(250, sink);
    source.timing.answer = 100;
    device.isDead = true;
    // This would never end.
    await source.finish();
    assert.deepEqual(events, []);

    // Also while it is starting
    const second = usb();
    second.source.timing.answer = 100;
    second.device.isDead = true;
    await assert.rejects(
        second.source.start(250, second.sink),
        problem('usbSetup')
    );
});

test('the last frames of the USB adapter arrive', async () => {
    const { device, events, sink, source } = usb();
    await source.start(250, sink);
    const finished = source.finish();
    device.receive(frame(7));
    await finished;
    assert.deepEqual(events, ['7']);
});

test('the clock of the USB adapter can be a bit older than the question', async () => {
    const { clocks, sink, source } = usb();
    const before = steadyNow() * 1000;
    await source.start(250, sink);
    await until('it measured the clock', () => clocks.length > 0);
    // Whole milliseconds, so one that is later than the question isn't seen
    // otherwise.
    assert.ok(clocks[0].sent! % 1000 === 0);
    assert.ok(clocks[0].sent! >= before - 1000);
    const { now } = Date;
    const later = now() + 5000;

    try {
        Date.now = () => later;
        clocks.splice(0);
        await until('it measured again', () => clocks.length > 1);
        const last = clocks.at(-1)!;
        assert.equal(last.received - last.sent!, 1000);
    } finally {
        Date.now = now;
    }
});

test('a USB adapter that hangs is not a quiet bus', async () => {
    const { clocks, device, events, failures, sink, source } = usb();
    await source.start(250, sink);
    await until('it answered', () => clocks.length > 0);
    const { controlTransferIn } = device;
    let asked = 0;
    device.controlTransferIn = async () => {
        asked += 1;

        // While there are frames, it works.
        if (asked < 10) {
            device.receive(frame(1));
        }

        throw new DOMException('A transfer error.', 'NetworkError');
    };
    await until('it noticed', () => events.includes('failed'));
    assert.ok(asked >= 11, `${asked}`);
    assert.deepEqual(events, [...Array(9).fill('1'), 'lost null', 'failed']);
    assert.ok(problem('usbLost')(failures[0]));
    // Only once
    await wait(50);
    assert.equal(failures.length, 1);
    device.controlTransferIn = controlTransferIn;
});
