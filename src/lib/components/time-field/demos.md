# TimeField demos

Every entry is one `PreviewStage` on `/components/time-field`, tagged `demo="<id>"`.

- `basic` — hour, minute and day period segments with a live value readout.

```svelte
<script lang="ts">
	import { Time } from '@internationalized/date';
	import { TimeField } from '@fractaldesign/fractalsvelte-ui/time-field';

	let value = $state<Time | undefined>(new Time(9, 30));
</script>

<TimeField.Root bind:value>
	<TimeField.Label>Start time</TimeField.Label>
	<TimeField.Input>
		{#snippet children({ segments })}
			{#each segments as seg (seg.part)}
				<TimeField.Segment part={seg.part}>{seg.value}</TimeField.Segment>
			{/each}
		{/snippet}
	</TimeField.Input>
</TimeField.Root>
```

- `hour-cycle-and-seconds` — 24 hour clock and second granularity.

```svelte
<script lang="ts">
	import { Time } from '@internationalized/date';
	import { TimeField } from '@fractaldesign/fractalsvelte-ui/time-field';

	let value = $state<Time | undefined>(new Time(14, 5, 30));
</script>

<TimeField.Root bind:value hourCycle={24} granularity="second">
	<TimeField.Input>
		{#snippet children({ segments })}
			{#each segments as seg (seg.part)}
				<TimeField.Segment part={seg.part}>{seg.value}</TimeField.Segment>
			{/each}
		{/snippet}
	</TimeField.Input>
</TimeField.Root>
```

- `validation-bounds` — min and max times that mark an out of range value invalid.

```svelte
<script lang="ts">
	import { Time } from '@internationalized/date';
	import { TimeField } from '@fractaldesign/fractalsvelte-ui/time-field';

	let value = $state<Time | undefined>(new Time(20, 0));
</script>

<TimeField.Root bind:value minValue={new Time(9)} maxValue={new Time(17)} hourCycle={24}>
	<TimeField.Label>Office hours</TimeField.Label>
	<TimeField.Input>
		{#snippet children({ segments })}
			{#each segments as seg (seg.part)}
				<TimeField.Segment part={seg.part}>{seg.value}</TimeField.Segment>
			{/each}
		{/snippet}
	</TimeField.Input>
</TimeField.Root>
```

- `sizes-and-states` — height steps plus disabled and readonly states.

```svelte
<script>
	import { Time } from '@internationalized/date';
	import { TimeField } from '@fractaldesign/fractalsvelte-ui/time-field';
</script>

{#snippet renderSegments({ segments })}
	{#each segments as seg (seg.part)}<TimeField.Segment part={seg.part}>{seg.value}</TimeField.Segment>{/each}
{/snippet}

<TimeField.Root value={new Time(9, 30)}>
	<TimeField.Input size="h-xl" children={renderSegments} />
</TimeField.Root>
<TimeField.Root value={new Time(9, 30)} disabled>
	<TimeField.Input children={renderSegments} />
</TimeField.Root>
<TimeField.Root value={new Time(9, 30)} readonly>
	<TimeField.Input children={renderSegments} />
</TimeField.Root>
```
