import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { BehaviorSubject, Subject } from 'rxjs';
import { ControllerService } from '../src/services/controller.service';
import { EXAMPLE_PAGES, stopClocks, text, until, wait } from './helpers';
import { FieldName, fieldNames, fields } from '../src/fields';
import { MessageService, MessageState } from '../src/services/message.service';
import { readField, writeField } from '../src/controller/field-values';
import { ReportService } from '../src/services/report.service';
import { SettingsService } from '../src/services/settings.service';
import { REAL_ANSWERS, SimulatedController, without } from './write-controller';
import { TemperatureUnit } from '../src/controller/temperature';
import { writeForm, writeOutcome } from '../src/controller/show-write';
import { WriteService } from '../src/services/write.service';
import { JOURNAL_KEY, WriteJournal } from '../src/services/write-journal';
import type { TransportState } from '../src/services/controller.service';
import { di } from 'fudgel';
import { WakeLockService } from '../src/services/wake-lock.service';

const EXAMPLE = EXAMPLE_PAGES.flat();
const stored = new Map<string, string>();
const storage = {
    getItem: (key: string) => stored.get(key) ?? null,
    removeItem: (key: string) => void stored.delete(key),
    setItem: (key: string, value: string) => void stored.set(key, value),
};
beforeEach(() => {
    stored.clear();
    globalThis.localStorage = storage as any;
});

const running: (() => void)[] = [];
afterEach(() => running.splice(0).forEach((stop) => stop()));

// Web Locks, for more than one tab
const makeLocks = () => {
    const held: { name: string }[] = [];

    return {
        query: async () => ({ held: [...held], pending: [] }),
        request: async (name: string, options: any, action: any) => {
            // Never write after waiting for another tab.
            assert.equal(options.ifAvailable, true);

            if (held.some((x) => x.name === name)) {
                return action(null);
            }

            held.push({ name });

            try {
                return await action({ name });
            } finally {
                held.pop();
            }
        },
    } as any;
};

// The app in one tab: everything between the port and the page is real.
const openTab = (locks: any = makeLocks()) => {
    const messages = new MessageService();
    const settings = new SettingsService();
    const transport = new BehaviorSubject<TransportState>('closed');
    let port: SimulatedController | null = null;
    messages
        .state()
        .subscribe((x) =>
            transport.next(x === MessageState.OPEN ? 'open' : 'closed')
        );
    const unplug = () => port?.ready.next(false);
    const controller = new ControllerService(
        {
            close: unplug,
            events: new Subject<string>(),
            lost: new Subject<Error>(),
            messages: messages.listen(),
            raw: new Subject<Uint8Array>(),
            restart: () => false,
            send: (x) => messages.sendMessage(x),
            sendPage: (order, sending) => messages.sendPage(order, sending),
            state: transport,
        },
        settings
    );
    controller.timing = {
        liveInterval: 2,
        liveTimeout: 20,
        readAttempts: 2,
        readTimeout: 20,
        retryInterval: 5,
        settle: 3,
        trust: 1000,
        writeTimeout: 50,
    };
    const write = new WriteService(controller, settings, locks);
    write.timing = { answer: 25, pause: 1, reads: 6 };
    running.push(unplug);

    return {
        connect: async (to: SimulatedController) => {
            unplug();
            port = to;
            to.ready.next(true);
            messages.open(to.port);
            await until(
                'an answer or none',
                () => !['reading'].includes(controller.snapshot().state)
            );
        },
        controller,
        form: (blind = false, withCalibration = false) =>
            writeForm(
                settings.snapshot(),
                { blind, withCalibration },
                TemperatureUnit.CELSIUS,
                text
            ),
        plan: (withCalibration = false) => {
            const { work } = writeForm(
                settings.snapshot(),
                { blind: false, withCalibration },
                TemperatureUnit.CELSIUS,
                text
            );
            assert.ok(work?.kind === 'plan', 'there is something to write');

            return work.plan;
        },
        settings,
        unplug,
        write,
    };
};

const start = async (memory = EXAMPLE) => {
    const device = new SimulatedController(memory);
    const tab = openTab();
    await tab.connect(device);
    assert.equal(tab.controller.snapshot().state, 'live');

    return { ...tab, device };
};
const sentPages = ({ pages }: SimulatedController) =>
    pages.map((x) => x.page).join();
const ONCE = '1,2,3,4,5,6,7';
const read = (bytes: readonly number[], name: FieldName) =>
    readField(bytes, fields[name]);

test('writes one setting, and nothing else', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    const { memory } = device;
    device.received = [];
    const phases: string[] = [];
    write
        .state()
        .subscribe(
            ({ phase }) => phase === phases.at(-1) || phases.push(phase)
        );
    await write.write(plan());
    const { error, isSent, record, records, result } = write.snapshot();
    assert.equal(error, null);
    assert.equal(isSent, true);
    assert.deepEqual(phases, [
        'idle',
        'reading',
        'sending',
        'verifying',
        'idle',
    ]);
    assert.equal(record!.state, 'stored');
    assert.equal(record!.confirmed, true);
    assert.equal(record!.pages, 7);
    assert.deepEqual(result, { missing: [], otherBytes: [], unexpected: [] });
    // The backup is what it had.
    assert.deepEqual(without(records[0].before!), without(memory));
    assert.equal(sentPages(device), ONCE);
    const different = device.memory.flatMap((_x, i) =>
        without(memory)[i] === without(device.memory)[i] ? [] : [i]
    );
    assert.deepEqual(different, [fields.polePairs.byte]);
    assert.equal(read(device.memory, 'polePairs'), 17);
    // Read twice and the live data, the pages, and read back twice
    const commands = device.received.map((x) =>
        x[3] === 0x50 ? `P${x[4]}` : String.fromCharCode(...x.slice(3, 7))
    );
    const first = commands.indexOf('P1');
    assert.deepEqual(commands.slice(first - 3, first + 10), [
        ...['LDGE', 'LDGE', 'SHOW'],
        ...['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7'],
        ...['LDGE', 'LDGE', 'SHOW'],
    ]);
    assert.deepEqual(device.wrong, []);
    // What was read back is the new original.
    assert.deepEqual(settings.changes(), []);
    assert.equal(
        read(settings.snapshot().controller!.original, 'polePairs'),
        17
    );
    assert.equal(settings.snapshot().editsNews, null);
    // It is in the problem report.
    const report = di(ReportService).text();
    assert.match(report, /TX 02 50 01 /);
    assert.match(report, /TX 02 50 07 /);
    assert.match(report, /WRITE starts, with backup: polePairs/);
    assert.match(report, /WRITE read back: everything stored/);
    assert.equal(
        writeOutcome(write.snapshot(), text)!.title,
        text('write.stored')
    );
});

test('says what it is doing, and keeps the screen on', async () => {
    const { device, plan, settings, write } = await start();
    const { canBeBlind, isSent, memoryFault } = write.snapshot();
    assert.deepEqual([canBeBlind, isSent, memoryFault], [false, false, false]);
    settings.setText('polePairs', '17');
    const calls: string[] = [];
    const lock = di(WakeLockService);
    lock.request = (x) => void calls.push(`on ${x}`);
    lock.release = (x) => void calls.push(`off ${x}`);
    running.push(() => {
        delete (lock as any).request;
        delete (lock as any).release;
    });
    // It answers right away, so there is nothing to wait for.
    write.timing.answer = 3000;
    const started = performance.now();
    const states: string[] = [];
    write.state().subscribe(({ page, phase, record }) => {
        states.push(`${phase} ${page} ${!!record}`);
    });
    const done = write.write(plan());
    assert.deepEqual(calls, ['on writing']);
    await done;
    assert.ok(performance.now() - started < 2500);
    assert.deepEqual(calls, ['on writing', 'off writing']);
    assert.deepEqual(
        [...new Set(states)],
        [
            'idle 0 false',
            'reading 0 false',
            ...[0, 1, 2, 3, 4, 5, 6, 7].map((x) => `sending ${x} true`),
            'verifying 7 true',
            'idle 7 true',
        ]
    );
    // What happened before is only shown until the next one.
    device.rpm = 1;
    settings.setText('polePairs', '18');
    await write.write(plan());
    assert.equal(write.snapshot().record, null);
    assert.equal(write.snapshot().page, 0);
});

test('the live data goes on after a write, as another connection', async () => {
    const { controller, plan, settings, write } = await start();
    const { connection } = controller.snapshot();
    settings.setText('polePairs', '17');
    let live = 0;
    const done = write.write(plan());
    assert.equal(controller.snapshot().state, 'writing');
    // What a ride stores with the first values of another connection
    const seen: string[] = [];
    controller.live().subscribe(() => {
        live += 1;

        if (controller.snapshot().state === 'live') {
            const { original } = settings.snapshot().controller!;
            seen.push(
                `${controller.snapshot().connection} ${read(original, 'polePairs')}`
            );
        }
    });
    await done;
    // At most the answer that was on its way
    assert.ok(live <= 1);
    assert.equal(controller.snapshot().state, 'live');
    await until('live data', () => live > 2);
    // So a ride stores the new settings too.
    assert.equal(controller.snapshot().connection, connection + 1);
    assert.deepEqual([...new Set(seen)], [`${connection + 1} 17`]);
});

test('nothing is written when the checks before fail', async (t) => {
    const blind = /REV_470[2357]/;
    const cases: [string, RegExp, (x: SimulatedController) => void][] = [
        ['the motor turns', /REV_4706/, (x) => (x.rpm = 1)],
        ['the motor turns backwards', /REV_4706/, (x) => (x.rpm = -1)],
        ...[5, 8, 9, 23].map(
            (bit): [string, RegExp, (x: SimulatedController) => void] => [
                `fault ${bit}`,
                /REV_4707/,
                (x) => (x.faults = (1 << bit) >>> 0),
            ]
        ),
        ['no answer', /REV_4702/, (x) => (x.silent = true)],
        [
            'no live data',
            /REV_4705/,
            (x) => (x.loss = (_way, y) => (y[3] === 0x59 ? 'lost' : 'ok')),
        ],
        [
            'other settings',
            /REV_4704/,
            (x) => (x.running = x.running.with(30, 1)),
        ],
        [
            'a bit without a field',
            /REV_4704/,
            (x) => (x.running = x.running.with(68, x.running[68] ^ 0x80)),
        ],
        [
            'different answers',
            /REV_4703/,
            (x) => {
                let count = 0;
                x.before = (_count, command) => {
                    count += +(command === 'LDGET');
                    x.running = x.running.with(30, count);
                };
            },
        ],
    ];

    for (const [name, error, change] of cases) {
        await t.test(name, async () => {
            const { controller, device, plan, settings, write } = await start();
            settings.setText('polePairs', '17');
            const wanted = plan();
            controller.pause();
            await wait(3);
            change(device);
            await write.write(wanted);
            assert.match(write.snapshot().error!, error);
            assert.equal(
                write.snapshot().canBeBlind,
                blind.test(String(error))
            );
            assert.equal(write.snapshot().isSent, false);
            assert.equal(write.snapshot().record, null);
            assert.deepEqual(write.snapshot().records, []);
            assert.deepEqual(device.pages, []);
            assert.equal(write.snapshot().phase, 'idle');
        });
    }
});

test('other faults do not keep anybody from writing', async () => {
    const { device, plan, settings, write } = await start();
    device.faults = ~((1 << 5) | (1 << 8) | (1 << 9) | (1 << 23)) >>> 0;
    settings.setText('polePairs', '17');
    await write.write(plan());
    assert.equal(write.snapshot().record!.state, 'stored');
});

test('nothing is written without a backup', async () => {
    for (const setItem of [
        () => {
            throw new Error('full');
        },
        // Says nothing, and doesn't store it
        () => {},
        // Stores something else
        (key: string, value: string) =>
            stored.set(key, value.replace('"before":[20,', '"before":[21,')),
        (key: string, value: string) =>
            stored.set(key, value.replace('"sent":[20,', '"sent":[21,')),
    ]) {
        const { device, plan, settings, write } = await start();
        settings.setText('polePairs', '17');
        globalThis.localStorage = { ...storage, setItem } as any;
        await write.write(plan());
        assert.deepEqual(write.snapshot().record, null);
        globalThis.localStorage = storage as any;
        assert.deepEqual(new WriteJournal().records(), []);
        stored.clear();
        assert.match(write.snapshot().error!, /REV_471[12]/);
        assert.deepEqual(device.pages, []);
    }
});

test('a backup is stored before the first byte', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    let seen: any = null;
    device.before = (_count, command) => {
        if (command.startsWith('P\u0001')) {
            seen = JSON.parse(stored.get(JOURNAL_KEY)!)[1][0];
        }
    };
    await write.write(plan());
    assert.equal(seen.state, 'open');
    assert.equal(seen.pages, 0);
    assert.deepEqual(without(seen.before), without(EXAMPLE));
    assert.equal(read(seen.sent, 'polePairs'), 17);
});

test('a controller that keeps only some of the settings', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    settings.setText('softStartGrade', '9');
    const { byte } = fields.softStartGrade;
    device.stores = (next, now) => next.with(byte, now[byte]);
    await write.write(plan());
    const { record, result } = write.snapshot();
    assert.equal(record!.state, 'partly');
    assert.deepEqual(result, {
        missing: ['softStartGrade'],
        otherBytes: [],
        unexpected: [],
    });
    // The other change is still there, and only that.
    assert.deepEqual(
        settings.changes().map((x) => [x.field, x.to]),
        [['softStartGrade', 9]]
    );
    assert.equal(settings.snapshot().editsNews, null);
    // It works later.
    device.stores = (next) => next;
    await write.write(plan());
    assert.equal(write.snapshot().record!.state, 'stored');
    assert.deepEqual(settings.changes(), []);
});

test('a controller that changes something else', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.stores = (next) => next.with(68, next[68] ^ 0x80).with(4, 99);
    await write.write(plan());
    const { record, result } = write.snapshot();
    assert.equal(record!.state, 'partly');
    assert.deepEqual(result!.otherBytes, [68]);
    assert.equal(result!.missing.length, 0);
    assert.equal(result!.unexpected.length, 1);
});

test('the answer is not proof, and it can be missing', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.answer = null;
    await write.write(plan());
    assert.equal(write.snapshot().record!.state, 'stored');
    assert.equal(write.snapshot().record!.confirmed, false);
    assert.equal(sentPages(device), ONCE, 'never a second time');
    // It confirms, but keeps nothing.
    const second = await start();
    second.settings.setText('polePairs', '17');
    second.device.stores = (_next, now) => now;
    await second.write.write(second.plan());
    assert.equal(second.write.snapshot().record!.confirmed, true);
    assert.equal(second.write.snapshot().record!.state, 'partly');
});

test('a fault of the memory is never a success', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.stores = (next) => {
        device.faults = 1 << 9;

        return next;
    };
    await write.write(plan());
    assert.equal(write.snapshot().record!.state, 'partly');
    assert.equal(write.snapshot().memoryFault, true);
    assert.ok(
        writeOutcome(write.snapshot(), text)!.details.includes(
            text('write.memoryFault')
        )
    );
});

test('settings that are gone after a restart are noticed', async () => {
    const { connect, device, plan, settings, unplug, write } = await start();
    settings.setText('polePairs', '17');
    device.forgets = true;
    await write.write(plan());
    assert.equal(write.snapshot().record!.state, 'stored');
    unplug();
    device.restart();
    await connect(device);
    await write.check();
    assert.equal(write.snapshot().record!.state, 'partly');
    assert.deepEqual(write.snapshot().result!.missing, ['polePairs']);
});

test('lost and damaged pages are noticed', async () => {
    for (const storesAtEnd of [true, false]) {
        for (let page = 1; page <= 7; page += 1) {
            const { device, plan, settings, write } = await start();
            device.storesAtEnd = storesAtEnd;
            settings.setText('polePairs', '17');
            device.loss = (way, bytes) =>
                way === 'in' && bytes[3] === 0x50 && bytes[4] === page
                    ? 'lost'
                    : 'ok';
            await write.write(plan());
            const { record } = write.snapshot();
            const isStored =
                without(device.running).join() === without(record!.sent).join();
            assert.equal(record!.state, isStored ? 'stored' : 'partly');
            assert.equal(sentPages(device).includes(String(page)), false);
        }
    }
});

// Which message of the app the cable is pulled at
for (const storesAtEnd of [true, false]) {
    test(`a break at every message, storing ${storesAtEnd ? 'at the end' : 'each page'}`, async () => {
        for (let at = 1; at <= 13; at += 1) {
            const locks = makeLocks();
            const device = new SimulatedController(EXAMPLE);
            device.storesAtEnd = storesAtEnd;
            const tab = openTab(locks);
            await tab.connect(device);
            tab.settings.setText('polePairs', '17');
            tab.settings.setText('softStartGrade', '9');
            tab.controller.pause();
            await wait(3);
            let count = 0;
            device.before = () => {
                count += 1;

                if (count === at) {
                    device.ready.next(false);
                }
            };
            await tab.write.write(tab.plan());
            device.before = () => {};
            const { error, isSent, phase, record } = tab.write.snapshot();
            const about = `at ${at}`;
            assert.equal(phase, 'idle', about);
            assert.equal(isSent, at > 3, about);
            assert.equal(
                tab.controller.snapshot().state,
                'notConnected',
                about
            );
            assert.match(
                error!,
                /connection to the controller ended|adapter failed/
            );

            // The last message is only for the faults.
            if (at <= 3) {
                assert.ok(error, about);
                assert.equal(record, null, about);
                assert.deepEqual(device.pages, [], about);
                assert.deepEqual(new WriteJournal().records(), [], about);
            } else {
                assert.ok(error, about);
                assert.equal(record!.state, 'open', about);
                assert.equal(record!.pages, Math.min(7, at - 4), about);
                const outcome = writeOutcome(tab.write.snapshot(), text)!;
                assert.equal(outcome.title, text('write.unknown'));

                // The page is closed and opened again. It still knows.
                const next = openTab(locks);
                await until('it knows', () => !!next.write.snapshot().record);
                assert.equal(next.write.snapshot().record!.id, record!.id);
                assert.deepEqual(
                    without(next.write.snapshot().record!.before!),
                    without(EXAMPLE)
                );
                await next.connect(device);
                await next.write.check();
                assert.notEqual(next.write.snapshot().record!.state, 'open');
                // The way back
                next.settings.load(next.write.snapshot().record!.before!, {
                    file: 'backup',
                    time: new Date(),
                });

                if (!next.form().cannot) {
                    await next.write.write(next.plan());
                    assert.equal(
                        next.write.snapshot().record!.state,
                        'stored',
                        about
                    );
                }

                assert.deepEqual(without(device.memory), without(EXAMPLE));
                next.unplug();
            }

            assert.deepEqual(device.wrong, []);
            stored.clear();
        }
    });
}

test('changes stay after a break, and can be written again', async () => {
    const { connect, device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    settings.setText('softStartGrade', '9');
    device.storesAtEnd = false;
    // The first of them is stored by then.
    const pageOf = (x: FieldName) => Math.floor(fields[x].byte / 17) + 1;
    const [first, last] = (['polePairs', 'softStartGrade'] as const).toSorted(
        (a, b) => pageOf(a) - pageOf(b)
    );
    assert.notEqual(pageOf(first), pageOf(last));
    device.before = (_count, command) => {
        if (
            command.charCodeAt(0) === 0x50 &&
            command.charCodeAt(1) === pageOf(last)
        ) {
            device.ready.next(false);
        }
    };
    await write.write(plan());
    device.before = () => {};
    await connect(device);
    assert.deepEqual(
        settings.changes().map((x) => x.field),
        [last]
    );
    assert.equal(settings.snapshot().editsNews, null);
    await write.write(plan());
    assert.equal(write.snapshot().record!.state, 'stored');
    // The one with the unknown end is solved by that.
    assert.deepEqual(
        write.snapshot().records.map((x) => x.state),
        ['stored', 'closed']
    );
});

test('another controller says nothing about the one that was written', async () => {
    const { connect, device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.before = (_count, command) => {
        if (command.startsWith('P\u0004')) {
            device.ready.next(false);
        }
    };
    await write.write(plan());
    await connect(new SimulatedController(EXAMPLE.with(4, 77)));
    await write.check();
    assert.equal(write.snapshot().record!.state, 'open');
    assert.ok(write.snapshot().result!.unexpected.length);
    assert.equal(
        writeOutcome(write.snapshot(), text)!.title,
        text('write.other')
    );
});

for (const isSending of [true, false]) {
    test(`a phone that slept ${isSending ? 'while' : 'after'} sending stops`, async () => {
        const { device, plan, settings, write } = await start();
        settings.setText('polePairs', '17');
        const clock = stopClocks();
        const { sendBytes } = device.port;
        device.port.sendBytes = async (bytes) => {
            await sendBytes(bytes);

            if (bytes[3] === 0x50 && bytes[4] === 2) {
                if (isSending) {
                    clock.pass(60000);
                } else {
                    setTimeout(() => clock.pass(60000));
                }
            }
        };

        try {
            await write.write(plan());
        } finally {
            clock.restore();
        }

        assert.match(write.snapshot().error!, /REV_4721/);
        assert.equal(write.snapshot().record!.state, 'open');
        assert.equal(sentPages(device), '1,2');
    });
}

for (const [name, error, send] of [
    [
        'fails',
        /adapter failed.*REV_4044/,
        async () => {
            throw new Error('NetworkError');
        },
    ],
    ['never ends', /REV_4043/, () => new Promise<void>(() => {})],
] as const) {
    test(`sending that ${name} ends the connection`, async () => {
        const { controller, device, plan, settings, write } = await start();
        settings.setText('polePairs', '17');
        const { sendBytes } = device.port;
        device.port.sendBytes = (bytes) =>
            bytes[3] === 0x50 && bytes[4] === 3 ? send() : sendBytes(bytes);
        await write.write(plan());
        assert.match(write.snapshot().error!, error);
        assert.equal(write.snapshot().isSent, true);
        assert.equal(write.snapshot().record!.pages, 2);
        assert.equal(write.snapshot().record!.state, 'open');
        assert.equal(sentPages(device), '1,2');
        assert.equal(controller.snapshot().state, 'notConnected');
    });
}

test('two tabs never write at the same time', async () => {
    const locks = makeLocks();
    const device = new SimulatedController(EXAMPLE);
    const one = openTab(locks);
    const two = openTab(locks);
    const other = new SimulatedController(EXAMPLE);
    await one.connect(device);
    await two.connect(other);
    one.settings.setText('polePairs', '17');
    two.settings.setText('polePairs', '18');
    await Promise.all([
        one.write.write(one.plan()),
        two.write.write(two.plan()),
    ]);
    assert.equal(one.write.snapshot().record!.state, 'stored');
    assert.match(two.write.snapshot().error!, /REV_4723/);
    assert.deepEqual(other.pages, []);
    assert.equal(two.write.snapshot().canBeBlind, false);
    // Pressing twice does nothing either.
    two.settings.setText('polePairs', '19');
    const plan = two.plan();
    await Promise.all([two.write.write(plan), two.write.write(plan)]);
    assert.equal(sentPages(other), ONCE);
    assert.equal(two.write.snapshot().error, null);
    assert.equal(two.write.snapshot().record!.state, 'stored');
});

test('also without locks between tabs', async () => {
    const tab = openTab(null);
    const device = new SimulatedController(EXAMPLE);
    await tab.connect(device);
    tab.settings.setText('polePairs', '17');
    await tab.write.write(tab.plan());
    assert.equal(tab.write.snapshot().record!.state, 'stored');
});

test('a break between the backup and the first page changes nothing', async () => {
    const { connect, device, plan, settings, unplug, write } = await start();
    settings.setText('polePairs', '17');
    let seen = 0;
    write.timing.pause = 20;
    write.state().subscribe(({ phase, records }) => {
        if (phase === 'sending' && !seen) {
            seen = new WriteJournal().records().length;
            setTimeout(unplug, 5);
        }

        assert.ok(records);
    });
    await write.write(plan());
    assert.equal(seen, 1);
    assert.deepEqual(device.pages, []);
    assert.match(write.snapshot().error!, /REV_4042/);
    assert.equal(write.snapshot().isSent, false);
    assert.equal(write.snapshot().record, null);
    assert.deepEqual(write.snapshot().records, []);
    assert.deepEqual(new WriteJournal().records(), []);
    // So another value isn't from this write.
    device.running = writeField(device.running, fields.polePairs, 20) as any;
    await connect(device);
    assert.equal(settings.snapshot().editsNews?.id, 'discarded');
});

test('other answers are no confirmation', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    const answer = REAL_ANSWERS[0].with(4, 0x46);
    answer[22] = answer.slice(0, 22).reduce((a, b) => a ^ b);
    device.answer = answer;
    await write.write(plan());
    assert.equal(write.snapshot().record!.confirmed, false);
    assert.equal(write.snapshot().record!.state, 'stored');
});

test('reads back until two answers are the same, but not forever', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    let last = 0;
    let quiet = 0;
    let reads = 0;
    write.timing.answer = 1;
    device.delay = 4;
    device.before = (_count, command) => {
        if (command.charCodeAt(0) === 0x50) {
            last = performance.now();
            device.running = [...device.running];
        } else if (command === 'LDGET' && last) {
            quiet ||= performance.now() - last;
            reads += 1;
            device.running = device.running.with(30, reads);
        }
    };
    await write.write(plan());
    assert.equal(reads, 6);
    // Late answers have to be gone.
    assert.ok(quiet >= 3, `${quiet}`);
    assert.match(write.snapshot().error!, /REV_4722/);
    assert.equal(write.snapshot().record!.state, 'open');
    assert.match(di(ReportService).text(), /WRITE could not be read back/);
});

test('changes stay when the controller also changed something else', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    settings.setText('softStartGrade', '9');
    const { byte } = fields.softStartGrade;
    device.stores = (next, now) => next.with(byte, now[byte]).with(4, 99);
    await write.write(plan());
    assert.deepEqual(
        settings.changes().map((x) => x.field),
        ['softStartGrade']
    );
    assert.equal(
        writeOutcome(write.snapshot(), text)!.title,
        text('write.partly')
    );
});

test('only a write explains other settings', async () => {
    const { controller, device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    await write.write(plan());
    settings.setText('softStartGrade', '9');
    // Another program changes the same setting.
    device.running = writeField(device.running, fields.polePairs, 20) as any;
    await write.check();
    await until('live', () => controller.snapshot().state === 'live');
    assert.equal(
        read(settings.snapshot().controller!.original, 'polePairs'),
        20
    );
    assert.equal(settings.snapshot().editsNews?.id, 'discarded');
    assert.deepEqual(settings.changes(), []);
    assert.equal(write.snapshot().record!.state, 'partly');
});

test('a fault of the memory is also noticed after a blind write', async () => {
    const { controller, device, form, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.silent = true;
    await until('silence', () => controller.snapshot().state === 'noAnswer');
    const { work } = form(true);
    assert.ok(work?.kind === 'blind');
    // It was silent for longer than an answer is trusted.
    controller.timing.trust = 60;
    await wait(80);
    device.stores = (next) => {
        device.silent = false;
        device.faults = 1 << 9;

        return next;
    };
    await write.writeBlind(work.settings, work.before);
    assert.equal(write.snapshot().error, null);
    assert.equal(write.snapshot().memoryFault, true);
    assert.equal(write.snapshot().record!.state, 'partly');
    assert.equal(controller.snapshot().state, 'live');
    // It is only about the last one.
    device.faults = 0;
    await write.check();
    assert.equal(write.snapshot().memoryFault, false);
    assert.equal(write.snapshot().record!.state, 'stored');
});

test('messages about writes can be closed, the backups stay', async () => {
    const locks = makeLocks();
    const journal = new WriteJournal();
    const add = () =>
        journal.add({ before: EXAMPLE, fields: ['polePairs'], sent: EXAMPLE });
    const { write } = openTab(locks);
    const listeners: any[] = [];
    const { addEventListener } = window;
    window.addEventListener = (...x: any[]) => void listeners.push(x);
    const other = openTab(locks);
    window.addEventListener = addEventListener;
    const [name, listener] = listeners.find((x) => x[0] === 'storage');
    assert.equal(name, 'storage');
    await wait(1);
    assert.equal(other.write.snapshot().record, null);
    await write.check();
    assert.equal(write.snapshot().error, null, 'there is nothing to check');
    const ids = [add().id, add().id];
    listener({ key: 'other' });
    await wait(1);
    assert.equal(other.write.snapshot().record, null);
    // The other tab is still writing it.
    await locks.request('revvia-write', { ifAvailable: true }, async () => {
        listener({ key: JOURNAL_KEY });
        await wait(1);
        assert.equal(other.write.snapshot().record, null);
        assert.equal(other.write.snapshot().records.length, 2);
    });
    // Another lock says nothing.
    await locks.request('revvia-busy', { ifAvailable: true }, async () => {
        listener({ key: null });
        await wait(1);
        assert.equal(other.write.snapshot().record!.id, ids[1]);
    });
    // An older one comes back after this. The same one stays meanwhile.
    listener({ key: JOURNAL_KEY });
    await wait(1);
    assert.equal(other.write.snapshot().record!.id, ids[1]);
    other.write.close();
    await wait(1);
    assert.equal(other.write.snapshot().record!.id, ids[0]);
    const third = add();
    listener({ key: JOURNAL_KEY });
    await wait(1);
    assert.equal(other.write.snapshot().record!.id, ids[0]);
    journal.update(third.id, { state: 'stored' });
    other.write.close();
    await wait(1);
    assert.equal(other.write.snapshot().record, null);
    assert.deepEqual(
        journal.records().map((x) => x.state),
        ['stored', 'closed', 'closed']
    );
});

test('a message can not be closed while writing', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.before = (_count, command) => {
        if (command.startsWith('P')) {
            write.close();
        }
    };
    await write.write(plan());
    assert.equal(write.snapshot().record!.state, 'stored');
    write.close();
    assert.equal(write.snapshot().record, null);
    assert.equal(write.snapshot().result, null);
    assert.equal(new WriteJournal().records()[0].state, 'stored');
});

test('closing it too early does not hide a write without an end', async () => {
    const { device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.before = (_count, command) => {
        if (command.startsWith('P\u0003')) {
            write.close();
        } else if (command.startsWith('P\u0004')) {
            write.close();
            device.ready.next(false);
        }
    };
    await write.write(plan());
    assert.equal(write.snapshot().record!.state, 'open');
});

test('what was known stays when it can not be compared again', async () => {
    const { controller, device, plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.stores = (next) => {
        device.faults = 1 << 9;

        return next;
    };
    await write.write(plan());
    assert.equal(write.snapshot().memoryFault, true);
    device.silent = true;
    await write.check();
    assert.match(write.snapshot().error!, /REV_4722/);
    assert.equal(write.snapshot().isSent, false);
    assert.equal(write.snapshot().record!.state, 'partly');
    assert.equal(write.snapshot().memoryFault, false);
    settings.setText('polePairs', '18');
    device.silent = false;
    await until('live', () => controller.snapshot().state === 'live');
    const wanted = plan();
    device.silent = true;
    await write.write(wanted);
    assert.equal(write.snapshot().canBeBlind, true);
    device.silent = false;
    device.faults = 0;
    device.stores = (next) => next;
    await until('live', () => controller.snapshot().state === 'live');
    await write.write(wanted);
    assert.equal(write.snapshot().record!.state, 'stored');
    assert.equal(write.snapshot().canBeBlind, false);
});

test('a write that worked only ends the ones to the same controller', async () => {
    const journal = new WriteJournal();
    const add = (fieldsOfIt: FieldName[] | null, sent: readonly number[]) =>
        journal.add({ before: null, fields: fieldsOfIt, sent }).id;
    const ids = {
        everything: add(null, EXAMPLE),
        otherModel: add(null, EXAMPLE.with(0, 99)),
        otherSettings: add(['polePairs'], EXAMPLE.with(4, 77)),
        otherBits: add(['polePairs'], EXAMPLE.with(46, EXAMPLE[46] ^ 1)),
        // Never stored, and overwritten by now
        same: add(
            ['softStartGrade'],
            writeField(EXAMPLE, fields.softStartGrade, 9)
        ),
    };
    const { plan, settings, write } = await start();
    settings.setText('polePairs', '17');
    await write.write(plan());
    const open = journal.records().filter((x) => x.state === 'open');
    assert.deepEqual(
        open.map((x) => x.id).toSorted(),
        [ids.otherModel, ids.otherSettings, ids.otherBits].toSorted()
    );
});

test('the journal keeps the last 20, and all that are open', () => {
    const journal = new WriteJournal();
    const add = () =>
        journal.add({ before: EXAMPLE, fields: null, sent: EXAMPLE }).id;
    const first = add();

    for (let i = 0; i < 30; i += 1) {
        journal.update(add(), { state: 'stored' });
    }

    const ids = journal.records().map((x) => x.id);
    assert.equal(ids.length, 21);
    assert.equal(ids.at(-1), first);
    assert.deepEqual(
        ids,
        ids.toSorted((a, b) => b - a)
    );
    journal.remove(ids[0]);
    assert.deepEqual(
        journal.records().map((x) => x.id),
        ids.slice(1)
    );
});

test('the journal ignores what it does not understand', () => {
    const journal = new WriteJournal();
    journal.add({ before: EXAMPLE, fields: ['polePairs'], sent: EXAMPLE });
    const [version, [good]] = JSON.parse(stored.get(JOURNAL_KEY)!);
    const set = (x: unknown) => stored.set(JOURNAL_KEY, JSON.stringify(x));

    for (const bad of [
        null,
        { ...good, before: undefined },
        { ...good, before: EXAMPLE.slice(1) },
        { ...good, sent: EXAMPLE.with(5, 256) },
        { ...good, sent: EXAMPLE.with(5, -1) },
        { ...good, sent: EXAMPLE.with(5, 1.5) },
        { ...good, sent: 'x'.repeat(119) },
        { ...good, fields: ['polePairs', 'constructor'] },
        { ...good, fields: 'polePairs' },
        { ...good, id: 'x' },
        { ...good, pages: null },
        { ...good, time: null },
        { ...good, state: 'x' },
        { ...good, confirmed: 1 },
    ]) {
        set([version, [bad, good]]);
        assert.deepEqual(journal.records(), [good]);
    }

    for (const bad of [[version + 1, [good]], [version, 5], {}, 'x', null]) {
        set(bad);
        assert.deepEqual(journal.records(), []);
    }

    stored.set(JOURNAL_KEY, '{');
    assert.deepEqual(journal.records(), []);
});

test('the user can only write while connected', async () => {
    const { controller, device, plan, settings, unplug, write } = await start();
    settings.setText('polePairs', '17');
    const wanted = plan();
    unplug();
    await write.write(wanted);
    assert.match(write.snapshot().error!, /REV_4720/);
    assert.equal(controller.snapshot().state, 'notConnected');
    assert.deepEqual(device.pages, []);
});

test('without reading first, everything is replaced', async () => {
    const { controller, device, form, settings, write } = await start();
    settings.setText('polePairs', '17');
    device.silent = true;
    await until('silence', () => controller.snapshot().state === 'noAnswer');
    assert.equal(form().cannot, 'noController');
    const { checks, work } = form(true);
    assert.deepEqual(checks, ['sameController', 'backup', 'standing']);
    assert.ok(work?.kind === 'blind');
    await write.writeBlind(work.settings, work.before);
    assert.match(write.snapshot().error!, /REV_4722/);
    assert.equal(write.snapshot().record!.state, 'open');
    assert.equal(write.snapshot().record!.before, null);
    assert.equal(sentPages(device), ONCE);
    assert.equal(read(device.memory, 'polePairs'), 17);
    // Now it answers.
    device.silent = false;
    await until('live', () => controller.snapshot().state === 'live');
    await write.check();
    assert.equal(write.snapshot().record!.state, 'stored');
    assert.deepEqual(settings.changes(), []);
});

test('a file: calibration only when wanted, and the right model', async () => {
    const { device, form, plan, settings, write } = await start();
    const open = (bytes: number[]) =>
        settings.load(bytes, { file: 'x.ini', time: new Date() });
    const file = [...EXAMPLE];
    file[14] += 1;
    file[46] ^= 0x01;
    file[68] ^= 0x90;
    file[84] ^= 1;
    file[49] += 1;
    file[50] += 1;
    open(file);
    assert.deepEqual(
        [form().cannot, !!form().calibration],
        ['noChanges', true]
    );
    const changed = writeField(file, fields.polePairs, 17) as number[];
    open(changed);
    assert.deepEqual(plan().fields, ['polePairs']);
    assert.ok(form().checks.includes('otherVersion'));
    assert.deepEqual(plan(true).fields.toSorted(), [
        'polePairs',
        'voltageCalibration',
    ]);
    await write.write(plan());
    assert.equal(write.snapshot().record!.state, 'stored');
    assert.deepEqual(
        without(device.memory),
        without(writeField(EXAMPLE, fields.polePairs, 17) as number[])
    );
    open(changed.with(fields.model.byte, 99));
    assert.equal(form().cannot, 'otherModel');
    open(changed);
    settings.setEntry('polePairs', 'x');
    assert.equal(form().cannot, 'unused');
});

// A simple model of what may happen: whatever goes wrong, only wanted bits are
// sent, "stored" is only said when it is true, and there is a way on.
// More of them: WRITE_FIRST=100 WRITE_SEEDS=500 node ... test/write.test.ts
const first = Number(process.env.WRITE_FIRST ?? 1);
const seeds = Number(process.env.WRITE_SEEDS ?? 60);

for (let seed = first; seed < first + seeds; seed += 1) {
    test(`random ${seed}`, async () => {
        let state = seed * 2654435761;
        const random = (max: number) => {
            state =
                (Math.imul(state ^ (state >>> 15), 0x2c1b3c6d) + 0x9e3779b9) |
                0;

            return ((state ^ (state >>> 13)) >>> 0) % max;
        };
        const locks = makeLocks();
        const names = fieldNames.filter(
            (x) => !fields[x].readOnly && fields[x].type !== 'number'
        );
        const devices = [EXAMPLE, EXAMPLE.with(4, 77)].map((x) => {
            const device = new SimulatedController(x);
            device.storesAtEnd = !random(2);
            device.chunk = 1 + random(24);

            return device;
        });
        let device = devices[0];
        let tab = openTab(locks);
        // What the controller had when the pages came, and what was wanted
        let allowed: { before: number[]; to: readonly number[] } | null = null;

        for (const x of devices) {
            x.before = (_count, command) =>
                assert.ok(
                    allowed || !command.startsWith('P'),
                    'nobody asked for this'
                );
        }

        const reset = () =>
            devices.forEach((x) => {
                x.loss = () => 'ok';
                x.rpm = 0;
                x.faults = 0;
                x.stores = (next) => next;
            });
        const checkSent = () => {
            for (const x of devices) {
                assert.deepEqual(x.wrong, []);
                assert.ok(
                    x.pages.every((y, i) => !i || y.page > x.pages[i - 1].page),
                    'in order, and once'
                );

                for (const { bytes, page } of x.pages) {
                    bytes.forEach((byte, i) => {
                        const at = (page - 1) * 17 + i;

                        if ([84, 101].includes(at) || at > 111) {
                            return;
                        }

                        assert.equal(byte, allowed!.to[at], `byte ${at}`);
                    });
                }

                x.pages = [];
            }
        };
        const write = async () => {
            if (tab.form().cannot) {
                return;
            }

            const plan = tab.plan();
            const before = [...device.running];
            const { controller } = tab.settings.snapshot();
            // Only what the user changed, from what the controller had
            allowed = {
                before,
                to: plan.fields.reduce<readonly number[]>(
                    (result, name) =>
                        writeField(
                            result,
                            fields[name],
                            readField(plan.desired, fields[name])
                        ),
                    controller!.original
                ),
            };
            await tab.write.write(plan);
            checkSent();
            allowed = null;
            const { phase, record } = tab.write.snapshot();
            assert.equal(phase, 'idle');

            if (record?.state === 'stored') {
                assert.deepEqual(without(device.running), without(record.sent));
            }
        };

        await tab.connect(device);

        for (let step = 0; step < 12; step += 1) {
            const what = random(10);

            if (what < 4 && tab.settings.snapshot().viewed) {
                const name = names[random(names.length)];
                const { options } = fields[name] as any;
                const value = options
                    ? Object.keys(options)[random(Object.keys(options).length)]
                    : String(random(2));

                try {
                    tab.settings.setText(name, value);
                } catch (_ignore) {
                    // Not an option of this one
                }
            } else if (what === 4) {
                const lost = random(4);
                device.loss = () =>
                    random(20) < lost ? (random(2) ? 'lost' : 'damaged') : 'ok';
            } else if (what === 5) {
                const at = random(119);
                device.stores = (next, now) => next.with(at, now[at]);
            } else if (what === 6) {
                // Pulled at some message, and back on this or another one
                let left = random(14);
                const { port } = device;
                const { sendBytes } = port;
                const pulled = device;
                port.sendBytes = async (bytes) => {
                    left -= 1;

                    if (left < 0) {
                        pulled.ready.next(false);
                    }

                    return sendBytes(bytes);
                };
                await write();
                port.sendBytes = sendBytes;
                device = devices[random(2)];
                await tab.connect(device);
            } else if (what === 7) {
                tab.unplug();
                tab = openTab(locks);
                await tab.connect(device);
            } else if (what === 8) {
                device.rpm = random(2) * 5;
            } else {
                await write();
            }
        }

        // Once nothing is broken, everything can be finished.
        reset();
        await tab.connect(device);
        await until('live', () => tab.controller.snapshot().state === 'live');
        const name = names.find((x) => x === 'secureBoot')!;
        tab.settings.setText(
            name,
            String(1 - readField(device.running, fields[name]))
        );
        await write();
        assert.equal(tab.write.snapshot().record!.state, 'stored');
        assert.deepEqual(tab.settings.changes(), []);
    });
}
