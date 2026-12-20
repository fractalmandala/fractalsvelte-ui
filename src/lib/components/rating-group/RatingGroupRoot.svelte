<script lang="ts">
	import {
		RatingGroup as BitsRatingGroup,
		type RatingGroupRootProps as BitsRatingGroupRootProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap, Size, Tone } from '../../tokens.js';
	import { setRatingGroupContext } from './context.js';
	import RatingGroupItem from './RatingGroupItem.svelte';

	export interface RatingGroupRootProps extends Omit<BitsRatingGroupRootProps, 'class'> {
		gap?: Gap;
		size?: Size;
		tone?: Tone;
		class?: ClassValue;
	}

	let {
		value = $bindable(0),
		orientation = 'horizontal',
		gap = 'gap-sm',
		size = 'h-md',
		tone,
		ref = $bindable(null),
		class: className,
		children: customChildren,
		child,
		...restProps
	}: RatingGroupRootProps = $props();

	setRatingGroupContext({
		tone: () => tone,
		size: () => size
	});
</script>

<BitsRatingGroup.Root
	bind:value
	{orientation}
	bind:ref
	data-slot="rating-group"
	class={[orientation === 'vertical' ? 'box' : 'row ycenter', gap, className]}
	{...restProps}
	{child}
>
	{#snippet children(snippetProps)}
		{#if customChildren}
			{@render customChildren(snippetProps)}
		{:else}
			{#each snippetProps.items as item (item.index)}
				<RatingGroupItem index={item.index} />
			{/each}
		{/if}
	{/snippet}
</BitsRatingGroup.Root>
