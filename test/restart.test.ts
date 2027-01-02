import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { ConfirmService, Question } from '../src/services/confirm.service';
import { di } from 'fudgel';
import { firstValueFrom } from 'rxjs';
import { PreferenceService } from '../src/services/preference.service';
import { PinFilter } from '../src/controller/pin-filter';
import { RestartService } from '../src/services/restart.service';
import { SimulatedController } from './write-controller';
import { ReportService } from '../src/services/report.service';
import { beginTest, endTest, EXAMPLE, openTab } from './write-tab';
import { text, until, wait } from './helpers';

// Restarting the controller or the adapter, without a write before it. Everything
// between the port and the service is real.

const SELF_LEARNING = 21;
// A port, with the function in its second byte
const PORT = 69;
const learning = EXAMPLE.with(PORT, SELF_LEARNING);

const questions: Question[] = [];
let agrees = true;
let answerTime = 0;
// What happens while the question is open
let meanwhile = () => {};
di(ConfirmService).ask = async (question, isNeeded = () => true) => {
    questions.push(question);
    meanwhile();
    // Nobody answers right away.
    await wait(answerTime);

    return agrees && isNeeded();
};
beforeEach(() => {
    beginTest();
    questions.splice(0);
    agrees = true;
    answerTime = 0;
    meanwhile = () => {};
});
afterEach(endTest);

const setup = (
    settings: readonly number[] = EXAMPLE,
    isBlue = true,
    adapter = {}
) => {
    const tab = openTab(navigator.locks, adapter);
    const device = new SimulatedController(settings);
    device.mayReset = true;
    const service = new RestartService(
        tab.controller,
        tab.settings,
        tab.write,
        tab.tabLock,
        { isBlueAdapter: () => isBlue } as any
    );
    service.timing = { adapter: 60, controller: 60, store: 5 };
    let error: string | null = null;
    service.error().subscribe((x) => (error = x));
    const states: string[] = [];
    tab.controller.status().subscribe(({ state }) => states.push(state));
    const state = () => tab.controller.snapshot().state;

    return {
        connect: () =>
            tab.connect(device, {
                ...device.port,
                isBlueAdapter: () => isBlue,
            } as any),
        device,
        error: () => error,
        live: () => until('live', () => state() === 'live'),
        sent: () =>
            device.received.map((x) => String.fromCharCode(...x.slice(3, 8))),
        service,
        silence: () => until('silence', () => state() === 'noAnswer'),
        states,
        tab,
    };
};

test('the controller restarts once, and is read again', async () => {
    const t = setup();
    await t.connect();
    await t.live();
    const before = t.device.received.length;
    await t.service.restartController();
    await t.live();
    assert.equal(t.device.resets, 1);
    assert.equal(t.device.adapterRestarts, 0);
    assert.equal(t.error(), null);
    assert.deepEqual(questions, []);
    assert.ok(t.states.includes('restarting'));
    const sent = t.sent().slice(before);
    const at = sent.indexOf('RESET');
    // Right before it, the motor stood still.
    assert.deepEqual(
        sent.slice(at - 2, at).map((x) => x.slice(0, 4)),
        ['LDGE', 'SHOW']
    );
    // Before anything that needs the calibration
    assert.equal(sent[at + 1], 'LDGET');
    assert.deepEqual(t.device.wrong, []);
});

test('the adapter follows the controller to another channel', async () => {
    // Port PD15 selects channel C, but the controller didn't start again since.
    const t = setup(EXAMPLE.with(100, 125), true, {
        isBlueAdapter: () => true,
    });
    await t.connect();
    await t.live();
    assert.equal(t.device.adapterChannel, 'A');
    await t.service.restartController();
    await t.live();
    assert.equal(t.device.channel, 'C');
    assert.equal(t.device.adapterChannel, 'C');
    assert.equal(t.error(), null);
});

test('nothing is said when the controller ignores it', async () => {
    const t = setup();
    t.device.obeysReset = false;
    await t.connect();
    await t.live();
    await t.service.restartController();
    await t.live();
    assert.equal(t.device.resets, 1);
    assert.equal(t.error(), null);
});

test('a turning motor is not restarted', async () => {
    const t = setup();
    t.device.rpm = 1;
    await t.connect();
    await t.live();
    await t.service.restartController();
    assert.equal(t.device.resets, 0);
    assert.ok(t.error()?.startsWith(text('problem.writeMotor')));
    t.service.clearError();
    assert.equal(t.error(), null);
});

test('a silent controller is only restarted after a question', async () => {
    const t = setup();
    // It hears everything, and only says nothing.
    t.device.loss = (direction) => (direction === 'out' ? 'lost' : 'ok');
    await t.connect();
    await t.silence();
    agrees = false;
    await t.service.restartController();
    assert.equal(t.device.resets, 0);
    agrees = true;
    await t.service.restartController();
    assert.equal(t.device.resets, 1);
    assert.equal(t.error(), null);
    assert.equal(questions.length, 2);
    assert.equal(questions[1].question, text('dangerous.restartSilent'));
    assert.equal(questions[1].warning, undefined);
});

test('one that answers after the question is checked as usual', async () => {
    const t = setup();
    t.device.loss = (direction) => (direction === 'out' ? 'lost' : 'ok');
    await t.connect();
    await t.silence();
    meanwhile = () => {
        t.device.loss = () => 'ok';
        t.device.rpm = 100;
    };
    await t.service.restartController();
    assert.equal(t.device.resets, 0);
});

test('self-learning is a reason to ask', async () => {
    const t = setup(learning);
    await t.connect();
    await t.live();
    await t.service.restartController();
    assert.equal(t.device.resets, 1);
    assert.equal(questions.length, 1);
    assert.equal(questions[0].warning, text('dangerous.restartLearning'));
    assert.equal(questions[0].question, text('dangerous.restartHelp'));
});

test('self-learning that nobody knew about stops it', async () => {
    const t = setup();
    await t.connect();
    await t.live();
    // Another tab or program did that.
    t.device.running = [...learning];
    await t.service.restartController();
    assert.equal(t.device.resets, 0);
    assert.ok(t.error()?.startsWith(text('problem.writeOnlyByHand')));
});

test('after a write, it is also compared', async () => {
    di(PreferenceService).setNeedsProof(true);
    const t = setup();
    t.device.setsFault = true;
    await t.connect();
    await t.live();
    t.tab.settings.setText('polePairs', '17');
    await t.tab.write.write(t.tab.plan());
    assert.equal(t.tab.write.snapshot().task, 'memory');
    await t.service.restartController();
    assert.equal(t.device.resets, 1);
    assert.equal(t.tab.write.snapshot().task, null);
    assert.equal(t.tab.write.snapshot().record?.isRestarted, true);
    // Without one, this is as always.
    await t.live();
    await t.service.restartController();
    assert.equal(t.device.resets, 2);
    assert.equal(t.error(), null);
});

test('why that did not work is said, too', async () => {
    const t = setup();
    t.device.setsFault = true;
    await t.connect();
    await t.live();
    t.tab.settings.setText('polePairs', '17');
    await t.tab.write.write(t.tab.plan());
    t.device.rpm = 5;
    await t.service.restartController();
    assert.equal(t.device.resets, 0);
    assert.ok(t.error()?.startsWith(text('problem.writeMotor')));
});

test('the adapter restarts, whatever the controller does', async () => {
    for (const isSilent of [false, true]) {
        const t = setup();
        t.device.rpm = 500;
        t.device.loss = (direction) =>
            isSilent && direction === 'out' ? 'lost' : 'ok';
        await t.connect();
        await (isSilent ? t.silence() : t.live());
        assert.equal(t.service.hasAdapter, true);
        await t.service.restartAdapter();
        assert.equal(t.device.adapterRestarts, 1);
        assert.equal(t.device.resets, 0);
        assert.equal(t.error(), null);
        await (isSilent ? t.silence() : t.live());
        // It forgot the calibration.
        const sent = t.sent();
        assert.equal(sent[sent.indexOf('RESTT') + 1], 'LDGET');
        assert.deepEqual(t.device.wrong, []);
    }

    assert.deepEqual(questions, []);
});

test('no other adapter gets that command', async () => {
    const t = setup(EXAMPLE, false);
    await t.connect();
    await t.live();
    assert.equal(t.service.hasAdapter, false);
    await t.service.restartAdapter();
    assert.equal(t.device.adapterRestarts, 0);
});

test('only one thing at a time', async () => {
    const t = setup();
    await t.service.restartController();
    await t.service.restartAdapter();
    assert.equal(t.error(), null, 'not connected');
    await t.connect();
    await t.live();
    await Promise.all([
        t.service.restartAdapter(),
        t.service.restartAdapter(),
        t.service.restartController(),
    ]);
    assert.deepEqual([t.device.adapterRestarts, t.device.resets], [1, 0]);
});

test('unplugging it meanwhile has its own message', async () => {
    const t = setup();
    await t.connect();
    await t.live();
    t.service.timing.adapter = 10000;
    const restarting = t.service.restartAdapter();
    await until('RESTT', () => t.device.adapterRestarts === 1);
    t.tab.unplug();
    await restarting;
    assert.equal(t.error(), null);
    assert.equal(t.tab.controller.snapshot().state, 'notConnected');
});

test('the PIN of the adapter is never passed on', () => {
    const ascii = (x: string) => [...x].map((c) => c.charCodeAt(0));
    const answer = [0xc0, 0x14, 0x0d, 0xfe, 0xef];
    const bytes = Uint8Array.from([
        ...answer,
        ...ascii('AAT+PIN7539\r\n'),
        ...answer,
        ...ascii('AT+PIN=1'),
        ...answer,
        ...ascii('AT+OK12'),
    ]);
    const wanted = [
        ...answer,
        ...ascii('AAT+PIN****\r\n'),
        ...answer,
        ...ascii('AT+PIN**'),
        ...answer,
        ...ascii('AT+OK12'),
    ];

    for (const size of [1, 2, 5, 9, 100]) {
        const filter = new PinFilter();
        const shown: number[] = [];

        for (let i = 0; i < bytes.length; i += size) {
            shown.push(...filter.hide(bytes.slice(i, i + size)));
        }

        assert.deepEqual(shown, wanted, `${size}`);
    }
});

// Loses only what this text is the start of
const loses = (t: ReturnType<typeof setup>, command: string) => {
    t.device.loss = (direction, bytes) =>
        direction === 'in' &&
        String.fromCharCode(...bytes.slice(3, 8)).startsWith(command)
            ? 'lost'
            : 'ok';
};

test('without live data, the answer of the user is enough', async () => {
    const t = setup();
    loses(t, 'SHOW');
    await t.connect();
    await t.silence();
    await t.service.restartController();
    assert.equal(questions.length, 1);
    assert.equal(t.device.resets, 1);
    assert.equal(t.error(), null);
});

test('one that becomes silent just now is a reason to ask', async () => {
    for (const command of ['LDGET', 'SHOW']) {
        for (const isAgreed of [false, true]) {
            const t = setup();
            // Shorter than reading without an answer, as it really is. Otherwise, it goes
            // on with live data.
            t.tab.controller.timing.trust = 10;
            questions.splice(0);
            agrees = isAgreed;
            await t.connect();
            await t.live();
            loses(t, command);
            await t.service.restartController();
            assert.equal(t.device.resets, isAgreed ? 1 : 0, command);
            assert.equal(t.error(), null);
            assert.deepEqual(
                questions.map((x) => x.question),
                [text('dangerous.restartSilent')]
            );
            t.tab.unplug();
        }
    }
});

test('the order of the steps, and how sure it is of the controller', async () => {
    for (const command of ['', 'SHOW']) {
        const t = setup();
        const steps: string[] = [];
        const original = t.tab.controller.whileRestarting.bind(
            t.tab.controller
        );
        t.tab.controller.whileRestarting = (task) =>
            original((session) =>
                task({
                    ...session,
                    live: () => (steps.push('live'), session.live()),
                    pause: (ms) => (steps.push(`${ms}`), session.pause(ms)),
                    read: () => (steps.push('read'), session.read()),
                    sendRestart: (isSilent) => (
                        steps.push(`silent: ${isSilent}`),
                        session.sendRestart(isSilent)
                    ),
                })
            );
        await t.connect();
        await t.live();

        if (command) {
            loses(t, command);
            await t.silence();
        }

        await t.service.restartController();
        // Only after live data, too much time may not pass before RESET.
        assert.deepEqual(steps, [
            '5',
            'read',
            'live',
            `silent: ${!!command}`,
            '60',
        ]);
        t.tab.unplug();
    }
});

test('without live data, the moment of the click does not matter', async () => {
    const t = setup();
    loses(t, 'SHOW');
    await t.connect();
    // It is mostly "live" after the settings were read, and sometimes silent.
    for (let i = 1; i <= 8; i += 1) {
        await until('free', () =>
            ['live', 'noAnswer'].includes(t.tab.controller.snapshot().state)
        );
        await wait(i * 7);
        answerTime = i * 13;
        questions.splice(0);
        await t.service.restartController();
        assert.equal(t.device.resets, i);
        assert.equal(questions.length, 1);
        assert.equal(t.error(), null);
    }
});

test('an answer while the question is open ends the silence', async () => {
    const t = setup();
    t.device.loss = (direction) => (direction === 'out' ? 'lost' : 'ok');
    await t.connect();
    await t.silence();
    const ask = di(ConfirmService).ask;
    let count = 0;
    di(ConfirmService).ask = async () => {
        count += 1;

        if (count > 1) {
            return false;
        }

        t.device.rpm = 3000;
        t.device.loss = () => 'ok';
        await firstValueFrom(t.tab.controller.live());
        loses(t, 'LDGET');

        return true;
    };

    try {
        await t.service.restartController();
    } finally {
        di(ConfirmService).ask = ask;
    }

    // The yes was for a silence that ended, so it asks once more.
    assert.equal(count, 2);
    assert.equal(t.device.resets, 0);
    assert.equal(t.error(), null);
});

test('a question that is answered after unplugging does nothing', async () => {
    const t = setup(learning);
    await t.connect();
    await t.live();
    meanwhile = () => t.tab.unplug();
    await t.service.restartController();
    assert.equal(t.device.resets, 0);
    assert.equal(t.error(), null);
});

test('self-learning that only the record knows is a reason to ask', async () => {
    // Written back before it was restarted. What it shows then proves nothing.
    for (const [first, ...files] of [
        [learning, EXAMPLE],
        [EXAMPLE, learning, EXAMPLE],
    ]) {
        questions.splice(0);
        agrees = true;
        const t = setup(first);
        await t.connect();
        await t.live();

        for (const file of files) {
            const contents = file.join('\r\n');
            await t.tab.settings.openFile({
                name: 'a.ini',
                size: contents.length,
                text: async () => contents,
            });
            await t.tab.write.write(t.tab.plan());
            await t.live();
        }

        assert.deepEqual(t.device.memory[PORT], EXAMPLE[PORT]);
        agrees = false;
        await t.service.restartController();
        assert.equal(t.device.resets, 0);
        agrees = true;
        await t.service.restartController();
        assert.equal(t.device.resets, 1);
        assert.equal(questions.length, 2);
        assert.equal(questions[0].warning, text('dangerous.restartLearning'));
        endTest();
        beginTest();
    }
});

test('without a known controller, a waiting write changes nothing', async () => {
    const t = setup();
    t.device.setsFault = true;
    await t.connect();
    await t.live();
    t.tab.settings.setText('polePairs', '17');
    await t.tab.write.write(t.tab.plan());
    // It was silent for long enough to be another one.
    await t.tab.turnsOff();
    const { record } = t.tab.write.snapshot();
    assert.notEqual(t.tab.write.snapshot().contact.id, record!.id);
    await t.service.restartController();
    assert.equal(t.device.resets, 1);
    assert.equal(t.error(), null);
    assert.equal(t.tab.write.snapshot().record!.isRestarted, false);
});

test('nothing is sent until it has started again', async () => {
    for (const command of ['RESET', 'RESTT']) {
        const t = setup();
        const times: number[] = [];
        t.device.before = (_count, x) => {
            if (times.length || x === command) {
                times.push(performance.now());
            }
        };
        await t.connect();
        await t.live();
        await (command === 'RESET'
            ? t.service.restartController()
            : t.service.restartAdapter());
        await t.live();
        // A timer can be early by a part of a millisecond.
        assert.ok(times[1] - times[0] >= 58, `${times[1] - times[0]}`);
        assert.match(
            di(ReportService).text(),
            command === 'RESET' ? /RESTART controller/ : /RESTART adapter/
        );
    }
});

test('a tab that writes is not disturbed', async () => {
    const t = setup();
    await t.connect();
    await t.live();
    let release = () => {};
    const other = t.tab.tabLock.write(
        () => new Promise<void>((resolve) => (release = resolve))
    );

    while (!(await t.tab.tabLock.isOtherWriting())) {
        await wait(1);
    }

    await t.service.restartController();
    await t.service.restartAdapter();
    release();
    await other;
    assert.deepEqual([t.device.resets, t.device.adapterRestarts], [0, 0]);
    assert.ok(t.error()?.startsWith(text('problem.writeOtherTab')));
    // Once it works, the message is gone.
    await t.service.restartAdapter();
    assert.equal(t.error(), null);
});

test('why it did not restart is only about this connection', async () => {
    const t = setup();
    t.device.rpm = 1;
    await t.connect();
    await t.live();
    await t.service.restartController();
    assert.ok(t.error());
    t.tab.unplug();
    assert.equal(t.error(), null);
});

test('unplugging during a waiting write has one message, too', async () => {
    const t = setup();
    t.device.setsFault = true;
    await t.connect();
    await t.live();
    t.tab.settings.setText('polePairs', '17');
    await t.tab.write.write(t.tab.plan());
    const before = t.device.received.length;
    t.device.before = (count) => count > before + 1 && t.tab.unplug();
    await t.service.restartController();
    assert.equal(t.device.resets, 0);
    assert.equal(t.error(), null);
});
