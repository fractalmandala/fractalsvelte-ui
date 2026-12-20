<script lang="ts">
	import { DateRangeField as BitsDateRangeField, type DateRangeFieldInputProps as BitsDateRangeFieldInputProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, Size } from '../../tokens.js';

	export interface DateRangeFieldInputProps extends Omit<BitsDateRangeFieldInputProps, 'class'> {
		size?: Size;
		shape?: ControlShape;
		class?: ClassValue;
	}

	let {
		size = 'h-lg',
		shape = 'modern',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: DateRangeFieldInputProps = $props();
</script>

<BitsDateRangeField.Input
	bind:ref
	data-slot="date-range-field-input"
	data-shape={shape}
	class={['row ycenter gap-xs bg-input border text-sm text-primary px-sm wmax focus-ring', size, className]}
	{...restProps}
	{child}
	{children}
/>
