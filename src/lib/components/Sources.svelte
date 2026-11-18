<script lang="ts">
  // Sources, numbered in the order the video says things. Each line: the claim as said, its time in the video, the
  // record(s) it rests on, linked straight to the record. An article's plain source list has records only.
  import type { Source } from "#lib/content/types.ts";
  import { toSeconds } from "#lib/format.ts";

  type Props = { sources: Source[]; youtube?: string };
  let { sources, youtube }: Props = $props();

  const hasClaims = $derived(sources.some((s) => s.claim));
  const timeLink = (at: string) => (youtube ? `https://www.youtube.com/watch?v=${youtube}&t=${toSeconds(at)}s` : undefined);
</script>

<section id="sources" class="sources" aria-labelledby="sources-heading">
  <h2 id="sources-heading">Sources</h2>
  {#if hasClaims}
    <p class="small lead">In the order the video says them. Each line links to the record itself.</p>
  {/if}
  <ol class:claims={hasClaims}>
    {#each sources as s, i (i)}
      <li id="source-{i + 1}">
        <span class="n" aria-hidden="true">{i + 1}</span>
        <div class="body">
          {#if s.claim || s.at}
            <p class="claim">
              {#if s.at}
                {@const href = timeLink(s.at)}
                {#if href}<a class="at small" {href} target="_blank" rel="noopener">{s.at}</a>{:else}<span class="at small">{s.at}</span>{/if}
              {/if}
              {s.claim ?? ""}
            </p>
          {/if}
          {#if s.note}<p class="note small">{s.note}</p>{/if}
          <ul class="records small">
            {#each s.records as r, j (j)}
              <li>
                {#if r.url}
                  <a href={r.url} target="_blank" rel="noopener">{r.title}</a>{#if r.date}, {r.date}{/if}
                {:else}
                  {r.title}{#if r.date}, {r.date}{/if}.
                  <span class="locator">No stable link; find it at {r.locator}.</span>
                {/if}
              </li>
            {/each}
          </ul>
        </div>
      </li>
    {/each}
  </ol>
</section>

<style>
  .sources {
    max-width: var(--read);
  }
  h2 {
    font-size: 2rem;
    margin-bottom: 6px;
  }
  .lead {
    margin: 0 0 18px;
  }
  ol {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  ol > li {
    display: grid;
    grid-template-columns: 2.25rem 1fr;
    gap: 0 10px;
    padding: 14px 0 16px;
  }
  .n {
    font-family: var(--display);
    font-weight: 900;
    font-size: 1.375rem;
    line-height: 1.2;
  }
  .claim {
    font-size: 1.125rem;
    line-height: 1.4;
    margin: 0 0 6px;
  }
  .at {
    display: inline-block;
    margin-right: 6px;
    padding: 0 6px;
    background: var(--field);
    color: var(--ink);
    font-weight: 700;
    text-decoration: none;
  }
  .note {
    margin: 0 0 6px;
  }
  .records {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .records li {
    padding: 2px 0;
  }
  .locator {
    display: block;
  }
</style>
