<script lang="ts">
	import { Slider as BitsSlider, type SliderTickProps as BitsSliderTickProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface SliderTickProps extends Omit<BitsSliderTickProps, 'class'> {
		class?: ClassValue;
	}

	let {
		index,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: SliderTickProps = $props();
</script>

<BitsSlider.Tick
	{index}
	bind:ref
	data-slot="slider-tick"
	class={['block pad-xs round bg-panel border-strong pointer-none', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsSlider.Tick>
