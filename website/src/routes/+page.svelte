<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<!-- Copyright (c) 2026 GibblyGobbly -->
<script>
  import { base } from '$app/paths';
  import Example from '$lib/components/Example.svelte';
  import SyntaxTabs from '$lib/components/SyntaxTabs.svelte';
  import Bars from '$lib/components/Bars.svelte';

  const tabs = [
    { label: 'Text', id: 'strings-basic' },
    { label: 'Closures', id: 'func-closure' },
    { label: 'Records', id: 'template-basic' },
    { label: 'Threads', id: 'threads-pipeline' },
    { label: 'Unsafe', id: 'unsafe-basic' }
  ];

  const points = [
    {
      title: 'Errors that point at the problem',
      text: 'Zue shows the line, underlines the part that is wrong and gives a hint. A file with five mistakes shows all five at once.',
      href: '/learn/errors/'
    },
    {
      title: 'Every type known before it runs',
      text: 'Parameters have types, and the compiler checks every call. A wrong type stops the build, not your program halfway through.',
      href: '/learn/types/'
    },
    {
      title: 'No memory to free',
      text: 'A garbage collector cleans up on its own thread while your program keeps running.',
      href: '/internals/gc/'
    },
    {
      title: 'Wrong numbers stop the program',
      text: 'Overflow, division by zero and the square root of -1 are errors, never a silent wrong value.',
      href: '/learn/numbers/'
    },
    {
      title: 'Thousands of threads',
      text: 'Blue threads share nothing and talk over channels. One test starts twenty thousand of them.',
      href: '/learn/blue-threads/'
    },
    {
      title: 'Written in itself',
      text: 'The compiler and the runtime inside every program are Zue programs, built to native code through LLVM.',
      href: '/internals/self-hosting/'
    }
  ];
</script>

<svelte:head>
  <title>Zue: simple, fast, fun</title>
  <meta name="description" content="Zue is a simple, fast and fun programming language that reads like JavaScript and runs as native code." />
</svelte:head>

<section class="hero">
  <div class="glow" aria-hidden="true"></div>
  <div class="wrap center">
    <a class="badge" href="{base}/learn/conversions/"><span>New</span> Zue 2: typed parameters and conversions</a>
    <h1>Simple. Fast. <span class="accent">Fun.</span></h1>
    <p class="sub">A language that reads like JavaScript and runs as native code.</p>
    <p class="go">
      <a class="btn primary" href="{base}/learn/hello-world/">Get started</a>
      <a class="btn" href="{base}/playground/">Try it in the browser</a>
    </p>
    <pre class="install"><span class="dim">$</span> git clone https://github.com/GibblyGobbly/Zue.git zue &amp;&amp; cd zue &amp;&amp; make</pre>
  </div>
</section>

<section class="wrap showcase">
  <div class="text">
    <h2>Write it like JavaScript.<br />Get a native program.</h2>
    <p>No semicolons, no header files, no build scripts. <code>zue run</code> turns the file into a native program.</p>
  </div>
  <div class="code"><Example id="home-tour" shown /></div>
</section>

<section class="wrap features" aria-labelledby="why">
  <h2 id="why">Why Zue</h2>
  <div class="grid">
    {#each points as p}
      <a class="card" href="{base}{p.href}">
        <h3>{p.title}</h3>
        <p>{p.text}</p>
      </a>
    {/each}
  </div>
</section>

<section class="wrap syntax">
  <h2>More programs to try</h2>
  <SyntaxTabs {tabs} />
</section>

<section class="band">
  <div class="wrap gc">
    <div class="gcnote">
      <h2>Cleanup that does not get in the way</h2>
      <p>Longest pause in a 20 second run that keeps millions of rows in memory, next to the same program in Go.</p>
      <p class="small">One machine, one run each; Zue used more memory than Go in this test.</p>
      <a class="btn" href="{base}/internals/gc-measured/">See the full numbers</a>
    </div>
    <div class="bars">
      <Bars unit=" ms" items={[
        { label: 'Zue, 4.8 M rows', value: 0.56, tone: 'blue' },
        { label: 'Go, 4.8 M rows', value: 11.8 },
        { label: 'Zue, 19 M rows', value: 1.01, tone: 'blue' },
        { label: 'Go, 19 M rows', value: 3.1 }
      ]} />
    </div>
  </div>
</section>

<style>
  .hero { position: relative; overflow: hidden; padding-block: 6rem 4.5rem; }
  .glow {
    position: absolute;
    inset: -40% -10% auto;
    height: 70rem;
    background: radial-gradient(closest-side, color-mix(in srgb, var(--blue) 16%, transparent), transparent);
    pointer-events: none;
  }
  .center { position: relative; text-align: center; display: flex; flex-direction: column; align-items: center; }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    margin: 0 0 1.8rem;
    padding: 0.3rem 0.9rem 0.3rem 0.35rem;
    font-size: 0.85rem;
    color: var(--mute);
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--paper);
    text-decoration: none;
    text-align: left;
  }
  .badge:hover { color: var(--ink); text-decoration: none; border-color: color-mix(in srgb, var(--blue) 40%, var(--border)); }
  .badge span { background: var(--blue-soft); color: var(--blue); font-weight: 650; border-radius: 999px; padding: 0.1rem 0.6rem; }
  h1 { font-size: clamp(2.6rem, 6.6vw, 4.6rem); font-weight: 750; line-height: 1.05; letter-spacing: -0.035em; }
  .accent { color: var(--blue); }
  .sub { font-size: 1.2rem; line-height: 1.6; color: var(--mute); max-width: 42rem; margin: 1.5rem 0 0; }
  .go { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.8rem; margin: 2.2rem 0 0; }
  .install {
    margin: 2.2rem 0 0;
    max-width: 100%;
    overflow-x: auto;
    font-size: 0.85rem;
    padding: 0.7rem 1.2rem;
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    background: var(--slab);
  }
  .dim { color: var(--mute); user-select: none; }

  .showcase { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 4rem; align-items: center; padding-block: 3rem 4rem; }
  .showcase h2, .features h2, .syntax h2, .gcnote h2 { font-size: clamp(1.7rem, 3.2vw, 2.3rem); font-weight: 700; letter-spacing: -0.025em; }
  .showcase p { color: var(--mute); font-size: 1.08rem; margin: 1.2rem 0 0; max-width: 42ch; }
  .small { font-size: 0.92rem !important; }
  .code :global(.ex) { margin: 0; box-shadow: var(--shadow); }

  .features { padding-block: 3rem; }
  .features h2 { text-align: center; margin-bottom: 2.4rem; }
  .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.2rem; }
  .card {
    display: flex;
    flex-direction: column;
    padding: 1.5rem 1.5rem 1.3rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--paper);
    color: var(--ink);
    text-decoration: none;
    transition: border-color 150ms, box-shadow 150ms, transform 150ms;
  }
  .card:hover { text-decoration: none; border-color: color-mix(in srgb, var(--blue) 45%, var(--border)); box-shadow: var(--shadow); transform: translateY(-2px); }
  .card h3 { font-size: 1.1rem; font-weight: 650; }
  .card p { color: var(--mute); margin: 0.6rem 0 0; font-size: 0.95rem; }

  .syntax { padding-block: 3rem; }
  .syntax h2 { margin-bottom: 1.4rem; }

  .band { margin-top: 3rem; background: var(--slab); border-block: 1px solid var(--border); }
  .gc { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 4rem; padding-block: 4.5rem; align-items: center; }
  .gcnote p { color: var(--mute); max-width: 46ch; margin: 1rem 0; }
  .gcnote .btn { margin-top: 0.6rem; }
  .bars { background: var(--paper); border: 1px solid var(--border); border-radius: var(--radius); padding: 1.6rem; box-shadow: var(--shadow-sm); }


  @media (max-width: 62rem) {
    .showcase, .gc { grid-template-columns: 1fr; gap: 2rem; }
    .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 40rem) {
    .hero { padding-block: 4rem 3rem; }
    .grid { grid-template-columns: 1fr; }
  }
</style>
