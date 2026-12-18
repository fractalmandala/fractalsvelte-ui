<script lang="ts">
	import { RangeCalendar as BitsRangeCalendar } from 'bits-ui';
	import type { DateRange } from 'bits-ui';
	import { Icon } from '@fractaldesign/icons';
	import { luChevronLeft, luChevronRight } from '@fractaldesign/icons/lucide';
	import type { DateValue } from '@internationalized/date';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'range-calendar'> {
		value?: DateRange;
		placeholder?: DateValue;
		minValue?: DateValue;
		maxValue?: DateValue;
		class?: string;
	}

	let { value = $bindable(), placeholder, minValue, maxValue, class: className, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('range-calendar', rest, {
			gap: 'gap-sm',
			pad: 'pad-md',
			surface: 'paneled',
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsRangeCalendar.Root
	bind:value
	{placeholder}
	{minValue}
	{maxValue}
	weekdayFormat="short"
	fixedWeeks
	data-shape={s.shape}
	data-text-size={s.textSize}
	class={['box', s.surface, s.gap, s.pad, s.textColor, className]}
>
	{#snippet children({ months, weekdays })}
		<BitsRangeCalendar.Header class="row ycenter xbetween">
			<BitsRangeCalendar.PrevButton data-variant="ghost" data-size="h-sm" data-shape="round" aria-label="Previous month">
				<Icon icon={luChevronLeft} />
			</BitsRangeCalendar.PrevButton>
			<BitsRangeCalendar.Heading class="weight-600" />
			<BitsRangeCalendar.NextButton data-variant="ghost" data-size="h-sm" data-shape="round" aria-label="Next month">
				<Icon icon={luChevronRight} />
			</BitsRangeCalendar.NextButton>
		</BitsRangeCalendar.Header>
		{#each months as month (month.value)}
			<BitsRangeCalendar.Grid class="grid grid-7 gap-xs">
				<BitsRangeCalendar.GridHead>
					<BitsRangeCalendar.GridRow class="grid grid-7">
						{#each weekdays as day, index (index)}
							<BitsRangeCalendar.HeadCell class="text-muted text-xs ta-c">{day.slice(0, 2)}</BitsRangeCalendar.HeadCell>
						{/each}
					</BitsRangeCalendar.GridRow>
				</BitsRangeCalendar.GridHead>
				<BitsRangeCalendar.GridBody>
					{#each month.weeks as weekDates (weekDates.join())}
						<BitsRangeCalendar.GridRow class="grid grid-7 gap-xs">
							{#each weekDates as date (date.toString())}
								<BitsRangeCalendar.Cell {date} month={month.value}>
									<BitsRangeCalendar.Day
										data-calendar-day
										data-variant="ghost"
										data-size="h-md"
										data-shape={s.shape}
										class="row xcenter ycenter tabular-nums"
									/>
								</BitsRangeCalendar.Cell>
							{/each}
						</BitsRangeCalendar.GridRow>
					{/each}
				</BitsRangeCalendar.GridBody>
			</BitsRangeCalendar.Grid>
		{/each}
	{/snippet}
</BitsRangeCalendar.Root>
