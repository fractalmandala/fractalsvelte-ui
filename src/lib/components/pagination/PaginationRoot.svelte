<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luEllipsis } from '@fractaldesign/icons/lucide';
	import {
		Pagination as BitsPagination,
		type PaginationRootProps as BitsPaginationRootProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';
	import { setPaginationContext } from './context.js';
	import PaginationNextButton from './PaginationNextButton.svelte';
	import PaginationPage from './PaginationPage.svelte';
	import PaginationPrevButton from './PaginationPrevButton.svelte';

	export interface PaginationRootProps extends Omit<BitsPaginationRootProps, 'class'> {
		gap?: Gap;
		class?: ClassValue;
	}

	let {
		count,
		perPage = 10,
		siblingCount = 1,
		page = $bindable(1),
		loop = false,
		orientation = 'horizontal',
		gap = 'gap-sm',
		onPageChange,
		ref = $bindable(null),
		class: className,
		children: customChildren,
		child,
		...restProps
	}: PaginationRootProps = $props();

	setPaginationContext({ currentPage: () => page });
</script>

<BitsPagination.Root
	{count}
	{perPage}
	{siblingCount}
	bind:page
	{loop}
	{orientation}
	{onPageChange}
	bind:ref
	data-slot="pagination"
	class={[orientation === 'vertical' ? 'box xcenter' : 'row ycenter wrap', gap, className]}
	{...restProps}
	{child}
>
	{#snippet children(snippetProps)}
		{#if customChildren}
			{@render customChildren(snippetProps)}
		{:else}
			<PaginationPrevButton />
			{#each snippetProps.pages as item (item.key)}
				{#if item.type === 'ellipsis'}
					<span
						class="row xcenter ycenter h-md square text-muted select-none"
						aria-hidden="true"
					>
						<Icon icon={luEllipsis} size={15} />
					</span>
				{:else}
					<PaginationPage page={item} />
				{/if}
			{/each}
			<PaginationNextButton />
		{/if}
	{/snippet}
</BitsPagination.Root>
