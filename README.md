# Delta Executor - Astro rebuild

## Local development
```
npm install
npm run dev
```
Opens at http://localhost:4321

## Build for production
```
npm run build
```
Output goes to `dist/`, ready to deploy as-is.

## Deploy to Cloudflare Pages
- Build command: `npm run build`
- Build output directory: `dist`
- Deploy with `npx wrangler pages deploy dist`, or connect this repo to Cloudflare Pages for automatic builds on push.

## Design system
All colors, fonts, and the base radius token live in `src/styles/global.css`
under the `@theme` block. Change a value there once and it updates everywhere,
nothing is hardcoded per-page like the old site's CSS files were.

## Site domain
The production domain is set once in `astro.config.mjs` (the `siteUrl` constant
near the top). Every canonical tag, Open Graph tag, schema URL, sitemap entry,
robots.txt, and the visible "official domain" text across the whole site pulls
from that single value via `src/lib/site.ts`.

To change the domain, edit that one line in `astro.config.mjs` and rebuild.
Nothing else in the codebase needs touching.

## Live version data
Version numbers, file sizes, changelogs, and direct download links are fetched
at build time from `src/data/versions.ts`, which pulls from a JSON file hosted
in a separate GitHub repo (kept up to date by a GitHub Action that runs when a
new release is published there). If that fetch fails during a build, a small
hardcoded fallback in the same file is used instead so the site doesn't ship
empty.

## No key system
Downloads are direct, no key, account, or payment step. Each platform page links
straight to the real file when a `downloadUrl` is published for that version;
older versions without one show as "Unavailable" rather than a dead link.

## What's built
- Homepage, About, Contact, Terms, Privacy, Disclaimer
- Download hub + Android, iOS, and Windows (emulator guide) pages
- Shared Header / Footer (real static HTML, no client-side fetch dependency)
- Reusable components: StatusBar, LogEntry, FaqItem, VersionHistory
- SVG icons via `astro-icon` (Lucide + Simple Icons), bundled at build time, no CDN

## Not built
A blog/release-notes section existed earlier in this project and was removed by request.

