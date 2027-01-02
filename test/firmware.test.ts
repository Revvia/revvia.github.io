import assert from 'node:assert/strict';
import { afterEach, describe, test, TestContext } from 'node:test';
import { BehaviorSubject, Subject } from 'rxjs';
import { checkFirmware, FirmwareImage } from '../src/firmware/image';
import { ControllerService } from '../src/services/controller.service';
import type { TransportState } from '../src/services/controller.service';
import { di } from 'fudgel';
import { FileService } from '../src/services/file.service';
import { FirmwareAdapter, inventFirmware, SPEED } from './firmware-adapter';
import { FirmwareOrder } from '../src/firmware/upload';
import { FirmwareService } from '../src/services/firmware.service';
import { MessageService, MessageState } from '../src/services/message.service';
import { Problem } from '../src/controller/problem';
import { SettingsService } from '../src/services/settings.service';
import { TabLockService } from '../src/services/tab-lock.service';
import { until, wait } from './helpers';
import { WakeLockService } from '../src/services/wake-lock.service';

const FILE = inventFirmware();
const IMAGE = await checkFirmware(new Blob([FILE]));
const backups: (readonly number[])[] = [];
di(FileService).saveBackup = (settings) => void backups.push(settings);
afterEach(() => void backups.splice(0));

const fails = (file: Uint8Array<ArrayBuffer>, code: string) =>
    assert.rejects(checkFirmware(new Blob([file])), (error) => {
        assert.ok(error instanceof Problem);
        assert.equal(error.id, 'firmwareFile');
        assert.match(error.message, new RegExp(code));

        return true;
    });

describe('the file', () => {
    test('it is taken when everything fits', () => {
        assert.deepEqual(IMAGE.bytes(), FILE);
        assert.equal(IMAGE.known, null);
        assert.match(IMAGE.hash, /^[0-9a-f]{64}$/);
    });

    test('nothing changes it after the check', () => {
        IMAGE.bytes().fill(0);
        assert.deepEqual(IMAGE.bytes(), FILE);
        assert.throws(
            () => new FirmwareImage(Symbol('x'), FILE, '', null),
            /REV_4801/
        );
    });

    test('another size is refused', async () => {
        await fails(new Uint8Array(), 'REV_4802');
        await fails(FILE.slice(0, -4), 'REV_4802');
        await fails(Uint8Array.of(...FILE, 0), 'REV_4802');
    });

    test('one wrong bit anywhere is found', async () => {
        for (const at of [0, 30000, FILE.length - 5, FILE.length - 1]) {
            const file = FILE.slice();
            file[at] ^= 0x10;
            await fails(file, 'REV_4803');
        }
    });

    test('a right checksum alone is not enough', async () => {
        // The last one starts where a controller without a CAN bus has its program.
        for (const start of [
            [0, 0, 0, 0, 1, 0xf0, 0, 8],
            [0, 0x20, 0, 0x20, 0, 0xf0, 0, 8],
            [0, 0x20, 0, 0x20, 1, 0x10, 0, 8],
            [0, 0x20, 0, 0x20, 1, 0xf8, 0, 8],
            [0, 0x60, 0, 0x20, 1, 0xf0, 0, 8],
        ]) {
            await fails(
                inventFirmware((bytes) => bytes.splice(0, 8, ...start)),
                'REV_4804'
            );
        }
    });
});

let last: FirmwareAdapter | undefined;

const setup = async (
    t: TestContext,
    change: (adapter: FirmwareAdapter) => void = () => {}
) => {
    // One at a time, because each asks its controller again and again.
    last?.unplug();
    const adapter = (last = new FirmwareAdapter());
    change(adapter);
    const messages = new MessageService();
    const transport = new BehaviorSubject<TransportState>('closed');
    const lost = new Subject<Error>();
    messages
        .state()
        .subscribe((x) =>
            transport.next(x === MessageState.OPEN ? 'open' : 'closed')
        );
    const controller = new ControllerService(
        {
            cancelFirmware: (order) => messages.cancelFirmware(order),
            close: () => adapter.ready.next(false),
            events: new Subject<string>(),
            lost,
            messages: messages.listen(),
            raw: adapter.bytes,
            restart: () => false,
            send: (x) => messages.sendMessage(x),
            sendFirmware: (order) => messages.sendFirmware(order),
            sendPage: () => assert.fail('This never writes'),
            sendRemote: () => assert.fail('This controls nothing'),
            sendAdapterChannel: () => assert.fail('Not the blue adapter'),
            sendAdapterRestart: () => assert.fail('This never restarts'),
            sendRestart: () => assert.fail('This never restarts'),
            state: transport,
        },
        new SettingsService(),
        new TabLockService(null)
    );
    Object.assign(controller.timing, {
        liveInterval: 5,
        readTimeout: 60,
        retryInterval: 20,
        settle: 5,
    });
    const firmware = new FirmwareService(controller);
    firmware.timing = {
        // More than the time that the adapter takes to give up
        answer: 200,
        check: 2000,
        checkInterval: 10,
        install: 15000 / SPEED,
        restart: 10,
        settle: 10,
    };
    const phases: string[] = [];
    firmware.state().subscribe(({ phase }) => {
        if (phase !== phases.at(-1)) {
            phases.push(phase);
        }
    });
    t.after(() => adapter.unplug());
    messages.open(adapter.port);
    const state = adapter.isOff || !adapter.installed ? 'noAnswer' : 'live';
    await until(state, () => controller.snapshot().state === state);

    return {
        adapter,
        controller,
        firmware,
        messages,
        phases,
        // Everything that belongs to an upload
        uploaded: () =>
            adapter.received.filter(
                (x) => !/LDGET|SHOW/.test(String.fromCharCode(...x))
            ),
        unplug: () => {
            adapter.unplug();
            lost.next(new Problem('disconnected', 'REV_4042 Unplugged'));
        },
    };
};

const resultOf = ({ firmware }: { firmware: FirmwareService }) =>
    firmware.snapshot().result;

// The last piece of the file, and with it the CRC-32
const LAST_PIECE = 57;

test('it waits long enough for a real adapter and controller', () => {
    const { answer, check, install } = new FirmwareService().timing;
    // In the recorded update, these took 0.5 and 7.6 seconds.
    assert.ok(answer >= 2000);
    assert.ok(install >= 15000);
    assert.ok(check >= 30000);
});

describe('uploading', () => {
    test('the controller has the file, and nothing else was sent', async (t) => {
        const tab = await setup(t);
        await tab.firmware.start(IMAGE, false);
        assert.equal(resultOf(tab), 'same');
        assert.equal(tab.firmware.snapshot().error, null);
        assert.equal(tab.firmware.snapshot().progress, 1);
        assert.deepEqual(tab.adapter.installed, [...FILE]);
        assert.deepEqual(tab.adapter.wrong, []);
        assert.deepEqual(tab.phases, [
            'idle',
            'reading',
            'storing',
            'installing',
            'checking',
            'done',
        ]);
        assert.deepEqual(backups, [tab.adapter.settings]);
        await until(
            'live again',
            () => tab.controller.snapshot().state === 'live'
        );
        assert.equal(resultOf(tab), 'same');
    });

    // These are the messages of Votol's program in the recorded update.
    test('the messages are those of the recording', async (t) => {
        const tab = await setup(t);
        await tab.firmware.start(IMAGE, false);
        const sent = tab.uploaded();
        const hex = (x: number[]) => Buffer.from(x).toString('hex');
        assert.equal(sent.length, 62);
        assert.equal(
            hex(sent[0]),
            'c91402424c4f4f440000000000000000000000000000950d'
        );
        assert.equal(
            hex(sent[1]),
            `0100ff766f746f6c2e62696e003537333430${'00'.repeat(113)}5c32`
        );
        assert.deepEqual(
            sent.slice(2, 59).map((x) => [x.length, x[0], x[1], x[2]]),
            Array.from({ length: 57 }, (_, i) => [1029, 2, i + 1, 254 - i])
        );
        assert.equal(hex(sent[57]).slice(-12, -4), '1a1a1a1a');
        assert.equal(hex(sent[58]), `0239c6${'1a'.repeat(1024)}96fc`);
        assert.deepEqual(sent.slice(59, 61), [[4], [4]]);
        assert.equal(hex(sent[61]), `0100ff${'00'.repeat(130)}`);
    });

    test('late questions of the adapter change nothing', async (t) => {
        const tab = await setup(t);
        tab.adapter.answer = (part) => {
            if (part === 9) {
                tab.adapter.bytes.next(Uint8Array.of(0x43, 0x43));
            }

            return null;
        };
        await tab.firmware.start(IMAGE, false);
        assert.equal(resultOf(tab), 'same');
        assert.deepEqual(tab.adapter.installed, [...FILE]);
    });

    test('other settings afterwards are noticed', async (t) => {
        const tab = await setup(t);
        const done = tab.firmware.start(IMAGE, false);
        await until(
            'installing',
            () => tab.firmware.snapshot().phase === 'installing'
        );
        tab.adapter.settings[3] += 1;
        await done;
        assert.equal(resultOf(tab), 'different');
    });

    test('a failed update can be repeated', async (t) => {
        const tab = await setup(t, (x) => (x.works = false));
        await tab.firmware.start(IMAGE, false);
        assert.equal(resultOf(tab), 'silent');
        assert.equal(tab.adapter.installed, null);
        tab.firmware.close();
        await until(
            'no answer',
            () => tab.controller.snapshot().state === 'noAnswer'
        );
        tab.adapter.works = true;
        await tab.firmware.start(IMAGE, true);
        assert.equal(resultOf(tab), 'answers');
        assert.deepEqual(tab.adapter.installed, [...FILE]);
        assert.deepEqual(tab.adapter.wrong, []);
    });

    test('it is over when the controller answers later', async (t) => {
        const tab = await setup(t, (x) => (x.works = false));
        await tab.firmware.start(IMAGE, false);
        assert.equal(resultOf(tab), 'silent');
        tab.adapter.installed = [1];
        await until('live', () => tab.controller.snapshot().state === 'live');
        assert.equal(resultOf(tab), 'answers');
    });

    test('the rest of an old message before the first question is harmless', async (t) => {
        const tab = await setup(t);
        const { bytes, port } = tab.adapter;
        const { sendBytes } = port;
        port.sendBytes = async (data) => {
            const isFirst = !tab.uploaded().length;
            await sendBytes(data);

            if (isFirst && tab.uploaded().length) {
                bytes.next(Uint8Array.of(0xc0, 0x14));
            }
        };
        await tab.firmware.start(IMAGE, false);
        assert.equal(resultOf(tab), 'same');
    });

    test('a second start does nothing', async (t) => {
        const tab = await setup(t);
        const first = tab.firmware.start(IMAGE, false);
        await tab.firmware.start(IMAGE, false);
        assert.equal(tab.firmware.snapshot().phase, 'reading');
        await first;
        assert.equal(tab.uploaded().length, 62);
    });

    test('data without a known meaning counts as well', async (t) => {
        const tab = await setup(t);
        const done = tab.firmware.start(IMAGE, false);
        await until(
            'installing',
            () => tab.firmware.snapshot().phase === 'installing'
        );
        // The first digit of a port
        tab.adapter.settings[82] ^= 0x80;
        await done;
        assert.equal(resultOf(tab), 'different');
    });

    test('closing does nothing until it is over', async (t) => {
        const tab = await setup(t);
        tab.adapter.answer = () => {
            tab.firmware.close();

            return null;
        };
        await tab.firmware.start(IMAGE, false);
        assert.equal(resultOf(tab), 'same');
        assert.equal(tab.phases.filter((x) => x === 'idle').length, 1);
        tab.firmware.close();
        assert.equal(tab.firmware.snapshot().phase, 'idle');
    });

    test('the screen stays on until it is over', async (t) => {
        const service = di(WakeLockService);
        const calls: string[] = [];
        t.mock.method(service, 'request', (x: string) => calls.push(`+${x}`));
        t.mock.method(service, 'release', (x: string) => calls.push(`-${x}`));
        const tab = await setup(t);
        tab.adapter.answer = () => {
            assert.equal(calls.at(-1), '+firmware');

            return null;
        };
        await tab.firmware.start(IMAGE, false);
        assert.equal(calls.at(-1), '-firmware');
    });

    test('the settings from before do not count any more', async (t) => {
        const tab = await setup(t);
        assert.equal(tab.controller.settingsAreCurrent(), true);
        tab.adapter.answer = () => {
            assert.equal(tab.controller.settingsAreCurrent(), false);

            return null;
        };
        await tab.firmware.start(IMAGE, false);
        assert.equal(resultOf(tab), 'same');
    });

    test('the progress grows with each part', async (t) => {
        const tab = await setup(t);
        const steps = new Set<number>();
        tab.firmware.state().subscribe((x) => steps.add(x.progress));
        await tab.firmware.start(IMAGE, false);
        assert.deepEqual(
            [...steps].map((x) => Math.round(x * 62)),
            Array.from({ length: 63 }, (_, i) => i)
        );
    });
});

const isUnchanged = (tab: Awaited<ReturnType<typeof setup>>) => {
    assert.deepEqual(tab.adapter.installed, [1]);
    assert.equal(tab.adapter.stored, null);
};

describe('nothing reaches the controller', () => {
    test('when the user cancels before the last piece', async (t) => {
        for (const part of [1, 2, 30, LAST_PIECE - 1]) {
            const tab = await setup(t);
            tab.adapter.answer = (x) => {
                if (x === part) {
                    tab.firmware.cancel();
                }

                return null;
            };
            await tab.firmware.start(IMAGE, false);
            assert.equal(resultOf(tab), 'cancelled');
            isUnchanged(tab);
            assert.deepEqual(tab.uploaded().at(-1), [0x18, 0x18]);
            assert.equal(tab.adapter.isUploading, false);

            // The next one isn't cancelled.
            tab.adapter.answer = () => null;
            tab.firmware.close();
            await until(
                'live',
                () => tab.controller.snapshot().state === 'live'
            );
            await tab.firmware.start(IMAGE, false);
            assert.equal(resultOf(tab), 'same');
        }
    });

    test('when the user cancels while it reads', async (t) => {
        const tab = await setup(t);
        const done = tab.firmware.start(IMAGE, false);
        tab.firmware.cancel();
        await done;
        assert.equal(resultOf(tab), 'cancelled');
        assert.deepEqual(tab.uploaded(), []);
    });

    test('when the adapter refuses a part, or stops answering', async (t) => {
        for (const [part, answer] of [
            [1, [0x18, 0x18, 0x45]],
            [1, []],
            [20, [0x15]],
            [20, []],
            [LAST_PIECE - 1, []],
        ] as const) {
            const tab = await setup(t);
            tab.adapter.answer = (x) => (x === part ? [...answer] : null);
            await tab.firmware.start(IMAGE, false);
            assert.equal(resultOf(tab), 'notStarted');
            assert.match(tab.firmware.snapshot().error!, /REV_4807/);
            isUnchanged(tab);
            assert.deepEqual(tab.uploaded().at(-1), [0x18, 0x18]);
        }
    });

    test('when the adapter is still busy, which nothing may disturb', async (t) => {
        const tab = await setup(t, (x) => (x.isOff = true));
        tab.adapter.isBusy = true;
        await tab.firmware.start(IMAGE, true);
        assert.equal(resultOf(tab), 'notStarted');
        assert.match(tab.firmware.snapshot().error!, /2 minutes.*REV_4813/);
        // Only the first message
        assert.equal(tab.uploaded().length, 1);
    });

    test('when the adapter is unplugged', async (t) => {
        const tab = await setup(t);
        tab.adapter.answer = (part) => {
            if (part === 20) {
                tab.unplug();
            }

            return null;
        };
        await tab.firmware.start(IMAGE, false);
        assert.equal(resultOf(tab), 'notStarted');
        isUnchanged(tab);
        // What was left behind sends nothing.
        await wait(250);
        assert.equal(tab.uploaded().length, 21);
    });

    test('when the computer slept before it', async (t) => {
        const tab = await setup(t);
        t.mock.method(di(FileService), 'saveBackup', () => {
            tab.controller.timing.trust = -1;
        });
        await tab.firmware.start(IMAGE, false);
        assert.match(tab.firmware.snapshot().error!, /REV_4721/);
        assert.deepEqual(tab.uploaded(), []);
    });

    test('when there is no live data', async (t) => {
        const tab = await setup(t);
        tab.controller.timing.liveTimeout = 60;
        const { bytes } = tab.adapter;
        const next = bytes.next.bind(bytes);
        bytes.next = (x) => (x?.[3] === 0x59 ? undefined : next(x));
        await tab.firmware.start(IMAGE, false);
        assert.match(tab.firmware.snapshot().error!, /REV_4811/);
        assert.deepEqual(tab.uploaded(), []);
    });

    test('when the motor turns', async (t) => {
        const tab = await setup(t, (x) => (x.rpm = 3));
        await tab.firmware.start(IMAGE, false);
        assert.match(tab.firmware.snapshot().error!, /REV_4812/);
        assert.deepEqual(tab.uploaded(), []);
    });

    test('when the controller unexpectedly does not answer', async (t) => {
        const tab = await setup(t);
        tab.adapter.isOff = true;
        await tab.firmware.start(IMAGE, false);
        assert.match(tab.firmware.snapshot().error!, /REV_4809/);
        assert.deepEqual(tab.uploaded(), []);
    });

    test('when the controller is on another channel', async (t) => {
        const tab = await setup(t, (x) => (x.settings[101] += 1));
        await tab.firmware.start(IMAGE, false);
        assert.match(tab.firmware.snapshot().error!, /REV_4746/);
        assert.deepEqual(tab.uploaded(), []);

        // It was selected, and is used from the next start.
        const next = await setup(t, (x) => (x.settings[100] = 125));
        await next.firmware.start(IMAGE, false);
        assert.match(next.firmware.snapshot().error!, /REV_4747/);
        assert.deepEqual(next.uploaded(), []);
    });

    test('when it is another adapter', async (t) => {
        const other = await setup(t, (x) => (x.isBlue = false));
        await other.firmware.start(IMAGE, false);
        assert.match(other.firmware.snapshot().error!, /REV_4808/);
        assert.deepEqual(other.uploaded(), []);

        // The blue one always says the same in these bytes.
        for (const at of [0, 49, 50, 67, 101]) {
            const tab = await setup(t, (x) => (x.settings[at] += 8));
            await tab.firmware.start(IMAGE, false);
            assert.match(tab.firmware.snapshot().error!, /REV_4810/);
            assert.deepEqual(tab.uploaded(), []);
        }
    });
});

describe('after the last piece of the file', () => {
    const installing = async (tab: Awaited<ReturnType<typeof setup>>) => {
        const done = tab.firmware.start(IMAGE, false);
        await until(
            'installing',
            () => tab.firmware.snapshot().phase === 'installing'
        );

        // In an object, because a promise would be waited for.
        return { done };
    };

    test('it can not be cancelled any more, and the state says so', async (t) => {
        for (const part of [LAST_PIECE, LAST_PIECE + 1, 60, 61]) {
            const tab = await setup(t);
            tab.adapter.answer = (x) => {
                if (x === part) {
                    assert.equal(tab.firmware.snapshot().phase, 'installing');
                    tab.firmware.cancel();
                }

                return null;
            };
            await tab.firmware.start(IMAGE, false);
            assert.equal(resultOf(tab), 'same');
            assert.equal(tab.uploaded().length, 62);
        }
    });

    test('without a confirmation, nothing else is sent', async (t) => {
        for (const [part, answer] of [
            [LAST_PIECE, []],
            [LAST_PIECE, [0x15]],
            [60, [0x44]],
        ] as const) {
            const tab = await setup(t);
            tab.adapter.answer = (x) => {
                if (x !== part) {
                    return null;
                }

                // It gives up by itself.
                setTimeout(() => tab.adapter.giveUp(), 300);

                return [...answer];
            };
            await tab.firmware.start(IMAGE, false);
            assert.equal(resultOf(tab), 'same');
            assert.match(tab.firmware.snapshot().error!, /REV_4814/);
            assert.equal(tab.uploaded().length, part + 1);
            assert.deepEqual(tab.adapter.wrong, []);
        }
    });

    test('unplugging it before its answer ends the upload for good', async (t) => {
        for (const part of [LAST_PIECE, 61]) {
            const tab = await setup(t);
            tab.adapter.answer = (x) => {
                if (x !== part) {
                    return null;
                }

                setTimeout(tab.unplug, 20);

                return [];
            };
            await tab.firmware.start(IMAGE, false);
            assert.equal(resultOf(tab), 'interrupted');
            await wait(tab.firmware.timing.answer + 100);
            assert.equal(tab.firmware.snapshot().phase, 'done');
            assert.match(tab.firmware.snapshot().error!, /REV_4042/);
            assert.equal(tab.uploaded().length, part + 1);
        }
    });

    test('unplugging it is dangerous, and the page says so', async (t) => {
        const tab = await setup(t);
        const { done } = await installing(tab);
        tab.unplug();
        await done;
        assert.equal(resultOf(tab), 'interrupted');
    });

    test('a message that is never sent ends the connection', async (t) => {
        const tab = await setup(t);
        tab.controller.timing.writeTimeout = 100;
        const { port } = tab.adapter;
        const { sendBytes } = port;
        port.sendBytes = (data) =>
            tab.uploaded().length === LAST_PIECE + 2
                ? new Promise(() => {})
                : sendBytes(data);
        await tab.firmware.start(IMAGE, false);
        assert.equal(resultOf(tab), 'interrupted');
        assert.match(tab.firmware.snapshot().error!, /REV_4043/);
    });

    test('a missing confirmation does not mean that nothing happens', async (t) => {
        const tab = await setup(t);
        const { bytes } = tab.adapter;
        const next = bytes.next.bind(bytes);
        bytes.next = (x) => (x?.[0] === 0x44 ? undefined : next(x));
        await tab.firmware.start(IMAGE, false);
        assert.equal(resultOf(tab), 'same');
        assert.match(tab.firmware.snapshot().error!, /REV_4814/);
        assert.equal(tab.uploaded().length, 62);
        assert.deepEqual(tab.adapter.installed, [...FILE]);
    });
});

test('an order gives each part once, and nothing after its end', () => {
    const order = new FirmwareOrder(IMAGE);

    for (let i = 0; i < order.count; i += 1) {
        assert.equal(order.isComplete, false);
        assert.equal(order.isAtLastPiece, i === LAST_PIECE);
        assert.equal(order.isCommitted, i > LAST_PIECE);
        FirmwareOrder.take(order);
    }

    assert.equal(order.isComplete, true);
    assert.throws(() => FirmwareOrder.take(order), /REV_4805/);
    assert.throws(() => FirmwareOrder.cancel(order), /REV_4806/);
    const other = new FirmwareOrder(IMAGE);
    FirmwareOrder.cancel(other);
    assert.throws(() => FirmwareOrder.take(other), /REV_4805/);
});

test('no other way sends these commands', async (t) => {
    const { messages, uploaded } = await setup(t);

    for (const command of ['BLOOD', 'BLOTD', 'CLERR', 'RESTT']) {
        const payload = new Uint8Array(20);
        payload.set([2, ...Buffer.from(command)]);
        await assert.rejects(messages.sendMessage(payload), /REV_2549/);
    }

    assert.deepEqual(uploaded(), []);
});
