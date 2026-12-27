import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { di } from 'fudgel';
import { EXAMPLE_PAGES, text } from './helpers';
import { fields } from '../src/fields';
import type { Question } from '../src/services/confirm.service';
import { writeField } from '../src/controller/field-values';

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
const { ConfirmService } = await import('../src/services/confirm.service');
const { ControllerService } =
    await import('../src/services/controller.service');
const { HistoryService } = await import('../src/services/history.service');
const { FileService } = await import('../src/services/file.service');
const { PageNoticesComponent } = await import('../src/page-notices.component');
const { SettingsService } = await import('../src/services/settings.service');
const { UnsavedService } = await import('../src/services/unsaved.service');
const { WriteService } = await import('../src/services/write.service');

const EXAMPLE = EXAMPLE_PAGES.flat();
const settings = di(SettingsService);
const service = di(WriteService) as any;
const written: unknown[][] = [];
service.write = async (...x: unknown[]) => void written.push(['plan', ...x]);
service.writeBlind = async (...x: unknown[]) =>
    void written.push(['blind', ...x]);
service.check = async () => void written.push(['check']);
const setState = (state: string) => {
    const status = (di(ControllerService) as any)._status;
    status.next({ ...status.getValue(), state });
};
const setFaults = (faults: number[]) =>
    (di(HistoryService) as any)._activeFaults.next(faults);
const setWrite = (changes: object) => service._update(changes);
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
        failure: null,
        page: 0,
        phase: 'idle',
        record: null,
        records: [],
        task: null,
    });
    page = new AppWriteComponent();
});
afterEach(() => page.onDestroy());
const tickAll = () => page.form.ticks.forEach((x) => page.tick(x, true));
const record = (changes: object = {}) => ({
    before: EXAMPLE,
    accepted: [],
    check: null,
    confirmed: true,
    fields: ['polePairs'],
    id: 3,
    isClosed: false,
    pages: 7,
    sent: writeField(EXAMPLE, fields.polePairs, 17),
    time: 1e12,
    ...changes,
});

test('the button only works after everything was ticked', async () => {
    assert.equal(page.form.cannot, 'noChanges');
    settings.setText('polePairs', '17');
    settings.setText('overvoltage', '87');
    assert.deepEqual(page.form.ticks, ['field:overvoltage', 'check:standing']);

    for (const ticks of [[], ['field:overvoltage'], ['check:standing']]) {
        page.ticked = [];
        ticks.forEach((x) => page.tick(x, true));
        assert.equal(page.isReady, false);
        await page.write();
    }

    assert.deepEqual([questions, written], [[], []]);
    tickAll();
    assert.equal(page.isReady, true);
    page.tick('check:standing', false);
    assert.equal(page.isReady, false);
    tickAll();
    await page.write();
    assert.equal(questions[0].details, '2 changes');
    assert.equal(questions[0].warning, '');
    assert.equal(written.length, 1);
    assert.equal(written[0][0], 'plan');
    assert.deepEqual((written[0][1] as any).fields.toSorted(), [
        'overvoltage',
        'polePairs',
    ]);
});

test('a No writes nothing, and neither does an old Yes', async () => {
    settings.setText('polePairs', '17');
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

test('other settings have to be ticked again', () => {
    settings.setText('polePairs', '17');
    tickAll();
    const { form } = page;
    // The same settings again keep the form, so the page doesn't move.
    readController();
    assert.equal(page.form, form);
    assert.equal(page.isReady, true);
    settings.setText('polePairs', '18');
    assert.equal(page.isReady, false);
    tickAll();
    setWrite({ phase: 'reading' });
    assert.equal(page.isReady, false);
    setWrite({ phase: 'idle' });
    assert.equal(page.isReady, false);
    tickAll();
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
    assert.equal(questions[0].details, text('write.everything'));
    assert.deepEqual(written, [
        ['blind', settings.snapshot().viewed!.current, EXAMPLE],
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

test('self-learning is in the last question too', async () => {
    settings.setText('portPa11Program' as any, '21');
    assert.ok(page.form.checks.some((x) => x.id === 'learning'));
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
    setWrite({ record: record(), records: [record()] });
    assert.equal(page.hasBackup, true);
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
    page.openBackup();
    assert.deepEqual(settings.snapshot().file!.current, EXAMPLE);
    assert.deepEqual((page.form.work as any).plan.fields, ['polePairs']);
    page.openSent();
    assert.equal(page.form.cannot, 'noChanges');
    page.check();
    assert.deepEqual(written, [['check']]);
    // Without one
    setWrite({ record: record({ before: null }), records: [] });
    assert.equal(page.hasBackup, false);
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

        for (const task of ['problem', 'compare', 'learning']) {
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

const good = {
    isKept: false,
    isLater: false,
    memoryFault: false,
    now: writeField(EXAMPLE, fields.polePairs, 17),
    time: 1e12,
};

test('how many boxes are left, and which', () => {
    settings.setText('polePairs', '17');
    settings.setText('overvoltage', '87');
    assert.equal(page.summary, '2 changes. Boxes to tick in this list: 1.');
    assert.equal(page.missing, '2 boxes are not ticked.');
    page.tick('field:overvoltage', true);
    assert.equal(page.missing, '1 box is not ticked.');
    tickAll();
    assert.equal(page.missing, '');
});

test('after a short silence only the vehicle is asked about again', () => {
    settings.setText('polePairs', '17');
    settings.setText('overvoltage', '87');
    tickAll();
    settings.expire();
    assert.equal(page.isReady, false);
    readController();
    assert.deepEqual(page.ticked, ['field:overvoltage']);
    assert.equal(page.isTickedAgain, true);
    assert.equal(page.isReady, false);
    page.tick('check:standing', true);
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
    setWrite({ record: record({ check: good }), task: 'compare' });
    assert.equal(page.outcome!.level, 'ok');
    assert.equal(page.isFolded, false);
    settings.setText('softStartGrade', '9');
    assert.equal(page.isFolded, true);
    page.unfold();
    assert.equal(page.isFolded, false);
    // A problem is never folded.
    setWrite({ record: record({ id: 4 }), task: 'problem' });
    assert.equal(page.isFolded, false);
    assert.equal(page.isEarlierOpen, false);
    setWrite({ record: record({ check: good, id: 5 }) });
    assert.equal(page.isEarlierOpen, true);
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
        records: [
            record({ id: 3 }),
            record({ id: 2, time: 1e12 + 1000 }),
            record({
                fields: ['polePairs', 'overvoltage', 'undervoltage'],
                id: 1,
                time: 2e12,
            }),
            record({ before: null, id: 0, sent: many }),
        ],
    });
    const labels = page.backups.map((x) => x.label);
    assert.equal(labels.length, 3);
    assert.match(labels[0], /, before changing: Pole pairs$/);
    assert.match(labels[2], /, before changing: 3 changes$/);
    // Two in the same minute have seconds.
    assert.notEqual(labels[0], labels[1]);
    assert.match(labels[0], /\d:\d\d:\d\d/);
    assert.doesNotMatch(labels[2], /\d:\d\d:\d\d/);
});
