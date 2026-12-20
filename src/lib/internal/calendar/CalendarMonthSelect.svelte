<script lang="ts">
	import { Calendar as BitsCalendar, type CalendarMonthSelectProps as BitsCalendarMonthSelectProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, Size } from '../../tokens.js';

	export interface CalendarMonthSelectProps extends Omit<BitsCalendarMonthSelectProps, 'class' | 'size'> {
		size?: Size;
		shape?: ControlShape;
		class?: ClassValue;
	}

	let {
		size = 'h-lg',
		shape = 'mincurved',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CalendarMonthSelectProps = $props();
</script>

<BitsCalendar.MonthSelect
	bind:ref
	data-slot="calendar-month-select"
	data-shape={shape}
	class={['bg-input border text-sm text-primary px-sm focus-ring pointer', size, className]}
	{...restProps}
	{child}
	{children}
/>
