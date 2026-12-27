import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import simpleHtmlPlugin from 'vite-plugin-simple-html';
import { vitePluginVersionMark } from 'vite-plugin-version-mark';
import { VitePWA } from 'vite-plugin-pwa';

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
        __WEBSITE__: "'https://revvia.github.io/'",
    },
    plugins: [
        vitePluginVersionMark({
            ifGitSHA: true,
            ifLog: false,
            ifGlobal: true,
            ifMeta: false,
        }),
        simpleHtmlPlugin({
            minify: true,
        }),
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
                globPatterns: ['**/*.{js,css,html,png,svg,xml}'],
                // The large original of the icons, which the app doesn't use.
                globIgnores: ['**/revvia.png'],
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
