<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<!-- Copyright (c) 2026 GibblyGobbly -->
<script>
  import { page } from '$app/state';
  import { base } from '$app/paths';

  // groups: [{ name, pages: [{ slug, title }] }]. area: "learn" or "internals".
  let { groups, area, label, numbered = false } = $props();
  const path = $derived(page.url.pathname.replace(base, ''));
  const here = (slug) => path === `/${area}/${slug}/`;
  let count = 0;
  const numbers = {};
  for (const g of groups) for (const p of g.pages) numbers[p.slug] = ++count;
</script>

<nav aria-label={label}>
  {#each groups as g}
    <section>
      <h2>{g.name}</h2>
      <ul>
        {#each g.pages as p}
          <li>
            <a href="{base}/{area}/{p.slug}/" class:here={here(p.slug)} aria-current={here(p.slug) ? 'page' : undefined}>
              {#if numbered}<span class="n">{numbers[p.slug]}</span>{/if}{p.title}
            </a>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</nav>

<style>
  section + section { margin-top: 1.4rem; }
  h2 { font-size: 0.8rem; font-weight: 650; letter-spacing: 0; color: var(--ink); margin: 0 0 0.35rem 0.6rem; }
  ul { list-style: none; margin: 0; padding: 0; }
  a {
    display: flex;
    gap: 0.5rem;
    padding: 0.3rem 0.6rem;
    border-radius: 6px;
    color: var(--mute);
    font-size: 0.9rem;
    line-height: 1.4;
    text-decoration: none;
  }
  a:hover { color: var(--ink); background: var(--slab); }
  a.here { color: var(--blue); background: var(--blue-soft); font-weight: 600; }
  .n { min-width: 1.3rem; font-family: var(--mono); font-size: 0.75rem; opacity: 0.6; padding-top: 0.12rem; }
</style>
