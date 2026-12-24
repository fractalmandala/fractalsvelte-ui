<script lang="ts">
	import {
		DropdownMenu as BitsMenu,
		type DropdownMenuTriggerProps as BitsMenuTriggerProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import {
		buildButtonAttrs,
		buildButtonClasses,
		type ButtonVisualProps
	} from '../../internal/button-props.js';

	export interface MenuTriggerProps
		extends Omit<BitsMenuTriggerProps, 'class'>,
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
		disabled = false,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: MenuTriggerProps = $props();

	const classes = $derived(buildButtonClasses({ iconOnly, pad, gap, textColor, class: className }));
	const attrs = $derived(buildButtonAttrs({ variant, size, shape, tone, textSize }));
</script>

<BitsMenu.Trigger
	{type}
	{disabled}
	bind:ref
	data-slot="menu-trigger"
	class={classes}
	{...attrs}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsMenu.Trigger>
