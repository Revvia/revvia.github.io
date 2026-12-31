import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

// The app only links to these, so all warnings about wiring are in them.
const root = join(import.meta.dirname, '..');
const read = (name: string) => readFileSync(join(root, name), 'utf8');

test('every page of docs/ that the app links to exists', () => {
    const pages = readdirSync(join(root, 'src'))
        .filter((x) => x.endsWith('.ts'))
        .flatMap((x) => [
            ...read(`src/${x}`).matchAll(/<docs-link page="(.*?)"/g),
        ])
        .map((x) => x[1]);
    assert.deepEqual([...new Set(pages)].sort(), [
        'capturing',
        'connecting',
        'firmware',
    ]);
    pages.forEach((x) => assert.match(read(`docs/${x}.md`), /^# /));
});

test('links and pictures between the pages exist', () => {
    for (const page of [
        'capturing',
        'connecting',
        'firmware',
        'read-only-settings',
        'writing',
    ]) {
        for (const [, file] of read(`docs/${page}.md`).matchAll(
            /\]\((?!https:)([^)#]+)/g
        )) {
            assert.ok(read(`docs/${file}`), file);
        }
    }
});

test('the warnings about wires are there, before anything is connected', () => {
    const text = read('docs/connecting.md');
    const safety = text.indexOf('## Safety');
    assert.ok(safety > 0 && safety < text.indexOf('## Bluetooth'));
    assert.match(text, /dangerous voltage, also when it is off/);
    assert.match(text, /48 to 96 V, and more with a full battery/);
    assert.match(text, /connect only CAN H and CAN L/);
    assert.match(text, /Turn the vehicle off before you plug in/);
    assert.match(read('docs/capturing.md'), /\(connecting\.md#safety\)/);
});

test('the page about read-only settings says what can go wrong', () => {
    const text = read('docs/read-only-settings.md');
    assert.match(text, /can make the controller unusable/);
    assert.match(text, /The higher limits stay/);
    assert.match(text, /links to no firmware files/);
    assert.doesNotMatch(text, /metacyclopedia/i);
});
