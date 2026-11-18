<script lang="ts">
  import Mark from "$lib/brand/Mark.svelte";
  import Wordmark from "$lib/brand/Wordmark.svelte";
  import { page } from "$app/state";

  const nav = [
    { href: "/about", label: "About" },
    { href: "/support", label: "Support" },
  ];
</script>

<header class="band">
  <div class="wrap row">
    <a class="home" href="/" aria-label="The Silo, home">
      <Mark size={46} />
      <Wordmark height={26} />
    </a>
    <nav aria-label="Site">
      {#each nav as item (item.href)}
        <a href={item.href} aria-current={page.url.pathname === item.href ? "page" : undefined}>{item.label}</a>
      {/each}
    </nav>
  </div>
</header>

<style>
  .band {
    background: var(--field);
    color: var(--ink);
  }
  .row {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
    padding-top: 14px;
    padding-bottom: 14px;
  }
  .home {
    display: flex;
    align-items: flex-end;
    gap: 12px;
    color: var(--ink);
    text-decoration: none;
  }
  nav {
    display: flex;
    gap: 4px;
  }
  nav a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 10px;
    font-weight: 700;
    font-size: 1.0625rem;
    text-decoration: none;
  }
  nav a:hover,
  nav a[aria-current="page"] {
    text-decoration: underline;
    text-decoration-thickness: 2px;
  }
  nav a:last-child {
    margin-right: -10px;
  }
  @media (max-width: 380px) {
    .home :global(svg:first-child) {
      display: none;
    }
  }
</style>
