<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import { useTimelineContext, useTimelineItemContext } from './context.js';

	export type TimelineTitleLevel = 2 | 3 | 4;
	export type TimelineTitleTag = 'h2' | 'h3' | 'h4';
	export type TimelineTitleWeight = 'weight-500' | 'weight-600' | 'weight-700';

	export interface TimelineTitleProps
		extends Omit<HTMLAttributes<HTMLHeadingElement>, 'class' | 'children'> {
		text?: string;
		level?: TimelineTitleLevel;
		textSize?: TextSize;
		textColor?: TextColor;
		weight?: TimelineTitleWeight;
		truncate?: boolean;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		text,
		level = 3,
		textSize,
		textColor,
		weight,
		truncate = false,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TimelineTitleProps = $props();

	const TAGS: Record<TimelineTitleLevel, TimelineTitleTag> = { 2: 'h2', 3: 'h3', 4: 'h4' };

	const timeline = useTimelineContext();
	const item = useTimelineItemContext();

	const body = $derived(text ?? '');
	const size = $derived(textSize ?? (timeline.dense() ? 'text-sm' : 'text-bs'));
	const ink = $derived(textColor ?? 'text-primary');
	const heaviness = $derived(weight ?? (item.current() ? 'weight-600' : 'weight-500'));
</script>

{#if children || body}
	<svelte:element
		this={TAGS[level]}
		{...restProps}
		bind:this={ref}
		data-slot="timeline-title"
		data-level={level}
		class={['lh14', size, heaviness, ink, truncate ? 'block truncate' : '', className]}
	>
		{#if children}
			{@render children()}
		{:else}
			{body}
		{/if}
	</svelte:element>
{/if}
