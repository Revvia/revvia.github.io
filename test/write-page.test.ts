import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { di, metadata } from 'fudgel';
import { SERIAL, text } from './helpers';
import { fields } from '../src/fields';
import type { Question } from '../src/services/confirm.service';
import { readField, writeField } from '../src/controller/field-values';
import { I18nService } from '../src/i18n/i18n.service';
import { NO_CONTACT } from '../src/controller/write-state';

// The page for writing, without its template: what the buttons and boxes do.

(globalThis as any).__REVVIA_VERSION__ = 'test';
const storage = new Map<string, string>();
globalThis.localStorage = {
    getItem: (key: string) => storage.get(key) ?? null,
    removeItem: (key: string) => void storage.delete(key),
    setItem: (key: string, value: string) => void storage.set(key, value),
} as any;
(document as any).querySelector = () => null;
const { AppWriteComponent } = await import('../src/app-write.component');
const { ChangesBarComponent } = await import('../src/changes-bar.component');
const { EditService } = await import('../src/services/edit.service');
const { ConfirmService } = await import('../src/services/confirm.service');
const { ControllerService } =
    await import('../src/services/controller.service');
const { HistoryService } = await import('../src/services/history.service');
const { FileService } = await import('../src/services/file.service');
const { PageNoticesComponent } = await import('../src/page-notices.component');
const { SettingsService } = await import('../src/services/settings.service');
const { UnsavedService } = await import('../src/services/unsaved.service');
const { WriteService } = await import('../src/services/write.service');

const EXAMPLE = SERIAL;
const settings = di(SettingsService);
const service = di(WriteService) as any;
const written: unknown[][] = [];
service.write = async (...x: unknown[]) => void written.push(['plan', ...x]);
service.writeBlind = async (...x: unknown[]) =>
    void written.push(['blind', ...x]);
service.check = async (...x: unknown[]) => void written.push(['check', ...x]);
const setState = (state: string) => {
    const status = (di(ControllerService) as any)._status;
    status.next({ ...status.getValue(), state });
};
const setFaults = (faults: number[]) =>
    (di(HistoryService) as any)._activeFaults.next(faults);
const setWrite = (changes: any) => {
    // The service takes it from there whenever something is answered.
    service.presence.contact = changes.contact ?? service.presence.contact;
    service._update(changes);
};
const readController = (bytes: readonly number[] = EXAMPLE) =>
    settings.load(bytes, { file: null, time: new Date() });

const questions: Question[] = [];
let answer: boolean | (() => boolean) = true;
di(ConfirmService).ask = async (question, isNeeded) => {
    questions.push(question);
    assert.equal(isNeeded!(), true);

    return typeof answer === 'function' ? answer() : answer;
};

let page: InstanceType<typeof AppWriteComponent>;
beforeEach(() => {
    answer = true;
    written.length = 0;
    questions.length = 0;
    readController();
    settings.closeFile();
    settings.revert();
    setState('live');
    setFaults([]);
    setWrite({
        attempt: 0,
        attempts: 6,
        backups: [],
        contact: { doubt: null, id: null, others: [] },
        failure: null,
        isStored: true,
        page: 0,
        phase: 'idle',
        record: null,
        records: [],
        task: null,
        unreadable: null,
    });
    page = new AppWriteComponent();
    page.minReadingTime = 0;
});
afterEach(() => page.onDestroy());
const tickAll = () => page.form.ticks.forEach((x) => page.tick(x, true));
const SENT = writeField(EXAMPLE, fields.polePairs, 17);
const record = (changes: object = {}) => ({
    accepted: { bytes: [], fields: [] },
    base: EXAMPLE,
    fault: false,
    faultStays: false,
    id: 3,
    isClosed: false,
    isRestarted: false,
    isUnread: true,
    learned: [],
    now: EXAMPLE,
    portsBefore: {},
    readTime: 1e12,
    wanted: SENT,
    write: {
        arrived: false,
        confirmed: true,
        fields: ['polePairs'],
        isBack: false,
        left: { bytes: [], fields: [] },
        pages: 7,
        repeated: [],
        time: 1e12,
    },
    ...changes,
});
const good = { isUnread: false, now: SENT };
const backup = (changes: object = {}) => ({
    before: EXAMPLE,
    controller: 3,
    fields: ['polePairs'],
    id: 3,
    sent: SENT,
    time: 1e12,
    ...changes,
});
// As the service has them, with the one that is shown
const setRecords = (...records: ReturnType<typeof record>[]) =>
    setWrite({ record: records[0] ?? null, records });

test('the button only works after everything was ticked', async () => {
    assert.equal(page.form.cannot, 'noChanges');
    settings.setText('polePairs', '17');
    settings.setText('overvoltage', '87');
    assert.deepEqual(page.form.ticks, ['field:overvoltage']);
    assert.equal(page.isReady, false);
    await page.write();

    assert.deepEqual([questions, written], [[], []]);
    tickAll();
    assert.equal(page.isReady, true);
    page.tick('field:overvoltage', false);
    assert.equal(page.isReady, false);
    tickAll();
    await page.write();
    // The boxes and the button were the answer.
    assert.equal(questions.length, 0);
    assert.equal(written.length, 1);
    assert.equal(written[0][0], 'plan');
    assert.deepEqual((written[0][1] as any).fields.toSorted(), [
        'overvoltage',
        'polePairs',
    ]);
});

test('a normal write needs no boxes and no question', async () => {
    settings.setText('polePairs', '17');
    assert.deepEqual(page.form.ticks, []);
    assert.equal(page.isReady, true);
    // A double tap that opened the page
    page.minReadingTime = 700;
    await page.write();
    assert.equal(written.length, 0);
    page.minReadingTime = 0;
    await page.write();
    assert.deepEqual([questions.length, written.length], [0, 1]);
});

test('changes can be undone right before writing', () => {
    settings.setText('polePairs', '17');
    settings.setText('overvoltage', '87');
    assert.equal(page.canUndo, true);
    const host = { querySelectorAll: () => [], querySelector: () => null };
    Object.assign(page, { [metadata]: { host } });
    page.undo('overvoltage');
    assert.deepEqual((page.form.work as any).plan.fields, ['polePairs']);
    // The rows of a file are not only what the user changed.
    settings.load(SENT, { file: 'x', time: new Date() });
    assert.equal(page.canUndo, false);
});

test('a No writes nothing, and neither does an old Yes', async () => {
    settings.setText('underVoltage', '2.1');
    tickAll();
    answer = false;
    await page.write();
    // Something else is on the screen by the time of the answer.
    answer = () => {
        settings.setText('polePairs', '18');

        return true;
    };
    await page.write();
    tickAll();
    answer = () => {
        setState('notConnected');

        return true;
    };
    await page.write();
    assert.equal(questions.length, 3);
    assert.deepEqual(written, []);
});

test('what may start the factory mode has its own question, with a wait', async () => {
    // Typed, and from a file. The brand can't be typed.
    for (const change of [
        () => settings.setText('underVoltage', '2.1'),
        () =>
            settings.load(EXAMPLE.with(1, EXAMPLE[1] | 0xf0), {
                file: 'x',
                time: new Date(),
            }),
    ]) {
        settings.revert();
        change();
        tickAll();
        answer = false;
        await page.write();
        const { action, details, link, question, title, wait } =
            questions.at(-1)!;
        assert.equal(wait, 15);
        assert.equal(action, text('write.factory.action'));
        assert.equal(title, text('write.factory.title'));
        assert.equal(question, text('write.factory.question'));
        assert.equal(
            link!.url,
            'https://github.com/Revvia/revvia.github.io/blob/master/docs/read-only-settings.md'
        );
        // Only the value that is the reason
        assert.match(
            details!,
            /^1 change \((Brand: Unknown \(15\)|Undervoltage[^:,]*: 2\.1 V)\)$/
        );
        assert.deepEqual(written, []);
        // Other values by the time of the answer, or the page is gone
        answer = () => {
            settings.setText('polePairs', '18');

            return true;
        };
        await page.write();
        assert.deepEqual(written, []);
        settings.revert('polePairs');
        tickAll();
        answer = true;
        await page.write();
        const [[, plan]] = written.splice(0) as any;
        assert.deepEqual(plan.factory, settings.snapshot().viewed!.current);
    }

    tickAll();
    answer = () => {
        page.onDestroy();

        return true;
    };
    await page.write();
    assert.deepEqual(written, []);
});

test('a write without reading has the same question', async () => {
    settings.setText('underVoltage', '2.1');
    setState('noAnswer');
    settings.expire();
    page.setBlind(true);
    tickAll();
    await page.write();
    assert.equal(questions[0].wait, 15);
    const { current } = settings.snapshot().viewed!;
    assert.deepEqual(written, [['blind', current, current]]);
});

test('no other write has to wait', async () => {
    settings.setText('underVoltage', '2.2');
    tickAll();
    await page.write();
    assert.equal(questions.length, 0);
    assert.equal((written[0][1] as any).factory, undefined);
});

test('other settings have to be ticked again', () => {
    settings.setText('overvoltage', '87');
    tickAll();
    const { form } = page;
    // The same settings again keep the form, so the page doesn't move.
    readController();
    assert.equal(page.form, form);
    assert.equal(page.isReady, true);
    settings.setText('overvoltage', '88');
    assert.equal(page.isReady, false);
    tickAll();
    setWrite({ phase: 'reading' });
    assert.equal(page.isReady, false);
    setWrite({ phase: 'idle' });
    assert.equal(page.isReady, false);
    tickAll();
    assert.equal(page.isReady, true);
    setState('notConnected');
    assert.equal(page.isReady, false);
});

test('writing without reading is only there when it can help', async () => {
    settings.setText('polePairs', '17');
    page.setBlind(true);
    assert.equal(page.blind, false);
    setState('noAnswer');
    settings.expire();
    assert.equal(page.canBeBlind, true);
    assert.equal(page.form.cannot, 'noController');
    page.setBlind(true);
    assert.equal(page.blind, true);
    tickAll();
    await page.write();
    assert.match(page.form.count, /^All settings are sent/);
    assert.equal(questions.length, 0);
    assert.deepEqual(written, [
        ['blind', settings.snapshot().viewed!.current, undefined],
    ]);
    setState('live');
    assert.equal(page.blind, false);
    assert.equal(page.canBeBlind, false);
    // The offer ends with the connection, and when the message is closed. It is
    // never still chosen on the next one.
    for (const end of [
        () => setState('notConnected'),
        () => setState('reading'),
        () => page.close(),
    ]) {
        setState('noAnswer');
        assert.equal(page.blind, false);
        page.setBlind(true);
        assert.equal(page.blind, true);
        end();
        assert.equal(page.blind, false);
        setState('noAnswer');
        assert.equal(page.blind, false);
    }
});

test('self-learning has a box, and is in the question too', async () => {
    settings.setText('portPa11Program' as any, '21');
    assert.ok(page.form.checks.some((x) => x.id === 'learning'));
    await page.write();
    assert.equal(written.length, 0);
    settings.setText('underVoltage', '2.1');
    tickAll();
    await page.write();
    assert.equal(questions[0].warning, text('write.learningNote'));
});

test('calibration of a file is only written when it is wanted', () => {
    const file = writeField(EXAMPLE, fields.voltageCalibration, 1500);
    settings.load(file, { file: 'x.ini', time: new Date() });
    assert.equal(page.form.cannot, 'noChanges');
    assert.ok(page.form.calibration);
    page.setCalibration(true);
    assert.equal(page.form.cannot, null);
    assert.ok(page.form.ticks.includes('field:voltageCalibration'));
});

test('a backup can be opened, saved, and written back', () => {
    const saved: unknown[] = [];
    di(FileService).saveBackup = (...x) => void saved.push(x);
    setRecords(record());
    setWrite({
        backups: [backup()],
        contact: { doubt: null, id: 3, others: [] },
    });
    assert.ok(page.outcome!.buttons.includes('base'));
    assert.equal(page.backups.length, 1);
    assert.equal(page.outcome!.title, text('write.verdict.unknown'));
    readController(writeField(EXAMPLE, fields.polePairs, 17));
    page.save(3);
    page.saveNow();
    assert.deepEqual((saved[0] as any)[0], EXAMPLE);
    assert.deepEqual(
        (saved[1] as any)[0],
        writeField(EXAMPLE, fields.polePairs, 17)
    );
    page.press('base');
    assert.deepEqual(settings.snapshot().file!.current, EXAMPLE);
    assert.deepEqual((page.form.work as any).plan.fields, ['polePairs']);
    page.press('wanted');
    assert.equal(page.form.cannot, 'noChanges');
    // The result is there, and says more.
    assert.equal(page.cannot, '');
    setWrite({ record: null });
    assert.equal(page.cannot, text('write.cannot.noChanges'));
    setRecords(record());
    page.press('compare');
    page.press('restarted');
    assert.deepEqual(written, [
        ['check', false],
        ['check', true],
    ]);
    // Without one
    setRecords(record({ base: null }));
    assert.ok(!page.outcome!.buttons.includes('base'));
});

test('leaving the page is asked about while writing', () => {
    const unsaved = new UnsavedService();
    unsaved.listenForEvents();
    assert.equal(unsaved.reason, null);
    settings.setText('polePairs', '17');
    assert.equal(unsaved.reason, 'edits');
    setWrite({ phase: 'sending' });
    assert.equal(unsaved.reason, 'writing');
    setWrite({ phase: 'idle' });
    settings.revert();
    assert.equal(unsaved.reason, null);
});

test('the other pages say that a write did not end well', () => {
    const notices = new PageNoticesComponent();
    notices.onInit();
    const shown = () =>
        notices.notices.filter((x) => x.id === 'write').map((x) => x.text);

    try {
        assert.deepEqual(shown(), []);
        setWrite({ phase: 'sending' });
        assert.deepEqual(shown(), [text('notice.write.running')]);

        for (const task of [
            'problem',
            'memory',
            'compare',
            'compareOld',
            'learning',
        ]) {
            setWrite({ phase: 'idle', task });
            assert.deepEqual(shown(), [text(`notice.write.${task}`)]);
        }

        // The page for writing says more about it.
        notices.page = 'write';
        setWrite({});
        assert.deepEqual(shown(), []);
        setWrite({ phase: 'sending' });
        assert.deepEqual(shown(), []);
    } finally {
        notices.onDestroy();
    }
});

test('how many boxes are left, and which', () => {
    settings.setText('polePairs', '17');
    settings.setText('overvoltage', '87');
    assert.equal(page.summary, '2 changes. Boxes to tick in this list: 1.');
    assert.equal(page.missing, '1 box is not ticked.');
    setFaults([5]);
    assert.equal(page.missing, '2 boxes are not ticked.');
    page.tick('check:fault', true);
    assert.equal(page.missing, '1 box is not ticked.');
    tickAll();
    assert.equal(page.missing, '');
});

test('after a short silence only the vehicle is asked about again', () => {
    setFaults([5]);
    settings.setText('polePairs', '17');
    settings.setText('overvoltage', '87');
    tickAll();
    settings.expire();
    assert.equal(page.isReady, false);
    readController();
    assert.deepEqual(page.ticked, ['field:overvoltage']);
    assert.equal(page.isTickedAgain, true);
    assert.equal(page.isReady, false);
    page.tick('check:fault', true);
    assert.equal(page.isReady, true);
    // Something else needs everything again.
    settings.setText('overvoltage', '88');
    assert.deepEqual(page.ticked, []);
    assert.equal(page.isTickedAgain, false);
});

test('a fault that forbids writing has its own box', () => {
    settings.setText('polePairs', '17');
    tickAll();
    assert.equal(page.isReady, true);
    // Overvoltage and such can be the reason for writing.
    setFaults([1, 2]);
    assert.equal(page.isReady, true);
    setFaults([1, 9]);
    assert.equal(page.isReady, false);
    assert.equal(page.form.checks[0].id, 'fault');
    assert.ok(page.form.checks[0].text.includes(text('fault.9')));
    assert.ok(!page.form.checks[0].text.includes(text('fault.1')));
    assert.deepEqual((page.form.work as any).plan.faults, [9]);
    tickAll();
    setFaults([5, 9]);
    assert.equal(page.isReady, false);
});

test('fault 9 after an own write is no surprise', () => {
    const known = { ...good, fault: true, now: EXAMPLE, wanted: EXAMPLE };
    const checks = () => page.form.checks.map((x) => x.id);
    setWrite({ contact: { ...NO_CONTACT, id: 3 } });
    setFaults([9]);
    settings.setText('polePairs', '17');

    for (const [changes, expected] of [
        [{}, []],
        [{ isRestarted: true }, ['fault']],
        [{ faultStays: true }, ['fault']],
        [{ fault: false }, ['fault']],
    ] as const) {
        setRecords(record({ ...known, ...changes }));
        assert.deepEqual(checks(), expected);
        // It is still named for the last check before sending.
        assert.deepEqual((page.form.work as any).plan.faults, [9]);
    }

    setRecords(record(known));
    setFaults([5, 9]);
    assert.deepEqual(checks(), ['fault']);
    assert.ok(!page.form.checks[0].text.includes(`${text('fault.9')},`));
});

test('stopped live data can be started here', () => {
    settings.setText('polePairs', '17');
    settings.expire();
    setState('paused');
    assert.equal(page.isPaused, true);
    let started = 0;
    di(ControllerService).startLive = () => void (started += 1);
    page.startLive();
    assert.equal(started, 1);
    setState('live');
    assert.equal(page.isPaused, false);
});

test('new changes are more important than what is done', () => {
    const good = { isRestarted: true, isUnread: false, now: SENT };
    setWrite({ contact: { ...NO_CONTACT, id: 3 } });
    setRecords(record(good));
    // The app has read something else since then.
    assert.equal(page.outcome!.level, 'warning');
    settings.load(SENT, { file: null, time: new Date() });
    assert.equal(page.outcome!.level, 'ok');
    assert.equal(page.showsOutcome, true);
    settings.setText('softStartGrade', '9');
    assert.equal(page.showsOutcome, false);
    // Also one with something left to do
    const later = { ...record().write, time: 2e12 };
    setRecords(record({ ...good, isRestarted: false, write: later }));
    assert.equal(page.outcome!.level, 'warning');
    assert.equal(page.showsOutcome, false);
    // A problem is more important than other changes, until the user wants those.
    setRecords(record({ write: later }));
    assert.deepEqual([page.isFormFolded, page.showsOutcome], [true, true]);
    page.unfoldForm();
    assert.deepEqual([page.isFormFolded, page.showsOutcome], [false, false]);
    assert.equal(page.isOtherOpen, false);
    setRecords(record(good), record({ id: 4 }));
    assert.equal(page.isOtherOpen, true);
    let shown = 0;
    service.show = (id: number) => (shown = id);
    page.showOther();
    assert.equal(shown, 4);
});

test('a result that is done is gone after leaving the page', (t) => {
    const { leave } = service;
    t.after(() => Object.assign(service, { leave }));
    const left: boolean[] = [];
    service.leave = (isDone: boolean) => void left.push(isDone);
    const reset = { ...record().write, isReset: true };
    const kept = { ...good, isRestarted: true };
    const unproven = { ...good, isUnproven: true };
    readController(SENT);

    for (const [changes, isDone] of [
        [kept, true],
        [{ ...unproven, write: reset }, true],
        // The user still has to turn it off and on.
        [unproven, false],
        [{ ...unproven, fault: true, write: reset }, false],
        // The old settings are back.
        [{ ...good, isRestarted: true, now: EXAMPLE }, false],
        [{}, false],
    ] as const) {
        setWrite({ contact: { ...NO_CONTACT, id: 3 } });
        setRecords(record(changes));
        left.length = 0;
        page.onDestroy();
        assert.deepEqual(left, [isDone]);
        page = new AppWriteComponent();
        page.minReadingTime = 0;
    }
});

test('a dangerous value is only asked about once', async () => {
    const edits = di(EditService);
    edits.enter('overvoltage', '87');
    await edits.commit('overvoltage');
    assert.equal(questions.length, 1);
    assert.deepEqual(page.form.ticks, []);
    // It still says why it is dangerous.
    assert.ok(page.tabs[0].rows[0].risk);
    await page.write();
    assert.deepEqual([questions.length, written.length], [1, 1]);
    // Another value, or another one before
    settings.setText('overvoltage', '88');
    assert.deepEqual(page.form.ticks, ['field:overvoltage']);
    settings.setText('overvoltage', '87');
    assert.deepEqual(page.form.ticks, []);
    settings.revert();
    readController(writeField(EXAMPLE, fields.overvoltage, 80));
    settings.setText('overvoltage', '87');
    assert.deepEqual(page.form.ticks, ['field:overvoltage']);
});

test('which controller it is has to be answered first', async () => {
    settings.setText('polePairs', '18');
    setRecords(record());
    assert.match(page.question, /Revvia wrote to a controller.*Pole pairs/);
    assert.equal(page.form.cannot, 'which');
    const compare = () => page.buttons.find((x) => x.id === 'compare');
    assert.equal(compare(), undefined);
    // The question is what comes next.
    assert.ok(!page.buttons.some((x) => x.isPrimary));
    const answers: unknown[][] = [];
    service.answer = (...x: unknown[]) => void answers.push(x);
    page.answer(true, true);
    page.answer(true, false);
    page.answer(false);
    assert.deepEqual(answers, [
        [3, true, true],
        [3, true, false],
        [3, false, null],
    ]);
    // It also asks while the live data is stopped, and gets the focus once.
    const focused: string[][] = [];
    (page as any)._focus = (names: string[]) => void focused.push(names);
    setWrite({ contact: { ...NO_CONTACT, id: 3 } });
    setState('paused');
    settings.expire();
    assert.equal(page.question, '');
    setWrite({ contact: NO_CONTACT });
    assert.ok(page.question);
    assert.deepEqual(focused, [['.question']]);
    settings.load(EXAMPLE, { file: null, time: new Date() });
    setState('live');
    assert.deepEqual(focused, [['.question']]);
    setWrite({ contact: { ...NO_CONTACT, id: 3 } });
    assert.equal(page.question, '');
    assert.equal(page.form.cannot, null);
    assert.equal(compare()!.isPrimary, true);
    assert.equal(page.isAnother, false);

    for (const contact of [
        { ...NO_CONTACT, others: [3] },
        { ...NO_CONTACT, id: 4 },
    ]) {
        setWrite({ contact });
        assert.equal(page.question, '');
        assert.equal(page.isAnother, true);
        assert.equal(compare(), undefined);
        assert.equal(page.form.cannot, null);
        // It would be written to the wrong one.
        const { buttons, steps } = page.outcome!;
        assert.deepEqual(buttons, ['isSame', 'report', 'close']);
        // Nearly always, that is the wrong button.
        assert.ok(!page.buttons.some((x) => x.isPrimary));
        assert.ok(steps.includes(text('write.step.connectThat')));
        assert.ok(steps.includes(text('write.step.doNotDriveThat')));
    }

    // A wrong tap can be taken back, and then it is asked once more.
    let again = 0;
    service.askAgain = (id: number) => (again = id);
    page.press('isSame');
    assert.equal(again, 3);
    assert.equal(answers.length, 3);

    // It is only asked when it can be known what is connected.
    setWrite({ contact: NO_CONTACT });
    setState('noAnswer');
    settings.expire();
    assert.equal(page.question, '');
    setRecords(record(good));
    page.setBlind(true);
    assert.ok(page.question);
    // It can't be compared, so it doesn't matter if it was off.
    assert.doesNotMatch(page.question, /turned off/);
    assert.equal(page.form.cannot, 'which');
});

test('closing a problem and keeping values ask first', async () => {
    const calls: string[] = [];
    const { accept, close } = service;
    service.accept = () => void calls.push('accept');
    service.close = () => void calls.push('close');

    try {
        setRecords(record({ isUnread: false, now: SENT.with(47, 5) }));
        answer = false;
        await page.close();
        await page.accept();
        assert.deepEqual(calls, []);
        assert.equal(questions[0].question, text('write.closeQuestion'));
        assert.match(questions[1].details!, /Pole pairs: now 5\./);
        // Something else happened meanwhile.
        answer = () => {
            setRecords(record());

            return true;
        };
        await page.close();
        setRecords(record({ isUnread: false, now: SENT.with(47, 5) }));
        await page.accept();
        assert.deepEqual(calls, []);
        answer = true;
        await page.close();
        await page.accept();
        assert.deepEqual(calls, ['close', 'accept']);
        // Nothing is left to solve here.
        questions.length = 0;
        setRecords(record({ ...good, isRestarted: true }));
        await page.close();
        assert.deepEqual([calls.length, questions.length], [3, 0]);
    } finally {
        Object.assign(service, { accept, close });
    }
});

test('an own backup is not shown one by one', () => {
    setState('noAnswer');
    settings.closeFile();
    settings.expire();
    const { snapshot } = settings;
    // Nothing is known about the controller.
    settings.snapshot = () => ({
        ...snapshot.call(settings),
        controller: null,
        last: null,
    });

    try {
        const open = (bytes: readonly number[]) =>
            settings.load(bytes, { file: 'x', time: new Date() });
        const count = () => page.tabs.flatMap((x) => x.rows).length;
        setWrite({ backups: [backup()] });
        open(EXAMPLE);
        page.setBlind(true);
        assert.equal(page.isListFolded, true);
        assert.ok(count() < 20);
        // A change of the user is never folded away.
        settings.setText('softStartGrade', '9');
        assert.equal(page.isListFolded, true);
        const shown = page.tabs.flatMap((x) => x.rows);
        assert.ok(shown.some((x) => x.id === 'softStartGrade' && x.edited));
        // What has to be ticked is always there, or nobody could go on.
        const strange = EXAMPLE.with(fields.polePairs.byte, 255);
        setWrite({ backups: [backup({ before: strange })] });
        open(strange);
        page.setBlind(true);
        assert.equal(page.isListFolded, true);
        const rows = page.tabs.flatMap((x) => x.rows.map((y) => y.id));
        const needed = page.form.ticks.filter((x) => x.startsWith('field:'));
        assert.ok(needed.length > 0);
        assert.deepEqual(
            rows.map((x) => `field:${x}`).toSorted(),
            needed.toSorted()
        );
        assert.ok(
            page.form.checks.some((x) => x.id === 'unknownBackup'),
            `${page.form.checks.map((x) => x.id)}`
        );
        page.showAllRows();
        assert.equal(page.isListFolded, false);
        assert.ok(count() > 100);
        open(EXAMPLE.with(47, 30));
        page.setBlind(true);
        assert.ok(page.form.checks.some((x) => x.id === 'unknown'));
    } finally {
        settings.snapshot = snapshot;
    }
});

test('another function than before self-learning needs a tick', () => {
    const old = readField(EXAMPLE, fields.portPa11Program);
    const learning = writeField(EXAMPLE, fields.portPa11Program, 21);
    const shown = () =>
        page.form.checks.find((x) => x.id === 'oldFunction')?.text;
    readController(learning);
    setWrite({ contact: { doubt: null, id: 3, others: [] } });
    setRecords(
        record({
            ...good,
            now: learning,
            portsBefore: { portPa11Program: old },
            wanted: learning,
        })
    );
    settings.setText('portPa11Program' as any, String(old ? 0 : 1));
    assert.match(shown()!, /PA11.*before self-learning/);
    settings.setText('portPa11Program' as any, String(old));
    assert.equal(shown(), undefined);
    settings.revert();
    settings.setText('overvoltage', '87');
    assert.equal(shown(), undefined);
});

test('only different data without a meaning is not nothing', () => {
    settings.load(EXAMPLE.with(46, EXAMPLE[46] ^ 1), {
        file: 'x',
        time: new Date(),
    });
    assert.equal(page.form.cannot, 'noChanges');
    assert.equal(page.form.unknownStays, true);
    settings.load(EXAMPLE, { file: 'x', time: new Date() });
    assert.equal(page.form.unknownStays, false);
});

test('the page for rides only says what is dangerous', () => {
    const notices = new PageNoticesComponent();
    notices.page = 'ride';
    notices.onInit();
    const count = () => notices.notices.length;

    try {
        settings.setText('polePairs', '17');

        for (const [task, shown] of [
            ['problem', 1],
            ['learning', 1],
            ['memory', 1],
            ['compare', 0],
            ['compareOld', 0],
            [null, 0],
        ]) {
            setWrite({ task });
            assert.equal(count(), shown, `${task}`);
        }
    } finally {
        notices.onDestroy();
    }
});

test('what it does now, and how long that takes', () => {
    setWrite({ page: 3, phase: 'sending' });
    assert.equal(page.progress, 'Parts that were sent: 3 of 7.');
    assert.equal(page.outcome, null);
    setWrite({ attempt: 1, phase: 'verifying' });
    assert.equal(page.progress, '');
    setWrite({ attempt: 2 });
    assert.match(page.progress, /^Try 2 of 6\./);
});

test('backups say what was changed after them', () => {
    const many = EXAMPLE.map((x, i) => (i > 1 && i < 5 ? x + 1 : x));
    setWrite({
        backups: [
            backup(),
            backup({ id: 2, time: 1e12 + 1000 }),
            backup({
                fields: ['polePairs', 'overvoltage', 'undervoltage'],
                id: 1,
                time: 2e12,
            }),
            backup({ before: null, id: 0, sent: many }),
        ],
    });
    const labels = page.backups.map((x) => x.label);
    assert.equal(labels.length, 3);
    assert.match(labels[0], /, before changing: Pole pairs: 16 → 17$/);
    assert.match(labels[2], /, before changing: 3 changes$/);
    // Two in the same minute have seconds.
    assert.notEqual(labels[0], labels[1]);
    assert.match(labels[0], /\d:\d\d:\d\d/);
    assert.doesNotMatch(labels[2], /\d:\d\d:\d\d/);
    setWrite({ backups: [1, 2, 3, 4].map((id) => backup({ id })) });
    assert.equal(page.shownBackups.length, 3);
    page.showAllBackups();
    assert.equal(page.shownBackups.length, 4);
});

test('a yes after the page is gone writes nothing', async () => {
    settings.setText('underVoltage', '2.1');
    tickAll();
    answer = () => {
        page.onDestroy();

        return true;
    };
    await page.write();
    assert.equal(questions.length, 1);
    assert.deepEqual(written, []);
});

test('what was opened goes back completely, unless a box is taken away', async () => {
    const now = writeField(SENT, fields.voltageCalibration, 1600).with(101, 1);
    readController(now);
    setWrite({ contact: { doubt: null, id: 3, others: [] } });
    setRecords(record({ isUnread: false, now, wanted: now.with(4, 77) }));
    page.press('base');
    assert.ok(page.form.withCalibration && page.form.withCan);
    assert.ok(page.form.ticks.includes('field:voltageCalibration'));
    assert.equal(page.form.origin, text('write.origin.backup'));
    page.setCalibration(false);
    page.setCan(false);
    assert.ok(!page.form.withCalibration && !page.form.withCan);
    tickAll();
    await page.write();
    // It is named afterwards.
    assert.deepEqual(written[0][2], {
        bytes: [101],
        fields: ['voltageCalibration'],
    });
    // That was only for this one.
    page.press('base');
    assert.ok(page.form.withCalibration && page.form.withCan);
    // Only the boxes are left.
    readController(writeField(EXAMPLE, fields.voltageCalibration, 1600));
    page.setCalibration(false);
    assert.equal(page.cannot, text('write.onlyLeftOut'));
});

test('a silent controller has its own part of the page', () => {
    assert.equal(page.canBeBlind, false);
    settings.expire();
    setState('noAnswer');
    assert.equal(page.canBeBlind, true);
    assert.equal(page.isRestartNext, false);
    // It says why, so there is no second text for the same.
    assert.equal(page.cannot, '');
    // The user was asked to turn it off.
    setRecords(record(good));
    assert.equal(page.isRestartNext, true);
    setRecords(record());
    assert.equal(page.isRestartNext, false);
});

test('the question is only about which one it is', async (t) => {
    const { answer } = service;
    t.after(() => {
        di(PreferenceService).setNeedsProof(false);
        Object.assign(service, { answer });
    });
    const answers: unknown[][] = [];
    service.answer = async (...x: unknown[]) => void answers.push(x);
    setRecords(record());
    readController();
    assert.ok(page.question);
    assert.equal(page.asksOff, false);
    assert.doesNotMatch(page.question, /turned off/);
    // What is different is what it has after a restart. The same proves nothing.
    await page.answerSame();
    readController(SENT);
    await page.answerSame();
    assert.deepEqual(answers, [
        [3, true, true],
        [3, true, false],
    ]);
    di(PreferenceService).setNeedsProof(true);
    readController();
    assert.equal(page.asksOff, true);
    assert.match(page.question, /turned off/);
});

test('after an unconfirmed write, it always asks if it was off', () => {
    assert.equal(di(PreferenceService).needsProof(), false);
    setRecords(record({ mayBeMixed: true }));
    readController();
    assert.ok(page.question);
    assert.equal(page.asksOff, true);
    assert.match(page.question, /turned off/);
    // Only when it is about that controller
    setRecords(record(), record({ id: 4, mayBeMixed: true }));
    readController();
    assert.ok(page.question);
    assert.equal(page.asksOff, false);
});

test('when something else may be stored, it asks if it was off', () => {
    assert.equal(di(PreferenceService).needsProof(), false);
    const locked = SENT.with(1, 0xf0 | (SENT[1] & 15));

    for (const change of [
        { isByHand: true },
        { now: locked },
        { wanted: locked },
    ]) {
        setRecords(record({ ...change, isRestarted: false }));
        readController();
        assert.ok(page.question);
        assert.equal(page.asksOff, true);
    }
});

test('a closed problem is asked about before the next write', () => {
    setRecords(record({ isClosed: true }));
    setWrite({ record: null });
    assert.equal(page.question, '');
    settings.setText('polePairs', '18');
    assert.ok(page.question);
    assert.equal(page.form.cannot, 'which');
});

test('stored data that can not be read is shown, and put aside after a yes', async () => {
    const { putAside } = service;
    let count = 0;
    service.putAside = () => void (count += 1);
    const { ask } = di(ConfirmService);
    di(ConfirmService).ask = async () => answer as boolean;
    const notices = new PageNoticesComponent();
    notices.onInit();
    const shown = () => notices.notices.find((x) => x.id === 'write')?.text;

    try {
        setWrite({ unreadable: 'all' });
        assert.equal(page.unreadable, 'all');
        assert.equal(shown(), text('notice.write.unreadable'));
        // A problem that is known is more urgent.
        setWrite({ task: 'problem' });
        assert.equal(shown(), text('notice.write.problem'));
        answer = false;
        await page.putAside();
        assert.equal(count, 0);
        answer = true;
        await page.putAside();
        assert.equal(count, 1);
    } finally {
        notices.onDestroy();
        di(ConfirmService).ask = ask;
        service.putAside = putAside;
    }
});

test('comparing is not called writing', () => {
    const notices = new PageNoticesComponent();
    notices.onInit();

    try {
        setWrite({ phase: 'comparing', task: 'compare' });
        assert.deepEqual(
            notices.notices.filter((x) => x.id === 'write').map((x) => x.text),
            [text('notice.write.compare')]
        );
    } finally {
        notices.onDestroy();
    }
});

test('the bar does not say where changes are when nobody knows it', () => {
    const globals = globalThis as any;
    globals.location = { pathname: '/write' };
    const bar = new ChangesBarComponent();

    try {
        settings.setText('polePairs', '17');
        assert.equal(bar.label, '1 change, not in the controller');
        // This page is the review.
        assert.deepEqual([bar.canReview, bar.canDiscard], [false, true]);
        setRecords(record());
        assert.equal(bar.label, '1 change, may be in the controller');
        // Another set of settings is shown.
        settings.load(SENT, { file: 'x', time: new Date() });
        assert.equal(bar.label, text('changes.inControllerMaybe'));
        assert.equal(bar.hidden, 'controller');
        setRecords(record({ isUnread: false }));
        assert.equal(bar.label, text('changes.inController'));
    } finally {
        bar.onDestroy();
        delete globals.location;
    }
});

test('it only asks which controller it is when one answered', () => {
    setRecords(record(good));
    assert.ok(page.question);

    for (const [state, isAsked] of [
        ['reading', false],
        ['noAnswer', false],
        ['paused', true],
    ] as const) {
        settings.expire();
        setState(state);
        assert.equal(!!page.question, isAsked, state);
    }
});

test('where settings are from is only said when they can be written', () => {
    settings.load(EXAMPLE, { file: 'same', time: new Date() });
    assert.equal(page.form.cannot, 'noChanges');
    assert.equal(page.form.origin, '');
    settings.load(EXAMPLE.with(101, 1), { file: 'other', time: new Date() });
    assert.equal(page.form.origin, text('write.origin.file'));
});

// See test/write-language.test.ts for the write itself.
test('a page that is made again in another language is at the same place', async () => {
    const i18n = di(I18nService);
    settings.setText('polePairs', '18');
    setRecords(record());
    assert.ok(page.question);
    const { form, outcome, question } = page;
    const again = () => {
        page.onDestroy();
        page = new AppWriteComponent();
    };

    try {
        await i18n.choose('tr');
        again();
        assert.ok(page.question);
        assert.equal(page.form.cannot, form.cannot);
        assert.deepEqual(page.outcome!.buttons, outcome!.buttons);
        // The changes are still there, and what a box is for doesn't depend on
        // the language.
        setWrite({ contact: { ...NO_CONTACT, id: 3 } });
        const { key, ticks } = page.form;
        assert.equal(settings.changes().length, 1);
        await i18n.choose('en-US');
        again();
        assert.equal(page.form.key, key);
        assert.deepEqual(page.form.ticks, ticks);

        // It is still written then.
        for (const phase of ['reading', 'sending', 'verifying', 'comparing']) {
            setWrite({ phase });
            again();
            assert.equal(page.phase, phase);
            assert.equal(page.isReady, false);
            assert.equal(service.snapshot().phase, phase);
        }

        setWrite({ contact: NO_CONTACT, phase: 'idle' });
        assert.equal(page.question, question);
    } finally {
        await i18n.choose('en-US');
    }
});

test('results say from what to what it was changed, in both directions', () => {
    const shown = (before: readonly number[], sent: readonly number[]) => {
        setRecords(record({ ...good, base: before, now: sent, wanted: sent }));
        setWrite({
            backups: [
                backup({ controller: 9 }),
                backup({ before, sent }),
                backup({ time: 1 }),
            ],
        });

        return page.outcome!.details[0];
    };
    assert.match(shown(EXAMPLE, SENT), /^Written.*: Pole pairs: 16 → 17\.$/);
    assert.match(shown(SENT, EXAMPLE), /^Written.*: Pole pairs: 17 → 16\.$/);
    // Its backup is gone.
    setWrite({ backups: [] });
    assert.match(page.outcome!.details[0], /: Pole pairs\.$/);
});

test('a lost value is asked about after the message was closed', () => {
    setRecords(record({ ...good, isClosed: true }));
    setWrite({ record: null });
    readController(SENT);
    assert.equal(page.question, '');
    readController();
    assert.match(page.question, /not the ones that Revvia knew/);
    settings.setText('softStartGrade', '9');
    assert.equal(page.form.cannot, 'which');
});

const { AfterWriting } = await import('../src/datatypes/after-writing');
const { PreferenceService } =
    await import('../src/services/preference.service');

test('one button for writing, restarting and comparing', async () => {
    settings.setText('polePairs', '17');
    tickAll();
    await page.write();
    assert.equal(questions.length, 0);
    assert.equal(written.length, 1);
    assert.equal(written[0][3], true);
    // Not where it isn't right
    settings.setText('underVoltage', '2.1');
    tickAll();
    await page.write();
    assert.equal(written[1][3], false);
});

test('the user can decide after writing', async (t) => {
    const preference = di(PreferenceService);
    const confirm = di(ConfirmService);
    const { choose } = confirm;
    const { restart, write } = service;
    preference.setAfterWriting(AfterWriting.ASK);
    t.after(() => {
        preference.setAfterWriting(AfterWriting.RESTART);
        Object.assign(confirm, { choose });
        Object.assign(service, { restart, write });
    });
    const asked: Question[] = [];
    let answers: (boolean | 'other')[] = [];
    confirm.choose = async (question, isNeeded) => {
        asked.push(question);
        assert.equal(isNeeded!(), true);

        return answers.shift()!;
    };
    let after: object = {};
    service.restart = async () => {
        written.push(['restart']);
        setWrite(after);
    };
    let result: object = {};
    service.write = async (...x: unknown[]) => {
        written.push(['plan', ...x]);
        setRecords(record({ ...good, ...result }));
        setWrite({ contact: { ...NO_CONTACT, id: 3 } });
    };
    const run = async (...next: typeof answers) => {
        asked.length = 0;
        written.length = 0;
        answers = next;
        setWrite({ contact: NO_CONTACT, failure: null });
        setRecords();
        settings.revert();
        settings.setText('polePairs', '17');
        tickAll();
        await page.write();

        return written.map(([name]) => name);
    };
    assert.deepEqual(await run(false), ['plan']);
    assert.equal(written[0][3], false);
    assert.deepEqual(
        [asked[0].action, asked[0].other, asked[0].cancel],
        ['Restart', 'Check', 'Done']
    );
    assert.equal(asked[0].question, text('write.after.note'));
    // "Done" leaves everything as it is.
    assert.equal(service.snapshot().task, null);
    assert.equal(service.snapshot().record.isClosed, false);
    assert.deepEqual(await run(true), ['plan', 'restart']);
    // It was sent, and is not offered again, even without a proof.
    assert.equal(asked.length, 1);
    // It can still be restarted after comparing.
    assert.deepEqual(await run('other', true), ['plan', 'check', 'restart']);
    // It was not restarted, so the dialog says why and comes back.
    after = { failure: { id: 'notRestarted', text: 'It turns.' } };
    assert.deepEqual(await run(true, false), ['plan', 'restart']);
    assert.deepEqual(
        asked.map((x) => x.warning),
        [undefined, 'It turns.']
    );
    // After it was sent, it doesn't.
    after = { failure: { id: 'restart', text: 'Nobody knows.' } };
    assert.deepEqual(await run(true), ['plan', 'restart']);
    assert.equal(asked.length, 1);
    // Also with an automatic restart, but only when it was not sent.
    preference.setAfterWriting(AfterWriting.RESTART);
    const { write: writes } = service;

    for (const id of ['restart', 'notRestarted']) {
        service.write = async (...x: unknown[]) => {
            await writes(...x);
            setWrite({ failure: { id, text: 'It turns.' } });
        };
        assert.deepEqual(await run(false), ['plan']);
        assert.equal(written[0][3], true);
        assert.deepEqual(
            asked.map((x) => x.warning),
            id === 'restart' ? [] : ['It turns.']
        );
    }

    service.write = writes;
    preference.setAfterWriting(AfterWriting.ASK);
    // The factory mode is left to the user.
    asked.length = 0;
    setWrite({ contact: NO_CONTACT, failure: null });
    setRecords();
    settings.revert();
    settings.setText('underVoltage', '2.1');
    tickAll();
    await page.write();
    assert.equal(asked.length, 0);
    // There is something more important.
    result = { isRestarted: true };
    assert.deepEqual(await run(), ['plan']);
    assert.equal(asked.length, 0);
    result = { isUnread: true };
    assert.deepEqual(await run(), ['plan']);
    assert.equal(asked.length, 0);
});

test('going on without a proof asks nothing', async (t) => {
    const { checkAnyway } = service;
    t.after(() => Object.assign(service, { checkAnyway }));
    service.checkAnyway = async () => void written.push(['anyway']);
    setRecords(record(good));
    page.press('anyway');
    assert.deepEqual([questions.length, written.length], [0, 1]);
    // Nobody has to wait before turning it on again.
    readController(SENT);
    setWrite({ contact: { ...NO_CONTACT, id: 4 } });
    setRecords(record({ ...good, id: 4 }));
    assert.ok(page.outcome!.steps.includes(text('write.step.restartNow')));
    assert.ok(!page.outcome!.steps.join().includes('seconds'));
});

test('after a write that nobody confirmed, it offers the restart', async (t) => {
    const confirm = di(ConfirmService);
    const { ask } = confirm;
    const { restart } = service;
    t.after(() => {
        Object.assign(confirm, { ask });
        Object.assign(service, { restart });
    });
    let isSure = false;
    confirm.ask = async () => isSure;
    service.restart = async () => void written.push(['restart']);
    readController(SENT);
    setWrite({ contact: { ...NO_CONTACT, id: 4 } });
    setRecords(record({ ...good, id: 4, mayBeMixed: true }));
    assert.equal(page.outcome!.primary, 'restart');
    assert.ok(page.outcome!.steps.includes(text('write.step.restartButton')));
    // Otherwise nobody would know why nothing can be written.
    assert.ok(!page.outcome!.buttons.includes('close'));
    await page.restart();
    assert.equal(written.length, 0);
    isSure = true;
    page.press('restart');
    await new Promise((resolve) => setTimeout(resolve));
    assert.deepEqual(written, [['restart']]);
});
