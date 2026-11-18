// Checks a finished build (.vercel/output, written by `bun run build`) against the story files, then lists what Ryan
// still has to fill in. Run after the build: `bun scripts/check-build.ts`.
// Exit 0: the build is complete (unfilled settings are listed but do not fail it). Exit 1: something is missing or wrong.
import { existsSync, readdirSync, readFileSync } from "fs";
import { join } from "path";
import { collectStories, frontDoorLinks, parseStory } from "../src/lib/content/parse";
import { NEWSLETTER, SUPPORT } from "../src/lib/site";

const root = join(import.meta.dir, "..");
const out = join(root, ".vercel/output");
const staticDir = join(out, "static");
const storiesDir = join(root, "src/content/stories");

const failures: string[] = [];
const fail = (msg: string) => failures.push(msg);

if (!existsSync(join(out, "config.json"))) {
  console.error(`no build at ${out}; run \`bun run build\` first`);
  process.exit(1);
}

const config: unknown = JSON.parse(readFileSync(join(out, "config.json"), "utf8"));
if (typeof config !== "object" || config === null || !Array.isArray((config as { routes?: unknown }).routes)) {
  console.error(".vercel/output/config.json has no routes array; the adapter output changed shape");
  process.exit(1);
}
type Route = { src?: string; status?: number; headers?: Record<string, string> };
const routes = (config as { routes: Route[] }).routes;

/** The 308 the build wrote for a path, if any. */
function redirectFor(path: string): string | undefined {
  const r = routes.find((x) => x.status === 308 && x.src === `${path}/?`);
  return r?.headers?.Location;
}

const drafts = process.env.VITE_SILO_DRAFTS === "1";
const all = collectStories(
  readdirSync(storiesDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parseStory(`src/content/stories/${f}`, readFileSync(join(storiesDir, f), "utf8"))),
);
const published = all.filter((s) => drafts || !s.draft);

// Site pages.
for (const page of ["index.html", "about.html", "support.html", "newsletter.html", "sitemap.xml", "robots.txt", "favicon.svg"]) {
  if (!existsSync(join(staticDir, page))) fail(`missing page: ${page}`);
}
if (redirectFor("/archive") !== "/") fail("the old /archive address does not redirect to /");

// No stray files from a crawled #fragment.
for (const f of readdirSync(staticDir)) if (f.includes("#")) fail(`stray file from a #fragment: static/${f}`);

const sitemap = existsSync(join(staticDir, "sitemap.xml")) ? readFileSync(join(staticDir, "sitemap.xml"), "utf8") : "";
const home = existsSync(join(staticDir, "index.html")) ? readFileSync(join(staticDir, "index.html"), "utf8") : "";

for (const s of all) {
  const page = join(staticDir, `${s.slug}.html`);
  if (published.includes(s)) {
    if (!existsSync(page)) {
      fail(`${s.file}: no page built at /${s.slug}`);
      continue;
    }
    const html = readFileSync(page, "utf8");
    if (!html.includes('id="sources"')) fail(`${s.file}: the page has no Sources section`);
    if (!home.includes(`href="/${s.slug}"`)) fail(`${s.file}: the home page does not link the story`);
    if (!s.draft && !sitemap.includes(`/${s.slug}</loc>`)) fail(`${s.file}: missing from sitemap.xml`);
    for (const p of s.oldPaths) {
      const to = redirectFor(p);
      if (to !== `/${s.slug}`) fail(`${s.file}: old address ${p} redirects to ${to ?? "nothing"}, not /${s.slug}`);
    }
  } else if (existsSync(page)) {
    fail(`${s.file}: is a draft but was built into the site at /${s.slug}`);
  }
  for (const img of [s.still, ...[...s.body.matchAll(/!\[[^\]]*\]\((\/[^)\s]+)\)/g)].map((m) => m[1])]) {
    if (img && !existsSync(join(root, "static", img))) fail(`${s.file}: image ${img} is not in static/`);
  }
}

// What Ryan still fills in. Listed, never invented.
const settings: [string, string][] = [
  ["SUPPORT.giveOnceUrl", SUPPORT.giveOnceUrl],
  ["SUPPORT.monthlyUrl", SUPPORT.monthlyUrl],
  ["NEWSLETTER.buttondownUsername", NEWSLETTER.buttondownUsername],
];
const toFill = settings.filter(([, v]) => v.trim() === "");

console.log(`stories: ${published.length} built, ${all.length - published.length} drafts left out${drafts ? " (review build, drafts shown)" : ""}`);
if (toFill.length) console.log(`to fill in src/lib/site.ts: ${toFill.map(([k]) => k).join(", ")}`);
const fronts = frontDoorLinks(published);
if (fronts.length) {
  console.log(`front-page links carried over from the old site (replace with the exact record):`);
  for (const f of fronts) console.log(`  ${f}`);
}

if (failures.length) {
  console.error(`\n${failures.length} problem(s):`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
console.log("build ok");
