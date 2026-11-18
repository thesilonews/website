// @ts-nocheck
// Old /stories/<slug> addresses from the Next.js site. Each story lists its old paths in `oldPaths`; the build turns
// them into permanent redirects (308s in Vercel's routing, written by adapter-vercel).
import { error, redirect } from "@sveltejs/kit";
import { redirects } from "$lib/server/stories";
import type { EntryGenerator, PageServerLoad } from "./$types";

const PREFIX = "/stories/";

export const entries: EntryGenerator = () =>
  [...redirects.keys()].filter((p) => p.startsWith(PREFIX) && !p.slice(PREFIX.length).includes("/")).map((p) => ({ old: p.slice(PREFIX.length) }));

export const load = ({ params }: Parameters<PageServerLoad>[0]) => {
  const to = redirects.get(`${PREFIX}${params.old}`);
  if (!to) error(404, "No story at this address");
  redirect(308, to);
};
