<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<!-- Copyright (c) 2026 GibblyGobbly -->
<script>
  import { page } from '$app/state';
  import Toc from './Toc.svelte';

  // side: the sidebar's links.
  let { side, children, prose = true, toc = true } = $props();
  let body = $state();
  let open = $state(false);
  $effect(() => {
    page.url.pathname;
    open = false;
  });
</script>

<div class="docs">
  <button class="menu" type="button" aria-expanded={open} onclick={() => (open = !open)}>
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 7h16M4 12h10M4 17h13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    Contents
  </button>
  <aside class="side" class:open>{@render side()}</aside>
  <article class="content" class:prose bind:this={body}>
    {@render children()}
  </article>
  <div class="toc">{#if toc}<Toc root={body} />{/if}</div>
</div>

<style>
  .docs {
    display: grid;
    grid-template-columns: 17rem minmax(0, 1fr) 15rem;
    align-items: start;
    max-width: 96rem;
    margin-inline: auto;
  }
  .side {
    position: sticky;
    top: var(--header);
    height: calc(100vh - var(--header));
    overflow: auto;
    padding: 1.6rem 1rem 3rem 1.5rem;
    border-right: 1px solid var(--border);
  }
  .menu { display: none; }
  .content { min-width: 0; max-width: none; padding: 2.6rem 3.5rem 2rem; }
  .content > :global(*) { max-width: 100%; }
  .content > :global(p), .content > :global(ul), .content > :global(ol), .content > :global(h2), .content > :global(h3) { max-width: var(--measure); }
  .toc { position: sticky; top: calc(var(--header) + 2.6rem); padding-right: 1.5rem; }
  @media (max-width: 78rem) {
    .docs { grid-template-columns: 16rem minmax(0, 1fr); }
    .toc { display: none; }
  }
  @media (max-width: 60rem) {
    .docs { grid-template-columns: minmax(0, 1fr); }
    .menu {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      position: sticky;
      top: var(--header);
      z-index: 5;
      width: 100%;
      padding: 0.65rem 1.25rem;
      font-weight: 600;
      font-size: 0.9rem;
      color: var(--ink);
      background: var(--header-bg);
      backdrop-filter: blur(10px);
      border: 0;
      border-bottom: 1px solid var(--border);
    }
    .side { display: none; position: static; height: auto; border-right: 0; border-bottom: 1px solid var(--border); padding: 1rem 1.25rem; }
    .side.open { display: block; }
    .content { padding: 2rem 1.25rem; }
  }
</style>
