<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cssVars } from '../../internal/css-vars.svelte.ts';
	import type { Gap, Tone } from '../../tokens.js';
	import {
		GRAPHS_TONE_CLASS,
		defaultGraphsBarHeight,
		seriesToneAt,
		totalOf,
		type GraphsBarHeight,
		type GraphsStackRow
	} from './graphs-tokens.js';

	export interface GraphsStackedProps
		extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'gap' | 'height'> {
		rows?: GraphsStackRow[];
		tones?: readonly Tone[];
		accent?: string;
		barHeight?: GraphsBarHeight;
		showLabels?: boolean;
		showTotals?: boolean;
		gap?: Gap;
		label?: string;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
	}

	interface PaintedSegment {
		label: string;
		from: number;
		to: number;
		share: number;
		toneClass: string;
		dimmed: boolean;
	}

	interface PaintedRow {
		label: string;
		total: number;
		segments: PaintedSegment[];
	}

	let {
		rows = [],
		tones,
		accent,
		barHeight = defaultGraphsBarHeight,
		showLabels = true,
		showTotals = false,
		gap = 'gap-sm',
		label = 'Stacked series',
		ref = $bindable(null),
		class: className,
		...restProps
	}: GraphsStackedProps = $props();

	const painted = $derived.by<PaintedRow[]>(() =>
		rows.map((row) => {
			const total = totalOf(row.segments.map((segment) => Math.max(0, segment.value)));
			let cursor = 0;
			const segments = row.segments.map((segment, index) => {
				const share = total > 0 ? Math.max(0, segment.value) / total : 0;
				const from = cursor;
				cursor = Math.min(1, cursor + share);
				return {
					label: segment.label,
					from,
					to: cursor,
					share,
					toneClass: GRAPHS_TONE_CLASS[segment.tone ?? seriesToneAt(index, tones)],
					dimmed: accent !== undefined && segment.label !== accent
				};
			});
			return { label: row.label, total, segments };
		})
	);
</script>

<div
	bind:this={ref}
	role="group"
	aria-label={label}
	data-slot="graphs-stacked"
	class={['box', 'grow', 'min0', 'wfull', gap, className]}
	{...restProps}
>
	{#each painted as row, rowIndex (`${row.label}:${rowIndex}`)}
		<div class="row xcenter gap-sm wfull min0">
			{#if showLabels}
				<span class="text-xs text-muted shrink-0">{row.label}</span>
			{/if}
			<span class="track grow min0 {barHeight}">
				{#each row.segments as segment, segmentIndex (`${segment.label}:${segmentIndex}`)}
					<span
						class={['fill', segment.toneClass, segment.dimmed && 'dim']}
						aria-hidden="true"
						{@attach cssVars(() => ({ '--from': segment.from, '--value': segment.to }))}
					></span>
				{/each}
			</span>
			{#if showTotals}
				<span class="text-xs tabular-nums text-secondary shrink-0">{row.total}</span>
			{/if}
		</div>
	{/each}
</div>
