<script lang="ts">
	import {
		Toolbar as BitsToolbar,
		type ToolbarButtonProps as BitsToolbarButtonProps
	} from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface ToolbarButtonProps
		extends Omit<BitsToolbarButtonProps, 'class'>,
			Omit<ButtonVisualProps, 'pending'> {}

	let {
		variant = 'ghost',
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
	}: ToolbarButtonProps = $props();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsToolbar.Button
	{type}
	bind:ref
	data-slot="toolbar-button"
	class={classes}
	{...attrs}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsToolbar.Button>
