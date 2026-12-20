<script lang="ts">
	import {
		AlertDialog as BitsAlertDialog,
		type AlertDialogCancelProps as BitsAlertDialogCancelProps
	} from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface AlertDialogCancelProps
		extends Omit<BitsAlertDialogCancelProps, 'class'>,
			Omit<ButtonVisualProps, 'pending'> {}

	let {
		variant = 'outline',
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
	}: AlertDialogCancelProps = $props();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsAlertDialog.Cancel
	{type}
	bind:ref
	data-slot="alert-dialog-cancel"
	class={classes}
	{...attrs}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsAlertDialog.Cancel>
