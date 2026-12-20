<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<!-- Copyright (c) 2026 GibblyGobbly -->
<script>
  import LessonHead from '$lib/components/LessonHead.svelte';
  import Example from '$lib/components/Example.svelte';
  import Callout from '$lib/components/Callout.svelte';
</script>

<svelte:head><title>Conversions and missing values · Learn Zue</title></svelte:head>

<LessonHead title="Conversions and missing values" lead="Turn text into a number with as, and say what happens when a value is not there." />

<h2>Converting with as</h2>

<p>
  A number you write in the code is already a number: <code>let n = 42</code> needs no conversion. Convert when a value
  arrives as the wrong type, most often text from <code>input()</code>, a file or <code>split</code>.
</p>

<Example id="convert-basics" />

<div class="table-scroll">
  <table>
    <thead><tr><th>You have</th><th>Write</th></tr></thead>
    <tbody>
      <tr><td>Text that holds a number</td><td><code>text as int</code>, <code>text as float</code></td></tr>
      <tr><td>A number you want as text</td><td><code>n as string</code></td></tr>
      <tr><td>An int where a float is wanted</td><td><code>n as float</code> or <code>float(n)</code></td></tr>
      <tr><td>A float you want as an int</td><td><code>round</code>, <code>floor</code>, <code>ceil</code> or <code>trunc</code> first; <code>int(2.5)</code> is an error</td></tr>
    </tbody>
  </table>
</div>

<p>
  <code>x as int</code> is the same as <code>int(x)</code>, and so on for <code>float</code> and <code>string</code>.
  <code>as</code> binds tighter than any operator, so <code>a + b as int</code> is <code>a + (b as int)</code>.
</p>

<Callout kind="rule" title="exact or an error">
  <p>
    A conversion keeps the value exactly, or it stops the program with an error. Text that is not a whole number does not
    become 0.
  </p>
</Callout>

<Example id="convert-wrong" shown />

<h2>When a value may be missing</h2>

<p>
  When a conversion may fail, or a key may not be in a map, say what happens instead of stopping. After <code>let</code>,
  <code>else</code> takes a block that runs when the value is missing; it must leave with <code>return</code>,
  <code>break</code>, <code>continue</code> or <code>exit()</code>, so the name always holds a value after the line.
  <code>if (let ...)</code> gives the name only inside its first block.
</p>

<Example id="convert-else" />

<div class="table-scroll">
  <table>
    <thead><tr><th>Value</th><th>Missing when</th></tr></thead>
    <tbody>
      <tr><td><code>x as int</code>, <code>x as float</code></td><td>the value has no int or float of the same value</td></tr>
      <tr><td><code>m[key]</code>, <code>m.key</code></td><td>the map has no such key, or the key holds <code>null</code></td></tr>
      <tr><td><code>xs[i]</code>, <code>s[i]</code></td><td>the index is out of range, or the item is <code>null</code></td></tr>
      <tr><td><code>find(xs, v)</code>, <code>index_of(s, sub)</code></td><td>nothing is found</td></tr>
      <tr><td><code>open(path, mode)</code></td><td>the file cannot be opened</td></tr>
    </tbody>
  </table>
</div>
