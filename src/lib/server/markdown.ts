// Renders a story body to HTML at build time. The bodies are written by The Silo and committed to this repo, so
// raw HTML in them is trusted; links leave the site in a new tab, and images carry their alt text as a caption.
import { Marked, type Tokens } from "marked";

const escapeAttr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const md = new Marked({
  gfm: true,
  renderer: {
    link(this: { parser: { parseInline(t: Tokens.Generic[]): string } }, token: Tokens.Link): string {
      const text = this.parser.parseInline(token.tokens);
      const title = token.title ? ` title="${escapeAttr(token.title)}"` : "";
      const external = /^https?:\/\//.test(token.href) || token.href.startsWith("mailto:");
      const target = external && !token.href.startsWith("mailto:") ? ' target="_blank" rel="noopener"' : "";
      return `<a href="${escapeAttr(token.href)}"${title}${target}>${text}</a>`;
    },
    image(token: Tokens.Image): string {
      const alt = escapeAttr(token.text);
      return `<figure><img src="${escapeAttr(token.href)}" alt="${alt}" loading="lazy" decoding="async"><figcaption>${alt}</figcaption></figure>`;
    },
  },
});

export function renderMarkdown(body: string): string {
  const html = md.parse(body, { async: false });
  if (typeof html !== "string") throw new Error("markdown renderer returned a promise; it must run synchronously");
  // A paragraph that holds only a figure is invalid HTML (<p><figure>); unwrap it.
  return html.replace(/<p>\s*(<figure>[\s\S]*?<\/figure>)\s*<\/p>/g, "$1");
}
