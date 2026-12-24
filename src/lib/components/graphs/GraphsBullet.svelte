<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.ts';
	import type { Gap, Tone } from '../../tokens.js';
	import { useGraphsContext } from './context.js';
	import {
		GRAPHS_TONE_CLASS,
		clampNumber,
		defaultGraphsBarHeight,
		fractionBetween,
		nextGraphsId,
		seriesHigh,
		type GraphsBarHeight,
		type GraphsBulletDatum
	} from './graphs-tokens.js';

	export interface GraphsBulletProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'gap' | 'height'> {
		data?: GraphsBulletDatum[];
		tone?: Tone;
		max?: number | null;
		barHeight?: GraphsBarHeight;
		showTarget?: boolean;
		showLabels?: boolean;
		gap?: Gap;
		label?: string;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	interface PaintedRange {
		from: number;
		to: number;
		toneClass: string;
	}

	interface PaintedBullet {
		label: string;
		valueText: string;
		valueFrac: number;
		valueToneClass: string;
		targetFrac: number | null;
		ranges: PaintedRange[];
	}

	let {
		data = [],
		tone,
		max = null,
		barHeight = defaultGraphsBarHeight,
		showTarget = true,
		showLabels = true,
		gap = 'gap-sm',
		label = 'Bullet series',
		ref = $bindable(null),
		class: className,
		...restProps
	}: GraphsBulletProps = $props();

	const ctx = useGraphsContext();
	const seriesId = nextGraphsId('graphs-bullet');

	const top = $derived(
		max !== null && max !== undefined
			? Math.max(max, 1)
			: Math.max(
					seriesHigh(data.map((datum) => Math.max(datum.value, datum.target ?? 0))),
					seriesHigh((data[0]?.ranges ?? []).map((range) => range.to)),
					ctx.domainHigh()
				)
	);

	$effect(() => {
		return ctx.registerScale({ id: seriesId, high: () => top });
	});

	const painted = $derived.by<PaintedBullet[]>(() =>
		data.map((datum) => {
			const limit = datum.max !== undefined && datum.max > 0 ? datum.max : top;
			return {
				label: datum.label,
				valueText: ctx.format(datum.value),
				valueFrac: fractionBetween(datum.value, 0, limit),
				valueToneClass: datum.tone || tone ? GRAPHS_TONE_CLASS[datum.tone ?? tone ?? 'neutral'] : '',
				targetFrac:
					showTarget && datum.target !== undefined ? fractionBetween(datum.target, 0, limit) : null,
				ranges: (datum.ranges ?? []).map((range) => ({
					from: clampNumber(fractionBetween(range.from, 0, limit), 0, 1),
					to: clampNumber(fractionBetween(range.to, 0, limit), 0, 1),
					toneClass: GRAPHS_TONE_CLASS[range.tone ?? 'neutral']
				}))
			};
		})
	);
</script>

<div
	bind:this={ref}
	role="group"
	aria-label={label}
	data-slot="graphs-bullet"
	class={['box', 'grow', 'min0', 'wfull', gap, className]}
	{...restProps}
>
	{#each painted as row, index (`${row.label}:${index}`)}
		<div class="box gap-xs wfull min0">
			{#if showLabels}
				<div class="row xbetween ycenter gap-sm wfull">
					<span class="text-xs text-muted truncate">{row.label}</span>
					<span class="text-xs tabular-nums text-secondary">{row.valueText}</span>
				</div>
			{/if}
			<span class="track wfull min0 {barHeight}">
				{#each row.ranges as range, rangeIndex (`${range.from}-${range.to}:${rangeIndex}`)}
					<span
						class={['fill', range.toneClass, 'dim']}
						aria-hidden="true"
						{@attach cssVars(() => ({ '--from': range.from, '--value': range.to }))}
					></span>
				{/each}
				<span
					class={['fill', row.valueToneClass]}
					aria-hidden="true"
					{@attach cssVars(() => ({ '--from': 0, '--value': row.valueFrac }))}
				></span>
				{#if row.targetFrac !== null}
					<span
						class="thumb"
						aria-hidden="true"
						{@attach cssVars(() => ({ '--value': row.targetFrac ?? 0 }))}
					></span>
				{/if}
			</span>
		</div>
	{/each}
</div>
