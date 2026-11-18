<script lang="ts">
  import Mark from "#lib/brand/Mark.svelte";
  import { SITE } from "#lib/site.ts";
</script>

<footer>
  <div class="wrap row">
    <div class="who">
      <Mark size={40} />
      <p class="small">
        The Silo: the record behind each video, for Kimball, Cheyenne and the Nebraska Panhandle.
        Original maps and writing are free to republish with credit under
        <a href="https://creativecommons.org/licenses/by/4.0/" rel="license noopener" target="_blank">CC BY 4.0</a>.
      </p>
    </div>
    <ul class="links small">
      <li><a href="/about">About</a></li>
      <li><a href="/support">Support</a></li>
      <li><a href="/#newsletter">Newsletter</a></li>
      <li><a href={SITE.fireMapUrl} target="_blank" rel="noopener">Morrill Fire map</a></li>
      <li><a href="mailto:{SITE.contactEmail}">{SITE.contactEmail}</a></li>
    </ul>
  </div>
</footer>

<style>
  footer {
    background: var(--ink);
    color: var(--paper);
    padding: 32px 0 40px;
  }
  .row {
    display: grid;
    gap: 24px;
  }
  @media (min-width: 720px) {
    .row {
      grid-template-columns: minmax(0, 1fr) max-content;
      align-items: start;
    }
  }
  .who {
    display: flex;
    gap: 16px;
    align-items: flex-start;
    max-width: 36rem;
  }
  .who :global(svg) {
    flex: none;
  }
  .who p {
    margin: 0;
  }
  .links {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 2px;
  }
  .links a {
    display: inline-block;
    padding: 6px 0;
  }
</style>
