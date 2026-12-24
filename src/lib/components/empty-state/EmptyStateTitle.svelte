<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';
	import { useEmptyStateContext } from './context.js';
	import {
		EMPTY_STATE_TITLE_SIZES,
		EMPTY_STATE_TITLE_WEIGHT,
		type EmptyStateTitleLevel,
		type EmptyStateTitleWeight
	} from './empty-state-tokens.js';

	export interface EmptyStateTitleProps
		extends Omit<HTMLAttributes<HTMLHeadingElement>, 'class' | 'children'> {
		text?: string;
		level?: EmptyStateTitleLevel;
		size?: TextSize;
		weight?: EmptyStateTitleWeight;
		color?: TextColor;
		ref?: HTMLElement | null;
		class?: ClassValue;
		children?: Snippet;
	}

	const TAGS: Record<EmptyStateTitleLevel, 'h2' | 'h3' | 'h4'> = {
		2: 'h2',
		3: 'h3',
		4: 'h4'
	};

	let {
		text,
		level = 3,
		size,
		weight = EMPTY_STATE_TITLE_WEIGHT,
		color = 'text-primary',
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: EmptyStateTitleProps = $props();

	const emptyState = useEmptyStateContext();
	const tag = $derived(TAGS[level] ?? 'h3');
</script>

{#if children || text}
	<svelte:element
		this={tag}
		bind:this={ref}
		data-slot="empty-state-title"
		class={['lh14', weight, color, size ?? EMPTY_STATE_TITLE_SIZES[emptyState.size()], className]}
		{...restProps}
	>
		{#if children}
			{@render children()}
		{:else}
			{text}
		{/if}
	</svelte:element>
{/if}
