<script lang="ts">
	import {
		Slider as BitsSlider,
		type SliderTickLabelProps as BitsSliderTickLabelProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface SliderTickLabelProps extends Omit<BitsSliderTickLabelProps, 'class'> {
		class?: ClassValue;
	}

	let {
		index,
		position,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: SliderTickLabelProps = $props();
</script>

<BitsSlider.TickLabel
	{index}
	{position}
	bind:ref
	data-slot="slider-tick-label"
	class={['text-xs text-muted font-mono tabular-nums select-none py-xs px-xs', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsSlider.TickLabel>
