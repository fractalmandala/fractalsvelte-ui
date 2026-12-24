<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { useFaderContext } from './context.js';

	export interface FaderScaleProps {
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
	}: FaderScaleProps = $props();

	const ctx = useFaderContext();
	const vertical = $derived(ctx.orientation() === 'vertical');
	const count = $derived(Math.max(1, Math.floor(divisions ?? ctx.divisions())));
	const marks = $derived(Array.from({ length: count }, (_, index) => index));
	const low = $derived(ctx.min());
	const high = $derived(ctx.max());

	function valueAt(index: number): number {
		if (count <= 1) return high;
		return Math.round((low + (index / (count - 1)) * (high - low)) * 1000) / 1000;
	}

	const itemClass = $derived(vertical ? ['row', 'ycenter', 'gap-xs'] : ['box', 'xcenter', 'gap-xs']);
</script>

<span
	bind:this={ref}
	data-slot="fader-scale"
	aria-hidden="true"
	class={[vertical ? 'box' : 'row', vertical ? 'ybetween' : 'xbetween', className]}
>
	{#each marks as mark (mark)}
		<span class={itemClass}>
			<span class="dot text-muted"></span>
			{#if customChildren}
				{@render customChildren({ value: valueAt(mark), index: mark })}
			{:else if showValue}
				<span class="text-xs font-mono tabular-nums text-secondary">{format(valueAt(mark))}</span>
			{/if}
		</span>
	{/each}
</span>
