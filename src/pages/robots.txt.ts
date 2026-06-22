import type { APIContext } from 'astro';

export async function GET({ site }: APIContext) {
  const siteUrl = site?.toString().replace(/\/$/, '') ?? '';

  // Allow everything by default, then explicitly block the two paths with
  // no SEO value: the compiled asset bundle (fonts/CSS, nothing indexable)
  // and the 404 page itself (already noindex via meta tag; this just saves
  // crawl budget by not requesting it at all). Nothing else is blocked,
  // since every real content page should stay crawlable.
  const body = `User-agent: *
Allow: /
Disallow: /_astro/
Disallow: /404

Sitemap: ${siteUrl}/sitemap.xml
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain' },
  });
}
