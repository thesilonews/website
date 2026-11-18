<script lang="ts">
  // Buttondown's plain embed form: a standard HTML form posting to Buttondown, no server and no API key.
  // Buttondown asks that this endpoint be a form action, not a fetch, so subscribers can finish its CAPTCHA
  // (docs.buttondown.com/building-your-subscriber-base, read 2026-11-17).
  import { buttondownAction } from "#lib/site.ts";

  const action = buttondownAction();
</script>

<section id="newsletter" class="band" aria-labelledby="newsletter-heading">
  <div class="wrap inner">
    <h2 id="newsletter-heading">Get the next one by email</h2>
    <p>A short note when a new video and its sources go up. Nothing else.</p>
    {#if action}
      <form {action} method="post" class="form">
        <label for="newsletter-email" class="small">Email address</label>
        <div class="row">
          <input id="newsletter-email" type="email" name="email" autocomplete="email" required />
          <input type="hidden" name="embed" value="1" />
          <button class="button" type="submit">Sign up</button>
        </div>
      </form>
      <p class="small fine">Sent through Buttondown. Unsubscribe from any email.</p>
    {:else}
      <p class="small fine">The newsletter sign-up is not set up yet.</p>
    {/if}
  </div>
</section>

<style>
  .band {
    background: var(--field);
    color: var(--ink);
  }
  .inner {
    padding-top: 32px;
    padding-bottom: 36px;
  }
  h2 {
    font-size: 1.75rem;
    margin-bottom: 8px;
  }
  .form {
    max-width: 32rem;
  }
  label {
    display: block;
    margin-bottom: 6px;
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  input[type="email"] {
    flex: 1 1 14rem;
    min-width: 0;
    min-height: 48px;
    padding: 10px 12px;
    border: 0;
    background: var(--paper);
    color: var(--ink);
    font: inherit;
  }
  .fine {
    margin: 10px 0 0;
  }
</style>
