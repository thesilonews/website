<script lang="ts">
  import Meta from "#lib/components/Meta.svelte";
  import Sources from "#lib/components/Sources.svelte";
  import StoryTile from "#lib/components/StoryTile.svelte";
  import Support from "#lib/components/Support.svelte";
  import VideoEmbed from "#lib/components/VideoEmbed.svelte";
  import { PLACE_LABEL, PLACE_REGION } from "#lib/content/types.ts";
  import { apDate } from "#lib/format.ts";

  let { data } = $props();
  const story = $derived(data.story);
  const regionName = $derived(PLACE_REGION[story.place] === "panhandle" ? "the Panhandle" : "Wyoming");
  const moreHeading = $derived(
    data.more.every((s) => s.place === story.place) && story.place !== PLACE_REGION[story.place]
      ? `More from ${PLACE_LABEL[story.place]}`
      : `More from ${regionName}`,
  );
</script>

<Meta title={story.title} description={story.summary} path="/{story.slug}" image={story.still} noindex={story.draft} />

<article>
  <header class="top wrap" class:has-video={Boolean(story.video?.youtube)}>
    {#if story.video}
      <div class="media">
        <VideoEmbed video={story.video} title={story.title} eager />
      </div>
    {/if}
    <div class="intro">
      {#if story.draft}
        <p class="draft small">
          Draft, left out of the live site.{story.video ? "" : " Until the video is posted, the claims below are script lines and have no timestamps."}
        </p>
      {/if}
      <h1>{story.title}</h1>
      <p class="small meta">{story.placeName}, {apDate(story.date)}</p>
      <p class="summary">{story.summary}</p>
      {#if !story.video}
        <p class="small"><a href="#sources">Jump to the sources</a></p>
      {/if}
    </div>
  </header>

  {#if data.bodyHtml}
    <div class="wrap">
      <div class="body">
        {@html data.bodyHtml}
      </div>
    </div>
  {/if}

  <div class="wrap sources-wrap">
    <Sources sources={story.sources} youtube={story.video?.youtube} />
    {#if story.corrections.length}
      <section class="corrections" aria-labelledby="corrections-heading">
        <h2 id="corrections-heading">Corrections</h2>
        <ul class="small">
          {#each story.corrections as c (c.date + c.text)}
            <li>{apDate(c.date)}: {c.text}</li>
          {/each}
        </ul>
      </section>
    {/if}
    {#if story.stillCredit}
      <p class="small credit">Image: {story.stillCredit}</p>
    {/if}
  </div>
</article>

<Support />

{#if data.more.length}
  <section class="more wrap" aria-labelledby="more-heading">
    <h2 id="more-heading">{moreHeading}</h2>
    <div class="grid">
      {#each data.more as s (s.slug)}
        <StoryTile story={s} />
      {/each}
    </div>
  </section>
{/if}

<style>
  .top {
    padding-top: 24px;
    padding-bottom: 8px;
  }
  .media {
    margin-bottom: 20px;
  }
  @media (min-width: 900px) {
    .top.has-video {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      column-gap: 40px;
      align-items: start;
      padding-top: 40px;
    }
    .top.has-video .media {
      width: min(400px, calc(80vh * 9 / 16));
      margin-bottom: 0;
    }
    .top:not(.has-video) {
      padding-top: 40px;
    }
  }
  .intro {
    max-width: var(--read);
  }
  h1 {
    font-size: clamp(2.125rem, 6vw, 3.5rem);
  }
  .meta {
    margin: 10px 0 14px;
  }
  .summary {
    font-size: 1.1875rem;
  }
  .draft {
    margin: 0 0 16px;
    padding: 10px 12px;
    background: var(--yellow);
  }
  .body {
    max-width: var(--read);
    padding: 8px 0 16px;
    font-size: 1.125rem;
    line-height: 1.6;
  }
  .body :global(h2) {
    font-size: 1.75rem;
    margin: 1.8em 0 0.5em;
  }
  .body :global(h3) {
    font-size: 1.375rem;
    margin: 1.5em 0 0.4em;
  }
  .body :global(hr) {
    height: 6px;
    margin: 2.2em 0;
    border: 0;
    background: var(--field);
  }
  .body :global(figure) {
    margin: 1.6em 0;
  }
  .body :global(img) {
    width: 100%;
    height: auto;
  }
  .body :global(figcaption) {
    margin-top: 8px;
    font-family: var(--source);
    font-size: 0.9375rem;
    line-height: 1.4;
  }
  .body :global(ul),
  .body :global(ol) {
    padding-left: 1.25em;
    margin: 0 0 1em;
  }
  .body :global(li) {
    margin-bottom: 0.3em;
  }
  .sources-wrap {
    padding-top: 24px;
    padding-bottom: 40px;
  }
  .corrections {
    max-width: var(--read);
    margin-top: 28px;
  }
  .corrections h2 {
    font-size: 1.5rem;
    margin-bottom: 6px;
  }
  .corrections ul {
    padding-left: 1.1em;
    margin: 0;
  }
  .credit {
    margin: 24px 0 0;
  }
  .more {
    padding-top: 36px;
    padding-bottom: 48px;
  }
  .more h2 {
    font-size: 2rem;
    margin-bottom: 20px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr));
    gap: 28px 24px;
  }
</style>
