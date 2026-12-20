<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<!-- Copyright (c) 2026 GibblyGobbly -->
<script>
  import Example from './Example.svelte';

  // tabs: [{ label, id }]. Each tab is a recorded, runnable example.
  let { tabs } = $props();
  let current = $state(0);
</script>

<div class="tabs" role="tablist" aria-label="Syntax samples">
  {#each tabs as t, i}
    <button type="button" role="tab" aria-selected={current === i} class:on={current === i} onclick={() => (current = i)}>{t.label}</button>
  {/each}
</div>
{#key current}
  <Example id={tabs[current].id} shown />
{/key}

<style>
  .tabs { display: inline-flex; flex-wrap: wrap; gap: 0.25rem; padding: 0.25rem; border-radius: 999px; background: var(--slab); border: 1px solid var(--border); }
  button {
    font-weight: 600;
    font-size: 0.9rem;
    background: transparent;
    color: var(--mute);
    border: 0;
    border-radius: 999px;
    padding: 0.35rem 1rem;
  }
  button:hover { color: var(--ink); }
  button.on { background: var(--paper); color: var(--ink); box-shadow: var(--shadow-sm); }
</style>
