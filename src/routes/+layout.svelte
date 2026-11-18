<script lang="ts">
  import "../app.css";
  import Header from "$lib/components/Header.svelte";
  import Footer from "$lib/components/Footer.svelte";

  let { children } = $props();
</script>

<a class="skip small" href="#main">Skip to the content</a>
<Header />
<main id="main">
  {@render children()}
</main>
<Footer />

<style>
  .skip {
    position: absolute;
    left: 8px;
    top: -60px;
    padding: 10px 14px;
    background: var(--ink);
    color: var(--paper);
    z-index: 10;
  }
  .skip:focus {
    top: 8px;
  }
</style>
