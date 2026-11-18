<script lang="ts">
  import { page } from "$app/state";
</script>

<svelte:head>
  <title>{page.status === 404 ? "Not found" : "Something went wrong"} | The Silo</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<div class="wrap page">
  <h1>{page.status === 404 ? "Nothing at this address" : "Something went wrong"}</h1>
  <p>
    {page.status === 404
      ? "Check the spelling from the end of the video, or find the story on the home page."
      : "Try again in a moment, or go to the home page."}
  </p>
  <p><a class="button" href="/">Every story</a></p>
</div>

<style>
  .page {
    padding-top: 48px;
    padding-bottom: 64px;
  }
  h1 {
    font-size: clamp(2rem, 6vw, 3rem);
    margin-bottom: 12px;
  }
</style>
