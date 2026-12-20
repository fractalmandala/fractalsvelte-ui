<script lang="ts">
	import { TimeRangeField as BitsTimeRangeField, type TimeRangeFieldLabelProps as BitsTimeRangeFieldLabelProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface TimeRangeFieldLabelProps extends Omit<BitsTimeRangeFieldLabelProps, 'class'> {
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
	}: TimeRangeFieldLabelProps = $props();
</script>

<BitsTimeRangeField.Label
	bind:ref
	data-slot="time-range-field-label"
	data-text-size={textSize}
	class={['row ycenter gap-sm weight-500 select-none wmax', textColor, className]}
	{...restProps}
	{child}
	{children}
/>
