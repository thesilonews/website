// The slice of a story a tile or the home page needs, so list pages do not ship every story's body and sources.
import type { Story } from "./types";

export type TileStory = Pick<Story, "slug" | "title" | "place" | "placeName" | "date" | "summary" | "still" | "stillAlt" | "draft"> & {
  video?: Story["video"];
};

export function toTile(s: Story): TileStory {
  return {
    slug: s.slug,
    title: s.title,
    place: s.place,
    placeName: s.placeName,
    date: s.date,
    summary: s.summary,
    still: s.still,
    stillAlt: s.stillAlt,
    draft: s.draft,
    video: s.video,
  };
}
