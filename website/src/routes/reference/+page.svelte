<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<!-- Copyright (c) 2026 GibblyGobbly -->
<script>
  import { base } from '$app/paths';
  import ref from '$lib/generated/reference.json';

  const names = (sig) => [...new Set([...sig.replace(/`/g, '').matchAll(/([A-Za-z_][A-Za-z0-9_]*)\s*\(/g)].map((m) => m[1]))];
</script>

<svelte:head><title>Reference · Zue</title></svelte:head>

<h1 class="title">Reference</h1>

<div class="cats">
  {#each ref.categories as c}
    <section>
      <h2><a href="{base}/reference/{c.slug}/">{c.title}</a></h2>
      <p class="blurb">{c.blurb}</p>
      <p class="names">
        {#each c.entries as e}
          {#each names(e.sig) as n}<a href="{base}/reference/{c.slug}/#{e.id}">{n}</a>{' '}{/each}
        {/each}
      </p>
    </section>
  {/each}
</div>

<style>
  .title { margin-bottom: 1.6rem; }
  .cats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 2.5rem; }
  section { border-top: 1px solid var(--border); padding: 1rem 0 1.4rem; }
  h2 { font-size: 1.4rem; text-transform: none; font-stretch: 100%; }
  h2 a { text-decoration: none; }
  .blurb { margin: 0.3rem 0 0.7rem; color: var(--mute); }
  .names { margin: 0; display: flex; flex-wrap: wrap; gap: 0.35rem 0.5rem; }
  .names a {
    font-family: var(--mono);
    font-size: 0.86rem;
    text-decoration: none;
    background: var(--slab);
    color: var(--ink);
    border-radius: 6px;
    padding: 0.1rem 0.5rem;
  }
  .names a:hover { background: var(--blue-soft); color: var(--blue); text-decoration: none; }
  @media (max-width: 52rem) { .cats { grid-template-columns: 1fr; } }
</style>
