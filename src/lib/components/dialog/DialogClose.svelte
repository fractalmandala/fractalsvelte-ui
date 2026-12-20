<script lang="ts">
	import { Dialog as BitsDialog, type DialogCloseProps as BitsDialogCloseProps } from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface DialogCloseProps
		extends Omit<BitsDialogCloseProps, 'class'>,
			Omit<ButtonVisualProps, 'pending'> {}

	let {
		variant = 'ghost',
		size,
		shape,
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
	}: DialogCloseProps = $props();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsDialog.Close
	{type}
	bind:ref
	data-slot="dialog-close"
	class={classes}
	{...attrs}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsDialog.Close>
