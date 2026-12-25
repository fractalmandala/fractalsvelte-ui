# Graphs demos

Every entry is one `PreviewStage` on `/components/graphs`, tagged `demo="<id>"`.

- `columns` — `Graphs.Bars` in vertical orientation inside a `Graphs.Root` figure, with selectable columns, a value axis and a live highlight readout.

```svelte
<script>
	import { Graphs } from '@fractaldesign/fractalsvelte-ui/graphs';

	let highlight = $state(-1);
	const revenue = [
		{ label: 'Q1', value: 42 },
		{ label: 'Q2', value: 58, tone: 'info' },
		{ label: 'Q3', value: 31 }
	];
</script>

<Graphs.Root title="Revenue by quarter" caption="k EUR" bind:highlight>
	<Graphs.Bars data={revenue} selectable showValues />
	<Graphs.Axis ticks={4} />
</Graphs.Root>
```

- `bars` — the same series flipped to horizontal bar rows with printed values and per-datum tones.

```svelte
<script>
	import { Graphs } from '@fractaldesign/fractalsvelte-ui/graphs';

	const latency = [
		{ label: 'fra', value: 84, tone: 'success' },
		{ label: 'gru', value: 372, tone: 'danger' }
	];
</script>

<Graphs.Root orientation="horizontal" title="p95 latency" caption="ms" height="h-md">
	<Graphs.Bars data={latency} showValues barHeight="h-sm" />
</Graphs.Root>
```

- `stacked` — `Graphs.Stacked` rows normalized per row, a tone-cycled legend and one accented segment.

```svelte
<script>
	import { Graphs } from '@fractaldesign/fractalsvelte-ui/graphs';

	const bundle = [
		{
			label: 'marketing',
			segments: [
				{ label: 'js', value: 48 },
				{ label: 'css', value: 22 }
			]
		}
	];
	const legend = [
		{ label: 'js', tone: 'info' },
		{ label: 'css', tone: 'warning' }
	];
</script>

<Graphs.Root title="Bundle composition" caption="KB">
	<Graphs.Stacked rows={bundle} accent="css" showTotals barHeight="h-bs" />
</Graphs.Root>
<Graphs.Legend items={legend} />
```

- `sparkline` — three compact `Graphs.Spark` cards with latest value and first-to-last trend delta.

```svelte
<script>
	import { Graphs } from '@fractaldesign/fractalsvelte-ui/graphs';

	const signups = [8, 12, 9, 17, 21, 26, 31, 38];
	const churn = [44, 41, 43, 36, 33, 28, 24, 19];
</script>

<Graphs.Spark data={signups} tone="info" height="h-md" showTrend />
<Graphs.Spark data={churn} tone="danger" height="h-md" showTrend showValue={false} />
```

- `bullet` — `Graphs.Bullet` rows with dimmed qualitative ranges and a `.thumb` target marker each.

```svelte
<script>
	import { Graphs } from '@fractaldesign/fractalsvelte-ui/graphs';

	const capacity = [
		{
			label: 'storage',
			value: 62,
			target: 70,
			ranges: [
				{ from: 0, to: 55, tone: 'success' },
				{ from: 55, to: 100, tone: 'danger' }
			]
		}
	];
</script>

<Graphs.Root title="Capacity vs target" caption="%" orientation="horizontal">
	<Graphs.Bullet data={capacity} />
</Graphs.Root>
```

- `gauges` — `Graphs.Gauge` ring dials, including a 270-degree sweep starting at 135 degrees.

```svelte
<script>
	import { Graphs } from '@fractaldesign/fractalsvelte-ui/graphs';

	const dials = [
		{ label: 'availability', value: 92, tone: 'success' },
		{ label: 'error rate', value: 71, tone: 'danger' }
	];
</script>

<Graphs.Gauge data={dials} size="md" />
<Graphs.Gauge data={[{ label: 'slo budget', value: 62.5, max: 100, start: 135, sweep: 270, tone: 'warning' }]} size="lg" />
```
