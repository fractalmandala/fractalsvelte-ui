<script lang="ts">
	import { Calendar as BitsCalendar, type CalendarCellProps as BitsCalendarCellProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CalendarCellProps extends Omit<BitsCalendarCellProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CalendarCellProps = $props();
</script>

<BitsCalendar.Cell
	bind:ref
	data-slot="calendar-cell"
	class={['pad-xs ta-c', className]}
	{...restProps}
	{child}
	{children}
/>
