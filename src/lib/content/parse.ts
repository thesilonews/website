// Parses and validates one story file. Every rule here fails the build with the file name and the field, so a bad
// story never ships quietly: no invented ids, no front-door links, no slug that collides with a page.
import { parse as parseYaml } from "yaml";
import { PLACES, PLACE_REGION, type Aspect, type Correction, type Place, type Source, type SourceRecord, type Story, type Video } from "./types";

/** Paths the site uses itself; a story slug may not take one. */
export const RESERVED_SLUGS = new Set([
  "about", "support", "stories", "archive", "newsletter", "fonts", "images", "stills",
  "api", "favicon.svg", "favicon.ico", "apple-touch-icon.png", "og.jpg", "robots.txt", "sitemap.xml", "_app",
]);

/** Short enough to say out loud in a video: "thesilonews.com/lead-lines". */
export const MAX_SLUG_LENGTH = 24;

export class StoryError extends Error {
  constructor(file: string, field: string, problem: string) {
    super(`${file}: ${field}: ${problem}`);
    this.name = "StoryError";
  }
}

type Raw = Record<string, unknown>;

export function splitFrontmatter(file: string, text: string): { data: Raw; body: string } {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new StoryError(file, "frontmatter", "the file must start with a --- YAML block ---");
  const data: unknown = parseYaml(m[1] ?? "");
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    throw new StoryError(file, "frontmatter", "must be a YAML mapping of fields");
  }
  return { data: data as Raw, body: (m[2] ?? "").trim() };
}

function str(file: string, data: Raw, key: string, required: true): string;
function str(file: string, data: Raw, key: string, required: false): string | undefined;
function str(file: string, data: Raw, key: string, required: boolean): string | undefined {
  const v = data[key];
  if (v === undefined || v === null || v === "") {
    if (required) throw new StoryError(file, key, "is required");
    return undefined;
  }
  if (typeof v !== "string") throw new StoryError(file, key, `must be text, got ${typeof v}`);
  return v.trim();
}

function httpsUrl(file: string, field: string, v: unknown, hosts?: RegExp): string {
  if (typeof v !== "string") throw new StoryError(file, field, "must be a URL");
  let u: URL;
  try {
    u = new URL(v);
  } catch {
    throw new StoryError(file, field, `is not a URL: ${v}`);
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") throw new StoryError(file, field, `must be http(s): ${v}`);
  if (hosts && !hosts.test(u.hostname)) throw new StoryError(file, field, `is not on the expected site: ${v}`);
  return v;
}

/** A URL that is only a site's home page ("https://example.gov/"), not a record on it. */
export function isFrontDoor(url: string): boolean {
  const u = new URL(url);
  return (u.pathname === "/" || u.pathname === "") && !u.search && !u.hash;
}

function parseDate(file: string, data: Raw, field = "date"): string {
  const v = data.date;
  // YAML turns an unquoted 2026-11-17 into a Date at midnight UTC.
  const iso = v instanceof Date ? v.toISOString().slice(0, 10) : typeof v === "string" ? v.trim() : "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || Number.isNaN(Date.parse(`${iso}T00:00:00Z`))) {
    throw new StoryError(file, field, `must be YYYY-MM-DD, got ${String(v)}`);
  }
  return iso;
}

function parseVideo(file: string, v: unknown): Video | undefined {
  if (v === undefined || v === null) return undefined;
  if (typeof v !== "object" || Array.isArray(v)) throw new StoryError(file, "video", "must be a mapping");
  const raw = v as Raw;
  const known = new Set(["youtube", "instagram", "tiktok", "facebook", "aspect"]);
  for (const k of Object.keys(raw)) if (!known.has(k)) throw new StoryError(file, `video.${k}`, "is not a known field");
  const video: Video = { aspect: "9:16" };
  if (raw.aspect !== undefined) {
    if (raw.aspect !== "9:16" && raw.aspect !== "16:9") throw new StoryError(file, "video.aspect", 'must be "9:16" or "16:9"');
    video.aspect = raw.aspect as Aspect;
  }
  if (raw.youtube !== undefined) {
    if (typeof raw.youtube !== "string" || !/^[A-Za-z0-9_-]{11}$/.test(raw.youtube)) {
      throw new StoryError(file, "video.youtube", "must be the 11-character YouTube video id, not a URL");
    }
    video.youtube = raw.youtube;
  }
  if (raw.instagram !== undefined) video.instagram = httpsUrl(file, "video.instagram", raw.instagram, /(^|\.)instagram\.com$/);
  if (raw.tiktok !== undefined) video.tiktok = httpsUrl(file, "video.tiktok", raw.tiktok, /(^|\.)tiktok\.com$/);
  if (raw.facebook !== undefined) video.facebook = httpsUrl(file, "video.facebook", raw.facebook, /(^|\.)(facebook\.com|fb\.watch)$/);
  if (!video.youtube && !video.instagram && !video.tiktok && !video.facebook) {
    throw new StoryError(file, "video", "has no platform; leave video out until the video is posted");
  }
  return video;
}

function parseRecord(file: string, field: string, v: unknown): SourceRecord {
  if (typeof v !== "object" || v === null || Array.isArray(v)) throw new StoryError(file, field, "must be a mapping");
  const raw = v as Raw;
  const known = new Set(["title", "url", "locator", "date", "frontDoor"]);
  for (const k of Object.keys(raw)) if (!known.has(k)) throw new StoryError(file, `${field}.${k}`, "is not a known field");
  const title = str(file, raw, "title", true);
  const record: SourceRecord = { title };
  if (raw.url !== undefined) record.url = httpsUrl(file, `${field}.url`, raw.url);
  if (raw.locator !== undefined) record.locator = str(file, raw, "locator", true);
  if (raw.date !== undefined) record.date = str(file, raw, "date", true);
  if (!record.url && !record.locator) throw new StoryError(file, field, "needs a url to the record, or a locator when the record has no stable link");
  if (raw.frontDoor !== undefined && raw.frontDoor !== true) throw new StoryError(file, `${field}.frontDoor`, "can only be true");
  if (record.url && isFrontDoor(record.url)) {
    if (raw.frontDoor !== true) {
      throw new StoryError(file, `${field}.url`, `links a site's front page, not the record: ${record.url}. Link the exact page, PDF or dataset.`);
    }
    record.frontDoor = true;
  } else if (raw.frontDoor === true) {
    throw new StoryError(file, `${field}.frontDoor`, "is set but the url is not a front page; remove it");
  }
  return record;
}

function parseSources(file: string, v: unknown, hasVideo: boolean): Source[] {
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v)) throw new StoryError(file, "sources", "must be a list");
  return v.map((item, i): Source => {
    const field = `sources[${i}]`;
    if (typeof item !== "object" || item === null || Array.isArray(item)) throw new StoryError(file, field, "must be a mapping");
    const raw = item as Raw;
    const known = new Set(["claim", "at", "records", "note"]);
    for (const k of Object.keys(raw)) if (!known.has(k)) throw new StoryError(file, `${field}.${k}`, "is not a known field");
    const source: Source = { records: [] };
    const claim = str(file, raw, "claim", false);
    if (claim) source.claim = claim;
    if (raw.at !== undefined) {
      if (!hasVideo) throw new StoryError(file, `${field}.at`, "a timestamp needs a posted video (video: is empty)");
      const at = String(raw.at).trim();
      if (!/^(\d{1,2}:)?\d{1,2}:\d{2}$/.test(at)) throw new StoryError(file, `${field}.at`, `must be m:ss or h:mm:ss, got ${at}`);
      source.at = at;
    }
    const note = str(file, raw, "note", false);
    if (note) source.note = note;
    if (!Array.isArray(raw.records) || raw.records.length === 0) throw new StoryError(file, `${field}.records`, "needs at least one record");
    source.records = raw.records.map((r, j) => parseRecord(file, `${field}.records[${j}]`, r));
    return source;
  });
}

function parseCorrections(file: string, v: unknown): Correction[] {
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v)) throw new StoryError(file, "corrections", "must be a list");
  return v.map((item, i) => {
    const field = `corrections[${i}]`;
    if (typeof item !== "object" || item === null || Array.isArray(item)) throw new StoryError(file, field, "must be a mapping");
    const raw = item as Raw;
    for (const k of Object.keys(raw)) if (k !== "date" && k !== "text") throw new StoryError(file, `${field}.${k}`, "is not a known field");
    return { date: parseDate(file, raw, `${field}.date`), text: str(file, raw, "text", true) };
  });
}

export function parseStory(file: string, text: string): Story {
  const { data, body } = splitFrontmatter(file, text);
  const known = new Set([
    "slug", "title", "place", "placeName", "date", "summary", "still", "stillAlt", "stillCredit",
    "video", "sources", "oldPaths", "corrections", "draft",
  ]);
  for (const k of Object.keys(data)) if (!known.has(k)) throw new StoryError(file, k, "is not a known field");

  const slug = str(file, data, "slug", true);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw new StoryError(file, "slug", `must be lowercase words joined by hyphens: ${slug}`);
  if (slug.length > MAX_SLUG_LENGTH) throw new StoryError(file, "slug", `is ${slug.length} characters; keep it to ${MAX_SLUG_LENGTH} so it can be said out loud`);
  if (RESERVED_SLUGS.has(slug)) throw new StoryError(file, "slug", `"${slug}" is a page the site already uses`);
  const expectedFile = `${slug}.md`;
  if (!file.endsWith(`/${expectedFile}`) && file !== expectedFile) throw new StoryError(file, "slug", `the file must be named ${expectedFile}`);

  const title = str(file, data, "title", true);
  if (/\.$/.test(title)) throw new StoryError(file, "title", "titles do not end with a period");

  const place = str(file, data, "place", true);
  if (!(PLACES as readonly string[]).includes(place)) throw new StoryError(file, "place", `must be one of ${PLACES.join(", ")}`);

  const still = str(file, data, "still", false);
  if (still && !/^\/(stills|images)\/[\w./-]+\.(jpe?g|png|webp)$/.test(still)) {
    throw new StoryError(file, "still", "must be a path under /stills/ or /images/ ending in .jpg, .png or .webp");
  }
  const stillAlt = str(file, data, "stillAlt", false);
  if (still && !stillAlt) throw new StoryError(file, "stillAlt", "a still needs alt text");

  const video = parseVideo(file, data.video);

  const oldPaths = data.oldPaths === undefined ? [] : data.oldPaths;
  if (!Array.isArray(oldPaths) || !oldPaths.every((p) => typeof p === "string" && /^\/[a-z0-9/-]+$/.test(p))) {
    throw new StoryError(file, "oldPaths", 'must be a list of paths like "/stories/old-slug"');
  }

  if (data.draft !== undefined && typeof data.draft !== "boolean") throw new StoryError(file, "draft", "must be true or false");

  const summary = str(file, data, "summary", true);
  const sources = parseSources(file, data.sources, Boolean(video));
  if (sources.length === 0) throw new StoryError(file, "sources", "every story needs its sources");

  return {
    slug,
    title,
    place: place as Place,
    placeName: str(file, data, "placeName", true),
    date: parseDate(file, data),
    summary,
    still,
    stillAlt,
    stillCredit: str(file, data, "stillCredit", false),
    video,
    sources,
    oldPaths: oldPaths as string[],
    corrections: parseCorrections(file, data.corrections),
    draft: data.draft === true,
    body,
    file,
  };
}

/** Checks rules that span stories: unique slugs and old paths. Returns the stories newest first. */
export function collectStories(stories: Story[]): Story[] {
  const slugs = new Map<string, string>();
  const old = new Map<string, string>();
  for (const s of stories) {
    const prev = slugs.get(s.slug);
    if (prev) throw new StoryError(s.file, "slug", `"${s.slug}" is also used by ${prev}`);
    slugs.set(s.slug, s.file);
    for (const p of s.oldPaths) {
      const other = old.get(p);
      if (other) throw new StoryError(s.file, "oldPaths", `${p} is also claimed by ${other}`);
      old.set(p, s.file);
    }
  }
  for (const s of stories) {
    for (const p of s.oldPaths) {
      if (slugs.has(p.slice(1))) throw new StoryError(s.file, "oldPaths", `${p} is a live story's own address`);
    }
  }
  return [...stories].sort((a, b) => (a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date)));
}

/** The up-to-three stories shown under a story: same town first, then the same region, newest first. */
export function moreFromPlace(story: Story, all: Story[], limit = 3): Story[] {
  const others = all.filter((s) => s.slug !== story.slug);
  const sameTown = others.filter((s) => s.place === story.place);
  const sameRegion = others.filter((s) => s.place !== story.place && PLACE_REGION[s.place] === PLACE_REGION[story.place]);
  return [...sameTown, ...sameRegion].slice(0, limit);
}

/** Every front-door link kept from older stories, for the build report. */
export function frontDoorLinks(stories: Story[]): string[] {
  return stories.flatMap((s) =>
    s.sources.flatMap((src) => src.records.filter((r) => r.frontDoor).map((r) => `${s.file}: ${r.title} (${r.url})`)),
  );
}
