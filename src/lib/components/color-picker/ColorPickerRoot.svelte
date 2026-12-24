<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ControlShape, Size } from '../../tokens.js';
	import { normalizeHexColor } from './color-utils.js';
	import { setColorPickerContext } from './context.js';

	export interface ColorPickerRootProps
		extends Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children' | 'value'> {
		value?: string;
		disabled?: boolean;
		name?: string;
		size?: Size;
		shape?: ControlShape;
		ref?: HTMLSpanElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		value = $bindable('#000000'),
		disabled = false,
		name,
		size = 'h-lg',
		shape = 'modern',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: ColorPickerRootProps = $props();

	setColorPickerContext({
		value: () => value,
		setValue: (next: string) => {
			value = next;
		},
		disabled: () => disabled,
		size: () => size,
		shape: () => shape
	});

	const submittedValue = $derived(normalizeHexColor(value) ?? '#000000');
</script>

<span
	bind:this={ref}
	data-slot="color-picker"
	class={['row ycenter gap-sm wfull min0', className]}
	{...restProps}
>
	{#if name}
		<input type="hidden" {name} {disabled} value={submittedValue} />
	{/if}
	{@render children?.()}
</span>
