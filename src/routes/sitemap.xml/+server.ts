import { stories } from "#lib/server/stories.ts";
import { SITE } from "#lib/site.ts";

export const prerender = true;

export function GET(): Response {
  const urls = ["/", "/about", "/support", "/newsletter", ...stories.filter((s) => !s.draft).map((s) => `/${s.slug}`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE.url}${u === "/" ? "" : u}</loc></url>`).join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
