<script lang="ts">
  import { SITE } from "#lib/site.ts";

  type Props = { title?: string; description: string; path: string; image?: string; noindex?: boolean };
  let { title, description, path, image, noindex = false }: Props = $props();

  const fullTitle = $derived(title ? `${title} | ${SITE.name}` : SITE.name);
  const url = $derived(`${SITE.url}${path}`);
  // No page image: the brand share card (1200 x 630, rendered from the style-guide kit, OG-Website).
  const imageUrl = $derived(`${SITE.url}${image ?? "/og.jpg"}`);
</script>

<svelte:head>
  <title>{fullTitle}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />
  <meta property="og:site_name" content={SITE.name} />
  <meta property="og:title" content={title ?? SITE.name} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={url} />
  <meta property="og:type" content="website" />
  <meta property="og:image" content={imageUrl} />
  {#if !image}
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="The Silo: the center-pivot mark and wordmark, thesilonews.com" />
  {/if}
  <meta name="twitter:card" content="summary_large_image" />
  {#if noindex}
    <meta name="robots" content="noindex" />
  {/if}
</svelte:head>
