<script lang="ts">
	import {
		Toolbar as BitsToolbar,
		type ToolbarLinkProps as BitsToolbarLinkProps
	} from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface ToolbarLinkProps
		extends Omit<BitsToolbarLinkProps, 'class'>,
			Omit<ButtonVisualProps, 'pending'> {}

	let {
		variant = 'link',
		size = 'h-md',
		shape = 'mincurved',
		tone,
		pad,
		gap,
		textSize,
		textColor,
		iconOnly = false,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ToolbarLinkProps = $props();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsToolbar.Link
	bind:ref
	data-slot="toolbar-link"
	class={classes}
	{...attrs}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsToolbar.Link>
