// Single source of truth for the site's own domain.
// Pulls from Astro's built-in `site` config (set once in astro.config.mjs),
// so nothing else in the codebase hardcodes the domain string directly.
//
// This means: change astro.config.mjs's `site` value, rebuild, and every
// canonical URL, schema URL, sitemap entry, and "official domain" mention
// across the whole site updates automatically, no other file to touch.

import type { AstroGlobal } from 'astro';

export function getSiteUrl(Astro: AstroGlobal): string {
  return Astro.site?.toString().replace(/\/$/, '') ?? '';
}

export function getSiteHost(Astro: AstroGlobal): string {
  const url = getSiteUrl(Astro);
  if (!url) return '';
  try {
    return new URL(url).host;
  } catch {
    return '';
  }
}

interface BreadcrumbItem {
  name: string;
  path: string; // e.g. "/" or "/download/android"
}

// Builds a valid BreadcrumbList schema block from a simple ordered list,
// used identically across every page so there's one place to get the
// shape right rather than hand-writing the same JSON-LD nine times.
export function getBreadcrumbSchema(Astro: AstroGlobal, items: BreadcrumbItem[]) {
  const siteUrl = getSiteUrl(Astro);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}
