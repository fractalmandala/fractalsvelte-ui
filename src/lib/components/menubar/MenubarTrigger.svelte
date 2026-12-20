<script lang="ts">
	import {
		Menubar as BitsMenubar,
		type MenubarTriggerProps as BitsMenubarTriggerProps
	} from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface MenubarTriggerProps
		extends Omit<BitsMenubarTriggerProps, 'class'>,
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
	}: MenubarTriggerProps = $props();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsMenubar.Trigger
	{type}
	bind:ref
	data-slot="menubar-trigger"
	class={classes}
	{...attrs}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsMenubar.Trigger>
