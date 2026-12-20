<script lang="ts">
	import {
		AlertDialog as BitsAlertDialog,
		type AlertDialogTriggerProps as BitsAlertDialogTriggerProps
	} from 'bits-ui';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface AlertDialogTriggerProps
		extends Omit<BitsAlertDialogTriggerProps, 'class'>,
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
	}: AlertDialogTriggerProps = $props();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsAlertDialog.Trigger
	{type}
	bind:ref
	data-slot="alert-dialog-trigger"
	class={classes}
	{...attrs}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsAlertDialog.Trigger>
