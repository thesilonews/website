<script lang="ts">
  // One Support block: two Stripe Payment Links set in src/lib/site.ts. Until a link is filled in, its button is a
  // plain label that goes nowhere and says so, never a made-up URL. scripts/check-build.ts lists what is unset.
  import { SUPPORT, stripeLink } from "#lib/site.ts";

  type Props = { headingLevel?: 2 | 3 };
  let { headingLevel = 2 }: Props = $props();

  const once = stripeLink(SUPPORT.giveOnceUrl);
  const monthly = stripeLink(SUPPORT.monthlyUrl);
</script>

<section class="support" aria-labelledby="support-heading">
  <div class="wrap"><div class="inner">
    <svelte:element this={`h${headingLevel}`} id="support-heading">Support The Silo</svelte:element>
    <p>
      The Silo is one person pulling the records behind local stories: minutes, permits, filings, data. No ads,
      no paywall. If these pages are useful to you, you can help pay for the time and the records requests.
    </p>
    <div class="buttons">
      {#each [{ label: "Give once", href: once }, { label: "$5 a month", href: monthly }] as b (b.label)}
        {#if b.href}
          <a class="button" href={b.href} rel="noopener">{b.label}</a>
        {:else}
          <span class="button off" aria-disabled="true">{b.label}</span>
        {/if}
      {/each}
    </div>
    <p class="small fine">
      {once && monthly ? "Payments go through Stripe." : "Payments go through Stripe. These links are not set up yet."}
    </p>
  </div></div>
</section>

<style>
  .support {
    background: var(--yellow);
    color: var(--ink);
  }
  .inner {
    padding: 28px 0 30px;
    max-width: var(--read);
  }
  h2,
  h3 {
    font-size: 1.75rem;
    margin-bottom: 10px;
  }
  .buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin: 18px 0 12px;
  }
  .off {
    cursor: not-allowed;
    text-decoration: none;
  }
  .fine {
    margin: 0;
  }
</style>
