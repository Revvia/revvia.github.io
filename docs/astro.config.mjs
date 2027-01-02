import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import linksValidator from 'starlight-links-validator';
import { contentPolicy } from './content-policy.mjs';
import { sidebar } from './sidebar.mjs';

// The same site as the app, in a folder of its own.
export default defineConfig({
    base: '/docs',
    integrations: [
        // First, because a wrong link ends the build.
        contentPolicy(),
        starlight({
            title: 'Revvia Docs',
            description:
                'What is known about Votol motor controllers: the serial and CAN protocol, settings, faults and firmware, and how each fact is known.',
            components: {
                SiteTitle: './src/components/SiteTitle.astro',
            },
            customCss: ['./src/styles/docs.css'],
            defaultLocale: 'en',
            editLink: {
                baseUrl:
                    'https://github.com/Revvia/revvia.github.io/edit/master/docs/',
            },
            favicon: '/favicon.ico',
            lastUpdated: false,
            // Every language has its own folder, also English.
            locales: { en: { label: 'English', lang: 'en' } },
            // A component makes the anchors of the sources, which this can't see.
            // test/site.test.ts checks them.
            plugins: [linksValidator({ exclude: ['/docs/en/sources/#*'] })],
            sidebar,
            social: [
                {
                    href: 'https://github.com/Revvia/revvia.github.io',
                    icon: 'github',
                    label: 'GitHub',
                },
            ],
        }),
    ],
    redirects: { '/': '/docs/en/' },
    site: 'https://revvia.github.io',
    trailingSlash: 'always',
});
