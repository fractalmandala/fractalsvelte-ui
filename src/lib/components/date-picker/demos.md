# DatePicker demos

Every entry is one `PreviewStage` on `/components/date-picker`, tagged `demo="<id>"`.

- `basic` — segment input with a calendar trigger that opens a popover and closes on pick.

```svelte
<script>
	import { DatePicker } from '@fractaldesign/fractalsvelte-ui/date-picker';
	import { CalendarDate } from '@internationalized/date';

	let value = $state(new CalendarDate(2026, 11, 19));
</script>

<DatePicker.Root bind:value placeholder={new CalendarDate(2026, 11, 1)}>
	<div class="box gap-sm">
		<DatePicker.Label>Departure</DatePicker.Label>
		<DatePicker.Input>
			{#snippet children({ segments })}
				{#each segments as seg (seg.part)}
					<DatePicker.Segment part={seg.part}>{seg.value}</DatePicker.Segment>
				{/each}
				<DatePicker.Trigger />
			{/snippet}
		</DatePicker.Input>
	</div>
	<DatePicker.Portal>
		<DatePicker.Content>
			<DatePicker.Calendar>
				{#snippet children({ months, weekdays })}
					<DatePicker.Header>
						<DatePicker.PrevButton />
						<DatePicker.Heading />
						<DatePicker.NextButton />
					</DatePicker.Header>
					{#each months as month (month.value.toString())}
						<DatePicker.Grid>
							<DatePicker.GridHead>
								<DatePicker.GridRow>
									{#each weekdays as day, i (i)}
										<DatePicker.HeadCell>{day}</DatePicker.HeadCell>
									{/each}
								</DatePicker.GridRow>
							</DatePicker.GridHead>
							<DatePicker.GridBody>
								{#each month.weeks as week, i (i)}
									<DatePicker.GridRow>
										{#each week as date (date.toString())}
											<DatePicker.Cell {date} month={month.value}>
												<DatePicker.Day />
											</DatePicker.Cell>
										{/each}
									</DatePicker.GridRow>
								{/each}
							</DatePicker.GridBody>
						</DatePicker.Grid>
					{/each}
				{/snippet}
			</DatePicker.Calendar>
		</DatePicker.Content>
	</DatePicker.Portal>
</DatePicker.Root>
```

- `month-year-navigation` — month and year dropdowns inside the popover calendar.

```svelte
<script>
	import { DatePicker } from '@fractaldesign/fractalsvelte-ui/date-picker';
	import { CalendarDate } from '@internationalized/date';

	let value = $state(new CalendarDate(2026, 11, 19));
</script>

<DatePicker.Root bind:value placeholder={new CalendarDate(2026, 11, 1)}>
	<DatePicker.Label>Birth date</DatePicker.Label>
	<DatePicker.Input>
		{#snippet children({ segments })}
			{#each segments as seg (seg.part)}
				<DatePicker.Segment part={seg.part}>{seg.value}</DatePicker.Segment>
			{/each}
			<DatePicker.Trigger />
		{/snippet}
	</DatePicker.Input>
	<DatePicker.Portal>
		<DatePicker.Content>
			<DatePicker.Calendar>
				{#snippet children({ months, weekdays })}
					<DatePicker.Header>
						<DatePicker.PrevButton />
						<DatePicker.MonthSelect />
						<DatePicker.YearSelect years={[2024, 2025, 2026, 2027, 2028]} />
						<DatePicker.NextButton />
					</DatePicker.Header>
					{#each months as month (month.value.toString())}
						<DatePicker.Grid>
							<DatePicker.GridHead>
								<DatePicker.GridRow>
									{#each weekdays as day, i (i)}
										<DatePicker.HeadCell>{day}</DatePicker.HeadCell>
									{/each}
								</DatePicker.GridRow>
							</DatePicker.GridHead>
							<DatePicker.GridBody>
								{#each month.weeks as week, i (i)}
									<DatePicker.GridRow>
										{#each week as date (date.toString())}
											<DatePicker.Cell {date} month={month.value}>
												<DatePicker.Day />
											</DatePicker.Cell>
										{/each}
									</DatePicker.GridRow>
								{/each}
							</DatePicker.GridBody>
						</DatePicker.Grid>
					{/each}
				{/snippet}
			</DatePicker.Calendar>
		</DatePicker.Content>
	</DatePicker.Portal>
</DatePicker.Root>
```

- `constraints-and-unavailable` — min and max bounds, disabled weekends and an unavailable day.

```svelte
<script>
	import { DatePicker } from '@fractaldesign/fractalsvelte-ui/date-picker';
	import { CalendarDate, isWeekend } from '@internationalized/date';

	let value = $state(new CalendarDate(2026, 12, 3));
</script>

<DatePicker.Root
	bind:value
	placeholder={new CalendarDate(2026, 11, 1)}
	minValue={new CalendarDate(2026, 11, 5)}
	maxValue={new CalendarDate(2027, 2, 20)}
	isDateDisabled={(date) => isWeekend(date, 'en-US')}
	isDateUnavailable={(date) => date.day === 13}
>
	<DatePicker.Label>Booking</DatePicker.Label>
	<DatePicker.Input>
		{#snippet children({ segments })}
			{#each segments as seg (seg.part)}
				<DatePicker.Segment part={seg.part}>{seg.value}</DatePicker.Segment>
			{/each}
			<DatePicker.Trigger />
		{/snippet}
	</DatePicker.Input>
	<DatePicker.Portal>
		<DatePicker.Content>
			<DatePicker.Calendar>
				{#snippet children({ months, weekdays })}
					<DatePicker.Header>
						<DatePicker.PrevButton />
						<DatePicker.Heading />
						<DatePicker.NextButton />
					</DatePicker.Header>
					{#each months as month (month.value.toString())}
						<DatePicker.Grid>
							<DatePicker.GridHead>
								<DatePicker.GridRow>
									{#each weekdays as day, i (i)}
										<DatePicker.HeadCell>{day}</DatePicker.HeadCell>
									{/each}
								</DatePicker.GridRow>
							</DatePicker.GridHead>
							<DatePicker.GridBody>
								{#each month.weeks as week, i (i)}
									<DatePicker.GridRow>
										{#each week as date (date.toString())}
											<DatePicker.Cell {date} month={month.value}>
												<DatePicker.Day />
											</DatePicker.Cell>
										{/each}
									</DatePicker.GridRow>
								{/each}
							</DatePicker.GridBody>
						</DatePicker.Grid>
					{/each}
				{/snippet}
			</DatePicker.Calendar>
		</DatePicker.Content>
	</DatePicker.Portal>
</DatePicker.Root>
```

- `surfaces` — elevated, paneled and glass popover surfaces.

```svelte
<script lang="ts">
	import { DatePicker } from '@fractaldesign/fractalsvelte-ui/date-picker';
	import { CalendarDate } from '@internationalized/date';

	const surfaces = ['elevated', 'paneled', 'glass'] as const;
	let value = $state(new CalendarDate(2026, 11, 19));
</script>

{#each surfaces as surface (surface)}
	<DatePicker.Root bind:value placeholder={new CalendarDate(2026, 11, 1)}>
		<DatePicker.Label>{surface}</DatePicker.Label>
		<DatePicker.Input>
			{#snippet children({ segments })}
				{#each segments as seg (seg.part)}
					<DatePicker.Segment part={seg.part}>{seg.value}</DatePicker.Segment>
				{/each}
				<DatePicker.Trigger />
			{/snippet}
		</DatePicker.Input>
		<DatePicker.Portal>
			<DatePicker.Content {surface}>
				<DatePicker.Calendar>
					{#snippet children({ months, weekdays })}
						<DatePicker.Header>
							<DatePicker.PrevButton />
							<DatePicker.Heading />
							<DatePicker.NextButton />
						</DatePicker.Header>
						{#each months as month (month.value.toString())}
							<DatePicker.Grid>
								<DatePicker.GridHead>
									<DatePicker.GridRow>
										{#each weekdays as day, i (i)}
											<DatePicker.HeadCell>{day}</DatePicker.HeadCell>
										{/each}
									</DatePicker.GridRow>
								</DatePicker.GridHead>
								<DatePicker.GridBody>
									{#each month.weeks as week, i (i)}
										<DatePicker.GridRow>
											{#each week as date (date.toString())}
												<DatePicker.Cell {date} month={month.value}>
													<DatePicker.Day />
												</DatePicker.Cell>
											{/each}
										</DatePicker.GridRow>
									{/each}
								</DatePicker.GridBody>
							</DatePicker.Grid>
						{/each}
					{/snippet}
				</DatePicker.Calendar>
			</DatePicker.Content>
		</DatePicker.Portal>
	</DatePicker.Root>
{/each}
```
