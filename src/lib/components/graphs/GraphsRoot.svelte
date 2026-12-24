<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ContainerShape, Gap, Pad, Size, Surface, TextSize } from '../../tokens.js';
	import { setGraphsContext } from './context.js';
	import {
		defaultGraphsFormat,
		fractionBetween,
		type GraphsOrientation,
		type GraphsScaleEntry
	} from './graphs-tokens.js';

	export interface GraphsRootProps
		extends Omit<
			HTMLAttributes<HTMLDivElement>,
			'class' | 'children' | 'gap' | 'height' | 'width' | 'role' | 'title'
		> {
		orientation?: GraphsOrientation;
		low?: number;
		high?: number | null;
		format?: (value: number) => string;
		title?: string;
		caption?: string;
		labelledBy?: string;
		height?: Size;
		gap?: Gap;
		pad?: Pad;
		shape?: ContainerShape;
		surface?: Surface;
		textSize?: TextSize;
		highlight?: number;
		disabled?: boolean;
		onHighlightChange?: (index: number) => void;
		ref?: HTMLDivElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		orientation = 'vertical',
		low = 0,
		high = null,
		format,
		title,
		caption,
		labelledBy,
		height = 'h-xl',
		gap = 'gap-sm',
		pad = 'pad-md',
		shape = 'modern',
		surface = 'paneled',
		textSize = 'text-sm',
		highlight = $bindable(-1),
		disabled = false,
		onHighlightChange,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: GraphsRootProps = $props();

	const vertical = $derived(orientation === 'vertical');
	const enabled = $derived(!disabled);
	const formatValue = $derived(format ?? defaultGraphsFormat);

	let scaleEntries = $state<GraphsScaleEntry[]>([]);

	const autoHigh = $derived.by(() => {
		let best = low;
		for (const entry of scaleEntries) best = Math.max(best, entry.high());
		return best;
	});

	const domainHigh = $derived(
		high !== null && high !== undefined ? Math.max(high, low + 1) : Math.max(autoHigh, low + 1)
	);

	function fraction(value: number): number {
		return fractionBetween(value, low, domainHigh);
	}

	function setHighlightIndex(index: number) {
		if (!enabled) return;
		highlight = highlight === index ? -1 : index;
		onHighlightChange?.(highlight);
	}

	function registerScale(entry: GraphsScaleEntry) {
		if (scaleEntries.some((candidate) => candidate.id === entry.id)) return () => undefined;
		scaleEntries.push(entry);
		return () => {
			const index = scaleEntries.findIndex((candidate) => candidate.id === entry.id);
			if (index >= 0) scaleEntries.splice(index, 1);
		};
	}

	setGraphsContext({
		enabled: () => enabled,
		orientation: () => orientation,
		domainLow: () => low,
		domainHigh: () => domainHigh,
		fraction,
		format: (value) => formatValue(value),
		highlight: () => highlight,
		setHighlight: setHighlightIndex,
		registerScale
	});
</script>

<div
	bind:this={ref}
	role="figure"
	aria-label={title ?? 'Chart'}
	aria-labelledby={labelledBy}
	data-slot="graphs"
	data-orientation={orientation}
	data-highlight={highlight >= 0 ? highlight : undefined}
	class={[
		'box',
		'wfull',
		'min0',
		'gap-xs',
		surface,
		shape,
		pad,
		textSize,
		vertical ? height : '',
		disabled && 'dim pointer-none',
		className
	]}
	{...restProps}
>
	{#if title}
		<div class="row wrap xbetween ycenter gap-sm wfull">
			<span class="text-primary weight-600 truncate">{title}</span>
			{#if caption}
				<span class="text-xs text-muted tabular-nums">{caption}</span>
			{/if}
		</div>
	{/if}

	<div data-slot="graphs-plot" class={['box', 'grow', 'min0', 'wfull', gap]}>
		{@render children?.()}
	</div>
</div>
