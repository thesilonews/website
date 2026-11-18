<script lang="ts">
  // The old site's /newsletter address, kept as a page so links to it still land on the sign-up. The same form sits at
  // the bottom of the home page.
  import Meta from "#lib/components/Meta.svelte";
  import Newsletter from "#lib/components/Newsletter.svelte";
</script>

<Meta title="Newsletter" description="A short email when a new Silo video and its sources go up." path="/newsletter" />

<h1 class="visually-hidden">The Silo newsletter</h1>
<div class="space"></div>
<Newsletter />
<div class="space"></div>

<style>
  .space {
    height: 40px;
  }
</style>
