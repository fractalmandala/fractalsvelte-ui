<script lang="ts">
	import { Dialog as BitsDialog, type DialogTitleProps as BitsDialogTitleProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor, TextSize } from '../../tokens.js';

	export interface DialogTitleProps extends Omit<BitsDialogTitleProps, 'class'> {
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
	}: DialogTitleProps = $props();
</script>

<BitsDialog.Title
	bind:ref
	data-slot="dialog-title"
	data-text-size={textSize}
	class={['card-title', textColor, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsDialog.Title>
