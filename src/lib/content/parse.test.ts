import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "fs";
import { join } from "path";
import { collectStories, frontDoorLinks, isFrontDoor, moreFromPlace, parseStory, StoryError } from "./parse";
import { inPlace, type Story } from "./types";

const F = "/src/content/stories/kimball-test.md";

function story(front: string, body = ""): string {
  return `---\n${front}\n---\n${body}`;
}

const MIN = `slug: kimball-test
title: Kimball's water lines
place: kimball
placeName: Kimball, Neb.
date: 2026-11-17
summary: One paragraph.
sources:
  - claim: Half the lines are lead
    records:
      - title: City of Kimball lead service line inventory
        url: https://example.gov/inventory.pdf`;

describe("parseStory", () => {
  test("parses a minimal story", () => {
    const s = parseStory(F, story(MIN, "Body text."));
    expect(s.slug).toBe("kimball-test");
    expect(s.date).toBe("2026-11-17");
    expect(s.place).toBe("kimball");
    expect(s.draft).toBe(false);
    expect(s.body).toBe("Body text.");
    expect(s.sources[0]?.records[0]?.url).toBe("https://example.gov/inventory.pdf");
    expect(s.video).toBeUndefined();
  });

  test("rejects a file with no frontmatter", () => {
    expect(() => parseStory(F, "no frontmatter")).toThrow(StoryError);
  });

  test.each([
    ["slug: Kimball_Test", "lowercase words"],
    ["slug: about", "page the site already uses"],
    ["slug: this-slug-is-far-too-long-to-say", "said out loud"],
    ["slug: other-name", "must be named other-name.md"],
  ])("rejects slug %s", (line, msg) => {
    expect(() => parseStory(F, story(MIN.replace("slug: kimball-test", line)))).toThrow(msg);
  });

  test("rejects a title ending in a period", () => {
    expect(() => parseStory(F, story(MIN.replace("title: Kimball's water lines", "title: Kimball's water lines.")))).toThrow("period");
  });

  test("rejects an unknown place", () => {
    expect(() => parseStory(F, story(MIN.replace("place: kimball", "place: denver")))).toThrow("must be one of");
  });

  test("rejects an unknown field, so typos do not vanish", () => {
    expect(() => parseStory(F, story(`${MIN}\nsumary: typo`))).toThrow("sumary: is not a known field");
  });

  test("rejects a bad date", () => {
    expect(() => parseStory(F, story(MIN.replace("date: 2026-11-17", "date: Nov 17")))).toThrow("YYYY-MM-DD");
  });

  test("rejects a front-door source link unless marked", () => {
    const front = MIN.replace("https://example.gov/inventory.pdf", "https://example.gov/");
    expect(() => parseStory(F, story(front))).toThrow("front page");
    const marked = front.replace("url: https://example.gov/", "url: https://example.gov/\n        frontDoor: true");
    const s = parseStory(F, story(marked));
    expect(s.sources[0]?.records[0]?.frontDoor).toBe(true);
    expect(frontDoorLinks([s])).toHaveLength(1);
  });

  test("rejects frontDoor on a link that is not a front page", () => {
    const front = MIN.replace("url: https://example.gov/inventory.pdf", "url: https://example.gov/inventory.pdf\n        frontDoor: true");
    expect(() => parseStory(F, story(front))).toThrow("not a front page");
  });

  test("accepts a record with a locator and no url", () => {
    const front = MIN.replace("url: https://example.gov/inventory.pdf", "locator: openair.wyo.gov, Permits, Facility ID F031218");
    expect(parseStory(F, story(front)).sources[0]?.records[0]?.locator).toContain("F031218");
  });

  test("rejects a record with neither url nor locator", () => {
    expect(() => parseStory(F, story(MIN.replace("        url: https://example.gov/inventory.pdf", "")))).toThrow("needs a url");
  });

  test("rejects a story with no sources", () => {
    const front = MIN.slice(0, MIN.indexOf("sources:"));
    expect(() => parseStory(F, story(front))).toThrow("every story needs its sources");
  });

  test("rejects a timestamp without a posted video", () => {
    const front = MIN.replace("  - claim: Half the lines are lead", "  - claim: Half the lines are lead\n    at: \"0:12\"");
    expect(() => parseStory(F, story(front))).toThrow("needs a posted video");
  });

  test("accepts a video with a timestamp, and checks the YouTube id", () => {
    const front = `${MIN.replace("  - claim: Half the lines are lead", "  - claim: Half the lines are lead\n    at: \"0:12\"")}
video:
  youtube: abcdefghijk
  instagram: https://www.instagram.com/reel/Dabc123/`;
    const s = parseStory(F, story(front));
    expect(s.video?.youtube).toBe("abcdefghijk");
    expect(s.video?.aspect).toBe("9:16");
    expect(s.sources[0]?.at).toBe("0:12");
    expect(() => parseStory(F, story(front.replace("youtube: abcdefghijk", "youtube: https://youtu.be/abcdefghijk")))).toThrow("11-character");
    expect(() => parseStory(F, story(front.replace("www.instagram.com", "www.tiktok.com")))).toThrow("expected site");
  });

  test("rejects an empty video block", () => {
    expect(() => parseStory(F, story(`${MIN}\nvideo:\n  aspect: "9:16"`))).toThrow("no platform");
  });

  test("parses dated corrections and rejects undated ones", () => {
    const s = parseStory(F, story(`${MIN}\ncorrections:\n  - date: 2026-11-20\n    text: The count is 23, not 25.`));
    expect(s.corrections).toEqual([{ date: "2026-11-20", text: "The count is 23, not 25." }]);
    expect(() => parseStory(F, story(`${MIN}\ncorrections:\n  - text: No date`))).toThrow("corrections[0].date");
  });

  test("requires alt text with a still", () => {
    expect(() => parseStory(F, story(`${MIN}\nstill: /stills/kimball-test.jpg`))).toThrow("alt text");
  });
});

describe("collectStories", () => {
  const mk = (slug: string, date: string, place = "kimball", extra = ""): Story =>
    parseStory(`/src/content/stories/${slug}.md`, story(MIN.replace("slug: kimball-test", `slug: ${slug}`).replace("2026-11-17", date).replace("place: kimball", `place: ${place}`) + extra));

  test("sorts newest first", () => {
    const out = collectStories([mk("a", "2026-01-01"), mk("b", "2026-03-01"), mk("c", "2026-02-01")]);
    expect(out.map((s) => s.slug)).toEqual(["b", "c", "a"]);
  });

  test("rejects two stories claiming one old path", () => {
    const extra = "\noldPaths:\n  - /stories/old";
    expect(() => collectStories([mk("a", "2026-01-01", "kimball", extra), mk("b", "2026-01-02", "kimball", extra)])).toThrow("also claimed");
  });

  test("rejects an old path that is a live story's address", () => {
    expect(() => collectStories([mk("a", "2026-01-01", "kimball", "\noldPaths:\n  - /b"), mk("b", "2026-01-02")])).toThrow("live story");
  });

  test("more from the same place: town first, then region, at most three", () => {
    const all = collectStories([
      mk("here", "2026-05-01"),
      mk("town1", "2026-04-01"),
      mk("region1", "2026-04-15", "panhandle"),
      mk("town2", "2026-03-01"),
      mk("town3", "2026-02-01"),
      mk("wyo", "2026-04-20", "cheyenne"),
    ]);
    const here = all.find((s) => s.slug === "here")!;
    expect(moreFromPlace(here, all).map((s) => s.slug)).toEqual(["town1", "town2", "town3"]);
    const region = all.find((s) => s.slug === "region1")!;
    expect(moreFromPlace(region, all).map((s) => s.slug)).toEqual(["here", "town1", "town2"]);
  });
});

describe("places", () => {
  test("a region filter includes its towns, a town filter does not include its region", () => {
    expect(inPlace("kimball", "panhandle")).toBe(true);
    expect(inPlace("cheyenne", "wyoming")).toBe(true);
    expect(inPlace("panhandle", "kimball")).toBe(false);
    expect(inPlace("kimball", "wyoming")).toBe(false);
  });
});

describe("isFrontDoor", () => {
  test.each([
    ["https://belf.nebraska.gov/", true],
    ["https://belf.nebraska.gov", true],
    ["https://belf.nebraska.gov/leases", false],
    ["https://example.gov/?id=4", false],
  ])("%s -> %p", (url, want) => {
    expect(isFrontDoor(url)).toBe(want);
  });
});

describe("the real story files", () => {
  const dir = join(import.meta.dir, "../../content/stories");
  const files = readdirSync(dir).filter((f) => f.endsWith(".md"));
  test("there is at least one", () => {
    expect(files.length).toBeGreaterThan(0);
  });
  test.each(files)("%s parses", (f) => {
    const s = parseStory(`/src/content/stories/${f}`, readFileSync(join(dir, f), "utf8"));
    expect(s.sources.length).toBeGreaterThan(0);
  });
  test("together they pass the cross-story checks", () => {
    const all = files.map((f) => parseStory(`/src/content/stories/${f}`, readFileSync(join(dir, f), "utf8")));
    expect(collectStories(all).length).toBe(files.length);
  });
});
