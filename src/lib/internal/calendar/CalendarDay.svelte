<script lang="ts">
	import { Calendar as BitsCalendar, type CalendarDayProps as BitsCalendarDayProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, Size } from '../../tokens.js';

	export interface CalendarDayProps extends Omit<BitsCalendarDayProps, 'class' | 'size'> {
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
	}: CalendarDayProps = $props();
</script>

<BitsCalendar.Day
	bind:ref
	data-slot="calendar-day"
	data-variant="ghost"
	data-shape={shape}
	class={['row xcenter ycenter square pointer select-none tabular-nums text-sm focus-ring', size, className]}
	{...restProps}
	{child}
	{children}
/>
