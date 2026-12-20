<script lang="ts">
	import { Slider as BitsSlider, type SliderThumbProps as BitsSliderThumbProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ControlShape, Size } from '../../tokens.js';

	export interface SliderThumbProps extends Omit<BitsSliderThumbProps, 'class'> {
		size?: Size;
		shape?: ControlShape;
		class?: ClassValue;
	}

	let {
		index,
		size = 'h-md',
		shape = 'round',
		ref = $bindable(null),
		class: className,
		children: customChildren,
		child,
		...restProps
	}: SliderThumbProps = $props();
</script>

<BitsSlider.Thumb
	{index}
	bind:ref
	data-slot="slider-thumb"
	data-shape={shape}
	class={['block square bg-white border-strong shad-sm focus-ring pointer', size, shape, className]}
	{...restProps}
	{child}
>
	{#snippet children(snippetProps)}
		{@render customChildren?.(snippetProps)}
	{/snippet}
</BitsSlider.Thumb>
