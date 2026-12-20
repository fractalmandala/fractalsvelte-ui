<script lang="ts">
	import { Icon } from '@fractaldesign/icons';
	import { luChevronRight } from '@fractaldesign/icons/lucide';
	import {
		Pagination as BitsPagination,
		type PaginationNextButtonProps as BitsPaginationNextButtonProps
	} from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface PaginationNextButtonProps
		extends Omit<BitsPaginationNextButtonProps, 'class'>,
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
	}: PaginationNextButtonProps = $props();

	const classes = $derived(
		buildButtonClasses({ iconOnly: iconOnly || !children, pad, gap, textColor, class: className })
	);
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

{#if child}
	<BitsPagination.NextButton
		{type}
		bind:ref
		data-slot="pagination-next"
		aria-label={restProps['aria-label'] ?? (!children ? 'Next page' : undefined)}
		class={classes}
		{...attrs}
		{...restProps}
		{child}
	>
		{@render children?.()}
	</BitsPagination.NextButton>
{:else}
	<BitsPagination.NextButton
		{type}
		bind:ref
		data-slot="pagination-next"
		aria-label={restProps['aria-label'] ?? (!children ? 'Next page' : undefined)}
		class={classes}
		{...attrs}
		{...restProps}
	>
		{#if children}
			{@render children()}
		{:else}
			<Icon icon={luChevronRight} size={15} />
		{/if}
	</BitsPagination.NextButton>
{/if}
