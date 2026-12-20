<script lang="ts">
	import {
		Checkbox as BitsCheckbox,
		type CheckboxGroupLabelProps as BitsCheckboxGroupLabelProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface CheckboxGroupLabelProps extends Omit<BitsCheckboxGroupLabelProps, 'class'> {
		textSize?: TextSize;
		textColor?: TextColor;
		class?: ClassValue;
	}

	let {
		textSize = 'text-sm',
		textColor = 'text-secondary',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CheckboxGroupLabelProps = $props();
</script>

<BitsCheckbox.GroupLabel
	bind:ref
	data-slot="checkbox-group-label"
	data-text-size={textSize}
	class={['weight-500', textColor, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsCheckbox.GroupLabel>
