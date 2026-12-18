<script lang="ts">
	import { DatePicker as BitsDatePicker } from 'bits-ui';
	import type { DateValue } from '@internationalized/date';
	import { Icon } from '@fractaldesign/icons';
	import { luCalendar, luChevronLeft, luChevronRight } from '@fractaldesign/icons/lucide';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'date-picker'> {
		value?: DateValue;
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
		resolveStyle('date-picker', rest, {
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

<BitsDatePicker.Root
	weekdayFormat="short"
	bind:value={value as DateValue}
	bind:open
	{placeholder}
	{minValue}
	{maxValue}
	{disabled}
>
	<div class={['box ta-l', s.gap, className]}>
		<BitsDatePicker.Label class={['weight-500', s.textColor]} data-text-size={s.textSize}>
			{label}
		</BitsDatePicker.Label>
		<div class="row ycenter gap-xs">
			<BitsDatePicker.Input
				class={['field border bg-input px-xs row ycenter', s.textColor]}
				data-size={s.size}
				data-shape={s.shape}
				data-text-size={s.textSize}
			>
				{#snippet children({ segments })}
					{#each segments as segment, index (index)}
						<BitsDatePicker.Segment part={segment.part}>{segment.value}</BitsDatePicker.Segment>
					{/each}
				{/snippet}
			</BitsDatePicker.Input>
			<BitsDatePicker.Trigger
				data-variant={s.variant}
				data-size={s.size}
				data-shape={s.shape}
				aria-label="Open calendar"
				class="row xcenter ycenter pointer focus-ring"
			>
				<Icon icon={luCalendar} />
			</BitsDatePicker.Trigger>
		</div>
	</div>
	<BitsDatePicker.Portal>
		<BitsDatePicker.Content sideOffset={6} data-shape={s.shape} class={['floating pad-md', s.surface]}>
			<BitsDatePicker.Calendar class="box gap-sm" data-text-size={s.textSize}>
				{#snippet children({ months, weekdays })}
					<BitsDatePicker.Header class="row ycenter xbetween">
						<BitsDatePicker.PrevButton data-variant="ghost" data-size="h-sm" data-shape="round" aria-label="Previous month">
							<Icon icon={luChevronLeft} />
						</BitsDatePicker.PrevButton>
						<BitsDatePicker.Heading class="weight-600" />
						<BitsDatePicker.NextButton data-variant="ghost" data-size="h-sm" data-shape="round" aria-label="Next month">
							<Icon icon={luChevronRight} />
						</BitsDatePicker.NextButton>
					</BitsDatePicker.Header>
					{#each months as month (month.value)}
						<BitsDatePicker.Grid class="grid grid-7 gap-xs">
							<BitsDatePicker.GridHead>
								<BitsDatePicker.GridRow class="grid grid-7">
									{#each weekdays as day, index (index)}
										<BitsDatePicker.HeadCell class="text-muted text-xs ta-c">{day.slice(0, 2)}</BitsDatePicker.HeadCell>
									{/each}
								</BitsDatePicker.GridRow>
							</BitsDatePicker.GridHead>
							<BitsDatePicker.GridBody>
								{#each month.weeks as weekDates (weekDates.join())}
									<BitsDatePicker.GridRow class="grid grid-7 gap-xs">
										{#each weekDates as date (date.toString())}
											<BitsDatePicker.Cell {date} month={month.value}>
												<BitsDatePicker.Day
													data-calendar-day
													data-variant="ghost"
													data-size="h-md"
													data-shape={s.shape}
													class="row xcenter ycenter tabular-nums"
												/>
											</BitsDatePicker.Cell>
										{/each}
									</BitsDatePicker.GridRow>
								{/each}
							</BitsDatePicker.GridBody>
						</BitsDatePicker.Grid>
					{/each}
				{/snippet}
			</BitsDatePicker.Calendar>
		</BitsDatePicker.Content>
	</BitsDatePicker.Portal>
</BitsDatePicker.Root>
