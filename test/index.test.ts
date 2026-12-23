import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

// A component that is never imported is silently missing from the page.
test('every top-level component is exported', () => {
    const src = new URL('../src/', import.meta.url);
    const index = readFileSync(new URL('index.ts', src), 'utf8');
    const missing = readdirSync(src)
        .filter((file) => file.endsWith('.component.ts'))
        .filter((file) => !index.includes(`'./${file.slice(0, -3)}'`));
    assert.deepEqual(missing, []);
});
