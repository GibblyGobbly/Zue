<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<!-- Copyright (c) 2026 GibblyGobbly -->
<script>
  let { title, lead } = $props();
</script>

<header class="head">
  <h1>{title}</h1>
  {#if lead}<p class="lead">{lead}</p>{/if}
</header>

<style>
  .head { margin-bottom: 2.2rem; }
  .lead { margin: 0.8rem 0 0; font-size: 1.15rem; line-height: 1.6; color: var(--mute); max-width: 60ch; }
  .head + :global(h2) { margin-top: 0; }
</style>
