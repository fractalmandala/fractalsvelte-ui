<script lang="ts">
	import { DateRangeField as BitsDateRangeField, type DateRangeFieldLabelProps as BitsDateRangeFieldLabelProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface DateRangeFieldLabelProps extends Omit<BitsDateRangeFieldLabelProps, 'class'> {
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
	}: DateRangeFieldLabelProps = $props();
</script>

<BitsDateRangeField.Label
	bind:ref
	data-slot="date-range-field-label"
	data-text-size={textSize}
	class={['row ycenter gap-sm weight-500 select-none wmax', textColor, className]}
	{...restProps}
	{child}
	{children}
/>
