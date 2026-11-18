<script lang="ts">
  import Meta from "#lib/components/Meta.svelte";
  import Newsletter from "#lib/components/Newsletter.svelte";
  import StoryTile from "#lib/components/StoryTile.svelte";
  import Support from "#lib/components/Support.svelte";
  import VideoEmbed from "#lib/components/VideoEmbed.svelte";
  import { PLACES, PLACE_LABEL, inPlace, type Place } from "#lib/content/types.ts";
  import { apDate } from "#lib/format.ts";
  import { SITE } from "#lib/site.ts";

  let { data } = $props();

  let filter = $state<Place | "all">("all");
  const lead = $derived(data.lead);
  const shown = $derived(
    filter === "all" ? data.tiles.filter((s) => s.slug !== lead?.slug) : data.tiles.filter((s) => inPlace(s.place, filter as Place)),
  );
  const host = SITE.url.replace(/^https:\/\//, "");
</script>

<Meta description={SITE.description} path="/" image={lead?.still} />

<h1 class="visually-hidden">The Silo: sources for every video</h1>

{#if lead}
  <section class="lead wrap" class:vertical={lead.video?.youtube && lead.video.aspect === "9:16"} aria-labelledby="lead-title">
    <div class="media">
      {#if lead.video?.youtube}
        <VideoEmbed video={lead.video} title={lead.title} eager />
      {:else if lead.still}
        <img src={lead.still} alt={lead.stillAlt ?? ""} class="still" />
      {/if}
    </div>
    <a class="sources-link" href="/{lead.slug}#sources">
      <span class="label">Sources</span>
      <span class="small addr">{host}/{lead.slug}</span>
    </a>
    <div class="text">
      {#if lead.draft}<p class="draft small">Draft, left out of the live site</p>{/if}
      <h2 id="lead-title"><a href="/{lead.slug}">{lead.title}</a></h2>
      <p class="small meta">{lead.placeName}, {apDate(lead.date)}</p>
      <p class="summary">{lead.summary}</p>
    </div>
  </section>
{/if}

<Support />

<section class="feed wrap" aria-labelledby="feed-heading">
  <div class="feed-head">
    <h2 id="feed-heading">All stories</h2>
    <div class="filter" role="group" aria-label="Show stories from">
      <button type="button" aria-pressed={filter === "all"} onclick={() => (filter = "all")}>All</button>
      {#each PLACES as p (p)}
        <button type="button" aria-pressed={filter === p} onclick={() => (filter = p)}>{PLACE_LABEL[p]}</button>
      {/each}
    </div>
  </div>
  {#if shown.length}
    <div class="grid">
      {#each shown as story (story.slug)}
        <StoryTile {story} />
      {/each}
    </div>
  {:else}
    <p class="small empty">
      {filter === "all" ? "Only the story above so far." : `Nothing from ${PLACE_LABEL[filter as Place]} yet.`}
    </p>
  {/if}
</section>

<Newsletter />

<style>
  .lead {
    display: grid;
    grid-template-areas: "media" "link" "text";
    gap: 0;
    padding-top: 24px;
    padding-bottom: 32px;
  }
  .media {
    grid-area: media;
    min-width: 0;
  }
  .still {
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
  }
  .sources-link {
    grid-area: link;
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 4px 16px;
    padding: 12px 16px;
    background: var(--ink);
    color: var(--paper);
    text-decoration: none;
  }
  .sources-link:hover .label {
    text-decoration: underline;
    text-decoration-thickness: 2px;
  }
  .label {
    font-weight: 700;
    font-size: 1.375rem;
  }
  .addr {
    overflow-wrap: anywhere;
  }
  .text {
    grid-area: text;
    padding-top: 20px;
  }
  .text h2 {
    font-size: clamp(2rem, 6vw, 3.25rem);
  }
  .text h2 a {
    text-decoration: none;
  }
  .text h2 a:hover {
    text-decoration: underline;
    text-decoration-thickness: 2px;
  }
  .meta {
    margin: 10px 0 12px;
  }
  .summary {
    font-size: 1.1875rem;
    max-width: var(--read);
  }
  .draft {
    display: inline-block;
    margin: 0 0 12px;
    padding: 2px 8px;
    background: var(--yellow);
  }
  @media (min-width: 900px) {
    .lead {
      grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
      grid-template-areas: "media text" "link text";
      grid-template-rows: auto 1fr;
      column-gap: 40px;
      align-items: start;
      padding-top: 40px;
      padding-bottom: 48px;
    }
    .text {
      padding-top: 0;
    }
    /* A vertical video keeps its own width, and the Sources bar under it matches. */
    .lead.vertical {
      grid-template-columns: min(400px, calc(80vh * 9 / 16)) minmax(0, 1fr);
    }
  }
  .feed {
    padding-top: 36px;
    padding-bottom: 48px;
  }
  .feed-head {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 12px 24px;
    margin-bottom: 20px;
  }
  .feed-head h2 {
    font-size: 2rem;
  }
  .filter {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .filter button {
    min-height: 44px;
    padding: 6px 14px;
    border: 0;
    background: var(--field);
    color: var(--ink);
    font-family: var(--display);
    font-size: 1rem;
    font-weight: 700;
    cursor: pointer;
  }
  .filter button[aria-pressed="true"] {
    background: var(--ink);
    color: var(--paper);
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr));
    gap: 28px 24px;
  }
  .empty {
    margin: 0;
  }
</style>
