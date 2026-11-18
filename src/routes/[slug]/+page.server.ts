import { error } from "@sveltejs/kit";
import { moreFromPlace } from "#lib/content/parse.ts";
import { toTile } from "#lib/content/tile.ts";
import { renderMarkdown } from "#lib/server/markdown.ts";
import { stories, storyBySlug } from "#lib/server/stories.ts";
import type { EntryGenerator, PageServerLoad } from "./$types";

// Every story is its own page at the root: thesilonews.com/<slug>.
export const entries: EntryGenerator = () => stories.map((s) => ({ slug: s.slug }));

export const load: PageServerLoad = ({ params }) => {
  const story = storyBySlug(params.slug);
  if (!story) error(404, "No story at this address");
  const { body, file: _file, ...rest } = story;
  return {
    story: rest,
    bodyHtml: body ? renderMarkdown(body) : "",
    more: moreFromPlace(story, stories).map(toTile),
  };
};
