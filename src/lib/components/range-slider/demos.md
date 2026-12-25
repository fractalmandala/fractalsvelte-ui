# RangeSlider demos

Every entry is one `PreviewStage` on `/components/range-slider`, tagged `demo="<id>"`.

- `price-range` — dual-thumb horizontal slider with a live lower–upper readout.

```svelte
<script>
	import { RangeSlider } from '@fractaldesign/fractalsvelte-ui/range-slider';
	let low = $state(120);
	let high = $state(380);
</script>

<span>{low} – {high}</span>
<RangeSlider.Root bind:low={low} bind:high={high} min={0} max={500} step={5} tone="success" label="Price range" />
```

- `ordering` — default clamped thumbs against a `gap` pair and an `allowCross` pair.

```svelte
<script>
	import { RangeSlider } from '@fractaldesign/fractalsvelte-ui/range-slider';
	let gapLow = $state(30);
	let gapHigh = $state(55);
	let crossLow = $state(35);
	let crossHigh = $state(65);
</script>

<RangeSlider.Root bind:low={gapLow} bind:high={gapHigh} gap={12} label="Gapped pair" />
<RangeSlider.Root bind:low={crossLow} bind:high={crossHigh} allowCross tone="info" label="Crossing pair" />
```

- `vertical` — two upright range channels with different tones and cap sizes.

```svelte
<script>
	import { RangeSlider } from '@fractaldesign/fractalsvelte-ui/range-slider';
	let low = $state(25);
	let high = $state(70);
</script>

<RangeSlider.Root bind:low={low} bind:high={high} orientation="vertical" size="h-bs" channel="h-sm" tone="warning" label="Send level" />
<RangeSlider.Root low={15} high={88} orientation="vertical" size="h-lg" shape="round" label="Threshold" />
```

- `tones-and-sizes` — all 5 tones plus the `size`, `channel`, and `shape` ladder.

```svelte
<script>
	import { RangeSlider } from '@fractaldesign/fractalsvelte-ui/range-slider';
</script>

<RangeSlider.Root low={22} high={74} tone="neutral" label="Neutral" />
<RangeSlider.Root low={22} high={74} tone="info" label="Info" />
<RangeSlider.Root low={22} high={74} tone="success" label="Success" />
<RangeSlider.Root low={22} high={74} tone="warning" label="Warning" />
<RangeSlider.Root low={22} high={74} tone="danger" label="Danger" />
<RangeSlider.Root low={22} high={74} size="h-xl" channel="h-md" shape="round" label="Ladder" />
```

- `scale-divisions` — `divisions` with a labelled `RangeSlider.Scale` on both axes.

```svelte
<script>
	import { RangeSlider } from '@fractaldesign/fractalsvelte-ui/range-slider';
</script>

<RangeSlider.Root low={20} high={80} step={5} divisions={5} label="Coverage" />
<RangeSlider.Root low={35} high={75} min={-24} max={6} step={0.5} tone="danger" label="Trim">
	<RangeSlider.Track>
		<RangeSlider.Fill />
		<RangeSlider.Thumb index={0} marks={2} />
		<RangeSlider.Thumb index={1} marks={2} />
	</RangeSlider.Track>
	<RangeSlider.Scale divisions={7} showValue format={(value) => value.toFixed(1)} />
</RangeSlider.Root>
```

- `composed-parts` — explicit `Track`, `Fill`, `Thumb`, and `Scale` with value bubbles on the thumbs.

```svelte
<script>
	import { RangeSlider } from '@fractaldesign/fractalsvelte-ui/range-slider';
</script>

<RangeSlider.Root low={28} high={72} size="h-lg" channel="h-md" tone="info" label="Selection window">
	<RangeSlider.Track>
		<RangeSlider.Fill />
		<RangeSlider.Thumb index={0} label="Window start">
			{#snippet children({ value })}
				<span>{value}</span>
			{/snippet}
		</RangeSlider.Thumb>
		<RangeSlider.Thumb index={1} marks={2} label="Window end" />
	</RangeSlider.Track>
</RangeSlider.Root>
```

- `disabled-and-commits` — enabled slider logging `onRangeCommit` events beside a disabled one.

```svelte
<script>
	import { RangeSlider } from '@fractaldesign/fractalsvelte-ui/range-slider';
	let low = $state(40);
	let high = $state(85);
	function logRange(range) {
		console.log(`committed ${range.low} – ${range.high}`);
	}
</script>

<RangeSlider.Root bind:low={low} bind:high={high} label="Live range" onRangeCommit={logRange} />
<RangeSlider.Root low={10} high={90} label="Locked range" disabled />
```
