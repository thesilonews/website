<script lang="ts">
  // The video at the top of a story: YouTube through youtube-nocookie.com (no tracking cookies until play), with
  // plain links to the same video on the other platforms.
  import type { Video } from "#lib/content/types.ts";

  type Props = { video: Video; title: string; eager?: boolean };
  let { video, title, eager = false }: Props = $props();

  const others = $derived(
    [
      { label: "YouTube", href: video.youtube ? `https://www.youtube.com/watch?v=${video.youtube}` : undefined },
      { label: "Instagram", href: video.instagram },
      { label: "TikTok", href: video.tiktok },
      { label: "Facebook", href: video.facebook },
    ].filter((p): p is { label: string; href: string } => Boolean(p.href)),
  );
</script>

<div class="video" class:vertical={video.aspect === "9:16"}>
  {#if video.youtube}
    <div class="frame">
      <iframe
        src="https://www.youtube-nocookie.com/embed/{video.youtube}?rel=0"
        title="Video: {title}"
        loading={eager ? "eager" : "lazy"}
        allow="encrypted-media; picture-in-picture; fullscreen"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe>
    </div>
  {/if}
  {#if others.length}
    <p class="small platforms">
      Watch on
      {#each others as p, i (p.label)}<a href={p.href} target="_blank" rel="noopener">{p.label}</a>{i < others.length - 1 ? ", " : ""}{/each}
    </p>
  {/if}
</div>

<style>
  .frame {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    background: var(--ink);
  }
  .vertical .frame {
    aspect-ratio: 9 / 16;
    max-height: 80vh;
    max-width: calc(80vh * 9 / 16);
  }
  iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
  }
  .platforms {
    margin: 10px 0 0;
  }
</style>
