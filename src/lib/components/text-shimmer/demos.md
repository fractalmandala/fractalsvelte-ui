# TextShimmer demos

Each entry is one `PreviewStage` on `/components/text-shimmer`, tagged `demo="<id>"`.

- `status` — a working status line with a switch that mounts and unmounts the sweep band.

```svelte
<script>
	import { Switch } from '@fractaldesign/fractalsvelte-ui/switch';
	import { TextShimmer } from '@fractaldesign/fractalsvelte-ui/text-shimmer';
	let working = $state(true);
</script>

<label>
	<Switch.Root bind:checked={working} />
	Working
</label>
<TextShimmer.Root text="Reading the workspace" active={working} />
<TextShimmer.Root text="Thinking it through" active={working} bandLayer="behind" />
```

- `layers` — the same label with the band painted over the glyphs and under them.

```svelte
<script>
	import { TextShimmer } from '@fractaldesign/fractalsvelte-ui/text-shimmer';
</script>

<TextShimmer.Root text="Composing the reply" bandLayer="above" />
<TextShimmer.Root text="Composing the reply" bandLayer="behind" />
```

- `live` — `role="status"` copy that advances through messages as a job proceeds.

```svelte
<script>
	import { TextShimmer } from '@fractaldesign/fractalsvelte-ui/text-shimmer';
	const messages = ['Indexing files', 'Composing the reply'];
	let index = $state(0);
</script>

<TextShimmer.Root text={messages[index]} live />
<button type="button" onclick={() => (index = (index + 1) % messages.length)}>Advance the job</button>
```

- `compose` — `TextShimmer.Sweep` swept across custom content instead of a label.

```svelte
<script>
	import { TextShimmer } from '@fractaldesign/fractalsvelte-ui/text-shimmer';
</script>

<span class="relative isolate block wfull">
	<span class="block h-xs bg-panel radius-sm"></span>
	<TextShimmer.Sweep />
</span>
```
