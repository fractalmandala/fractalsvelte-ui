<script lang="ts">
	import {
		Toolbar as BitsToolbar,
		type ToolbarGroupItemProps as BitsToolbarGroupItemProps
	} from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface ToolbarGroupItemProps
		extends Omit<BitsToolbarGroupItemProps, 'class'>,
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
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ToolbarGroupItemProps = $props();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsToolbar.GroupItem
	bind:ref
	data-slot="toolbar-group-item"
	class={classes}
	{...attrs}
	{...restProps}
	{child}
	{children}
/>
