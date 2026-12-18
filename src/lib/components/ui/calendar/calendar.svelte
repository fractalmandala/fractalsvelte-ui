<script lang="ts">
	import { Calendar as BitsCalendar } from 'bits-ui';
	import { Icon } from '@fractaldesign/icons';
	import { luChevronLeft, luChevronRight } from '@fractaldesign/icons/lucide';
	import type { DateValue } from '@internationalized/date';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'calendar'> {
		value?: DateValue;
		placeholder?: DateValue;
		minValue?: DateValue;
		maxValue?: DateValue;
		class?: string;
	}

	let { value = $bindable(), placeholder, minValue, maxValue, class: className, ...rest }: Props = $props();

	const resolved = $derived(
		resolveStyle('calendar', rest, {
			gap: 'gap-sm',
			pad: 'pad-md',
			surface: 'paneled',
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsCalendar.Root
	type="single"
	bind:value={value as DateValue}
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
		<BitsCalendar.Header class="row ycenter xbetween">
			<BitsCalendar.PrevButton data-variant="ghost" data-size="h-sm" data-shape="round" aria-label="Previous month">
				<Icon icon={luChevronLeft} />
			</BitsCalendar.PrevButton>
			<BitsCalendar.Heading class="weight-600" />
			<BitsCalendar.NextButton data-variant="ghost" data-size="h-sm" data-shape="round" aria-label="Next month">
				<Icon icon={luChevronRight} />
			</BitsCalendar.NextButton>
		</BitsCalendar.Header>
		{#each months as month (month.value)}
			<BitsCalendar.Grid class="grid grid-7 gap-xs">
				<BitsCalendar.GridHead>
					<BitsCalendar.GridRow class="grid grid-7">
						{#each weekdays as day, index (index)}
							<BitsCalendar.HeadCell class="text-muted text-xs ta-c">{day.slice(0, 2)}</BitsCalendar.HeadCell>
						{/each}
					</BitsCalendar.GridRow>
				</BitsCalendar.GridHead>
				<BitsCalendar.GridBody>
					{#each month.weeks as weekDates (weekDates.join())}
						<BitsCalendar.GridRow class="grid grid-7 gap-xs">
							{#each weekDates as date (date.toString())}
								<BitsCalendar.Cell {date} month={month.value}>
									<BitsCalendar.Day
										data-calendar-day
										data-variant="ghost"
										data-size="h-md"
										data-shape={s.shape}
										class="row xcenter ycenter tabular-nums"
									/>
								</BitsCalendar.Cell>
							{/each}
						</BitsCalendar.GridRow>
					{/each}
				</BitsCalendar.GridBody>
			</BitsCalendar.Grid>
		{/each}
	{/snippet}
</BitsCalendar.Root>
