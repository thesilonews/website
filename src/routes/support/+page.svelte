<script lang="ts">
  import Meta from "#lib/components/Meta.svelte";
  import Support from "#lib/components/Support.svelte";
</script>

<Meta title="Support" description="Help pay for The Silo's records and time: once, or $5 a month." path="/support" />

<h1 class="visually-hidden">Support The Silo</h1>
<div class="space"></div>
<Support headingLevel={2} />
<div class="wrap note">
  <p class="small">
    The Silo is not a nonprofit. Support goes to one person's time and the cost of getting records.
  </p>
</div>

<style>
  .space {
    height: 40px;
  }
  .note {
    padding-top: 16px;
    padding-bottom: 56px;
  }
  .note p {
    max-width: var(--read);
    margin: 0;
  }
</style>
