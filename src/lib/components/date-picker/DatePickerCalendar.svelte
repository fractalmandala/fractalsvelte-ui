<script lang="ts">
	import { DatePicker as BitsDatePicker, type DatePickerCalendarProps as BitsDatePickerCalendarProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export interface DatePickerCalendarProps extends Omit<BitsDatePickerCalendarProps, 'class'> {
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
	}: DatePickerCalendarProps = $props();
</script>

<BitsDatePicker.Calendar
	bind:ref
	data-slot="date-picker-calendar"
	class={['box', gap, className]}
	{...restProps}
	{child}
	{children}
/>
