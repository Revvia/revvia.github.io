# Documentation

The site at <https://revvia.github.io/docs/en/>, made with [Starlight](https://starlight.astro.build/). It is a project of its own, so the app doesn't need its packages.

```bash
npm --prefix docs install
npm --prefix docs run start
```

The pages are in `src/content/docs/en`, one file for each address. `npm run build && npm run build:docs` in the folder above puts everything into `dist`, like the published site. In this order, because building the app empties `dist`, and stores everything there for offline use. The docs are not stored. The build fails when a link between pages or an anchor doesn't exist.

## Rules for the pages

- **Every fact says how it is known:** `<E is="firmware" fw="30, 94" />`. The kinds are in `src/data/evidence.ts`, and the page "How we know" explains them. What others found has a source from `src/data/sources.ts`.
- **Each fact is on one page,** and the others link to it.
- **Nothing that belongs to others:** no firmware, no code from it, no files of other people. Facts in our own words are fine.
- **Nothing private from recordings,** such as positions, names or numbers of a vehicle.
- Say "controller" or "vehicle". A certain vehicle is only an example, and is named. What is only about the Sondors Metacycle, and not about its messages or settings, belongs on [Metacyclopedia](https://metacyclopedia.github.io/).
- Links start with `/docs/en/` and end with `/`.
- Don't rename a page or a heading without need, because other sites, the app and saved files link to them. `redirects` in `astro.config.mjs` can forward an old address.

The app's code names pages by their address, such as `/docs/en/revvia/writing/`. Change a page together with the code that it describes.

The other Markdown files in this folder only say where their text is now. Saved recordings and rides, and older versions of the app, link to them.

## A new language

Add it to `locales` in `astro.config.mjs`, with a folder next to `en`. Pages that aren't translated show the English text.
