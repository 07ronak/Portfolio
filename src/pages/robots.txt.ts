import type { APIRoute } from "astro";

/**
 * /robots.txt: lets all crawlers in and points them to the sitemap. Built from
 * `site` in astro.config.mjs, so the domain is set in one place.
 */
export const GET: APIRoute = ({ site }) =>
  new Response(
    `User-agent: *
Allow: /

Sitemap: ${new URL("sitemap-index.xml", site).href}
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
