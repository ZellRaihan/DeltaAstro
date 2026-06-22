// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';

// The production domain lives in exactly one place: this value.
// Every canonical tag, Open Graph tag, schema URL, sitemap entry, and the
// visible "official domain" text across the whole site pulls from here via
// src/lib/site.ts, so changing the domain means editing this one line and
// rebuilding, nothing else to touch.
const siteUrl = 'https://deltaxexecutor.com.co';

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  output: 'static',
  integrations: [icon()],
  vite: {
    plugins: [tailwindcss()]
  }
});