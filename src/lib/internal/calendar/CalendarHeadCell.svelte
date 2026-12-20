<script lang="ts">
	import { Calendar as BitsCalendar, type CalendarHeadCellProps as BitsCalendarHeadCellProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CalendarHeadCellProps extends Omit<BitsCalendarHeadCellProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CalendarHeadCellProps = $props();
</script>

<BitsCalendar.HeadCell
	bind:ref
	data-slot="calendar-head-cell"
	class={['text-xs weight-500 text-muted ta-c py-xs px-xs select-none', className]}
	{...restProps}
	{child}
	{children}
/>
