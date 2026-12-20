<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luStar, luStarHalf } from '@fractaldesign/icons/lucide';
	import {
		RatingGroup as BitsRatingGroup,
		type RatingGroupItemProps as BitsRatingGroupItemProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import { TONE_TEXT_CLASS } from '../../internal/tone-classes.js';
	import { getRatingGroupContext } from './context.js';

	const ICON_SIZE: Record<string, number> = {
		'h-xs': 12,
		'h-sm': 16,
		'h-md': 20,
		'h-bs': 24,
		'h-lg': 28,
		'h-xl': 32,
		'h-2xl': 36,
		'h-3xl': 44
	};

	export interface RatingGroupItemProps extends Omit<BitsRatingGroupItemProps, 'class'> {
		class?: ClassValue;
	}

	let {
		index,
		ref = $bindable(null),
		class: className,
		children: customChildren,
		child,
		...restProps
	}: RatingGroupItemProps = $props();

	const ctx = getRatingGroupContext();
	const size = $derived(ctx?.size() ?? 'h-md');
	const tone = $derived(ctx?.tone());
	const iconPx = $derived(ICON_SIZE[size] ?? 20);
</script>

<BitsRatingGroup.Item
	{index}
	bind:ref
	data-slot="rating-group-item"
	class={['row xcenter ycenter pointer focus-ring select-none square mincurved', size, className]}
	{...restProps}
	{child}
>
	{#snippet children(snippetProps)}
		{#if customChildren}
			{@render customChildren(snippetProps)}
		{:else}
			<Icon
				icon={snippetProps.state === 'partial' ? luStarHalf : luStar}
				size={iconPx}
				class={snippetProps.state === 'inactive'
					? 'text-muted dim'
					: tone
						? TONE_TEXT_CLASS[tone]
						: 'text-warning'}
			/>
		{/if}
	{/snippet}
</BitsRatingGroup.Item>
