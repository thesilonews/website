<script lang="ts">
  import type { TileStory } from "#lib/content/tile.ts";
  import { apDate } from "#lib/format.ts";

  type Props = { story: TileStory; headingLevel?: 2 | 3 };
  let { story, headingLevel = 3 }: Props = $props();
</script>

<article class="tile">
  <a href="/{story.slug}" class="link">
    <div class="still">
      {#if story.still}
        <img src={story.still} alt={story.stillAlt ?? ""} loading={import.meta.env.VITE_SILO_EAGER_IMAGES === "1" ? "eager" : "lazy"} decoding="async" />
      {/if}
    </div>
    <svelte:element this={`h${headingLevel}`} class="title">{story.title}</svelte:element>
  </a>
  <p class="small meta">{story.placeName}, {apDate(story.date)}</p>
</article>

<style>
  .tile {
    min-width: 0;
  }
  .link {
    display: block;
    text-decoration: none;
  }
  .still {
    aspect-ratio: 4 / 3;
    background: var(--field);
    overflow: hidden;
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .title {
    font-size: 1.3125rem;
    line-height: 1.15;
    margin-top: 10px;
  }
  .link:hover .title {
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 0.15em;
  }
  .meta {
    margin: 4px 0 0;
  }
</style>
