# Developer portfolio template

A dependency-free, static, single-page portfolio. Personal details and all entries live in `content.mjs`; the HTML is generated at build time for search engines and works without JavaScript.

## Get started

Install Node.js 18 or newer, then run from this directory:

```sh
npm run build
npm run dev
```

Open `http://127.0.0.1:4173`. The preview server builds once on startup; restart it after editing content or styles. No package installation is needed.
English is served at `/` and Turkish at `/tr/`. The language links work without JavaScript; both pages are generated at build time.
Run `npm test` to check the generated language pages.

## Customize

- Edit content and interface labels in `content.mjs`. Translatable values use `{ en: "...", tr: "..." }`; shared values can be plain strings. Supply both translations for localized values.
- Add, remove, or reorder projects, technology categories, experience, education, and contact links in their respective arrays.
- Leave a project URL or contact URL empty to omit the link. Add full `https://` URLs when ready. Add an email address without `mailto:`.
- To add a project image, place an optimized image in the `public` folder, set `image` to its path relative to `public` (for example `projects/example.webp`), and provide descriptive `imageAlt` text in both languages. Remote HTTP(S) images are also supported.
- The standalone `public/logo.svg` is used for both the header mark and favicon. Replace or edit it independently of the content.
- Edit the variables at the top of `styles.css` to adjust the visual system. The font stack uses locally available sans-serif and monospaced fonts; it makes no external font requests.

Run `npm run build` again after changes. Deploy the contents of `dist` to any static hosting provider that serves directory index files. Netlify uses the included `netlify.toml` to build and publish the site. Verify your links and image descriptions before publishing.
