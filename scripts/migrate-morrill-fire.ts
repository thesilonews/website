// One-time migration of the only story the old Next.js site published (checked against thesilonews.com on
// 2026-11-17: the home page and archive list just this one). The text comes from the insert script that loaded it
// into the database (main:scripts/insert-morrill-neon.ts, the last version committed, d71ba04), which matches the
// live page. The body is copied as published; its closing "Sources:" list becomes the structured `sources` field.
// usage: bun scripts/migrate-morrill-fire.ts   (writes src/content/stories/morrill-fire.md)
import { $ } from "bun";
import { stringify } from "yaml";
import { join } from "path";

const script = await $`git show d71ba04:scripts/insert-morrill-neon.ts`.text();
const field = (name: string): string => {
  const m = script.match(new RegExp(`const ${name} =\\s*"([^"]*)"`));
  if (!m?.[1]) throw new Error(`could not find const ${name} in the insert script`);
  return m[1];
};
const bodyMatch = script.match(/const body = `([\s\S]*?)`;/);
if (!bodyMatch?.[1]) throw new Error("could not find the story body in the insert script");
const fullBody = bodyMatch[1];

const marker = "\n---\n\n**Sources:**\n";
const at = fullBody.lastIndexOf(marker);
if (at < 0) throw new Error("could not find the closing Sources list in the body");
const body = fullBody.slice(0, at).trimEnd();
const sourceLines = fullBody.slice(at + marker.length).trim().split("\n");

const sources = sourceLines.map((line) => {
  const m = line.match(/^- \[(.+)\]\((https?:\/\/[^)]+)\)$/);
  if (!m?.[1] || !m[2]) throw new Error(`unexpected source line: ${line}`);
  const url = new URL(m[2]);
  const frontDoor = url.pathname === "/" && !url.search;
  return { records: [{ title: m[1], url: m[2], ...(frontDoor ? { frontDoor: true } : {}) }] };
});

const front = {
  slug: "morrill-fire",
  title: field("title"),
  place: "panhandle",
  placeName: "Western Nebraska",
  date: field("publishedAt").slice(0, 10),
  summary: field("subtitle"),
  still: "/stills/morrill-fire.jpg",
  stillAlt: "Sentinel-2 shortwave infrared image of the Morrill Fire burn scar the morning of March 13, 2026, with the final fire perimeter outlined in white",
  stillCredit: "Sentinel-2 L2A, ESA Copernicus, March 13, 2026",
  oldPaths: ["/stories/morrill-fire-burned-land-ownership"],
  sources,
};

const out = join(import.meta.dir, "..", "src/content/stories/morrill-fire.md");
await Bun.write(out, `---\n${stringify(front, { lineWidth: 0 })}---\n\n${body}\n`);
console.log(`wrote ${out}: ${body.length} body chars, ${sources.length} sources, ${sources.filter((s) => s.records[0]?.frontDoor).length} front-door links`);
