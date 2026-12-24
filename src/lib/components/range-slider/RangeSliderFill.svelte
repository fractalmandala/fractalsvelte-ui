<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.js';
	import type { Tone } from '../../tokens.js';
	import { useRangeSliderContext } from './context.js';
	import { RANGE_TONE_CLASS } from './range-slider-tokens.js';

	export interface RangeSliderFillProps {
		tone?: Tone;
		ref?: HTMLElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		tone,
		ref = $bindable(null),
		children,
		class: className
	}: RangeSliderFillProps = $props();

	const ctx = useRangeSliderContext();
	const resolvedTone = $derived(tone ?? ctx.tone());
	const bounds = $derived(ctx.span());
</script>

<span
	bind:this={ref}
	data-slot="range-slider-fill"
	class={['fill', resolvedTone ? RANGE_TONE_CLASS[resolvedTone] : '', className]}
	{@attach cssVars(() => ({ '--from': bounds[0], '--value': bounds[1] }))}
>
	{@render children?.()}
</span>
