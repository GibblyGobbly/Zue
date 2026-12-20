<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<!-- Copyright (c) 2026 GibblyGobbly -->
<script>
  import { page } from '$app/state';
  import { tick } from 'svelte';

  // root: the element whose h2 headings are listed.
  let { root } = $props();
  let items = $state([]);
  let active = $state('');

  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  $effect(() => {
    page.url.pathname;
    if (!root) return;
    let observer;
    tick().then(() => {
      const heads = [...root.querySelectorAll('h2')];
      const used = new Set();
      items = heads.map((h) => {
        if (!h.id) {
          let id = slug(h.textContent) || 'section';
          while (used.has(id) || document.getElementById(id)) id += '-x';
          h.id = id;
        }
        used.add(h.id);
        return { id: h.id, text: h.textContent };
      });
      active = items[0]?.id ?? '';
      observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) active = e.target.id;
        },
        { rootMargin: '-80px 0px -70% 0px' }
      );
      heads.forEach((h) => observer.observe(h));
    });
    return () => observer?.disconnect();
  });
</script>

{#if items.length > 1}
  <nav class="toc" aria-label="On this page">
    <p class="cap">On this page</p>
    <ul>
      {#each items as it}
        <li><a href="#{it.id}" class:on={active === it.id}>{it.text}</a></li>
      {/each}
    </ul>
  </nav>
{/if}

<style>
  .cap { margin: 0 0 0.6rem; font-size: 0.8rem; font-weight: 600; color: var(--ink); }
  ul { list-style: none; margin: 0; padding: 0; border-left: 1px solid var(--border); }
  a {
    display: block;
    margin-left: -1px;
    padding: 0.22rem 0 0.22rem 0.9rem;
    border-left: 2px solid transparent;
    color: var(--mute);
    font-size: 0.85rem;
    line-height: 1.45;
    text-decoration: none;
  }
  a:hover { color: var(--ink); }
  a.on { color: var(--blue); border-left-color: var(--blue); }
</style>
