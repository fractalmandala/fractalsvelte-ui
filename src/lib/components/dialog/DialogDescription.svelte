<script lang="ts">
	import {
		Dialog as BitsDialog,
		type DialogDescriptionProps as BitsDialogDescriptionProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface DialogDescriptionProps extends Omit<BitsDialogDescriptionProps, 'class'> {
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
	}: DialogDescriptionProps = $props();
</script>

<BitsDialog.Description
	bind:ref
	data-slot="dialog-description"
	data-text-size={textSize}
	class={['card-desc', textColor, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsDialog.Description>
