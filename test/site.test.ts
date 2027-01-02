import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { execFile } from 'node:child_process';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';

// Looks at what a build makes, because plugins can add scripts to the pages.
const root = join(import.meta.dirname, '..');
let folder = '';
let pages: { html: string; name: string }[] = [];

before(async () => {
    folder = await mkdtemp(join(tmpdir(), 'revvia-site-'));
    await promisify(execFile)(
        process.execPath,
        [
            join(root, 'node_modules/vite/bin/vite.js'),
            'build',
            // Another build may be running. They have different folders.
            '--bypass-lock',
            '--outDir',
            folder,
        ],
        { cwd: root }
    );
    const names = (await readdir(folder)).filter((x) => x.endsWith('.html'));
    pages = await Promise.all(
        names.map(async (name) => ({
            html: await readFile(join(folder, name), 'utf8'),
            name,
        }))
    );
});

after(() => rm(folder, { force: true, recursive: true }));

test('every page has a policy before anything that it is about', () => {
    assert.deepEqual(pages.map((x) => x.name).sort(), [
        '404.html',
        'index.html',
    ]);

    for (const { html, name } of pages) {
        assert.match(
            html,
            /<head>\s*<meta charset=[^>]*>\s*<meta http-equiv="Content-Security-Policy" content="[^"]+">/,
            name
        );
        assert.equal(html.match(/Content-Security-Policy/g)!.length, 1, name);
    }
});

test('each language is a file of its own that is kept for offline use', async () => {
    const files = await readdir(join(folder, 'assets'));
    const read = (name: string) => readFile(join(folder, name), 'utf8');
    const worker = await read('sw.js');
    const main = files.find((x) => /^index-.*\.js$/.test(x))!;
    const start = await read(`assets/${main}`);
    assert.ok(!start.includes('Gösterge Paneli'), 'not loaded in English');
    const turkish = files.find((x) => /^tr-.*\.js$/.test(x))!;
    assert.match(await read(`assets/${turkish}`), /Gösterge Paneli/);
    assert.ok(worker.includes(`assets/${turkish}`));

    for (const name of files.filter((x) => x.endsWith('.js'))) {
        const code = await read(`assets/${name}`);
        assert.ok(!code.includes('ar-XB'), `${name} has the pseudo language`);
    }
});

test('the installer of firmware is only loaded when it is used', async () => {
    const files = await readdir(join(folder, 'assets'));
    const worker = await readFile(join(folder, 'sw.js'), 'utf8');
    const parts = [];

    for (const name of files.filter((x) => x.endsWith('.js'))) {
        const code = await readFile(join(folder, 'assets', name), 'utf8');

        // The library, its chips and the programs for them
        if (/IMAGE_CHIP_ID|text_start/.test(code)) {
            parts.push(name);
        }
    }

    assert.ok(parts.length > 2, `${parts}`);
    assert.deepEqual(
        parts.filter((x) => worker.includes(x)),
        []
    );
    assert.ok(!worker.includes('firmware/'));
});

test('the policy allows no scripts except the files of this site', () => {
    for (const { html, name } of pages) {
        const policy = /Policy" content="([^"]+)"/.exec(html)![1];
        const directives = new Map(
            policy.split(';').map((x) => {
                const [directive, ...sources] = x.trim().split(/\s+/);

                return [directive, sources.join(' ')];
            })
        );
        assert.equal(directives.get('default-src'), "'none'", name);
        assert.equal(directives.get('script-src'), "'self'", name);
        assert.equal(directives.get('connect-src'), "'self'", name);
        assert.equal(directives.get('object-src'), "'none'", name);
        assert.equal(directives.get('base-uri'), "'none'", name);
        assert.equal(directives.get('form-action'), "'none'", name);
        // Only styles may be inline.
        assert.equal(
            [...directives].filter(([, x]) => x.includes('unsafe')).join(),
            "style-src,'self' 'unsafe-inline'",
            name
        );
        assert.doesNotMatch(policy, /https?:|\*|data:|blob:/, name);
    }
});

test('no page has a script that the policy would block', () => {
    for (const { html, name } of pages) {
        const scripts = [
            ...html.matchAll(/<script([^>]*)>([^]*?)<\/script>/gi),
        ];
        assert.ok(scripts.length, name);

        for (const [, attributes, contents] of scripts) {
            assert.equal(contents.trim(), '', `inline script in ${name}`);
            assert.match(attributes, /\ssrc="\/[^/"][^"]*"/, name);
        }

        // Handlers in attributes, and anything that loads from other sites
        assert.doesNotMatch(html, /<[^>]+\son\w+=/i, name);
        assert.doesNotMatch(html, /<link[^>]+href="(https?:)?\/\//i, name);
    }
});

test('nothing counts visitors', async () => {
    const names = await readdir(folder, { recursive: true });

    for (const name of names.filter((x) => /\.(html|js)$/.test(x))) {
        assert.doesNotMatch(
            await readFile(join(folder, name), 'utf8'),
            /googletagmanager|google-analytics|gtag\(/,
            name
        );
    }
});

test('a chosen color scheme is on the element that has the colors', () => {
    // The build replaces light-dark() with variables. They only follow the
    // color scheme of the element where the colors are defined.
    const { html } = pages.find((x) => x.name === 'index.html')!;
    assert.match(html, /:root\.dark\{[^}]*color-scheme:dark/);
    assert.match(html, /:root\.light\{[^}]*color-scheme:light/);
    assert.doesNotMatch(html, /body\.(dark|light)/);
});

test('the app does not answer for the other sites at the same address', async () => {
    const worker = await readFile(join(folder, 'sw.js'), 'utf8');
    // The list has one pattern.
    const pattern = worker.match(/denylist:\[\/(.+?)\/\]/)?.[1];
    assert.ok(pattern, 'a pattern for addresses');
    const others = new RegExp(pattern);

    for (const path of [
        '/docs',
        '/docs/',
        '/docs/en/',
        '/docs?a',
        '/can-bridge',
        '/can-bridge/',
    ]) {
        assert.match(path, others);
    }

    for (const path of ['/', '/connect', '/docsis', '/capture/docs/']) {
        assert.doesNotMatch(path, others);
    }
});
