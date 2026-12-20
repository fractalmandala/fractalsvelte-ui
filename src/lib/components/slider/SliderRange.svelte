<script lang="ts">
	import { Slider as BitsSlider, type SliderRangeProps as BitsSliderRangeProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import { TONE_BG_CLASS } from '../../internal/tone-classes.js';
	import type { Tone } from '../../tokens.js';
	import { getSliderContext } from './context.js';

	export interface SliderRangeProps extends Omit<BitsSliderRangeProps, 'class'> {
		tone?: Tone;
		class?: ClassValue;
	}

	let {
		tone,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: SliderRangeProps = $props();

	const ctx = getSliderContext();
	const resolvedTone = $derived(tone ?? ctx?.tone());
</script>

<BitsSlider.Range
	bind:ref
	data-slot="slider-range"
	class={['cover', resolvedTone ? TONE_BG_CLASS[resolvedTone] : 'bg-theme', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsSlider.Range>
