<script lang="ts">
	import { TimeField as BitsTimeField, type TimeFieldInputProps as BitsTimeFieldInputProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, Size } from '../../tokens.js';

	export interface TimeFieldInputProps extends Omit<BitsTimeFieldInputProps, 'class'> {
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
	}: TimeFieldInputProps = $props();
</script>

<BitsTimeField.Input
	bind:ref
	data-slot="time-field-input"
	data-shape={shape}
	class={['row ycenter gap-xs bg-input border text-sm text-primary px-sm wmax focus-ring', size, className]}
	{...restProps}
	{child}
	{children}
/>
