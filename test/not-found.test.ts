import assert from 'node:assert/strict';
import { test } from 'node:test';

// The page for addresses that have no file, as GitHub Pages shows it.
async function open(pathname: string, number: number) {
    const stored: string[] = [];
    let target = '';
    const old = {
        location: globalThis.location,
        sessionStorage: globalThis.sessionStorage,
    };
    const set = (values: object) =>
        Object.entries(values).forEach(([name, value]) =>
            Object.defineProperty(globalThis, name, {
                configurable: true,
                value,
                writable: true,
            })
        );
    set({
        location: {
            href: `https://revvia.github.io${pathname}`,
            pathname,
            replace: (x: string) => (target = x),
        },
        sessionStorage: {
            setItem: (_: string, value: string) => stored.push(value),
        },
    });

    try {
        // The number makes the module run again.
        await import(`../site/404.ts?${number}`);
    } finally {
        set(old);
    }

    return { stored, target };
}

test('an unknown address of the docs leads to their first page', async () => {
    assert.deepEqual(await open('/docs/nothing/', 1), {
        stored: [],
        target: '/docs/en/',
    });
});

test('other addresses lead to the app, which opens them', async () => {
    assert.deepEqual(await open('/docsomething', 2), {
        stored: ['https://revvia.github.io/docsomething'],
        target: '/',
    });
});
