<script lang="ts">
	import { DateField as BitsDateField, type DateFieldInputProps as BitsDateFieldInputProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, Size } from '../../tokens.js';

	export interface DateFieldInputProps extends Omit<BitsDateFieldInputProps, 'class'> {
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
	}: DateFieldInputProps = $props();
</script>

<BitsDateField.Input
	bind:ref
	data-slot="date-field-input"
	data-shape={shape}
	class={['row ycenter gap-xs bg-input border text-sm text-primary px-sm wmax focus-ring', size, className]}
	{...restProps}
	{child}
	{children}
/>
