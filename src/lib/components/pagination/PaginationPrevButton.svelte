<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronLeft } from '@fractaldesign/icons/lucide';
	import {
		Pagination as BitsPagination,
		type PaginationPrevButtonProps as BitsPaginationPrevButtonProps
	} from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface PaginationPrevButtonProps
		extends Omit<BitsPaginationPrevButtonProps, 'class'>,
			Omit<ButtonVisualProps, 'pending'> {}

	let {
		variant = 'outline',
		size = 'h-md',
		shape = 'mincurved',
		tone,
		pad,
		gap,
		textSize,
		textColor,
		iconOnly = false,
		type = 'button',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: PaginationPrevButtonProps = $props();

	const classes = $derived(
		buildButtonClasses({ iconOnly: iconOnly || !children, pad, gap, textColor, class: className })
	);
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

{#if child}
	<BitsPagination.PrevButton
		{type}
		bind:ref
		data-slot="pagination-prev"
		aria-label={restProps['aria-label'] ?? (!children ? 'Previous page' : undefined)}
		class={classes}
		{...attrs}
		{...restProps}
		{child}
	>
		{@render children?.()}
	</BitsPagination.PrevButton>
{:else}
	<BitsPagination.PrevButton
		{type}
		bind:ref
		data-slot="pagination-prev"
		aria-label={restProps['aria-label'] ?? (!children ? 'Previous page' : undefined)}
		class={classes}
		{...attrs}
		{...restProps}
	>
		{#if children}
			{@render children()}
		{:else}
			<Icon icon={luChevronLeft} size={15} />
		{/if}
	</BitsPagination.PrevButton>
{/if}
