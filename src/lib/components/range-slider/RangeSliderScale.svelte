<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { useRangeSliderContext } from './context.js';

	export interface RangeSliderScaleProps {
		divisions?: number;
		showValue?: boolean;
		format?: (value: number) => string;
		ref?: HTMLElement | null;
		children?: Snippet<[{ value: number; index: number }]>;
		class?: ClassValue;
	}

	let {
		divisions,
		showValue = false,
		format = String,
		ref = $bindable(null),
		children: customChildren,
		class: className
	}: RangeSliderScaleProps = $props();

	const ctx = useRangeSliderContext();
	const vertical = $derived(ctx.orientation() === 'vertical');
	const count = $derived(Math.max(1, Math.floor(divisions ?? ctx.divisions())));
	const ticks = $derived(Array.from({ length: count }, (_, position) => position));
	const lowBound = $derived(ctx.min());
	const highBound = $derived(ctx.max());

	function valueAt(position: number): number {
		if (count <= 1) return highBound;
		return Math.round((lowBound + (position / (count - 1)) * (highBound - lowBound)) * 1000) / 1000;
	}

	const itemClass = $derived(vertical ? ['row', 'ycenter', 'gap-xs'] : ['box', 'xcenter', 'gap-xs']);
</script>

<span
	bind:this={ref}
	data-slot="range-slider-scale"
	aria-hidden="true"
	class={[vertical ? 'box' : 'row', vertical ? 'ybetween' : 'xbetween', 'wfull', className]}
>
	{#each ticks as tick (tick)}
		<span class={itemClass}>
			<span class="dot text-muted"></span>
			{#if customChildren}
				{@render customChildren({ value: valueAt(tick), index: tick })}
			{:else if showValue}
				<span class="text-xs font-mono tabular-nums text-secondary">{format(valueAt(tick))}</span>
			{/if}
		</span>
	{/each}
</span>
