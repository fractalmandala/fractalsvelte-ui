<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { useGraphsContext } from './context.js';
	import { clampNumber } from './graphs-tokens.js';

	export interface GraphsAxisProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'height'> {
		ticks?: number;
		format?: (value: number) => string;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		ticks = 4,
		format,
		ref = $bindable(null),
		class: className,
		...restProps
	}: GraphsAxisProps = $props();

	const ctx = useGraphsContext();

	const labels = $derived.by(() => {
		const count = Math.round(clampNumber(ticks, 1, 12));
		const low = ctx.domainLow();
		const high = ctx.domainHigh();
		const print = format ?? ((value: number) => ctx.format(value));
		const out: string[] = [];
		for (let step = 0; step <= count; step += 1) {
			out.push(print(low + ((high - low) * step) / count));
		}
		return out;
	});
</script>

<div
	bind:this={ref}
	role="note"
	aria-label="Value axis"
	data-slot="graphs-axis"
	class={['row', 'xbetween', 'wfull', 'bt', 'bt-sub', 'py-xs', className]}
	{...restProps}
>
	{#each labels as text, index (index)}
		<span class="text-xs tabular-nums text-muted">{text}</span>
	{/each}
</div>
