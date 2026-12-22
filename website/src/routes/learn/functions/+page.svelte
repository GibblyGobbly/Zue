<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<!-- Copyright (c) 2026 GibblyGobbly -->
<script>
  import LessonHead from '$lib/components/LessonHead.svelte';
  import Example from '$lib/components/Example.svelte';
  import Callout from '$lib/components/Callout.svelte';
</script>

<svelte:head><title>Functions · Learn Zue</title></svelte:head>

<LessonHead title="Functions" lead="Define a function, give its parameters types and defaults, and call it by position or by name." />



<h2>Definitions, defaults, types</h2>

<Example id="func-basics" />

<p>
  The type of a parameter is written after a colon, or left out. Without a type, the function is checked for the types
  each call gives it. A function is declared with its name; it is not put in a variable. A call with the wrong type stops
  the build, and the error shows both the parameter and the argument:
</p>

<Example id="func-types-wrong" shown />

<p>
  A parameter with a default must come after the ones without. Calling with the wrong number of arguments is an
  <code>Argument Error</code> that names the function: <code>area() expects 2 arguments, but got 1</code>.
</p>

<Example id="errors-arity" shown />

<h2>Named arguments</h2>

<p>
  A call can name its arguments. This helps when a function has defaults and you want to change only one of them:
</p>

<Example id="func-named" />

<p>
  Named arguments come after the positional ones, in the order of the parameters. A wrong name stops the build and says
  what to write:
</p>

<Example id="func-named-wrong" shown />

<h2>Order matters at the top level</h2>

<Callout kind="rule" title="a func exists once execution reaches it">
  <p>
    Names are looked up when the statement runs. A <code>func</code> is defined when execution gets to it, so calling a
    function above its definition at the top level is a <code>Name Error</code>. A function can call another that is
    defined later in the file, as long as the call happens after that definition ran.
  </p>
</Callout>

<Example id="func-order" shown />

<Example id="func-order-ok" />
