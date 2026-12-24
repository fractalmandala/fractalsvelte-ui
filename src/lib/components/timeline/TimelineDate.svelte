<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import { useTimelineContext, useTimelineItemContext } from './context.js';

	export interface TimelineDateProps
		extends Omit<HTMLAttributes<HTMLTimeElement>, 'class' | 'children'> {
		text?: string;
		datetime?: string;
		textSize?: TextSize;
		textColor?: TextColor;
		mono?: boolean;
		caps?: boolean;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		text,
		datetime,
		textSize,
		textColor,
		mono = true,
		caps = false,
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TimelineDateProps = $props();

	const timeline = useTimelineContext();
	const item = useTimelineItemContext();

	const body = $derived(text ?? item.date());
	const stamp = $derived(datetime ?? item.datetime());
	const ink = $derived(textColor ?? (item.current() ? 'text-theme' : 'text-muted'));
	const size = $derived(textSize ?? (timeline.dense() ? 'text-xs' : 'text-sm'));
</script>

{#if children || body || stamp}
	<time
		bind:this={ref}
		datetime={stamp || undefined}
		data-slot="timeline-date"
		class={[
			'block truncate lh14',
			size,
			ink,
			mono ? 'font-mono' : '',
			caps ? 'tt-u' : '',
			className
		]}
		{...restProps}
	>
		{#if children}
			{@render children()}
		{:else}
			{body}
		{/if}
	</time>
{/if}
