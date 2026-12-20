<script lang="ts">
	import {
		AlertDialog as BitsAlertDialog,
		type AlertDialogDescriptionProps as BitsAlertDialogDescriptionProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface AlertDialogDescriptionProps
		extends Omit<BitsAlertDialogDescriptionProps, 'class'> {
		textSize?: TextSize;
		textColor?: TextColor;
		class?: ClassValue;
	}

	let {
		textSize,
		textColor = 'text-secondary',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: AlertDialogDescriptionProps = $props();
</script>

<BitsAlertDialog.Description
	bind:ref
	data-slot="alert-dialog-description"
	data-text-size={textSize}
	class={['card-desc', textColor, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsAlertDialog.Description>
