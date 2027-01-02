import { defineConfig, Plugin } from 'vite';
import { checkFirmware, FIRMWARE } from './src/adapter/firmware';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import simpleHtmlPlugin from 'vite-plugin-simple-html';
import { VitePWA } from 'vite-plugin-pwa';

// Nothing comes from or goes to other sites, and only files of this site run.
const CONTENT_SECURITY_POLICY = [
    "default-src 'none'",
    "script-src 'self'",
    // Fudgel adds the styles of components to the page when they are used.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self'",
    "font-src 'self'",
    "manifest-src 'self'",
    "worker-src 'self'",
    "connect-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
    "object-src 'none'",
].join('; ');

// Not for the development server, which needs inline scripts to update the page.
const contentSecurityPolicy = (): Plugin => ({
    apply: 'build',
    name: 'content-security-policy',
    transformIndexHtml: {
        handler: (html) => {
            const charset = /<meta charset=[^>]*>/i;

            if (!charset.test(html)) {
                throw new Error('No charset, so no place for the policy');
            }

            return html.replace(
                charset,
                (found) =>
                    `${found}<meta http-equiv="Content-Security-Policy" content="${CONTENT_SECURITY_POLICY}">`
            );
        },
        order: 'post',
    },
});

// Without this file, or with another one, the page for installing it can't work.
const firmwareCheck = (): Plugin => ({
    apply: 'build',
    name: 'firmware-check',
    async buildStart() {
        const file = resolve(
            import.meta.dirname,
            `site/public${FIRMWARE.path}`
        );
        await checkFirmware(new Uint8Array(await readFile(file)));
    },
});

const commit = () =>
    execFileSync('git', ['rev-parse', 'HEAD'], {
        cwd: import.meta.dirname,
        encoding: 'utf8',
    }).trim();

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
    build: {
        emptyOutDir: true,
        outDir: '../dist',
        rollupOptions: {
            input: {
                index: resolve(import.meta.dirname, 'site/index.html'),
                404: resolve(import.meta.dirname, 'site/404.html'),
            },
        },
        minify: 'esbuild',
    },
    esbuild: {
        mangleProps: /^_/,
    },
    clearScreen: false,
    define: {
        __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
        __NODE_VERSION__: JSON.stringify(process.version),
        __HOST_PLATFORM__: JSON.stringify(process.platform),
        __HOST_ARCH__: JSON.stringify(process.arch),
        __REVVIA_VERSION__: JSON.stringify(commit()),
    },
    plugins: [
        simpleHtmlPlugin({
            minify: true,
        }),
        contentSecurityPolicy(),
        firmwareCheck(),
        VitePWA({
            manifest: {
                icons: [
                    {
                        src: 'pwa-64x64.png',
                        sizes: '64x64',
                        type: 'image/png',
                    },
                    {
                        src: 'pwa-192x192.png',
                        sizes: '192x192',
                        type: 'image/png',
                    },
                    {
                        src: 'pwa-512x512.png',
                        sizes: '512x512',
                        type: 'image/png',
                    },
                    {
                        src: 'maskable-icon-512x512.png',
                        sizes: '512x512',
                        type: 'image/png',
                        purpose: 'maskable',
                    },
                ],
                name: 'Revvia',
                theme_color: '#000000',
            },
            registerType: 'prompt',
            workbox: {
                // The documentation and the CAN Bridge's own site, which are not
                // part of this app
                navigateFallbackDenylist: [/^\/(?:can-bridge|docs)(?:[/?]|$)/],
                globPatterns: ['**/*.{js,css,html,png,svg,xml}'],
                globIgnores: [
                    // The large original of the icons, which the app doesn't use
                    '**/revvia.png',
                    // For installing the adapter's firmware, only loaded then
                    '**/esp*.js',
                    '**/rom-*.js',
                ],
            },
        }),
    ],
    root: 'site',
    server: {
        // Only this computer, unless started with "npm run start:network" or
        // "npm run start:tunnel".
        allowedHosts: mode === 'tunnel' ? ['.loca.lt'] : [],
        port: 8080,
        strictPort: true,
    },
}));
