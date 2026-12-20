<script lang="ts">
	import { RangeCalendar as BitsRangeCalendar, type RangeCalendarDayProps as BitsRangeCalendarDayProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, Size } from '../../tokens.js';

	export interface RangeCalendarDayProps extends Omit<BitsRangeCalendarDayProps, 'class' | 'size'> {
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
	}: RangeCalendarDayProps = $props();
</script>

<BitsRangeCalendar.Day
	bind:ref
	data-slot="range-calendar-day"
	data-variant="ghost"
	data-shape={shape}
	class={['row xcenter ycenter square pointer select-none tabular-nums text-sm focus-ring', size, className]}
	{...restProps}
	{child}
	{children}
/>
