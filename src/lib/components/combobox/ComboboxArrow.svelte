<script lang="ts">
	import {
		Combobox as BitsCombobox,
		type ComboboxArrowProps as BitsComboboxArrowProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor } from '../../tokens.js';

	export interface ComboboxArrowProps extends Omit<BitsComboboxArrowProps, 'class'> {
		textColor?: TextColor;
		class?: ClassValue;
	}

	let {
		textColor = 'text-inverse',
		width = 12,
		height = 6,
		class: className,
		children,
		child,
		...restProps
	}: ComboboxArrowProps = $props();
</script>

<BitsCombobox.Arrow
	{width}
	{height}
	data-slot="combobox-arrow"
	class={[textColor, className]}
	{...restProps}
	{child}
	{children}
/>
