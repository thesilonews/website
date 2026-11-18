<script lang="ts">
  import Meta from "#lib/components/Meta.svelte";
  import { SITE } from "#lib/site.ts";
</script>

<Meta title="About" description="Who makes The Silo, how every claim is sourced, how corrections work, and how to reach us." path="/about" />

<div class="wrap page">
  <h1>About The Silo</h1>

  <p class="lead">
    The Silo makes short videos about Kimball, Cheyenne and the Nebraska Panhandle, and posts them on Instagram,
    TikTok, YouTube and Facebook. This site holds the sources for every one of them.
  </p>

  <section aria-labelledby="who">
    <h2 id="who">Who makes it</h2>
    <p>
      One person: Ryan Shields, a geographer and video producer who grew up in Kimball and lives in Cheyenne.
      He reads the minutes, permits, filings and data behind each story, makes the maps, and records the videos.
    </p>
  </section>

  <section aria-labelledby="sourcing">
    <h2 id="sourcing">How it's sourced</h2>
    <p>
      Every video ends with an address on this site, short enough to type: thesilonews.com and one or two words.
      That page lists each thing the video says, in the order it says it, with the time in the video and the record
      it rests on.
    </p>
    <p>
      Each claim links straight to its record: the council minutes, the permit, the court filing, the dataset. Not
      to a search page or a site's front page. Primary records come first. News stories fill gaps, and they are
      named as news stories. When a record has no stable link, as with some state permit databases, the page says
      where to find it.
    </p>
  </section>

  <section aria-labelledby="corrections">
    <h2 id="corrections">Corrections</h2>
    <p>
      If something is wrong, email <a href="mailto:{SITE.contactEmail}">{SITE.contactEmail}</a> with the record that
      shows it. When a correction is made, it is listed at the bottom of that story's page with the date and what
      changed.
    </p>
  </section>

  <section aria-labelledby="contact">
    <h2 id="contact">Contact</h2>
    <p>
      Tips, records and corrections: <a href="mailto:{SITE.contactEmail}">{SITE.contactEmail}</a>. People who know
      this ground know things no record does, so tips are welcome.
    </p>
  </section>

  <section aria-labelledby="reuse">
    <h2 id="reuse">Republishing</h2>
    <p>
      Original maps and writing are free to republish with credit under
      <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="license noopener">CC BY 4.0</a>.
      Small papers, radio stations and newsletters are welcome to use them.
    </p>
  </section>
</div>

<style>
  .page {
    padding-top: 40px;
    padding-bottom: 56px;
  }
  .page > * {
    max-width: var(--read);
  }
  h1 {
    font-size: clamp(2.125rem, 6vw, 3.25rem);
    margin-bottom: 16px;
  }
  .lead {
    font-size: 1.25rem;
    line-height: 1.5;
  }
  section {
    margin-top: 32px;
  }
  h2 {
    font-size: 1.625rem;
    margin-bottom: 8px;
  }
</style>
