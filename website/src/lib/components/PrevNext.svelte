<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<!-- Copyright (c) 2026 GibblyGobbly -->
<script>
  import { base } from '$app/paths';
  let { prev, next } = $props();
</script>

<nav class="pn" aria-label="Previous and next">
  {#if prev}
    <a class="p" href="{base}{prev.href}/"><span>Previous</span>{prev.title}</a>
  {:else}<span></span>{/if}
  {#if next}
    <a class="n" href="{base}{next.href}/"><span>Next</span>{next.title}</a>
  {/if}
</nav>

<style>
  .pn { display: flex; justify-content: space-between; gap: 1rem; margin-top: 4rem; padding-top: 1.6rem; border-top: 1px solid var(--border); max-width: 100%; }
  a {
    display: block;
    flex: 1;
    max-width: 22rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 0.8rem 1.1rem;
    text-decoration: none;
    font-weight: 600;
    color: var(--ink);
    line-height: 1.3;
    transition: border-color 120ms;
  }
  a:hover { border-color: var(--blue); text-decoration: none; }
  a span { display: block; font-size: 0.8rem; font-weight: 500; color: var(--mute); margin-bottom: 0.2rem; }
  .n { text-align: right; margin-left: auto; }
</style>
