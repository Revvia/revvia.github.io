import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { sidebar } from '../sidebar.mjs';
import { firmwares, tables } from '../src/data/firmwares.ts';

// Looks at what was built last, see docs/README.md.
const content = join(import.meta.dirname, '../src/content/docs/en');
const dist = join(import.meta.dirname, '../../dist/docs');
const files = (folder: string, end: string) =>
    readdirSync(folder, { encoding: 'utf8', recursive: true }).filter((x) =>
        x.endsWith(end)
    );
const addresses = files(content, '.mdx').map((x) =>
    x.replace(/(\/?index)?\.mdx$/, '')
);

test('the menu has every page once', () => {
    const inMenu = sidebar.flatMap((x) => x.items);
    assert.deepEqual(
        inMenu.map((x) => (x === 'index' ? '' : x)).sort(),
        addresses.sort()
    );
});

test('every page was built, with a policy that allows only this site', () => {
    for (const address of addresses) {
        const html = readFileSync(
            join(dist, 'en', address, 'index.html'),
            'utf8'
        );
        const policy = html.match(
            /http-equiv="content-security-policy" content="(.*?)"/i
        )?.[1];
        assert.ok(policy, address);
        assert.match(policy, /default-src 'none'/);

        for (const [, script] of html.matchAll(
            /<script(?![^>]* src=)[^>]*>([\s\S]*?)<\/script>/g
        )) {
            const hash = createHash('sha256').update(script).digest('base64');
            assert.ok(policy.includes(`'sha256-${hash}'`), address);
        }

        assert.doesNotMatch(policy, /https?:|script-src[^;]*'unsafe-/);
        assert.doesNotMatch(html, /<script[^>]* src="(https?:)?\/\//);
    }
});

// The build checks only what is written in the pages, not what components make,
// such as the marks.
test('every link within the docs leads to a page and an anchor', () => {
    const pages = new Map(
        addresses.map((x) => [
            x ? `/docs/en/${x}/` : '/docs/en/',
            readFileSync(join(dist, 'en', x, 'index.html'), 'utf8'),
        ])
    );
    const wrong = [...pages].flatMap(([address, html]) =>
        [...html.matchAll(/<a\b[^>]*? href="((?:\/docs\/|#)[^"]*)"/g)]
            .map(([, link]) => link)
            .filter((link) => {
                const [page, anchor] = link.split('#');
                const target = pages.get(page || address);

                return (
                    !target || (anchor && !target.includes(` id="${anchor}"`))
                );
            })
            .map((link) => `${address}: ${link}`)
    );
    assert.deepEqual(wrong, []);
});

// Metacyclopedia and its old addresses lead to these, and other programs link to
// the commands. Don't remove a line: add an empty <span id="..."> to the page instead.
test('the anchors that other sites link to are still there', () => {
    const addresses = readFileSync(
        join(import.meta.dirname, 'linked-anchors.txt'),
        'utf8'
    )
        .trim()
        .split('\n');
    assert.ok(addresses.length > 100);

    for (const address of addresses) {
        const [page, anchor] = address.split('#');
        const html = readFileSync(
            join(dist, page.replace('/docs/', ''), 'index.html'),
            'utf8'
        );
        assert.ok(html.includes(` id="${anchor}"`), address);
    }
});

test('the fault table has the right bytes for each bit', () => {
    const rows = [
        ...readFileSync(join(content, 'faults/index.mdx'), 'utf8').matchAll(
            /<span id="bit-(\d+)"><\/span>(\d+) \| `(.*?)`/g
        ),
    ];
    assert.ok(rows.length > 25);

    for (const [, anchor, bit, bytes] of rows) {
        assert.equal(anchor, bit);
        assert.equal(
            parseInt(bytes.replaceAll(' ', ''), 16),
            2 ** Number(bit),
            `bit ${bit}`
        );
    }
});

test('the firmware table has a value, or null, for everything', () => {
    const features = Object.values(tables).flatMap((x) => Object.keys(x));
    firmwares.forEach((x) =>
        assert.deepEqual(
            Object.keys(x.features).sort(),
            [...features].sort(),
            x.id
        )
    );
});

test('the address without a language leads to English', () => {
    const html = readFileSync(join(dist, 'index.html'), 'utf8');
    assert.match(html, /url=\/docs\/en\/"/);
});

test('the search was built', () => {
    assert.ok(existsSync(join(dist, 'pagefind/pagefind.js')));
});

test('no page has something private or a file of somebody else', () => {
    for (const address of addresses) {
        const html = readFileSync(
            join(dist, 'en', address, 'index.html'),
            'utf8'
        );
        assert.doesNotMatch(html, /\/home\/|AT\+PIN\d/, address);
        assert.doesNotMatch(
            html,
            /href="[^"]*\.(bin|hex|ini|exe|zip|rar|7z)["?#]/i,
            address
        );
    }
});
