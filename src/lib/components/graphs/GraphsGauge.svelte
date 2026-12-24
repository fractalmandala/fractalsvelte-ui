<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.ts';
	import type { Gap, Tone } from '../../tokens.js';
	import { useGraphsContext } from './context.js';
	import {
		GRAPHS_FULL_TURN,
		GRAPHS_RING_SIZE_VALUE,
		GRAPHS_TONE_CLASS,
		clampNumber,
		defaultGraphsRingSize,
		fractionBetween,
		type GraphsGaugeDatum,
		type GraphsRingSize
	} from './graphs-tokens.js';

	export interface GraphsGaugeProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'gap' | 'height'> {
		data?: GraphsGaugeDatum[];
		tone?: Tone;
		max?: number;
		size?: GraphsRingSize;
		showValue?: boolean;
		showLabel?: boolean;
		gap?: Gap;
		label?: string;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	interface PaintedGauge {
		label: string;
		valueText: string;
		turn: number;
		rot: number;
		toneClass: string;
	}

	let {
		data = [],
		tone,
		max = 100,
		size = defaultGraphsRingSize,
		showValue = true,
		showLabel = true,
		gap = 'gap-lg',
		label = 'Gauge set',
		ref = $bindable(null),
		class: className,
		...restProps
	}: GraphsGaugeProps = $props();

	const ctx = useGraphsContext();

	const painted = $derived.by<PaintedGauge[]>(() =>
		data.map((datum) => {
			const limit = datum.max !== undefined && datum.max > 0 ? datum.max : max;
			const sweep = clampNumber(datum.sweep ?? GRAPHS_FULL_TURN, 0, GRAPHS_FULL_TURN);
			const start = clampNumber(datum.start ?? 0, 0, GRAPHS_FULL_TURN);
			return {
				label: datum.label,
				valueText: ctx.format(datum.value),
				turn: fractionBetween(datum.value, 0, limit) * (sweep / GRAPHS_FULL_TURN),
				rot: start,
				toneClass: GRAPHS_TONE_CLASS[datum.tone ?? tone ?? 'neutral']
			};
		})
	);
</script>

<div
	bind:this={ref}
	role="group"
	aria-label={label}
	data-slot="graphs-gauge"
	class={['row', 'wrap', 'xbetween', gap, 'wfull', 'min0', className]}
	{...restProps}
>
	{#each painted as gauge, index (`${gauge.label}:${index}`)}
		<div class="row xcenter ycenter gap-sm min0">
			<span
				class={['ring', 'sized', 'rot', gauge.toneClass]}
				role="img"
				aria-label="{gauge.label}: {gauge.valueText}"
				{@attach
					cssVars(() => ({
						'--value': gauge.turn,
						'--rot': gauge.rot,
						'--size': GRAPHS_RING_SIZE_VALUE[size]
					}))}
			></span>
			{#if showValue || showLabel}
				<span class="box xleft gap-xs min0">					{#if showValue}
						<span class="text-sm tabular-nums weight-600 text-primary">{gauge.valueText}</span>
					{/if}
					{#if showLabel}
						<span class="text-xs text-muted truncate">{gauge.label}</span>
					{/if}
				</span>
			{/if}
		</div>
	{/each}
</div>
