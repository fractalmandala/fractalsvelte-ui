# TimeRangeField demos

Every entry is one `PreviewStage` on `/components/time-range-field`, tagged `demo="<id>"`.

- `basic-range` — start and end time inputs with a live range readout.

```svelte
<script>
	import { TimeRangeField } from '@fractaldesign/fractalsvelte-ui/time-range-field';
	import { Time } from '@internationalized/date';

	let value = $state({ start: new Time(9, 0), end: new Time(17, 30) });
</script>

{#snippet segs(segments)}
	{#each segments as seg, i (seg.part + i)}
		<TimeRangeField.Segment part={seg.part}>{seg.value}</TimeRangeField.Segment>
	{/each}
{/snippet}

<TimeRangeField.Root bind:value>
	<TimeRangeField.Label>Working hours</TimeRangeField.Label>
	<TimeRangeField.Input type="start">
		{#snippet children({ segments })}{@render segs(segments)}{/snippet}
	</TimeRangeField.Input>
	<TimeRangeField.Input type="end">
		{#snippet children({ segments })}{@render segs(segments)}{/snippet}
	</TimeRangeField.Input>
</TimeRangeField.Root>
```

- `hour-cycle-24` — a 24 hour clock range.

```svelte
<script>
	import { TimeRangeField } from '@fractaldesign/fractalsvelte-ui/time-range-field';
	import { Time } from '@internationalized/date';

	let value = $state({ start: new Time(13, 0), end: new Time(18, 45) });
</script>

{#snippet segs(segments)}
	{#each segments as seg, i (seg.part + i)}
		<TimeRangeField.Segment part={seg.part}>{seg.value}</TimeRangeField.Segment>
	{/each}
{/snippet}

<TimeRangeField.Root bind:value hourCycle={24}>
	<TimeRangeField.Label>Shift</TimeRangeField.Label>
	<TimeRangeField.Input type="start">
		{#snippet children({ segments })}{@render segs(segments)}{/snippet}
	</TimeRangeField.Input>
	<TimeRangeField.Input type="end">
		{#snippet children({ segments })}{@render segs(segments)}{/snippet}
	</TimeRangeField.Input>
</TimeRangeField.Root>
```

- `disabled-and-readonly` — disabled and readonly time ranges.

```svelte
<script>
	import { TimeRangeField } from '@fractaldesign/fractalsvelte-ui/time-range-field';
	import { Time } from '@internationalized/date';

	const range = { start: new Time(9, 0), end: new Time(17, 30) };
</script>

{#snippet segs(segments)}
	{#each segments as seg, i (seg.part + i)}
		<TimeRangeField.Segment part={seg.part}>{seg.value}</TimeRangeField.Segment>
	{/each}
{/snippet}

<TimeRangeField.Root value={range} disabled>
	<TimeRangeField.Input type="start">
		{#snippet children({ segments })}{@render segs(segments)}{/snippet}
	</TimeRangeField.Input>
	<TimeRangeField.Input type="end">
		{#snippet children({ segments })}{@render segs(segments)}{/snippet}
	</TimeRangeField.Input>
</TimeRangeField.Root>

<TimeRangeField.Root value={range} readonly>
	<TimeRangeField.Input type="start">
		{#snippet children({ segments })}{@render segs(segments)}{/snippet}
	</TimeRangeField.Input>
	<TimeRangeField.Input type="end">
		{#snippet children({ segments })}{@render segs(segments)}{/snippet}
	</TimeRangeField.Input>
</TimeRangeField.Root>
```
