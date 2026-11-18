<script lang="ts">
  import { SITE } from "#lib/site.ts";

  type Props = { title?: string; description: string; path: string; image?: string; noindex?: boolean };
  let { title, description, path, image, noindex = false }: Props = $props();

  const fullTitle = $derived(title ? `${title} | ${SITE.name}` : SITE.name);
  const url = $derived(`${SITE.url}${path}`);
  const imageUrl = $derived(image ? `${SITE.url}${image}` : undefined);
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
  {#if imageUrl}
    <meta property="og:image" content={imageUrl} />
    <meta name="twitter:card" content="summary_large_image" />
  {/if}
  {#if noindex}
    <meta name="robots" content="noindex" />
  {/if}
</svelte:head>
