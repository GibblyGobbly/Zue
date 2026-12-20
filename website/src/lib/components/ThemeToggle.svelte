<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<!-- Copyright (c) 2026 GibblyGobbly -->
<script>
  import { onMount } from 'svelte';
  import { theme, loadTheme, setTheme } from '$lib/theme.svelte.js';

  const next = { auto: 'light', light: 'dark', dark: 'auto' };
  const names = { auto: 'system theme', light: 'light theme', dark: 'dark theme' };
  onMount(loadTheme);
</script>

<button type="button" class="toggle" aria-label="Colour theme: {names[theme.mode]}. Change it" title="Theme: {theme.mode}" onclick={() => setTheme(next[theme.mode])}>
  {#if theme.mode === 'light'}
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
  {:else if theme.mode === 'dark'}
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>
  {:else}
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 20h8M12 16v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
  {/if}
</button>

<style>
  .toggle {
    display: grid;
    place-items: center;
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 8px;
    color: var(--mute);
    background: transparent;
    border: 0;
  }
  .toggle:hover { color: var(--ink); background: var(--slab); }
</style>
