<script lang="ts">
	import { RangeCalendar as BitsRangeCalendar, type RangeCalendarCellProps as BitsRangeCalendarCellProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface RangeCalendarCellProps extends Omit<BitsRangeCalendarCellProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: RangeCalendarCellProps = $props();
</script>

<BitsRangeCalendar.Cell
	bind:ref
	data-slot="range-calendar-cell"
	class={['py-xs ta-c', className]}
	{...restProps}
	{child}
	{children}
/>
