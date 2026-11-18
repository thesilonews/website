<script lang="ts">
  // The house mark (style guide, picked 2026-11-17): a center pivot seen from above, its rings and arm, with the
  // launch site fenced below it. Ported from style-guide/kit/src/kit.tsx `Mark`. Below 48 px it drops the inner rings
  // and thickens the strokes, as the kit does.
  type Props = { size: number; color?: string; sweep?: number; label?: string };
  let { size, color = "currentColor", sweep = -45, label }: Props = $props();
  const a = $derived((sweep * Math.PI) / 180);
  const small = $derived(size < 48);
</script>

<svg
  width={size * 0.8}
  height={size}
  viewBox="0 0 80 100"
  role={label ? "img" : undefined}
  aria-label={label}
  aria-hidden={label ? undefined : "true"}
>
  <circle cx="40" cy="38" r="35" fill="none" stroke={color} stroke-width={small ? 7 : 5.5} />
  {#if !small}
    <circle cx="40" cy="38" r="24" fill="none" stroke={color} stroke-width="2" />
    <circle cx="40" cy="38" r="13" fill="none" stroke={color} stroke-width="2" />
  {/if}
  <line x1="40" y1="38" x2={40 + 33 * Math.cos(a)} y2={38 + 33 * Math.sin(a)} stroke={color} stroke-width={small ? 6 : 4} />
  <circle cx="40" cy="38" r={small ? 6 : 4.5} fill={color} />
  <rect
    x="31"
    y="80"
    width="18"
    height="17"
    fill="none"
    stroke={color}
    stroke-width={small ? 4 : 2.5}
    stroke-dasharray={small ? undefined : "3.2 2.2"}
  />
  <circle cx="40" cy="88.5" r={small ? 4.5 : 3.6} fill={color} />
</svg>
