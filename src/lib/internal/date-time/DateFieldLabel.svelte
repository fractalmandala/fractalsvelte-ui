<script lang="ts">
	import { DateField as BitsDateField, type DateFieldLabelProps as BitsDateFieldLabelProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface DateFieldLabelProps extends Omit<BitsDateFieldLabelProps, 'class'> {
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
	}: DateFieldLabelProps = $props();
</script>

<BitsDateField.Label
	bind:ref
	data-slot="date-field-label"
	data-text-size={textSize}
	class={['row ycenter gap-sm weight-500 select-none wmax', textColor, className]}
	{...restProps}
	{child}
	{children}
/>
