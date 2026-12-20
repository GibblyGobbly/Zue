<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<!-- Copyright (c) 2026 GibblyGobbly -->
<script>
  import { page } from '$app/state';
  import { base } from '$app/paths';
  import ref from '$lib/generated/reference.json';
  import DocShell from '$lib/components/DocShell.svelte';
  import ReferenceSearch from '$lib/components/ReferenceSearch.svelte';

  let { children } = $props();
  const path = $derived(page.url.pathname.replace(base, ''));
  const language = [
    { slug: 'keywords', title: 'Keywords' },
    { slug: 'operators', title: 'Operators' },
    { slug: 'error-codes', title: 'Error codes' },
    { slug: 'commands', title: 'Commands' },
    { slug: 'environment', title: 'Environment variables' }
  ];
  const here = (slug) => path === `/reference/${slug}/`;
</script>

<DocShell prose={false} toc={false}>
  {#snippet side()}
    <nav aria-label="Reference">
      <a class="home" href="{base}/reference/" class:here={path === '/reference/'}>Overview</a>
      <h2>Functions</h2>
      <ul>
        {#each ref.categories as c}
          <li><a href="{base}/reference/{c.slug}/" class:here={here(c.slug)}>{c.title}</a></li>
        {/each}
      </ul>
      <h2>The language</h2>
      <ul>
        {#each language as l}
          <li><a href="{base}/reference/{l.slug}/" class:here={here(l.slug)}>{l.title}</a></li>
        {/each}
      </ul>
    </nav>
  {/snippet}
  <ReferenceSearch />
  {@render children()}
</DocShell>

<style>
  h2 { font-size: 0.8rem; font-weight: 650; letter-spacing: 0; margin: 1.4rem 0 0.35rem 0.6rem; }
  ul { list-style: none; margin: 0; padding: 0; }
  a { display: block; padding: 0.3rem 0.6rem; border-radius: 6px; color: var(--mute); font-size: 0.9rem; line-height: 1.4; text-decoration: none; }
  a:hover { color: var(--ink); background: var(--slab); }
  a.here { color: var(--blue); background: var(--blue-soft); font-weight: 600; }
  .home { font-weight: 600; color: var(--ink); }
</style>
