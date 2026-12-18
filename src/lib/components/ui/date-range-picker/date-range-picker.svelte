<script lang="ts">
	import { DateRangePicker as BitsDateRangePicker } from 'bits-ui';
	import type { DateRange } from 'bits-ui';
	import type { DateValue } from '@internationalized/date';
	import { Icon } from '@fractaldesign/icons';
	import { luCalendar, luChevronLeft, luChevronRight } from '@fractaldesign/icons/lucide';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'date-range-picker'> {
		value?: DateRange;
		placeholder?: DateValue;
		minValue?: DateValue;
		maxValue?: DateValue;
		disabled?: boolean;
		label: string;
		class?: string;
	}

	let {
		value = $bindable(),
		placeholder,
		minValue,
		maxValue,
		disabled = false,
		label,
		class: className,
		...rest
	}: Props = $props();
	let open = $state(false);

	const resolved = $derived(
		resolveStyle('date-range-picker', rest, {
			gap: 'gap-sm',
			variant: 'ghost',
			size: 'h-bs',
			shape: 'mincurved',
			surface: 'overlayed',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsDateRangePicker.Root
	weekdayFormat="short"
	bind:value
	bind:open
	{placeholder}
	{minValue}
	{maxValue}
	{disabled}
>
	<div class={['box ta-l', s.gap, className]}>
		<BitsDateRangePicker.Label class={['weight-500', s.textColor]} data-text-size={s.textSize}>
			{label}
		</BitsDateRangePicker.Label>
		<div class="row ycenter gap-xs">
			<BitsDateRangePicker.Input
				type="start"
				class={['field border bg-input px-xs row ycenter', s.textColor]}
				data-size={s.size}
				data-shape={s.shape}
				data-text-size={s.textSize}
			>
				{#snippet children({ segments })}
					{#each segments as segment, index (index)}
						<BitsDateRangePicker.Segment part={segment.part}>{segment.value}</BitsDateRangePicker.Segment>
					{/each}
				{/snippet}
			</BitsDateRangePicker.Input>
			<span class="text-muted" aria-hidden="true">–</span>
			<BitsDateRangePicker.Input
				type="end"
				class={['field border bg-input px-xs row ycenter', s.textColor]}
				data-size={s.size}
				data-shape={s.shape}
				data-text-size={s.textSize}
			>
				{#snippet children({ segments })}
					{#each segments as segment, index (index)}
						<BitsDateRangePicker.Segment part={segment.part}>{segment.value}</BitsDateRangePicker.Segment>
					{/each}
				{/snippet}
			</BitsDateRangePicker.Input>
			<BitsDateRangePicker.Trigger
				data-variant={s.variant}
				data-size={s.size}
				data-shape={s.shape}
				aria-label="Open calendar"
				class="row xcenter ycenter pointer focus-ring"
			>
				<Icon icon={luCalendar} />
			</BitsDateRangePicker.Trigger>
		</div>
	</div>
	<BitsDateRangePicker.Content sideOffset={6} data-shape={s.shape} class={['floating pad-md', s.surface]}>
		<BitsDateRangePicker.Calendar class="box gap-sm" data-text-size={s.textSize}>
			{#snippet children({ months, weekdays })}
				<BitsDateRangePicker.Header class="row ycenter xbetween">
					<BitsDateRangePicker.PrevButton data-variant="ghost" data-size="h-sm" data-shape="round" aria-label="Previous month">
						<Icon icon={luChevronLeft} />
					</BitsDateRangePicker.PrevButton>
					<BitsDateRangePicker.Heading class="weight-600" />
					<BitsDateRangePicker.NextButton data-variant="ghost" data-size="h-sm" data-shape="round" aria-label="Next month">
						<Icon icon={luChevronRight} />
					</BitsDateRangePicker.NextButton>
				</BitsDateRangePicker.Header>
				{#each months as month (month.value)}
					<BitsDateRangePicker.Grid class="grid grid-7 gap-xs">
						<BitsDateRangePicker.GridHead>
							<BitsDateRangePicker.GridRow class="grid grid-7">
								{#each weekdays as day, index (index)}
									<BitsDateRangePicker.HeadCell class="text-muted text-xs ta-c">{day.slice(0, 2)}</BitsDateRangePicker.HeadCell>
								{/each}
							</BitsDateRangePicker.GridRow>
						</BitsDateRangePicker.GridHead>
						<BitsDateRangePicker.GridBody>
							{#each month.weeks as weekDates (weekDates.join())}
								<BitsDateRangePicker.GridRow class="grid grid-7 gap-xs">
									{#each weekDates as date (date.toString())}
										<BitsDateRangePicker.Cell {date} month={month.value}>
											<BitsDateRangePicker.Day
												data-calendar-day
												data-variant="ghost"
												data-size="h-md"
												data-shape={s.shape}
												class="row xcenter ycenter tabular-nums"
											/>
										</BitsDateRangePicker.Cell>
									{/each}
								</BitsDateRangePicker.GridRow>
							{/each}
						</BitsDateRangePicker.GridBody>
					</BitsDateRangePicker.Grid>
				{/each}
			{/snippet}
		</BitsDateRangePicker.Calendar>
	</BitsDateRangePicker.Content>
</BitsDateRangePicker.Root>
