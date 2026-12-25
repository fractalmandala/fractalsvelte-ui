# Calendar demos

Every entry is one `PreviewStage` on `/components/calendar`, tagged `demo="<id>"`.

- `single` — single date selection with next and previous month navigation and a live value readout.

```svelte
<script>
	import { Calendar } from '@fractaldesign/fractalsvelte-ui/calendar';
	import { CalendarDate } from '@internationalized/date';

	let value = $state(new CalendarDate(2026, 11, 19));
</script>

<Calendar.Root type="single" bind:value placeholder={new CalendarDate(2026, 11, 1)} weekdayFormat="short" calendarLabel="Appointment date">
	{#snippet children({ months, weekdays })}
		<Calendar.Header>
			<Calendar.PrevButton />
			<Calendar.Heading />
			<Calendar.NextButton />
		</Calendar.Header>
		{#each months as month (month.value.toString())}
			<Calendar.Grid>
				<Calendar.GridHead>
					<Calendar.GridRow>
						{#each weekdays as day, i (i)}
							<Calendar.HeadCell>{day}</Calendar.HeadCell>
						{/each}
					</Calendar.GridRow>
				</Calendar.GridHead>
				<Calendar.GridBody>
					{#each month.weeks as week, i (i)}
						<Calendar.GridRow>
							{#each week as date (date.toString())}
								<Calendar.Cell {date} month={month.value}>
									<Calendar.Day />
								</Calendar.Cell>
							{/each}
						</Calendar.GridRow>
					{/each}
				</Calendar.GridBody>
			</Calendar.Grid>
		{/each}
	{/snippet}
</Calendar.Root>
```

- `multiple` — multiple date selection stored in a bound array.

```svelte
<script>
	import { Calendar } from '@fractaldesign/fractalsvelte-ui/calendar';
	import { CalendarDate } from '@internationalized/date';

	let dates = $state([new CalendarDate(2026, 11, 5), new CalendarDate(2026, 11, 12)]);
</script>

<Calendar.Root type="multiple" bind:value={dates} placeholder={new CalendarDate(2026, 11, 1)} weekdayFormat="short" calendarLabel="Event dates">
	{#snippet children({ months, weekdays })}
		<Calendar.Header>
			<Calendar.PrevButton />
			<Calendar.Heading />
			<Calendar.NextButton />
		</Calendar.Header>
		{#each months as month (month.value.toString())}
			<Calendar.Grid>
				<Calendar.GridHead>
					<Calendar.GridRow>
						{#each weekdays as day, i (i)}
							<Calendar.HeadCell>{day}</Calendar.HeadCell>
						{/each}
					</Calendar.GridRow>
				</Calendar.GridHead>
				<Calendar.GridBody>
					{#each month.weeks as week, i (i)}
						<Calendar.GridRow>
							{#each week as date (date.toString())}
								<Calendar.Cell {date} month={month.value}>
									<Calendar.Day />
								</Calendar.Cell>
							{/each}
						</Calendar.GridRow>
					{/each}
				</Calendar.GridBody>
			</Calendar.Grid>
		{/each}
	{/snippet}
</Calendar.Root>
```

- `month-year-select` — month and year dropdowns in the header replacing the plain heading.

```svelte
<script>
	import { Calendar } from '@fractaldesign/fractalsvelte-ui/calendar';
	import { CalendarDate } from '@internationalized/date';

	let value = $state(new CalendarDate(2026, 11, 19));
</script>

<Calendar.Root type="single" bind:value placeholder={new CalendarDate(2026, 11, 1)} calendarLabel="Birth date">
	{#snippet children({ months, weekdays })}
		<Calendar.Header>
			<Calendar.PrevButton />
			<Calendar.MonthSelect />
			<Calendar.YearSelect years={[2024, 2025, 2026, 2027, 2028]} />
			<Calendar.NextButton />
		</Calendar.Header>
		{#each months as month (month.value.toString())}
			<Calendar.Grid>
				<Calendar.GridHead>
					<Calendar.GridRow>
						{#each weekdays as day, i (i)}
							<Calendar.HeadCell>{day}</Calendar.HeadCell>
						{/each}
					</Calendar.GridRow>
				</Calendar.GridHead>
				<Calendar.GridBody>
					{#each month.weeks as week, i (i)}
						<Calendar.GridRow>
							{#each week as date (date.toString())}
								<Calendar.Cell {date} month={month.value}>
									<Calendar.Day />
								</Calendar.Cell>
							{/each}
						</Calendar.GridRow>
					{/each}
				</Calendar.GridBody>
			</Calendar.Grid>
		{/each}
	{/snippet}
</Calendar.Root>
```

- `multi-month-and-constraints` — two paged months with min and max bounds, disabled weekends and an unavailable day.

```svelte
<script>
	import { Calendar } from '@fractaldesign/fractalsvelte-ui/calendar';
	import { CalendarDate, isWeekend } from '@internationalized/date';

	let value = $state(new CalendarDate(2026, 12, 3));
</script>

<Calendar.Root
	type="single"
	bind:value
	placeholder={new CalendarDate(2026, 12, 1)}
	numberOfMonths={2}
	pagedNavigation
	fixedWeeks
	minValue={new CalendarDate(2026, 11, 5)}
	maxValue={new CalendarDate(2027, 2, 20)}
	isDateDisabled={(date) => isWeekend(date, 'en-US')}
	isDateUnavailable={(date) => date.day === 13}
	calendarLabel="Booking date"
>
	{#snippet children({ months, weekdays })}
		<Calendar.Header>
			<Calendar.PrevButton />
			<Calendar.Heading />
			<Calendar.NextButton />
		</Calendar.Header>
		{#each months as month (month.value.toString())}
			<Calendar.Grid>
				<Calendar.GridHead>
					<Calendar.GridRow>
						{#each weekdays as day, i (i)}
							<Calendar.HeadCell>{day}</Calendar.HeadCell>
						{/each}
					</Calendar.GridRow>
				</Calendar.GridHead>
				<Calendar.GridBody>
					{#each month.weeks as week, i (i)}
						<Calendar.GridRow>
							{#each week as date (date.toString())}
								<Calendar.Cell {date} month={month.value}>
									<Calendar.Day />
								</Calendar.Cell>
							{/each}
						</Calendar.GridRow>
					{/each}
				</Calendar.GridBody>
			</Calendar.Grid>
		{/each}
	{/snippet}
</Calendar.Root>
```
