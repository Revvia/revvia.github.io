import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { DOCS, REPAIR_PAGE } from '../src/shared/docs-link.component';

// The app only links to these, so all warnings about wiring are in them.
const root = join(import.meta.dirname, '..');
const pages = join(root, 'docs/src/content/docs/en');
const read = (name: string) => readFileSync(join(root, name), 'utf8');
const readPage = (name: string) => read(`docs/src/content/docs/en/${name}.mdx`);
const pageExists = (path: string) =>
    existsSync(join(pages, `${path.replace(/\/$/, '')}.mdx`)) ||
    existsSync(join(pages, path, 'index.mdx'));
const filesIn = (folder: string) =>
    readdirSync(join(root, folder), { encoding: 'utf8', recursive: true })
        .filter((x) => /\.(ts|md)$/.test(x))
        .map((x) => `${folder}/${x}`);

test('every page that the app shows a link to exists', () => {
    const links = filesIn('src').flatMap((x) =>
        [...read(x).matchAll(/<docs-link[^>]* page="(.*?)"/g)].map((y) => y[1])
    );
    assert.deepEqual([...new Set(links)].sort(), [
        'guides/connecting',
        'guides/firmware-upload',
        'guides/recording',
    ]);
    links.forEach((x) => assert.ok(pageExists(x), x));
    assert.ok(pageExists(REPAIR_PAGE.slice(DOCS.length)));
});

test('every page that is named in the code and in saved files exists', () => {
    const named = [...filesIn('src'), ...filesIn('test'), 'README.md'].flatMap(
        (x) =>
            [...read(x).matchAll(/\/docs\/en\/([a-z/-]*)/g)].map((y) => ({
                file: x,
                page: y[1],
            }))
    );
    assert.ok(named.length > 30);
    named.forEach(({ file, page }) =>
        assert.ok(pageExists(page), `${page} in ${file}`)
    );
});

test('old addresses of the docs on GitHub say where the text is now', () => {
    const names = readdirSync(join(root, 'docs')).filter(
        (x) => x.endsWith('.md') && x !== 'README.md'
    );
    assert.equal(names.length, 12);

    for (const name of names) {
        const [, page] = read(`docs/${name}`).match(
            /<https:\/\/revvia\.github\.io\/docs\/en\/(.*?)>/
        )!;
        assert.ok(pageExists(page), name);
    }
});

test('the warnings about wires are there, before anything is connected', () => {
    const text = readPage('guides/connecting');
    const safety = text.indexOf('## Safety');
    assert.ok(safety > 0 && safety < text.indexOf('## Bluetooth'));
    assert.match(text, /dangerous voltage, also when the vehicle is off/i);
    assert.match(text, /48 to 96 V, and more with a full battery/);
    assert.match(text, /connect only CAN H and CAN L/);
    assert.match(text, /Turn the vehicle off before you plug in/);
    assert.match(
        readPage('guides/recording'),
        /\(\/docs\/en\/guides\/connecting\/#safety\)/
    );
});

test('the page about locked settings says what can go wrong', () => {
    const text = readPage('settings/locked');
    assert.match(text, /can make (the|a) controller unusable/);
    assert.match(text, /higher limits stay/i);
});
