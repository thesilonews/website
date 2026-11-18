import { stories } from "#lib/server/stories.ts";
import { toTile } from "#lib/content/tile.ts";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => {
  const tiles = stories.map(toTile);
  // The newest story with a video leads the page; most visitors arrive right after a post. Until one has a video,
  // the newest story leads.
  const lead = tiles.find((s) => s.video) ?? tiles[0];
  return { lead, tiles };
};
