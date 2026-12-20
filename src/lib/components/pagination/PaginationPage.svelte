<script lang="ts">
	import {
		Pagination as BitsPagination,
		type PaginationPageProps as BitsPaginationPageProps
	} from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface PaginationPageProps
		extends Omit<BitsPaginationPageProps, 'class'>,
			Omit<ButtonVisualProps, 'pending' | 'iconOnly'> {}

	let {
		page,
		variant = 'outline',
		size = 'h-md',
		shape = 'mincurved',
		tone,
		pad = 'pad-xs',
		gap,
		textSize,
		textColor,
		type = 'button',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: PaginationPageProps = $props();

	const classes = $derived(
		buildButtonClasses({ iconOnly: !children, pad, gap, textColor, class: className })
	);
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsPagination.Page
	{page}
	{type}
	bind:ref
	data-slot="pagination-page"
	class={classes}
	{...attrs}
	{...restProps}
	{child}
	{children}
/>
