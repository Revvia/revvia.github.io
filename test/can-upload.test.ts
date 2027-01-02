import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { BootProgram } from './boot-program';
import { canUploadTiming, updateOverCan } from '../src/firmware/can-upload';
import { checkFirmware } from '../src/firmware/image';
import { inventFirmware } from './firmware-adapter';
import { until } from './helpers';
import { pause } from '../src/controller/async';
import { Problem } from '../src/controller/problem';
import { Subject } from 'rxjs';

const FILE = inventFirmware();
const IMAGE = await checkFirmware(new Blob([FILE]));
const FLASH = [...FILE, 0xff, 0xff, 0xff, 0xff];

const timing = { ...canUploadTiming };
before(() => {
    Object.assign(canUploadTiming, {
        answer: 300,
        quiet: 30,
        recover: 1000,
        start: 1000,
    });
});
after(() => void Object.assign(canUploadTiming, timing));

// A perfect adapter between the app and the controller
const setup = (t: { after(run: () => void): void }) => {
    const answers = new Subject<number>();
    const boot = new BootProgram((frame) =>
        setTimeout(() => answers.next(frame[0]))
    );
    const logged: string[] = [];
    const progress: number[] = [];
    const all = {
        answers,
        boot,
        isOver: false,
        logged,
        progress,
        reaches: true,
        started: 0,
        start: () =>
            updateOverCan(
                IMAGE,
                {
                    answers,
                    log: (text) => logged.push(text),
                    pause,
                    send: (frames) => {
                        const written = (async () => {
                            for (const { data, id } of all.reaches
                                ? frames
                                : []) {
                                assert.equal(id, 0x3ff);
                                assert.equal(data.length, 8);
                                boot.hear([...data], () =>
                                    assert.fail('For the firmware')
                                );
                            }
                        })();

                        return {
                            reached: written.then(() =>
                                all.reaches ? frames.length : 0
                            ),
                            written,
                        };
                    },
                },
                {
                    progress: (x) => progress.push(x),
                    started: () => (all.started += 1),
                }
            ),
    };
    t.after(() => boot.cutPower());

    return all;
};

const installed = async ({ boot }: ReturnType<typeof setup>) => {
    await until('it runs again', () => !!boot.installed);
    // Without the difference, which takes half a minute to find
    assert.ok(Buffer.from(boot.installed!).equals(Buffer.from(FLASH)));
};

const fails = (upload: Promise<unknown>, id: string, code: string) =>
    assert.rejects(upload, (error) => {
        assert.ok(error instanceof Problem);
        assert.equal(error.id, id);
        assert.match(error.message, new RegExp(code));

        return true;
    });

test('waits longer than a real controller takes', () => {
    // 0.74 s between two questions, and 1.3 s until the first one
    assert.ok(timing.answer >= 2000);
    assert.ok(timing.quiet < 600);
    assert.ok(timing.start >= 4000);
    assert.ok(timing.recover >= 10000);
});

test('the frames are those of the recorded update', async (t) => {
    const all = setup(t);
    assert.equal(await all.start(), true);
    await installed(all);
    assert.equal(all.started, 1);
    assert.deepEqual(all.logged, []);
    const sent = all.boot.received.map((x) => Buffer.from(x).toString('hex'));
    // The start, the header, 56 blocks, the end of the file, no other file, and the end again
    assert.equal(sent.length, 1 + 17 + 56 * 129 + 1 + 17 + 1);
    assert.equal(sent[0].slice(0, 8), '0655aaaa');
    assert.equal(sent[1], '0100ffaa00e00000');
    assert.equal(sent[9], '001a1a1a1a1a1a1a');
    assert.equal(sent[17].slice(0, 10), '1a1a1ae468');
    assert.equal(sent[18].slice(0, 6), '0201fe');
    assert.equal(sent[18 + 55 * 129].slice(0, 6), '0238c7');
    // The file is 4 bytes shorter than its flash memory.
    assert.match(sent[17 + 56 * 129], /^ffffff.{4}000000/);
    assert.equal(sent[18 + 56 * 129].slice(0, 2), '04');
    assert.equal(sent[19 + 56 * 129], '0100ff0000000000');
    assert.equal(sent.at(-1)!.slice(0, 2), '04');
    assert.equal(all.progress[0], 0);
    assert.equal(all.progress.at(-1), 1);
    assert.deepEqual(
        all.progress,
        [...all.progress].sort((a, b) => a - b)
    );
});

// Where each part begins among the received frames
const PARTS = {
    header: { at: 1, frames: 17 },
    'the first block': { at: 18, frames: 129 },
    'a block in the middle': { at: 18 + 30 * 129, frames: 129 },
    'the last block': { at: 18 + 55 * 129, frames: 129 },
    'the end': { at: 18 + 56 * 129, frames: 1 },
    'the empty header': { at: 19 + 56 * 129, frames: 17 },
};

// They mostly wait.
describe('the file arrives in spite of', { concurrency: 8 }, () => {
    for (const [name, { at, frames }] of Object.entries(PARTS)) {
        for (const lost of new Set([0, frames >> 1, frames - 1])) {
            test(`frame ${lost} of ${name} getting lost`, async (t) => {
                const all = setup(t);
                all.boot.disturb = (_frame, i) => i === at + lost;
                assert.equal(await all.start(), true);
                await installed(all);
            });
        }

        test(`a wrong byte in ${name}`, async (t) => {
            const all = setup(t);
            all.boot.disturb = (frame, i) =>
                i === at + (frames >> 1)
                    ? frame.map((x, k) => (k === 0 ? x ^ 0x20 : x))
                    : false;
            assert.equal(await all.start(), true);
            await installed(all);
        });
    }

    for (const answer of [0, 1, 30, 56, 57, 58]) {
        test(`the lost answer to part ${answer}`, async (t) => {
            const all = setup(t);
            let confirmed = -1;
            all.boot.isDeaf = (x) => {
                confirmed += x === 0x06 ? 1 : 0;

                // The first one is for the message that starts it.
                return x === 0x06 && confirmed === answer + 1;
            };
            assert.equal(await all.start(), true);
            await installed(all);
        });
    }

    test('a question that comes while a part is on its way', async (t) => {
        const all = setup(t);
        all.boot.disturb = (_frame, i) => {
            if (i === 18 + 129 * 3) {
                all.answers.next(0x43);
            }

            return false;
        };
        assert.equal(await all.start(), true);
        // Nothing was sent twice.
        assert.equal(all.boot.received.length, 37 + 56 * 129);
    });

    test('a moment without power', async (t) => {
        const all = setup(t);
        all.boot.disturb = (_frame, i) => {
            if (i === 5000) {
                all.boot.cutPower();
                setTimeout(() => all.boot.begin(), 50);
            }

            return false;
        };
        assert.equal(await all.start(), true);
        await installed(all);
    });

    test('an update that was interrupted before', async (t) => {
        const all = setup(t);
        await all.boot.begin();
        // The header and one block of it arrived.
        const first = setup(t);
        await first.start();
        first.boot.received
            .slice(1, 18 + 129)
            .forEach((x) => all.boot.hear(x, () => assert.fail()));
        await until(
            'it has them',
            () => all.boot.answers.filter((x) => x === 0x06).length === 2
        );
        assert.equal(await all.start(), true);
        await installed(all);
    });
});

describe('it ends', { concurrency: true }, () => {
    test('before it began, when nothing reaches the bus', async (t) => {
        const all = setup(t);
        all.reaches = false;
        await fails(all.start(), 'firmwareNotSent', 'REV_4820');
        assert.equal(all.started, 0);
    });

    test('when the controller does not ask for a file', async (t) => {
        const all = setup(t);
        all.boot.refuses = true;
        await fails(all.start(), 'firmwareNoStart', 'REV_4821');
        assert.equal(all.started, 1);
        assert.equal(all.boot.received.length, 1);
    });

    test('when the power does not come back', async (t) => {
        const all = setup(t);
        all.boot.disturb = (_frame, i) => {
            if (i === 3000) {
                all.boot.cutPower();
            }

            return false;
        };
        await fails(all.start(), 'firmwareStopped', 'REV_4823');
    });

    test('when it never takes a part', async (t) => {
        const all = setup(t);
        all.boot.disturb = ([a, b]) => a === 2 && b === 2;
        await fails(all.start(), 'firmwareStopped', 'REV_4822');
        // Three times each
        assert.equal(all.progress.filter((x) => x === 0).length, 3);
    });

    test('unconfirmed, when the last answers are lost', async (t) => {
        const all = setup(t);
        all.boot.isDeaf = (x) => x === 0x44;
        assert.equal(await all.start(), false);
        await installed(all);
    });
});
