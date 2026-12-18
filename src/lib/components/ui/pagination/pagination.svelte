<script lang="ts">
	import { Pagination as BitsPagination } from 'bits-ui';
	import { Icon } from '@fractaldesign/icons';
	import { luChevronLeft, luChevronRight } from '@fractaldesign/icons/lucide';
	import { resolveStyle, type StylePropsFor } from '../../../internal/component-spec.js';

	interface Props extends StylePropsFor<'pagination'> {
		count: number;
		perPage?: number;
		page?: number;
		label?: string;
		class?: string;
	}

	let { count, perPage = 10, page = $bindable(1), label = 'Pagination', class: className, ...rest }: Props =
		$props();

	const resolved = $derived(
		resolveStyle('pagination', rest, {
			gap: 'gap-xs',
			variant: 'ghost',
			size: 'h-md',
			shape: 'mincurved',
			textSize: 'text-sm'
		})
	);
	const s = $derived(resolved.style);
</script>

<BitsPagination.Root
	{count}
	{perPage}
	bind:page
	aria-label={label}
	class={['row wrap ycenter', s.gap, className]}
	data-text-size={s.textSize}
>
	{#snippet children({ pages, currentPage })}
		<BitsPagination.PrevButton
			data-variant={s.variant}
			data-size={s.size}
			data-shape={s.shape}
			aria-label="Previous page"
			class={['row xcenter ycenter px-sm pointer focus-ring', s.textColor]}
		>
			<Icon icon={luChevronLeft} />
		</BitsPagination.PrevButton>
		{#each pages as pageItem (pageItem.key)}
			{#if pageItem.type === 'ellipsis'}
				<span class="text-muted px-xs" aria-hidden="true">…</span>
			{:else}
				<BitsPagination.Page
					page={pageItem}
					data-variant={s.variant}
					data-size={s.size}
					data-shape={s.shape}
					data-selected={pageItem.value === currentPage ? '' : undefined}
					class={['row xcenter ycenter px-sm pointer focus-ring tabular-nums', s.textColor]}
				>
					{pageItem.value}
				</BitsPagination.Page>
			{/if}
		{/each}
		<BitsPagination.NextButton
			data-variant={s.variant}
			data-size={s.size}
			data-shape={s.shape}
			aria-label="Next page"
			class={['row xcenter ycenter px-sm pointer focus-ring', s.textColor]}
		>
			<Icon icon={luChevronRight} />
		</BitsPagination.NextButton>
	{/snippet}
</BitsPagination.Root>
