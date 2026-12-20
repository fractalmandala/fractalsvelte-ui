<script lang="ts">
	import { DatePicker as BitsDatePicker, type DatePickerArrowProps as BitsDatePickerArrowProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor } from '../../tokens.js';

	export interface DatePickerArrowProps extends Omit<BitsDatePickerArrowProps, 'class'> {
		textColor?: TextColor;
		class?: ClassValue;
	}

	let {
		textColor = 'text-inverse',
		width = 12,
		height = 6,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: DatePickerArrowProps = $props();
</script>

<BitsDatePicker.Arrow
	{width}
	{height}
	bind:ref
	data-slot="date-picker-arrow"
	class={[textColor, className]}
	{...restProps}
	{child}
	{children}
/>
