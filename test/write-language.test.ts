import assert from 'node:assert/strict';
import { after, afterEach, beforeEach, test } from 'node:test';
import { beginTest, endTest, start, verdictOf } from './write-tab';
import { di } from 'fudgel';
import { I18nService } from '../src/i18n/i18n.service';

// Another language makes everything on the screen again, see show-app.ts. The user
// can do that at any time, also while something is written. The list of languages
// isn't on the page for writing, and leaving its page gives up a choice that is
// still loading. So nobody loses a box that was just ticked. Everything else is in
// services, which stay.

const i18n = di(I18nService);
const { language } = i18n;
beforeEach(beginTest);
afterEach(async () => {
    await i18n.choose('en-US');
    endTest();
});
after(() => assert.equal(language, 'en-US'));

// What is sent and stored, without what is different each time
const writes = async (during: (x: string) => void) => {
    const { asked, device, isSame, plan, settings, turnsOff, write } =
        await start();
    device.before = (_count, command) => during(command);
    // The decimal sign of the language must not matter either.
    settings.setText('overvoltage', '85.5');
    settings.setText('polePairs', '17');
    await write.write(plan());
    const sent = verdictOf(write);
    await turnsOff();
    const question = asked(false)!.id === write.snapshot().record!.id;
    during('question');
    assert.equal(asked(false)!.id === write.snapshot().record!.id, question);
    await isSame();
    const { backups, record } = write.snapshot();
    const { base, now, wanted } = record!;

    return {
        base,
        before: backups[0].before,
        fields: record!.write.fields,
        now: now!.slice(0, 112),
        pages: device.received.filter((x) => x[3] === 0x50).map((x) => [...x]),
        question,
        verdicts: [sent, verdictOf(write)],
        wanted,
    };
};

test('another language in the middle of a write changes nothing', async () => {
    const usual = await writes(() => {});
    assert.deepEqual(usual.verdicts, ['stored', 'kept']);
    endTest();
    beginTest();
    let changes = 0;
    const subscription = i18n.changed().subscribe(() => (changes += 1));
    const seen = new Set<string>();
    const other = await writes((command) => {
        seen.add(command.startsWith('P') ? 'page' : command);
        void i18n.choose(i18n.language === 'tr' ? 'en-US' : 'tr');
    });
    subscription.unsubscribe();
    // While reading, sending, comparing and asking
    ['LDGET', 'page', 'question'].forEach((x) => assert.ok(seen.has(x), x));
    assert.ok(changes > 3, `${changes}`);
    assert.deepEqual(other, usual);
});
