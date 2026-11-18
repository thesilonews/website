<script lang="ts">
  // The wordmark (style guide, picked 2026-11-17): Optima ExtraBlack, the I drawn as a grain bin that is also a
  // Minuteman III. The letters are outlines baked by scripts/build-wordmark.ts, so it renders the same everywhere.
  // The three bands are cut out of the bin with a mask, so they show whatever is behind the wordmark.
  import { WORDMARK } from "./wordmark";

  type Props = { height: number; color?: string };
  let { height, color = "currentColor" }: Props = $props();
  const id = $props.id();
  const width = $derived((height * WORDMARK.width) / WORDMARK.height);
  const [minX, minY, vbW, vbH] = WORDMARK.viewBox.split(" ").map(Number);
</script>

<svg {width} {height} viewBox={WORDMARK.viewBox} role="img" aria-label="The Silo">
  <defs>
    <mask id="bands-{id}" maskUnits="userSpaceOnUse" x={minX} y={minY} width={vbW} height={vbH}>
      <rect x={minX} y={minY} width={vbW} height={vbH} fill="#fff" />
      {#each WORDMARK.bands as b (b.y)}
        <line x1={b.x1} y1={b.y} x2={b.x2} y2={b.y} stroke="#000" stroke-width={WORDMARK.bandWidth} />
      {/each}
    </mask>
  </defs>
  <path d={WORDMARK.letters} fill={color} />
  <path d={WORDMARK.bin} fill={color} mask="url(#bands-{id})" />
</svg>
