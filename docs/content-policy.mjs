import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Scripts in the page itself. The type of data, such as JSON, doesn't run.
const SCRIPT = /<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g;

const policy = (html) => {
    const hashes = [...html.matchAll(SCRIPT)]
        .filter(([, attributes]) => !/type="[^"]*json/.test(attributes))
        .map(([, , code]) => createHash('sha256').update(code).digest('base64'))
        .map((hash) => `'sha256-${hash}'`);

    return [
        "default-src 'none'",
        // The search is WebAssembly.
        `script-src ${["'self'", "'wasm-unsafe-eval'", ...new Set(hashes)].join(' ')}`,
        // Starlight has styles on single elements.
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "worker-src 'self'",
        "base-uri 'none'",
        "form-action 'none'",
        "object-src 'none'",
    ].join('; ');
};

// Only files of this site run, and only the scripts that the build made. Astro has a
// setting for that, but it also blocks styles that Starlight needs.
export const contentPolicy = () => ({
    name: 'content-policy',
    hooks: {
        'astro:build:done': async ({ dir }) => {
            const folder = fileURLToPath(dir);
            const files = await readdir(folder, { recursive: true });

            for (const file of files.filter((x) => x.endsWith('.html'))) {
                const path = join(folder, file);
                const html = await readFile(path, 'utf8');
                const charset = /<meta charset="utf-8"\s*\/?>/i;

                // The page that only forwards to another address has none.
                const at = charset.test(html) ? charset : /<!doctype html>/i;

                if (!at.test(html)) {
                    throw new Error(`No place for the policy in ${file}`);
                }

                await writeFile(
                    path,
                    html.replace(
                        at,
                        (found) =>
                            `${found}<meta http-equiv="Content-Security-Policy" content="${policy(html)}">`
                    )
                );
            }
        },
    },
});
