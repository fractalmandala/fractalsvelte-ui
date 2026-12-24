<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import { useEmptyStateContext } from './context.js';
	import { EMPTY_STATE_TEXT_SIZES } from './empty-state-tokens.js';

	export interface EmptyStateDescriptionProps
		extends Omit<HTMLAttributes<HTMLParagraphElement>, 'class' | 'children'> {
		text?: string;
		size?: TextSize;
		color?: TextColor;
		ref?: HTMLParagraphElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	let {
		text,
		size,
		color = 'text-secondary',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: EmptyStateDescriptionProps = $props();

	const emptyState = useEmptyStateContext();
	const along = $derived(emptyState.orientation() === 'horizontal');
</script>

{#if children || text}
	<p
		bind:this={ref}
		data-slot="empty-state-description"
		class={[
			'lh15',
			color,
			size ?? EMPTY_STATE_TEXT_SIZES[emptyState.size()],
			along ? 'grow min0' : '',
			className
		]}
		{...restProps}
	>
		{#if children}
			{@render children()}
		{:else}
			{text}
		{/if}
	</p>
{/if}
