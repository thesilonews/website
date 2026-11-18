// Loads every story file at build time. Pages import from here; nothing reads a database.
import { collectStories, parseStory } from "#lib/content/parse.ts";
import type { Story } from "#lib/content/types.ts";

const files = import.meta.glob("/src/content/stories/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

/** Drafts show in `bun run dev`, and in a build only with VITE_SILO_DRAFTS=1 (for review). Production leaves them out. */
export const SHOW_DRAFTS = import.meta.env.DEV || import.meta.env.VITE_SILO_DRAFTS === "1";

const parsed = collectStories(Object.entries(files).map(([path, text]) => parseStory(path, text)));

/** Published stories (plus drafts where SHOW_DRAFTS), newest first. */
export const stories: Story[] = parsed.filter((s) => SHOW_DRAFTS || !s.draft);

export function storyBySlug(slug: string): Story | undefined {
  return stories.find((s) => s.slug === slug);
}

/** Every old path that redirects to a story, from all story files (drafts included only when shown). */
export const redirects: Map<string, string> = new Map(stories.flatMap((s) => s.oldPaths.map((p) => [p, `/${s.slug}`] as const)));

