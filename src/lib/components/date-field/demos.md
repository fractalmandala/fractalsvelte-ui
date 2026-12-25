# DateField demos

Every entry is one `PreviewStage` on `/components/date-field`, tagged `demo="<id>"`.

- `basic` — month, day and year segments with a label and live value readout.

```svelte
<script>
	import { CalendarDate } from '@internationalized/date';
	import { DateField } from '@fractaldesign/fractalsvelte-ui/date-field';

	let birthDate = $state(new CalendarDate(2026, 11, 19));
</script>

<DateField.Root bind:value={birthDate}>
	<DateField.Label>Birth date</DateField.Label>
	<DateField.Input>
		{#snippet children({ segments })}
			{#each segments as seg (seg.part)}
				<DateField.Segment part={seg.part}>{seg.value}</DateField.Segment>
			{/each}
		{/snippet}
	</DateField.Input>
</DateField.Root>
```

- `granularity-and-locale` — minute granularity, 24 hour clock and a non-English locale.

```svelte
<script>
	import { CalendarDateTime } from '@internationalized/date';
	import { DateField } from '@fractaldesign/fractalsvelte-ui/date-field';

	let meeting = $state(new CalendarDateTime(2026, 11, 19, 14, 30));
</script>

<DateField.Root bind:value={meeting} granularity="minute" hourCycle={24} locale="de-DE">
	<DateField.Label>Meeting time</DateField.Label>
	<DateField.Input />
</DateField.Root>
```

- `validation-bounds` — min and max dates that mark an out of range value invalid.

```svelte
<script>
	import { CalendarDate } from '@internationalized/date';
	import { DateField } from '@fractaldesign/fractalsvelte-ui/date-field';

	let booking = $state(new CalendarDate(2025, 1, 1));
</script>

<DateField.Root
	bind:value={booking}
	minValue={new CalendarDate(2026, 1, 1)}
	maxValue={new CalendarDate(2026, 12, 31)}
>
	<DateField.Label>2026 only</DateField.Label>
	<DateField.Input />
</DateField.Root>
```

- `sizes-and-states` — height steps plus disabled and readonly states.

```svelte
<script>
	import { CalendarDate } from '@internationalized/date';
	import { DateField } from '@fractaldesign/fractalsvelte-ui/date-field';

	let value = $state(new CalendarDate(2026, 11, 19));
</script>

<DateField.Root bind:value={value}>
	<DateField.Input size="h-xl" />
</DateField.Root>
<DateField.Root value={new CalendarDate(2026, 11, 19)} disabled>
	<DateField.Input size="h-md" />
</DateField.Root>
<DateField.Root value={new CalendarDate(2026, 11, 19)} readonly>
	<DateField.Input />
</DateField.Root>
```
