# Code demos

Each entry is one `PreviewStage` on `/components/code`, tagged `demo="<id>"`.

- `inline` — code runs sitting inside a sentence and inside a stacked list of identifiers.

```svelte
<script>
	import { Code } from '@fractaldesign/fractalsvelte-ui/code';
</script>

<p>
	Tune <Code.Root>master.gain</Code.Root> before you push
	<Code.Root>limiter.threshold</Code.Root> up.
</p>
<Code.Root>setFmRatio()</Code.Root>
<Code.Root>wavetable.rs</Code.Root>
<Code.Root class="text-theme">midi::note_on</Code.Root>
```

- `surfaces` — the surface axis, including the two control-state fills.

```svelte
<script>
	import { Code } from '@fractaldesign/fractalsvelte-ui/code';
</script>

<Code.Root surface="paneled">paneled</Code.Root>
<Code.Root surface="elevated">elevated</Code.Root>
<Code.Root surface="glass">glass</Code.Root>
<Code.Root surface="state-hover">state-hover</Code.Root>
<Code.Root surface="state-selected">state-selected</Code.Root>
```

- `borders` — the ring weights available around a chip.

```svelte
<script>
	import { Code } from '@fractaldesign/fractalsvelte-ui/code';
</script>

<Code.Root surface="paneled" border="border-none">border-none</Code.Root>
<Code.Root surface="paneled" border="border">border</Code.Root>
<Code.Root surface="paneled" border="border-subtle">border-subtle</Code.Root>
<Code.Root surface="paneled" border="border-strong">border-strong</Code.Root>
<Code.Root surface="paneled" border="border-dashed">border-dashed</Code.Root>
```

- `shapes` — corner radius, height rung and font step composed together.

```svelte
<script>
	import { Code } from '@fractaldesign/fractalsvelte-ui/code';
</script>

<Code.Root shape="rect">rect</Code.Root>
<Code.Root shape="modern">modern</Code.Root>
<Code.Root shape="round">round</Code.Root>
<Code.Root surface="outlined" size="h-lg">h-lg</Code.Root>
<Code.Root surface="state-hover" textSize="text-xl">text-xl</Code.Root>
```
