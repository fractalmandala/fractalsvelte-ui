<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.ts';
	import type { Size, Tone } from '../../tokens.js';
	import { useGraphsContext } from './context.js';
	import {
		GRAPHS_TONE_CLASS,
		fractionBetween,
		seriesHigh,
		seriesLow
	} from './graphs-tokens.js';

	export interface GraphsSparkProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'gap' | 'height'> {
		data?: number[];
		labels?: string[];
		tone?: Tone;
		height?: Size;
		gap?: 'gap-xs' | 'gap-sm' | 'gap-overlap';
		showValue?: boolean;
		showTrend?: boolean;
		label?: string;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	let {
		data = [],
		labels,
		tone,
		height = 'h-sm',
		gap = 'gap-xs',
		showValue = true,
		showTrend = false,
		label = 'Sparkline',
		ref = $bindable(null),
		class: className,
		...restProps
	}: GraphsSparkProps = $props();

	const ctx = useGraphsContext();
	const low = $derived(Math.min(0, seriesLow(data)));
	const high = $derived(Math.max(seriesHigh(data), low + 1));
	const last = $derived(data.length > 0 ? (data[data.length - 1] ?? 0) : 0);
	const first = $derived(data.length > 0 ? (data[0] ?? 0) : 0);
	const rising = $derived(last >= first);
	const delta = $derived(last - first);
	const toneClass = $derived(tone ? GRAPHS_TONE_CLASS[tone] : '');

	function tickFraction(value: number): number {
		const raw = fractionBetween(value, low, high);
		return raw === 0 ? 0.04 : raw;
	}
</script>

<div class={['box', 'wfull', 'min0', 'gap-xs', className]}>
	<div
		bind:this={ref}
		role="img"
		aria-label="{label}, latest {ctx.format(last)}"
		data-slot="graphs-spark"
		class={['row', 'xright', 'min0', 'wfull', height, gap]}
		{...restProps}
	>
		{#each data as value, index (index)}
			<span class="box grow min0 hfull" title={labels?.[index]}>
				<span
					class={['track', 'vertical', 'hfull', 'wfull', toneClass]}
					{@attach cssVars(() => ({ '--value': tickFraction(value) }))}
				>
					<span class="fill"></span>
				</span>
			</span>
		{/each}
	</div>

	{#if showValue || showTrend}
		<div class="row xbetween ycenter gap-sm wfull">
			{#if showTrend}
				<span class="row xcenter ycenter gap-xs">
					<span class={['dot', rising ? 'text-success' : 'text-danger']} aria-hidden="true"></span>
					<span class="text-xs tabular-nums text-muted">
						{delta >= 0 ? '+' : ''}{ctx.format(delta)}
					</span>
				</span>
			{:else}
				<span></span>
			{/if}
			{#if showValue}
				<span class="text-sm tabular-nums weight-600 text-primary">{ctx.format(last)}</span>
			{/if}
		</div>
	{/if}
</div>
