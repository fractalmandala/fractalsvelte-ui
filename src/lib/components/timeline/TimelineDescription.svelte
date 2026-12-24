<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import { useTimelineContext } from './context.js';

	export interface TimelineDescriptionProps
		extends Omit<HTMLAttributes<HTMLParagraphElement>, 'class' | 'children'> {
		text?: string;
		textSize?: TextSize;
		textColor?: TextColor;
		lead?: boolean;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		text,
		textSize,
		textColor = 'text-secondary',
		lead = false,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TimelineDescriptionProps = $props();

	const timeline = useTimelineContext();

	const body = $derived(text ?? '');
	const size = $derived(
		textSize ?? (lead ? 'text-sm' : timeline.dense() ? 'text-xs' : 'text-sm')
	);
</script>

{#if children || body}
	<p
		bind:this={ref}
		data-slot="timeline-description"
		class={['lh15', size, textColor, lead ? 'weight-500' : '', className]}
		{...restProps}
	>
		{#if children}
			{@render children()}
		{:else}
			{body}
		{/if}
	</p>
{/if}
