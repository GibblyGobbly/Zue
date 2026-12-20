<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<!-- Copyright (c) 2026 GibblyGobbly -->
<script>
  import { page } from '$app/state';
  import { base } from '$app/paths';
  import ThemeToggle from './ThemeToggle.svelte';

  const links = [
    { href: '/learn/hello-world/', label: 'Learn', match: '/learn' },
    { href: '/reference/', label: 'Reference', match: '/reference' },
    { href: '/internals/memory/', label: 'Internals', match: '/internals' },
    { href: '/playground/', label: 'Playground', match: '/playground' }
  ];
  let open = $state(false);
</script>

<header>
  <div class="bar">
    <a class="mark" href="{base}/" aria-label="Zue, home">
      <span class="logo" aria-hidden="true">Z</span>
      <span class="word">Zue</span>
    </a>
    <nav id="nav" class:open aria-label="Main">
      {#each links as l}
        <a href="{base}{l.href}" class:here={page.url.pathname.startsWith(base + l.match)} aria-current={page.url.pathname.startsWith(base + l.match) ? 'page' : undefined} onclick={() => (open = false)}>{l.label}</a>
      {/each}
    </nav>
    <div class="right">
      <a class="icon" href="https://github.com/GibblyGobbly/Zue" aria-label="Zue on GitHub">
        <svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
      </a>
      <ThemeToggle />
      <button class="burger" type="button" aria-expanded={open} aria-controls="nav" aria-label="Menu" onclick={() => (open = !open)}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </div>
  </div>
</header>

<style>
  header {
    position: sticky;
    top: 0;
    z-index: 20;
    height: var(--header);
    background: var(--header-bg);
    backdrop-filter: saturate(1.6) blur(12px);
    -webkit-backdrop-filter: saturate(1.6) blur(12px);
    border-bottom: 1px solid var(--border);
  }
  .bar { display: flex; align-items: center; gap: 2rem; height: 100%; padding-inline: 1.5rem; }
  .mark { display: inline-flex; align-items: center; gap: 0.55rem; color: var(--ink); text-decoration: none; }
  .logo {
    display: grid;
    place-items: center;
    width: 1.9rem;
    height: 1.9rem;
    border-radius: 8px;
    background: var(--blue);
    color: var(--blue-ink);
    font-weight: 800;
    font-size: 1.05rem;
  }
  .word { font-weight: 700; font-size: 1.15rem; letter-spacing: -0.02em; }
  nav { display: flex; gap: 0.25rem; }
  nav a {
    color: var(--mute);
    font-size: 0.95rem;
    font-weight: 500;
    padding: 0.4rem 0.75rem;
    border-radius: 8px;
    text-decoration: none;
  }
  nav a:hover { color: var(--ink); background: var(--slab); }
  nav a.here { color: var(--ink); font-weight: 600; }
  .right { display: flex; align-items: center; gap: 0.4rem; margin-left: auto; }
  .icon, .burger {
    display: grid;
    place-items: center;
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 8px;
    color: var(--mute);
    background: transparent;
    border: 0;
  }
  .icon:hover, .burger:hover { color: var(--ink); background: var(--slab); }
  .burger { display: none; }
  @media (max-width: 52rem) {
    .burger { display: grid; }
    nav {
      display: none;
      position: absolute;
      left: 0;
      right: 0;
      top: var(--header);
      flex-direction: column;
      background: var(--paper);
      border-bottom: 1px solid var(--border);
      padding: 0.6rem 1rem 1rem;
      box-shadow: var(--shadow);
    }
    nav.open { display: flex; }
  }
</style>
