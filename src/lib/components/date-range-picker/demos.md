# DateRangePicker demos

Every entry is one `PreviewStage` on `/components/date-range-picker`, tagged `demo="<id>"`.

- `basic-range` — start and end segment inputs with a trigger that opens a range calendar.

```svelte
<script lang="ts">
	import { DateRangePicker } from '@fractaldesign/fractalsvelte-ui/date-range-picker';
	import { CalendarDate } from '@internationalized/date';
	import type { DateRange } from '@fractaldesign/fractalsvelte-ui';

	let range = $state<DateRange>({ start: undefined, end: undefined });
</script>

{#snippet segs({ segments })}
	{#each segments as seg (seg.part)}
		<DateRangePicker.Segment part={seg.part}>{seg.value}</DateRangePicker.Segment>
	{/each}
{/snippet}
{#snippet cal({ months, weekdays })}
	<DateRangePicker.Header>
		<DateRangePicker.PrevButton />
		<DateRangePicker.Heading />
		<DateRangePicker.NextButton />
	</DateRangePicker.Header>
	{#each months as month (month.value.toString())}
		<DateRangePicker.Grid>
			<DateRangePicker.GridBody>
				{#each month.weeks as week, i (i)}
					<DateRangePicker.GridRow>
						{#each week as date (date.toString())}
							<DateRangePicker.Cell {date} month={month.value}>
								<DateRangePicker.Day />
							</DateRangePicker.Cell>
						{/each}
					</DateRangePicker.GridRow>
				{/each}
			</DateRangePicker.GridBody>
		</DateRangePicker.Grid>
	{/each}
{/snippet}

<DateRangePicker.Root bind:value={range} placeholder={new CalendarDate(2026, 11, 1)}>
	<DateRangePicker.Label>Trip</DateRangePicker.Label>
	<DateRangePicker.Input type="start" children={segs} />
	<DateRangePicker.Input type="end" children={segs} />
	<DateRangePicker.Trigger />
	<DateRangePicker.Portal>
		<DateRangePicker.Content>
			<DateRangePicker.Calendar children={cal} />
		</DateRangePicker.Content>
	</DateRangePicker.Portal>
</DateRangePicker.Root>
```

- `two-month-booking` — two paged months with disabled past dates for booking flows.

```svelte
<script lang="ts">
	import { DateRangePicker } from '@fractaldesign/fractalsvelte-ui/date-range-picker';
	import { CalendarDate } from '@internationalized/date';
	import type { DateRange } from '@fractaldesign/fractalsvelte-ui';

	let range = $state<DateRange>({ start: undefined, end: undefined });
</script>

{#snippet segs({ segments })}
	{#each segments as seg (seg.part)}
		<DateRangePicker.Segment part={seg.part}>{seg.value}</DateRangePicker.Segment>
	{/each}
{/snippet}
{#snippet cal({ months, weekdays })}
	<DateRangePicker.Header>
		<DateRangePicker.PrevButton />
		<DateRangePicker.Heading />
		<DateRangePicker.NextButton />
	</DateRangePicker.Header>
	{#each months as month (month.value.toString())}
		<DateRangePicker.Grid>
			<DateRangePicker.GridBody>
				{#each month.weeks as week, i (i)}
					<DateRangePicker.GridRow>
						{#each week as date (date.toString())}
							<DateRangePicker.Cell {date} month={month.value}>
								<DateRangePicker.Day />
							</DateRangePicker.Cell>
						{/each}
					</DateRangePicker.GridRow>
				{/each}
			</DateRangePicker.GridBody>
		</DateRangePicker.Grid>
	{/each}
{/snippet}

<DateRangePicker.Root bind:value={range} placeholder={new CalendarDate(2026, 11, 1)} numberOfMonths={2} pagedNavigation minValue={new CalendarDate(2026, 11, 5)}>
	<DateRangePicker.Label>Booking</DateRangePicker.Label>
	<DateRangePicker.Input type="start" children={segs} />
	<DateRangePicker.Input type="end" children={segs} />
	<DateRangePicker.Trigger />
	<DateRangePicker.Portal>
		<DateRangePicker.Content>
			<DateRangePicker.Calendar children={cal} />
		</DateRangePicker.Content>
	</DateRangePicker.Portal>
</DateRangePicker.Root>
```

- `surfaces` — elevated, paneled and glass popover surfaces.

```svelte
<script lang="ts">
	import { DateRangePicker } from '@fractaldesign/fractalsvelte-ui/date-range-picker';
	import { CalendarDate } from '@internationalized/date';
	import type { DateRange } from '@fractaldesign/fractalsvelte-ui';

	let range = $state<DateRange>({ start: undefined, end: undefined });
	const surfaces = ['elevated', 'paneled', 'glass'];
</script>

{#snippet segs({ segments })}
	{#each segments as seg (seg.part)}
		<DateRangePicker.Segment part={seg.part}>{seg.value}</DateRangePicker.Segment>
	{/each}
{/snippet}
{#snippet cal({ months, weekdays })}
	<DateRangePicker.Header>
		<DateRangePicker.PrevButton />
		<DateRangePicker.Heading />
		<DateRangePicker.NextButton />
	</DateRangePicker.Header>
	{#each months as month (month.value.toString())}
		<DateRangePicker.Grid>
			<DateRangePicker.GridBody>
				{#each month.weeks as week, i (i)}
					<DateRangePicker.GridRow>
						{#each week as date (date.toString())}
							<DateRangePicker.Cell {date} month={month.value}>
								<DateRangePicker.Day />
							</DateRangePicker.Cell>
						{/each}
					</DateRangePicker.GridRow>
				{/each}
			</DateRangePicker.GridBody>
		</DateRangePicker.Grid>
	{/each}
{/snippet}

{#each surfaces as surface}
	<DateRangePicker.Root bind:value={range} placeholder={new CalendarDate(2026, 11, 1)}>
		<DateRangePicker.Label>{surface}</DateRangePicker.Label>
		<DateRangePicker.Input type="start" children={segs} />
		<DateRangePicker.Input type="end" children={segs} />
		<DateRangePicker.Trigger />
		<DateRangePicker.Portal>
			<DateRangePicker.Content {surface}>
				<DateRangePicker.Calendar children={cal} />
			</DateRangePicker.Content>
		</DateRangePicker.Portal>
	</DateRangePicker.Root>
{/each}
```
