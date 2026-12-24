<script lang="ts">
	import type { ClassValue, HTMLInputAttributes } from 'svelte/elements';
	import type { ControlShape, Size } from '../../tokens.js';
	import { normalizeHexColor } from './color-utils.js';
	import { getColorPickerContext } from './context.js';

	export interface ColorPickerNativeProps
		extends Omit<HTMLInputAttributes, 'class' | 'size' | 'value' | 'type' | 'disabled'> {
		size?: Size;
		shape?: ControlShape;
		disabled?: boolean;
		label?: string;
		ref?: HTMLInputElement | null;
		class?: ClassValue;
	}

	let {
		size,
		shape,
		disabled,
		label = 'Pick colour',
		ref = $bindable(null),
		class: className,
		...restProps
	}: ColorPickerNativeProps = $props();

	const picker = getColorPickerContext();

	const resolvedSize = $derived(size ?? picker.size());
	const resolvedShape = $derived(shape ?? picker.shape());
	const resolvedDisabled = $derived(disabled ?? picker.disabled());
	const swatchValue = $derived(normalizeHexColor(picker.value()) ?? '#000000');
</script>

<input
	bind:this={ref}
	type="color"
	value={swatchValue}
	aria-label={label}
	disabled={resolvedDisabled}
	data-slot="color-picker-native"
	data-size={resolvedSize}
	data-shape={resolvedShape}
	oninput={(event) => picker.setValue(event.currentTarget.value)}
	class={['pointer border bg-input select-none', className]}
	{...restProps}
/>
