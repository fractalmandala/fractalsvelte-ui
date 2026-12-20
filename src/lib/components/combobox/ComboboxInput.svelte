<script lang="ts">
	import {
		Combobox as BitsCombobox,
		type ComboboxInputProps as BitsComboboxInputProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, Size } from '../../tokens.js';

	export interface ComboboxInputProps extends Omit<BitsComboboxInputProps, 'class' | 'size'> {
		size?: Size;
		shape?: ControlShape;
		class?: ClassValue;
	}

	let {
		size = 'h-lg',
		shape = 'modern',
		defaultValue,
		clearOnDeselect = false,
		ref = $bindable(null),
		class: className,
		child,
		...restProps
	}: ComboboxInputProps = $props();
</script>

<BitsCombobox.Input
	{defaultValue}
	{clearOnDeselect}
	bind:ref
	data-slot="combobox-input"
	data-shape={shape}
	class={['wfull bg-input border text-sm text-primary px-sm focus-ring', size, className]}
	{...restProps}
	{child}
/>
