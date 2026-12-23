import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

// TypeScript doesn't look inside templates, so a handler that doesn't exist is
// only noticed when somebody presses the button.
describe('event handlers in templates', () => {
    const src = new URL('../src/', import.meta.url);
    const files = readdirSync(src, { recursive: true, encoding: 'utf8' });

    for (const file of files.filter((name) => name.endsWith('.component.ts'))) {
        const code = readFileSync(new URL(file, src), 'utf8');
        const names = new Set(
            [...code.matchAll(/\s@[\w.-]+="(\w+)\(/g)].map((match) => match[1])
        );

        for (const name of names) {
            it(`${file} has ${name}()`, () => {
                assert.match(
                    code,
                    new RegExp(`^\\s*(?:async )?${name}\\([^;]*\\{$`, 'm')
                );
            });
        }
    }
});
