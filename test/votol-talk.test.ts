import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import {
    BridgeCommand,
    bridgeCommands,
} from '../src/controller/bridge-protocol';
import {
    calibrationOf,
    liveMessage,
    restartMessage,
    settingsOf,
    WEAK_FLUX_AT,
    writeMessage,
} from '../src/controller/votol-can';
import {
    LIVE_ANSWER,
    LIVE_REQUEST,
    READ_ANSWER,
    RESTART,
    RESTART_ANSWER,
    WRITE_ANSWER,
    WRITE_END,
    WRITE_START,
    WRITTEN,
} from './recorded-can';
import type { FrameToSend } from '../src/recording/frames';
import { RECORDED } from './votol-controller';
import { until, wait } from './helpers';
import { VotolRequest, VotolTalk } from '../src/controller/votol-talk';

const { timing } = VotolTalk;
beforeEach(() => {
    VotolTalk.timing = {
        answer: 40,
        other: 60,
        late: 100,
        quiet: 50,
        remote: 300,
        storing: 120,
        write: 60,
    };
});
afterEach(() => {
    VotolTalk.timing = timing;
});

const bytesOf = (frames: readonly FrameToSend[]) =>
    frames.flatMap((x) => [...x.data]);

// The test is the adapter and the controller.
const setup = () => {
    const sent: { at: number; frames: readonly FrameToSend[] }[] = [];
    let reached = (_count: number) => {};
    const talk = new VotolTalk((frames) => {
        sent.push({ at: performance.now(), frames });

        return {
            reached: new Promise((resolve) => (reached = resolve)),
            written: Promise.resolve(),
        };
    });
    const hear = (id: number, bytes: readonly number[], isOwn = false) => {
        for (let i = 0; i < bytes.length; i += 8) {
            const data = Uint8Array.from(bytes.slice(i, i + 8));
            talk.receive({ data, dlc: 8, id, isOwn, time: 0 });
        }
    };
    // The own frames on the bus
    const pass = (count = 99) =>
        hear(0x3ff, bytesOf(sent.at(-1)!.frames.slice(0, count)), true);
    const ask = async (request: VotolRequest) => {
        const { length } = sent;
        const question = talk.ask(request);
        await until('the message', () => sent.length > length);

        return question;
    };
    const say = (bytes: readonly number[]) => hear(0x3fe, bytes);
    const read = async (answer: readonly number[] = READ_ANSWER) => {
        const question = await ask({ kind: 'read' });
        pass();
        reached(1);
        say(answer);

        return question.answer;
    };

    return {
        ask,
        hear,
        pass,
        reached: (count: number) => reached(count),
        read,
        say,
        sent,
        talk,
    };
};

const WRITE: VotolRequest = { kind: 'write', settings: RECORDED };
const READ_REQUEST = [0x0a, 0x55, 0xaa, 0xaa, 0, 0, 0, 0];
const LIVE: VotolRequest = { kind: 'live', value: 0 };

test('the messages are the ones of the blue adapter', () => {
    const calibration = calibrationOf(RECORDED)!;
    assert.deepEqual(settingsOf(READ_ANSWER), RECORDED);
    assert.deepEqual(bytesOf(liveMessage(0, calibration)), LIVE_REQUEST);
    assert.deepEqual(bytesOf(restartMessage()), RESTART);
    const settings = Object.assign([...RECORDED], WRITTEN);
    // The calibration in there doesn't count.
    settings.fill(0, 112, 116);
    const message = writeMessage(settings, calibration)!;
    const expected = [
        ...WRITE_START,
        ...READ_ANSWER.slice(8, 128),
        ...WRITE_END,
    ];
    Object.entries(WRITTEN).forEach(([i, x]) => (expected[12 + +i] = x));
    assert.deepEqual(bytesOf(message), expected);
    assert.deepEqual(
        message.map((x) => x.pause),
        [0, 3, ...new Array(15).fill(1)]
    );
    // It must fit into one write of Bluetooth.
    assert.equal(bridgeCommands.send(message).length, 205);
});

test('the commands are as in the description of the adapter', () => {
    assert.deepEqual(
        bridgeCommands.send([
            { data: [0xaa, 0xbb], id: 0x123, pause: 0 },
            { data: [1], id: 0x90261051, pause: 5 },
        ]),
        [
            ...[0x14, 0, 2, 0x23, 0x01, 0xaa, 0xbb],
            ...[5, 0x81, 0x51, 0x10, 0x26, 0x10, 1],
        ]
    );
    assert.deepEqual(
        bridgeCommands.filter([
            { first: 0, last: 99 },
            { first: 0x90261051, last: 0x90261051 },
        ]),
        [
            [BridgeCommand.FILTER_BEGIN, 0],
            [9, 0, 0, 0, 0, 0, 99, 0, 0, 0],
            [9, 1, 0x51, 0x10, 0x26, 0x10, 0x51, 0x10, 0x26, 0x10],
            [10, 2],
        ]
    );
});

test('settings that look like commands are not written', () => {
    const calibration = calibrationOf(RECORDED)!;

    for (let i = 0; i < 100; i += 1) {
        const settings = [...RECORDED];
        settings.splice(i, 3, 0x55, 0xaa, 0xaa);
        // The settings begin at byte 12 of the message.
        assert.equal(
            writeMessage(settings, calibration) === null,
            (12 + i) % 8 === 1,
            `${i}`
        );
    }

    assert.equal(writeMessage(new Array(119).fill(0), calibration), null);
    assert.equal(writeMessage(RECORDED.slice(1), calibration), null);
});

test('nothing is asked with a calibration that can not be one', async () => {
    const { read, sent, talk } = setup();
    assert.equal((await talk.ask(LIVE).answer).result, 'notSent');
    assert.equal((await talk.ask(WRITE).answer).result, 'notSent');
    assert.equal(talk.canWrite, false);
    assert.equal(calibrationOf(new Array(119).fill(0)), null);
    await read();
    assert.equal(talk.canWrite, true);
    assert.equal(sent.length, 1);
});

test('damaged settings are never used', async () => {
    for (const at of [8, 12, 60, 131]) {
        const { read, talk } = setup();
        const answer = [...READ_ANSWER];
        answer[at] ^= 1;
        assert.equal((await read(answer)).result, 'damaged');
        assert.equal(talk.canWrite, false);
    }

    // One frame is missing.
    const { read } = setup();
    assert.equal((await read(READ_ANSWER.slice(8))).result, 'notAnswered');
    const other = setup();
    assert.equal(
        (await other.read(READ_ANSWER.slice(0, 128))).result,
        'damaged'
    );
});

test('live values, also when the answer overtakes the adapter', async () => {
    const { ask, pass, reached, read, say, sent } = setup();
    await read();
    const { answer } = await ask(LIVE);
    // For an earlier question
    say(LIVE_ANSWER);
    pass();
    say(LIVE_ANSWER);
    reached(2);
    assert.deepEqual(await answer, {
        data: LIVE_ANSWER.slice(7),
        result: 'ok',
    });
    assert.deepEqual(bytesOf(sent.at(-1)!.frames), LIVE_REQUEST);
});

test('only an answer after the last frame confirms a write', async () => {
    const { ask, pass, reached, read, say } = setup();
    await read();
    const { answer } = await ask(WRITE);
    pass(16);
    say(WRITE_ANSWER);
    reached(17);
    let isDone = false;
    answer.then(() => (isDone = true));
    await wait(10);
    assert.equal(isDone, false);
    assert.equal((await answer).result, 'notAnswered');
});

test('the next message after a write uses its weak flux calibration', async () => {
    const { ask, pass, reached, read, say, sent } = setup();
    await read();
    const { answer } = await ask({
        kind: 'write',
        settings: RECORDED.with(WEAK_FLUX_AT, 0x0b),
    });
    pass();
    say(WRITE_ANSWER);
    reached(17);
    assert.equal((await answer).result, 'ok');
    await ask(LIVE);
    assert.equal(sent.at(-1)!.frames[1].data[1], 0x0b);
});

test('a restart waits until the settings are stored', async () => {
    const { ask, pass, reached, read, say, sent } = setup();
    await read();
    const { answer } = await ask(WRITE);
    pass();
    say(WRITE_ANSWER);
    reached(17);
    await answer;
    const written = performance.now();
    const restart = await ask({ kind: 'restart' });
    assert.ok(sent.at(-1)!.at - written > 110);
    pass();
    say(RESTART_ANSWER);
    reached(1);
    assert.equal((await restart.answer).result, 'ok');
});

test('a write of the last connection is not interrupted either', async () => {
    const begin = performance.now();
    const { ask, hear, read, sent } = setup();
    await read();
    assert.ok(sent[0].at - begin > 45, 'it can be in the middle of a message');
    // The adapter still sends it.
    hear(0x3ff, WRITE_END, true);
    const late = performance.now();
    await ask({ kind: 'restart' });
    assert.ok(sent.at(-1)!.at - late > 110);
});

test('is quiet after an unfinished message', async () => {
    const { ask, pass, reached, read, sent } = setup();
    await read();
    const { answer } = await ask(LIVE);
    pass(1);
    reached(1);
    assert.equal((await answer).result, 'incomplete');
    const end = performance.now();
    await ask(LIVE);
    assert.ok(sent.at(-1)!.at - end > 45);
});

test('sends nothing while somebody else asks', async () => {
    const { ask, hear, pass, reached, read, sent, talk } = setup();
    await read();
    const first = await ask(LIVE);
    pass();
    reached(2);
    hear(0x3ff, READ_REQUEST);
    assert.equal((await first.answer).result, 'otherAdapter');
    const { length } = sent;
    assert.equal((await talk.ask(LIVE).answer).result, 'otherAdapter');
    assert.equal(sent.length, length);
    await wait(70);
    const write = await ask(WRITE);
    pass();
    reached(17);
    hear(0x3ff, READ_REQUEST);
    // It may have worked.
    assert.equal((await write.answer).result, 'notAnswered');
    assert.equal(talk.canWrite, false);
});

test('waits again when somebody else wrote meanwhile', async () => {
    VotolTalk.timing.other = 20;

    for (const request of [WRITE, { kind: 'restart' } as const]) {
        const { ask, hear, read, sent } = setup();
        await read();
        const asked = ask(request);
        await wait(20);
        hear(0x3ff, WRITE_END);
        const end = performance.now();
        await asked;
        assert.ok(sent.at(-1)!.at - end > 110, 'it is still storing');
    }
});

test('believes what was on the bus more than a late answer', async () => {
    const { ask, pass, reached, read, say } = setup();
    await read();
    const { answer } = await ask(WRITE);
    pass();
    reached(2);
    await wait(10);
    say(WRITE_ANSWER);
    assert.equal((await answer).result, 'ok');
});

test('gives an incomplete write time to be stored', async () => {
    const { ask, pass, reached, read, sent } = setup();
    await read();
    const { answer } = await ask(WRITE);
    pass(3);
    reached(2);
    assert.equal((await answer).result, 'incomplete');
    const end = performance.now();
    await ask({ kind: 'restart' });
    assert.ok(sent.at(-1)!.at - end > 110);
});

test('an equal frame of somebody else is not the own one', async () => {
    const { ask, hear, reached, read } = setup();
    await read();
    const { answer } = await ask(LIVE);
    hear(0x3ff, LIVE_REQUEST);
    reached(2);
    assert.equal((await answer).result, 'otherAdapter');
});

test('the first restart waits for what was not heard', async () => {
    const begin = performance.now();
    const { ask, sent } = setup();
    await ask({ kind: 'restart' });
    assert.ok(sent[0].at - begin > 110);
});

test('a restart does not interrupt a write without an answer', async () => {
    const { ask, pass, reached, read, sent } = setup();
    await read();
    const { answer } = await ask(WRITE);
    pass();
    reached(17);
    assert.equal((await answer).result, 'notAnswered');
    const end = performance.now();
    await ask({ kind: 'restart' });
    assert.ok(sent.at(-1)!.at - end > 110);
});

test('an old answer decides nothing', async () => {
    const { ask, pass, reached, read, say } = setup();
    await read();
    const write = await ask(WRITE);
    say([0xaa, 0, 0, 0, 0, 0, 0, 0]);
    pass();
    say(WRITE_ANSWER);
    reached(17);
    assert.equal((await write.answer).result, 'ok');
    const restart = await ask({ kind: 'restart' });
    say(RESTART_ANSWER);
    pass();
    reached(1);
    assert.equal((await restart.answer).result, 'notAnswered');
});

test('a disturbed restart may have worked', async () => {
    const { ask, hear, pass, reached } = setup();
    const { answer } = await ask({ kind: 'restart' });
    pass();
    reached(1);
    hear(0x3ff, READ_REQUEST);
    assert.equal((await answer).result, 'notAnswered');
});

test('knows what can be a calibration', () => {
    const isOne = (current: number, voltage: number) => {
        const settings = [...RECORDED];
        settings.splice(
            112,
            4,
            ...[current & 0xff, current >> 8, voltage & 0xff, voltage >> 8]
        );

        return !!calibrationOf(settings);
    };
    assert.ok(isOne(5, 300) && isOne(3000, 6000));
    assert.ok(!isOne(4, 1000) && !isOne(3001, 1000));
    assert.ok(!isOne(100, 299) && !isOne(100, 6001));
});

test('zeros are no settings, although their checksum is right', () => {
    const block = [...READ_ANSWER].fill(0, 12);
    assert.equal(settingsOf(block), null);
});

test('nothing of one controller is used for the next', async () => {
    const { ask, pass, reached, read, say, talk } = setup();
    await wait(VotolTalk.timing.quiet);
    await read();
    assert.equal(talk.canWrite, true);
    const question = await ask({ kind: 'read' });
    let isForgotten = false;
    const forgetting = talk.forget().then(() => (isForgotten = true));
    await wait(10);
    // The last controller can still answer.
    assert.equal(isForgotten, false);
    pass();
    reached(1);
    say(READ_ANSWER);
    await question.answer;
    await forgetting;
    assert.equal(talk.canWrite, false);
});
