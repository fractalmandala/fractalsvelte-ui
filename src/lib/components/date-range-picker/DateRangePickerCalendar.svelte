<script lang="ts">
	import { DateRangePicker as BitsDateRangePicker, type DateRangePickerCalendarProps as BitsDateRangePickerCalendarProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export interface DateRangePickerCalendarProps extends Omit<BitsDateRangePickerCalendarProps, 'class'> {
		gap?: Gap;
		class?: ClassValue;
	}

	let {
		gap = 'gap-sm',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: DateRangePickerCalendarProps = $props();
</script>

<BitsDateRangePicker.Calendar
	bind:ref
	data-slot="date-range-picker-calendar"
	class={['box', gap, className]}
	{...restProps}
	{child}
	{children}
/>
