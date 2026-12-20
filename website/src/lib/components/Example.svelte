<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<!-- Copyright (c) 2026 GibblyGobbly -->
<script>
  import { getExample, runExample, strip } from '$lib/runner.js';
  import Editor from './Editor.svelte';
  import Terminal from './Terminal.svelte';

  // A program that can be edited and run. Its output was recorded from the real compiler.
  // shown: show the recorded output at once, without waiting for RUN.
  let { id, title = '', shown = false } = $props();
  const rec = getExample(id);
  const names = Object.keys(rec.files);
  const fresh = () => Object.fromEntries(names.map((n) => [n, strip(rec.files[n])]));
  let files = $state(fresh());
  let active = $state(names[0]);
  let result = $state(shown ? { stdout: rec.stdout, stderr: rec.stderr, status: rec.status, source: 'recorded' } : null);
  let running = $state(false);
  const command = `${Object.entries(rec.env ?? {}).map(([k, v]) => `${k}=${v} `).join('')}zue run main.zu`;
  const changed = $derived(names.some((n) => files[n] !== strip(rec.files[n])));

  async function run() {
    running = true;
    result = await runExample(id, files);
    running = false;
  }

  function reset() {
    files = fresh();
    result = null;
  }
</script>

<section class="ex">
  <div class="bar">
    {#if names.length > 1}
      <div class="tabs" role="tablist">
        {#each names as n}
          <button type="button" role="tab" aria-selected={active === n} class:on={active === n} onclick={() => (active = n)}>{n}</button>
        {/each}
      </div>
    {:else}
      <span class="file">{title || names[0]}</span>
    {/if}
    <div class="actions">
      {#if changed}<button type="button" class="mini" onclick={reset}>reset</button>{/if}
      <button type="button" class="mini go" onclick={run} disabled={running}>run</button>
    </div>
  </div>
  <div class="editor"><Editor bind:value={files[active]} label={active} /></div>
  <Terminal {command} {result} {running} />
</section>

<style>
  .ex { margin: 1.8rem 0; border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; box-shadow: var(--shadow-sm); background: var(--code-bg); }
  .bar {
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    min-height: 2.5rem;
    background: var(--slab);
    border-bottom: 1px solid var(--border);
  }
  .file { display: flex; align-items: center; font-family: var(--mono); font-size: 0.8rem; color: var(--mute); padding: 0 1rem; }
  .tabs { display: flex; flex-wrap: wrap; }
  .tabs button {
    font-family: var(--mono);
    font-size: 0.8rem;
    background: transparent;
    color: var(--mute);
    border: 0;
    border-bottom: 2px solid transparent;
    padding: 0 1rem;
  }
  .tabs button:hover { color: var(--ink); }
  .tabs button.on { color: var(--ink); border-bottom-color: var(--blue); }
  .actions { display: flex; align-items: center; gap: 0.35rem; padding-right: 0.5rem; }
  .mini {
    font-family: var(--display);
    font-size: 0.8rem;
    font-weight: 600;
    background: transparent;
    color: var(--mute);
    border: 1px solid var(--border);
    border-radius: 999px;
    padding: 0.2rem 0.75rem;
  }
  .mini:hover { color: var(--ink); background: var(--paper); }
  .mini.go { background: var(--blue); border-color: var(--blue); color: var(--blue-ink); }
  .mini.go:hover { background: var(--blue-hover); border-color: var(--blue-hover); }
  .mini:disabled { opacity: 0.5; }
  .editor { position: relative; }
  .ex :global(.term) { border: 0; border-top: 1px solid var(--border); border-radius: 0; box-shadow: none; margin: 0; }
</style>
