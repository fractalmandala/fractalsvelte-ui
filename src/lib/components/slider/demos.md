# Slider demos

Every entry is one `PreviewStage` on `/components/slider`, tagged `demo="<id>"`.

- `single` — single-value slider with live readout.

```svelte
<script>
	import { Slider } from '@fractaldesign/fractalsvelte-ui/slider';

	let value = $state(42);
</script>

Volume: {value}%
<Slider.Root type="single" bind:value={value} min={0} max={100} />
```

- `range` — two-thumb range slider (`type="multiple"`) with lower/upper bounds readout.

```svelte
<script>
	import { Slider } from '@fractaldesign/fractalsvelte-ui/slider';

	let bounds = $state([25, 75]);
</script>

Price: ${bounds[0]} – ${bounds[1]}
<Slider.Root type="multiple" bind:value={bounds} min={0} max={100} />
```

- `steps-and-ticks` — discrete stepped slider using `Slider.Tick`, `Slider.TickLabel`, and `Slider.ThumbLabel`.

```svelte
<script>
	import { Slider } from '@fractaldesign/fractalsvelte-ui/slider';

	let value = $state(50);
</script>

<Slider.Root type="single" bind:value={value} step={[0, 25, 50, 75, 100]} thumbPositioning="exact">
	{#snippet children({ thumbItems, tickItems })}
		<span data-slot="slider-track" class="relative wfull h-xs round bg-panel border-subtle overflow-hidden">
			<Slider.Range />
		</span>
		{#each tickItems as tick (tick.index)}
			<Slider.Tick index={tick.index} />
			<Slider.TickLabel index={tick.index} position="bottom">{tick.value}</Slider.TickLabel>
		{/each}
		{#each thumbItems as thumb (thumb.index)}
			<Slider.Thumb index={thumb.index} />
			<Slider.ThumbLabel index={thumb.index} position="top">{value}</Slider.ThumbLabel>
		{/each}
	{/snippet}
</Slider.Root>
```

- `orientations` — horizontal and fixed-height vertical sliders shown side by side.

```svelte
<script>
	import { Slider } from '@fractaldesign/fractalsvelte-ui/slider';

	let horizontal = $state(60);
	let vertical = $state(65);
</script>

<Slider.Root type="single" bind:value={horizontal} orientation="horizontal" />
<div class="h-xl">
	<Slider.Root type="single" bind:value={vertical} orientation="vertical" />
</div>
```

- `tones` — filled range bars across all 5 tones: neutral, info, success, warning, and danger.

```svelte
<script>
	import { Slider } from '@fractaldesign/fractalsvelte-ui/slider';
</script>

<Slider.Root type="single" value={68} tone="neutral" />
<Slider.Root type="single" value={68} tone="info" />
<Slider.Root type="single" value={68} tone="success" />
<Slider.Root type="single" value={68} tone="warning" />
<Slider.Root type="single" value={68} tone="danger" />
```

- `disabled` — interactive slider alongside a disabled slider.

```svelte
<script>
	import { Slider } from '@fractaldesign/fractalsvelte-ui/slider';
</script>

<Slider.Root type="single" value={55} />
<Slider.Root type="single" value={55} disabled />
```
