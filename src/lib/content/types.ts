// The shape of one story file in src/content/stories/<slug>.md. See src/content/README.md for how to write one.

/** The four filter places. A town belongs to its region: Kimball is in the Panhandle, Cheyenne is in Wyoming. */
export const PLACES = ["kimball", "cheyenne", "panhandle", "wyoming"] as const;
export type Place = (typeof PLACES)[number];

export const PLACE_LABEL: Record<Place, string> = {
  kimball: "Kimball",
  cheyenne: "Cheyenne",
  panhandle: "Panhandle",
  wyoming: "Wyoming",
};

/** The region each place sits in, so a Panhandle filter also shows Kimball stories. */
export const PLACE_REGION: Record<Place, Place> = {
  kimball: "panhandle",
  cheyenne: "wyoming",
  panhandle: "panhandle",
  wyoming: "wyoming",
};

/** True when a story belongs to the filter place: a town matches itself, a region matches its towns too. */
export function inPlace(storyPlace: Place, filter: Place): boolean {
  return storyPlace === filter || PLACE_REGION[storyPlace] === filter;
}

export type Aspect = "9:16" | "16:9";

export type Video = {
  /** YouTube video id (11 characters). Embedded through youtube-nocookie.com. */
  youtube?: string;
  instagram?: string;
  tiktok?: string;
  facebook?: string;
  aspect: Aspect;
};

/** The record a claim rests on: a page, a PDF, a dataset. `url` goes straight to the record. When a record has no
 * stable link (a session-scoped state database), `locator` says how to reach it instead. */
export type SourceRecord = {
  title: string;
  url?: string;
  locator?: string;
  /** Free text: "Sept. 28, 2026", "read Oct. 12, 2026". */
  date?: string;
  /** Set only on a link carried over from an older published story that points at a site's front page. The build
   * lists every one so it can be replaced with the exact record. */
  frontDoor?: boolean;
};

export type Source = {
  /** The claim as it is said in the video (or, for an article, what the record supports). Optional for an article's
   * plain source list. */
  claim?: string;
  /** Timestamp in the published video, m:ss or h:mm:ss. Only once the video is posted. */
  at?: string;
  records: SourceRecord[];
  /** A short line on what the record says, when the claim alone would mislead. */
  note?: string;
};

/** A correction shown at the foot of the story, dated, saying what changed. */
export type Correction = { date: string; text: string };

export type Story = {
  slug: string;
  title: string;
  place: Place;
  /** How the place is written on the page: "Kimball, Neb." */
  placeName: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  summary: string;
  still?: string;
  stillAlt?: string;
  stillCredit?: string;
  video?: Video;
  sources: Source[];
  /** Old URLs that should redirect here, as paths ("/stories/old-slug"). */
  oldPaths: string[];
  corrections: Correction[];
  draft: boolean;
  /** Markdown body (an article). Empty for a video-only story. */
  body: string;
  /** The file it came from, for error messages. */
  file: string;
};
