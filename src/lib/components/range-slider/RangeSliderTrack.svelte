<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { useRangeSliderContext } from './context.js';
	import type { RangeChannelSize } from './range-slider-tokens.js';

	export interface RangeSliderTrackProps {
		channel?: RangeChannelSize;
		ref?: HTMLElement | null;
		children?: Snippet;
		class?: ClassValue;
	}

	let {
		channel,
		ref = $bindable(null),
		children,
		class: className
	}: RangeSliderTrackProps = $props();

	const ctx = useRangeSliderContext();
	const vertical = $derived(ctx.orientation() === 'vertical');
	const thickness = $derived(channel ?? ctx.channelSize());

	$effect(() => {
		ctx.registerChannel(ref);
		return () => ctx.registerChannel(null);
	});

	const trackClass = $derived([
		'track',
		vertical ? 'track-v' : 'track-min',
		vertical ? 'vertical' : '',
		thickness,
		vertical ? '' : 'wfull',
		ctx.disabled() ? 'dim pointer-none' : 'pointer',
		className
	]);
</script>

<span
	bind:this={ref}
	data-slot="range-slider-track"
	data-orientation={ctx.orientation()}
	class={trackClass}
>
	{@render children?.()}
</span>
