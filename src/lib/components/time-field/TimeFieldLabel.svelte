<script lang="ts">
	import { TimeField as BitsTimeField, type TimeFieldLabelProps as BitsTimeFieldLabelProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface TimeFieldLabelProps extends Omit<BitsTimeFieldLabelProps, 'class'> {
		textSize?: TextSize;
		textColor?: TextColor;
		class?: ClassValue;
	}

	let {
		textSize = 'text-sm',
		textColor = 'text-primary',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: TimeFieldLabelProps = $props();
</script>

<BitsTimeField.Label
	bind:ref
	data-slot="time-field-label"
	data-text-size={textSize}
	class={['row ycenter gap-sm weight-500 select-none wmax', textColor, className]}
	{...restProps}
	{child}
	{children}
/>
