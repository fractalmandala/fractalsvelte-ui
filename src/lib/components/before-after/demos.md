# BeforeAfter demos

Each entry is one `PreviewStage` on `/components/before-after`, tagged `demo="<id>"`.

- `images` — a photo pair compared across the draggable divider with corner labels.

```svelte
<script>
	import { BeforeAfter } from '@fractaldesign/fractalsvelte-ui/before-after';
</script>

<BeforeAfter.Root frame="16-9">
	<BeforeAfter.After label="After">
		<img src="/after.png" alt="" />
	</BeforeAfter.After>
	<BeforeAfter.Before label="Before">
		<img src="/before.png" alt="" />
	</BeforeAfter.Before>
	<BeforeAfter.Divider />
	<BeforeAfter.Handle />
</BeforeAfter.Root>
```

- `content` — two styled content panes swapped at the split.

```svelte
<script>
	import { BeforeAfter } from '@fractaldesign/fractalsvelte-ui/before-after';
</script>

<BeforeAfter.Root frame="4-3">
	<BeforeAfter.After class="bg-surface pad-md">
		<span class="text-lg weight-600">Redesigned</span>
	</BeforeAfter.After>
	<BeforeAfter.Before class="bg-panel pad-md">
		<span class="text-lg weight-600">Original</span>
	</BeforeAfter.Before>
	<BeforeAfter.Divider />
	<BeforeAfter.Handle />
</BeforeAfter.Root>
```

- `controlled` — bindable value driven by an external Slider with a disabled toggle.

```svelte
<script>
	import { BeforeAfter } from '@fractaldesign/fractalsvelte-ui/before-after';
	import { Slider } from '@fractaldesign/fractalsvelte-ui/slider';
	import { Switch } from '@fractaldesign/fractalsvelte-ui/switch';

	let split = $state(38);
	let locked = $state(false);
</script>

<BeforeAfter.Root bind:value={split} disabled={locked}>
	<BeforeAfter.After class="bg-theme" />
	<BeforeAfter.Before class="bg-panel" />
	<BeforeAfter.Divider />
	<BeforeAfter.Handle />
</BeforeAfter.Root>
<Slider.Root type="single" bind:value={split} min={0} max={100} />
<Switch.Root bind:checked={locked} />
```

- `frames` — the same comparison in square, portrait, and wide frames.

```svelte
<script>
	import { BeforeAfter } from '@fractaldesign/fractalsvelte-ui/before-after';
</script>

{#each ['1-1', '3-4', '16-9'] as frame (frame)}
	<BeforeAfter.Root {frame}>
		<BeforeAfter.After class="bg-surface" />
		<BeforeAfter.Before class="bg-panel" />
		<BeforeAfter.Divider />
		<BeforeAfter.Handle size="h-xs" />
	</BeforeAfter.Root>
{/each}
```
