<script lang="ts">
	import { TimeRangeField as BitsTimeRangeField, type TimeRangeFieldInputProps as BitsTimeRangeFieldInputProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, Size } from '../../tokens.js';

	export interface TimeRangeFieldInputProps extends Omit<BitsTimeRangeFieldInputProps, 'class'> {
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
	}: TimeRangeFieldInputProps = $props();
</script>

<BitsTimeRangeField.Input
	bind:ref
	data-slot="time-range-field-input"
	data-shape={shape}
	class={['row ycenter gap-xs bg-input border text-sm text-primary px-sm wmax focus-ring', size, className]}
	{...restProps}
	{child}
	{children}
/>
