# RangeCalendar demos

Every entry is one `PreviewStage` on `/components/range-calendar`, tagged `demo="<id>"`.

- `basic-range` — pick a start and end date with a live range readout.

```svelte
<script>
	import { RangeCalendar } from '@fractaldesign/fractalsvelte-ui/range-calendar';
	import { CalendarDate } from '@internationalized/date';

	let value = $state({ start: undefined, end: undefined });
</script>

<RangeCalendar.Root bind:value placeholder={new CalendarDate(2026, 11, 1)} weekdayFormat="short" calendarLabel="Trip dates">
	{#snippet children({ months, weekdays })}
		{#each months as month (month.value.toString())}
			<RangeCalendar.Grid>
				<RangeCalendar.GridHead>
					<RangeCalendar.GridRow>{#each weekdays as day, i (i)}<RangeCalendar.HeadCell>{day}</RangeCalendar.HeadCell>{/each}</RangeCalendar.GridRow>
				</RangeCalendar.GridHead>
				<RangeCalendar.GridBody>
					{#each month.weeks as week, i (i)}
						<RangeCalendar.GridRow>{#each week as date (date.toString())}<RangeCalendar.Cell {date} month={month.value}><RangeCalendar.Day /></RangeCalendar.Cell>{/each}</RangeCalendar.GridRow>
					{/each}
				</RangeCalendar.GridBody>
			</RangeCalendar.Grid>
		{/each}
	{/snippet}
</RangeCalendar.Root>
```

- `two-month-range` — two paged months so ranges can cross a month boundary.

```svelte
<script>
	import { RangeCalendar } from '@fractaldesign/fractalsvelte-ui/range-calendar';
	import { CalendarDate } from '@internationalized/date';

	let value = $state({ start: undefined, end: undefined });
</script>

<RangeCalendar.Root bind:value placeholder={new CalendarDate(2026, 11, 1)} numberOfMonths={2} pagedNavigation calendarLabel="Stay dates">
	{#snippet children({ months })}
		{#each months as month (month.value.toString())}
			<RangeCalendar.Grid>
				<RangeCalendar.GridBody>
					{#each month.weeks as week, i (i)}
						<RangeCalendar.GridRow>{#each week as date (date.toString())}<RangeCalendar.Cell {date} month={month.value}><RangeCalendar.Day /></RangeCalendar.Cell>{/each}</RangeCalendar.GridRow>
					{/each}
				</RangeCalendar.GridBody>
			</RangeCalendar.Grid>
		{/each}
	{/snippet}
</RangeCalendar.Root>
```

- `min-max-days` — minimum and maximum range length enforced with minDays and maxDays.

```svelte
<script>
	import { RangeCalendar } from '@fractaldesign/fractalsvelte-ui/range-calendar';
	import { CalendarDate } from '@internationalized/date';

	let value = $state({ start: undefined, end: undefined });
</script>

<RangeCalendar.Root bind:value placeholder={new CalendarDate(2026, 11, 1)} minDays={2} maxDays={5} calendarLabel="Short stay">
	{#snippet children({ months })}
		{#each months as month (month.value.toString())}
			<RangeCalendar.Grid>
				<RangeCalendar.GridBody>
					{#each month.weeks as week, i (i)}
						<RangeCalendar.GridRow>{#each week as date (date.toString())}<RangeCalendar.Cell {date} month={month.value}><RangeCalendar.Day /></RangeCalendar.Cell>{/each}</RangeCalendar.GridRow>
					{/each}
				</RangeCalendar.GridBody>
			</RangeCalendar.Grid>
		{/each}
	{/snippet}
</RangeCalendar.Root>
```

- `surfaces` — elevated, outlined and paneled calendar surfaces.

```svelte
<script>
	import { RangeCalendar } from '@fractaldesign/fractalsvelte-ui/range-calendar';
	import { CalendarDate } from '@internationalized/date';

	let value = $state({ start: undefined, end: undefined });
</script>

<RangeCalendar.Root bind:value placeholder={new CalendarDate(2026, 11, 1)} surface="outlined" calendarLabel="Outlined">
	{#snippet children({ months })}
		{#each months as month (month.value.toString())}
			<RangeCalendar.Grid>
				<RangeCalendar.GridBody>
					{#each month.weeks as week, i (i)}
						<RangeCalendar.GridRow>{#each week as date (date.toString())}<RangeCalendar.Cell {date} month={month.value}><RangeCalendar.Day /></RangeCalendar.Cell>{/each}</RangeCalendar.GridRow>
					{/each}
				</RangeCalendar.GridBody>
			</RangeCalendar.Grid>
		{/each}
	{/snippet}
</RangeCalendar.Root>
```
