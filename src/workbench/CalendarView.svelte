<script lang="ts">
	import type { DateValue } from '@internationalized/date';

	interface Props {
		ns: any;
		months: { value: DateValue; weeks: DateValue[][] }[];
		weekdays: string[];
		selects?: boolean;
		years?: number[];
	}

	let { ns, months, weekdays, selects = false, years }: Props = $props();
</script>

<ns.Header>
	<ns.PrevButton />
	{#if selects}
		<div class="row ycenter gap-sm">
			<ns.MonthSelect />
			<ns.YearSelect {years} />
		</div>
	{:else}
		<ns.Heading />
	{/if}
	<ns.NextButton />
</ns.Header>
<div class="row wrap gap-lg xcenter">
	{#each months as month (month.value.toString())}
		<ns.Grid>
			<ns.GridHead>
				<ns.GridRow>
					{#each weekdays as day, index (index)}
						<ns.HeadCell>{day}</ns.HeadCell>
					{/each}
				</ns.GridRow>
			</ns.GridHead>
			<ns.GridBody>
				{#each month.weeks as weekDates, index (index)}
					<ns.GridRow>
						{#each weekDates as date (date.toString())}
							<ns.Cell {date} month={month.value}>
								<ns.Day />
							</ns.Cell>
						{/each}
					</ns.GridRow>
				{/each}
			</ns.GridBody>
		</ns.Grid>
	{/each}
</div>
