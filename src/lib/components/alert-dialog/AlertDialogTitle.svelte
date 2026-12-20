<script lang="ts">
	import {
		AlertDialog as BitsAlertDialog,
		type AlertDialogTitleProps as BitsAlertDialogTitleProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface AlertDialogTitleProps extends Omit<BitsAlertDialogTitleProps, 'class'> {
		textSize?: TextSize;
		textColor?: TextColor;
		class?: ClassValue;
	}

	let {
		textSize,
		textColor = 'text-primary',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: AlertDialogTitleProps = $props();
</script>

<BitsAlertDialog.Title
	bind:ref
	data-slot="alert-dialog-title"
	data-text-size={textSize}
	class={['card-title', textColor, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsAlertDialog.Title>
