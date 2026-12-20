<script lang="ts">
	import {
		Slider as BitsSlider,
		type SliderThumbLabelProps as BitsSliderThumbLabelProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface SliderThumbLabelProps extends Omit<BitsSliderThumbLabelProps, 'class'> {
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
	}: SliderThumbLabelProps = $props();
</script>

<BitsSlider.ThumbLabel
	{index}
	{position}
	bind:ref
	data-slot="slider-thumb-label"
	class={[
		'px-sm py-xs round text-xs font-mono tabular-nums weight-500 bg-panel border-subtle select-none',
		className
	]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsSlider.ThumbLabel>
