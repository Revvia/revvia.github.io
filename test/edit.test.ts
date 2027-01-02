import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { ConfirmService, Question } from '../src/services/confirm.service';
import { di } from 'fudgel';
import { EditService } from '../src/services/edit.service';
import { editedFields, unusedFields } from '../src/controller/edits';
import { EXAMPLE_PAGES, until, valueOf } from './helpers';
import { FieldName, fields } from '../src/fields';
import {
    hasEdits,
    hiddenEdits,
    SettingsService,
} from '../src/services/settings.service';
import { toIni } from '../src/controller/ini';
import { writeField } from '../src/controller/field-values';

// What happens to what the user types and chooses. The example settings are
// from the protocol page.

const EXAMPLE = EXAMPLE_PAGES.flat();
const settings = di(SettingsService);
const edits = di(EditService);
const confirm = di(ConfirmService) as any;
let questions: Question[] = [];
let answer: (question: Question, isNeeded: () => boolean) => boolean;

const load = (bytes = EXAMPLE, file: string | null = null, same = true) =>
    settings.load(bytes, { file, time: new Date() }, same);
const enter = (field: FieldName, text: string) => {
    edits.enter(field, text);

    return edits.commit(field);
};
const viewed = () => settings.snapshot().viewed!;

beforeEach(() => {
    questions = [];
    answer = () => assert.fail('nothing should be asked');
    confirm.ask = async (question: Question, isNeeded = () => true) => {
        questions.push(question);

        return answer(question, isNeeded);
    };
    // A yes lasts as long as the page.
    (edits as any)._confirmed.clear();
    settings.closeFile();
    load();
    settings.revert();
    settings.clearEditsNews();
});
afterEach(() => delete confirm.ask);

test('typing alone changes no setting', async () => {
    edits.enter('polePairs', '1');
    edits.enter('polePairs', '17');
    assert.equal(valueOf(settings, 'polePairs'), 16);
    assert.deepEqual(settings.changes(), []);
    assert.deepEqual(editedFields(viewed()), ['polePairs']);
    await edits.commit('polePairs');
    assert.deepEqual(settings.changes(), [
        { field: 'polePairs', from: 16, to: 17 },
    ]);
    assert.deepEqual(viewed().entries, {});
});

test('text that is the same as before is nothing', async () => {
    edits.enter('polePairs', '1');
    edits.enter('polePairs', '16');
    assert.equal(hasEdits(settings.snapshot()), false);
    // 86.0 is 86, and 1.27 V isn't exactly what is stored.
    await enter('overvoltage', '86');
    await enter('throttleStart', '1.27');
    assert.equal(hasEdits(settings.snapshot()), false);
    assert.equal(viewed().current, viewed().original);
});

test('text that can not be used stays, and changes nothing', async () => {
    for (const [field, text] of [
        ['overvoltage', 'abc'],
        ['overvoltage', ''],
        ['overvoltage', '1.080,5'],
        ['overvoltage', '80,55'],
        ['polePairs', '1,000'],
        ['phaseCurrentMax', '9.000'],
        ['overvoltage', '80.55'],
        ['polePairs', '1.5'],
        ['polePairs', '256'],
        ['maxRpmGear1', '101'],
        ['rateOfRise', '9'],
        ['hallShiftAngle', '-181'],
        ['voltageCalibration', '40000'],
    ] as const) {
        await enter(field, text);
        assert.equal(viewed().entries[field], text);
        assert.deepEqual(
            unusedFields(viewed()),
            { unfinished: [], unusable: [field] },
            text
        );
        assert.deepEqual(settings.changes(), []);
        assert.deepEqual([...viewed().current], EXAMPLE);
        edits.undo(field);
        assert.deepEqual(viewed().entries, {});
    }
});

test('an earlier change stays when the next text is wrong', async () => {
    await enter('polePairs', '17');
    await enter('polePairs', 'x');
    assert.equal(valueOf(settings, 'polePairs'), 17);
    edits.undo('polePairs');
    assert.equal(valueOf(settings, 'polePairs'), 16);
});

test('a number that can not be stored exactly is reported', async () => {
    // Less than before is asked.
    answer = () => true;
    assert.match((await enter('throttleEnd', '4.21'))!, /store 4.21 .* 4.22 V/);
    assert.equal(await enter('throttleEnd', '4.2'), '');
    assert.equal(await enter('polePairs', '017'), '');
    assert.equal(await enter('softUndervoltage', '58'), '');
});

test('a decimal comma is a point', async () => {
    assert.equal(await enter('overvoltage', '80,5'), '');
    assert.equal(valueOf(settings, 'overvoltage'), 80.5);
    // It's the same as before, and that is no change.
    await enter('overvoltage', '86,0');
    assert.equal(hasEdits(settings.snapshot()), false);
    // Not reported as rounded. Less than before is asked.
    answer = () => true;
    assert.equal(await enter('throttleEnd', '4,2'), '');
    assert.match((await enter('throttleEnd', '4,21'))!, /store 4,21 /);
});

test('a dangerous change is asked for, with what can happen', async () => {
    answer = () => false;
    await enter('overvoltage', '90');
    assert.equal(questions.length, 1);
    assert.equal(questions[0].title, '⚠ Overvoltage limit');
    assert.equal(questions[0].details, '86.0 V → 90.0 V');
    assert.match(questions[0].question, /damaged/);
    assert.match(questions[0].note!, /does not change the controller yet/);
    // Without a yes, everything is as it was.
    assert.equal(hasEdits(settings.snapshot()), false);
    answer = () => true;
    await enter('overvoltage', '90');
    assert.equal(valueOf(settings, 'overvoltage'), 90);
    // The same again, in other words
    answer = () => assert.fail('asked twice');
    await enter('overvoltage', '90');
    answer = () => true;
    // Still more than what was read, also when it's less than the last one
    await enter('overvoltage', '88');
    assert.equal(questions.length, 3);
    assert.equal(questions[2].details, '86.0 V → 88.0 V');
    // Going back is never dangerous.
    answer = () => assert.fail('asked for going back');
    await enter('overvoltage', '86');
    assert.deepEqual(settings.changes(), []);
    await enter('overvoltage', '80');
    assert.equal(valueOf(settings, 'overvoltage'), 80);
});

test('a CAN ID is only changed after a yes', async () => {
    answer = () => false;
    await enter('portPd0Program', '126');
    assert.equal(valueOf(settings, 'portPd0Program'), 0);
    assert.match(questions[0].question, /CAN ID/);
    assert.equal(questions[0].details, '1: Not used → 127: CAN ID B');
    answer = () => true;
    await enter('portPd0Program', '126');
    assert.equal(valueOf(settings, 'portPd0Program'), 126);
});

const withValue = (field: FieldName, value: number) => [
    ...writeField(EXAMPLE, fields[field], value),
];
const isConfirmed = (field: FieldName) => {
    const { current, original } = viewed();

    return edits.isConfirmed(original, current, field);
};

test('options chosen before the function of a port ask nothing more', async () => {
    await enter('portPd1Fud', '2');
    await enter('portPd1La', '1');
    await enter('portPd1Sw', '0');
    answer = () => false;
    await enter('portPd1Program', '8');
    // A no doesn't count, also when the function gets there without a question.
    settings.setText('portPd1Program', '8');

    for (const part of ['Fud', 'La', 'Program', 'Sw'] as const) {
        assert.equal(isConfirmed(`portPd1${part}`), false, part);
    }

    settings.revert('portPd1Program');
    // The name of this port starts the same, and nobody is asked about it.
    settings.setText('portPd15La', '0');
    settings.setText('portPd15Program', '8');
    answer = () => true;
    await enter('portPd1Program', '8');
    assert.equal(questions.length, 2);

    for (const part of ['Fud', 'La', 'Program', 'Sw'] as const) {
        assert.equal(isConfirmed(`portPd1${part}`), true, part);
    }

    assert.equal(isConfirmed('portPd15La'), false);
    // Another function has other dangers.
    settings.setText('portPd1Program', '15');
    assert.equal(isConfirmed('portPd1La'), false);
});

test('an option that changes after the function needs its own yes', async () => {
    answer = () => true;
    await enter('portPd1Program', '8');
    settings.setText('portPd1Sw', '0');
    assert.equal(isConfirmed('portPd1Sw'), false);
    await enter('portPd1Sw', '1');
    await enter('portPd1Sw', '0');
    assert.equal(isConfirmed('portPd1Sw'), true);
});

test('an output is its own danger of a port', async () => {
    settings.setText('portPd1Io', '1');
    answer = () => true;
    await enter('portPd1Program', '8');
    // Nobody was asked about the output.
    assert.equal(isConfirmed('portPd1Io'), false);
    await enter('portPd1Io', '0');
    await enter('portPd1Io', '1');
    assert.equal(isConfirmed('portPd1Io'), true);
    // Going back to the old function asks nothing, and nothing is forgotten.
    settings.revert('portPd1Program');
    assert.equal(isConfirmed('portPd1Io'), true);
});

test('trying another function forgets no yes', async () => {
    load(withValue('portPd1Program', 15));
    answer = () => true;
    await enter('portPd1La', '1');
    await enter('portPd1Io', '1');
    await enter('portPd1Program', '8');
    assert.equal(isConfirmed('portPd1Io'), true);
    settings.revert('portPd1Program');
    assert.equal(isConfirmed('portPd1La'), true);
    assert.equal(isConfirmed('portPd1Io'), true);
});

test('a yes to a new function is none for a port that had it before', async () => {
    await enter('portPd1La', '1');
    answer = () => true;
    await enter('portPd1Program', '11');
    assert.equal(isConfirmed('portPd1La'), true);
    settings.revert();
    // Another controller, which has the side stand already
    load(withValue('portPd1Program', 11));
    settings.setText('portPd1La', '1');
    assert.equal(isConfirmed('portPd1La'), false);
});

test('a yes only counts for the same setting and the same old value', async () => {
    // The same function as the other port
    load(withValue('portPd1Program', 0));
    answer = () => true;
    await enter('portPd1La', '1');
    await enter('portPd1Program', '8');
    settings.setText('portPd0La', '1');
    settings.setText('portPd0Program', '8');
    assert.equal(isConfirmed('portPd1Program'), true);
    assert.equal(isConfirmed('portPd0La'), false);
    assert.equal(isConfirmed('portPd0Program'), false);
    settings.revert();
    load();
    await enter('overvoltage', '90');
    assert.equal(isConfirmed('overvoltage'), true);
    settings.revert();
    load(withValue('overvoltage', 80));
    settings.setText('overvoltage', '90');
    assert.equal(isConfirmed('overvoltage'), false);
});

test('a port that loses a brake and becomes a CAN ID says both', async () => {
    answer = () => false;
    await enter('portPb9Program', '126');
    assert.match(questions[0].question, /brake[^]*\n\n[^]*CAN ID/);
});

test('leaving the field while it is asked does not ask twice', async () => {
    let finish = (_yes: boolean) => {};
    confirm.ask = (question: Question) => {
        questions.push(question);

        return new Promise((resolve) => (finish = resolve));
    };
    const first = enter('overvoltage', '90');
    await edits.commit('overvoltage');
    assert.equal(questions.length, 1);
    assert.equal(valueOf(settings, 'overvoltage'), 86);
    finish(true);
    await first;
    assert.equal(valueOf(settings, 'overvoltage'), 90);
});

test('a yes is not for the settings of another controller', async () => {
    const other = [...EXAMPLE];
    other[47] = 4;
    answer = (_question, isNeeded) => {
        assert.equal(isNeeded(), true);
        load(other);
        assert.equal(isNeeded(), false);

        return true;
    };
    await enter('overvoltage', '90');
    assert.equal(valueOf(settings, 'overvoltage'), 86);
    assert.deepEqual(settings.changes(), []);
    // And the user is told.
    assert.deepEqual(settings.snapshot().editsNews, {
        fields: ['overvoltage'],
        id: 'discarded',
    });
});

test('typing goes on when the connection drops and comes back', () => {
    edits.enter('softUndervoltage', '5');
    settings.expire();
    assert.equal(viewed().entries.softUndervoltage, '5');
    settings.dropController();
    assert.equal(settings.snapshot().view, 'last');
    assert.equal(viewed().entries.softUndervoltage, '5');
    edits.enter('softUndervoltage', '58');
    load();
    assert.equal(settings.snapshot().view, 'controller');
    assert.equal(viewed().entries.softUndervoltage, '58');
    // The new connection could be another controller, so that is reported.
    load(EXAMPLE, null, false);
    assert.equal(viewed().kept, true);
    settings.revert('softUndervoltage');
    assert.equal(viewed().kept, false);
});

test('a file that replaces unfinished text says so', () => {
    load(EXAMPLE, 'a.ini');
    edits.enter('softUndervoltage', 'x');
    load(EXAMPLE, 'b.ini');
    assert.deepEqual(settings.snapshot().editsNews, {
        fields: ['softUndervoltage'],
        id: 'fileDiscarded',
    });
    assert.deepEqual(viewed().entries, {});
});

test('a file can be edited without a controller', async () => {
    const service = new SettingsService();
    await service.openFile({
        name: 'x.ini',
        size: 400,
        text: async () => toIni(EXAMPLE),
    });
    service.setText('polePairs', '20');
    const lines = service.toIni().split('\r\n');
    assert.equal(lines[47], '20');
    // Nothing else is different.
    lines[47] = `${EXAMPLE[47]}`;
    assert.deepEqual(lines.slice(0, -1).map(Number), EXAMPLE);
});

test('discarding everything asks first', async () => {
    assert.equal(await edits.discardAll(), false, 'there is nothing');
    assert.equal(questions.length, 0);
    await enter('polePairs', '17');
    await enter('rateOfRise', 'x');
    answer = () => false;
    assert.equal(await edits.discardAll(), false);
    assert.equal(questions[0].title, '2 changes');
    assert.equal(editedFields(viewed()).length, 2);
    answer = () => true;
    assert.equal(await edits.discardAll(), true);
    assert.equal(hasEdits(settings.snapshot()), false);
    assert.equal(valueOf(settings, 'polePairs'), 16);
});

test('changes that are not shown are known', async () => {
    await enter('polePairs', '17');
    assert.equal(hiddenEdits(settings.snapshot()), null);
    load(EXAMPLE, 'a.ini');
    assert.equal(hiddenEdits(settings.snapshot()), 'controller');
    assert.equal(hasEdits(settings.snapshot()), true);
    await enter('polePairs', '18');
    settings.showVehicle();
    assert.equal(hiddenEdits(settings.snapshot()), 'file');
    settings.revert();
    assert.equal(hasEdits(settings.snapshot()), true, 'only in the file');
});

test('questions wait for each other, and old ones are dropped', async () => {
    const service = new ConfirmService() as any;
    const shown: string[] = [];
    const answers: ((yes: boolean) => void)[] = [];
    service._show = (question: Question) => {
        shown.push(question.title);

        return new Promise((resolve) => answers.push(resolve));
    };
    const ask = (title: string, isNeeded?: () => boolean) =>
        service.ask({ action: '', question: '', title }, isNeeded);
    let needed = true;
    const results = Promise.all([ask('a'), ask('b', () => needed), ask('c')]);
    assert.deepEqual(shown, [], 'the focus has to move first');
    await until('the first question', () => shown.length > 0);
    assert.deepEqual(shown, ['a']);
    needed = false;
    answers[0](true);
    await until('the next question', () => shown.length > 1);
    assert.deepEqual(shown, ['a', 'c']);
    answers[1](true);
    assert.deepEqual(await results, [true, false, true]);
});
