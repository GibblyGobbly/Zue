<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<!-- Copyright (c) 2026 GibblyGobbly -->
<script>
  // kind: "rule" (a language rule), "trap" (a mistake that is easy to make), "note" (extra detail)
  let { kind = 'note', title = '', children } = $props();
  const labels = { rule: 'Rule', trap: 'Watch out', note: 'Note' };
</script>

<aside class={kind}>
  <p class="label">{labels[kind]}{title ? `: ${title}` : ''}</p>
  <div class="body">{@render children?.()}</div>
</aside>

<style>
  aside {
    --tone: var(--mute);
    --tint: var(--slab);
    border-left: 3px solid var(--tone);
    background: var(--tint);
    border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
    padding: 0.9rem 1.15rem;
    margin-block: 1.6rem;
  }
  .rule { --tone: var(--blue); --tint: var(--blue-soft); }
  .trap { --tone: var(--hazard); --tint: var(--hazard-soft); }
  .label { margin: 0 0 0.35rem; font-size: 0.85rem; font-weight: 650; color: var(--tone); }
  .body :global(p) { margin: 0; }
  .body :global(p + p) { margin-top: 0.7rem; }
</style>
