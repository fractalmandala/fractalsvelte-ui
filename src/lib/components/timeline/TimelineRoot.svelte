<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { Orientation, TextSize } from '../../tokens.js';
	import { setTimelineContext } from './context.js';
	import {
		defaultTimelineLine,
		defaultTimelineMarker,
		defaultTimelineSpacing,
		TIMELINE_SPACING_INLINE,
		type TimelineLine,
		type TimelineMarkerStyle,
		type TimelineSpacing
	} from './timeline-tokens.js';

	export interface TimelineRootProps
		extends Omit<
			HTMLAttributes<HTMLOListElement>,
			'class' | 'children' | 'value' | 'oninput' | 'onchange' | 'reversed' | 'start'
		> {
		orientation?: Orientation;
		line?: TimelineLine;
		marker?: TimelineMarkerStyle;
		dense?: boolean;
		spacing?: TimelineSpacing;
		textSize?: TextSize;
		label?: string;
		labelledBy?: string;
		describedBy?: string;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		orientation = 'vertical',
		line = defaultTimelineLine,
		marker = defaultTimelineMarker,
		dense = false,
		spacing = defaultTimelineSpacing,
		textSize = 'text-sm',
		label,
		labelledBy,
		describedBy,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TimelineRootProps = $props();

	let order = $state<string[]>([]);

	function register(id: string) {
		if (!order.includes(id)) order.push(id);
		return () => {
			const at = order.indexOf(id);
			if (at >= 0) order.splice(at, 1);
		};
	}

	setTimelineContext({
		orientation: () => orientation,
		line: () => line,
		marker: () => marker,
		dense: () => dense,
		spacing: () => spacing,
		textSize: () => textSize,
		register,
		indexOf: (id) => order.indexOf(id),
		total: () => order.length
	});
</script>

<ol
	bind:this={ref}
	data-slot="timeline"
	data-orientation={orientation}
	data-dense={dense || undefined}
	aria-label={label}
	aria-labelledby={labelledBy}
	aria-describedby={describedBy}
	class={[
		orientation === 'horizontal' ? 'row wrap' : 'box',
		'wfull min0 ta-l',
		orientation === 'horizontal' ? TIMELINE_SPACING_INLINE[spacing] : '',
		className
	]}
	{...restProps}
>
	{@render children?.()}
</ol>
