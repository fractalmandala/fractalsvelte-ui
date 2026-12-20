<script lang="ts">
	import { Calendar as BitsCalendar, type CalendarYearSelectProps as BitsCalendarYearSelectProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, Size } from '../../tokens.js';

	export interface CalendarYearSelectProps extends Omit<BitsCalendarYearSelectProps, 'class' | 'size'> {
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
	}: CalendarYearSelectProps = $props();
</script>

<BitsCalendar.YearSelect
	bind:ref
	data-slot="calendar-year-select"
	data-shape={shape}
	class={['bg-input border text-sm text-primary px-sm focus-ring pointer', size, className]}
	{...restProps}
	{child}
	{children}
/>
