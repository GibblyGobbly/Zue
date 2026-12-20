<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<!-- Copyright (c) 2026 GibblyGobbly -->
<script>
  import { page } from '$app/state';
  import { base } from '$app/paths';
  import { groups, lessons } from '$lib/content/nav.js';
  import DocShell from '$lib/components/DocShell.svelte';
  import SideNav from '$lib/components/SideNav.svelte';
  import PrevNext from '$lib/components/PrevNext.svelte';

  let { children } = $props();
  const path = $derived(page.url.pathname.replace(base, ''));
  const index = $derived(lessons.findIndex((l) => path === `${l.href}/`));
</script>

<DocShell>
  {#snippet side()}<SideNav {groups} area="learn" label="Tutorial" numbered />{/snippet}
  {@render children()}
  <PrevNext prev={lessons[index - 1]} next={lessons[index + 1]} />
</DocShell>
