<script lang="ts">
	import {
		DropdownMenu as BitsMenu,
		type DropdownMenuArrowProps as BitsMenuArrowProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor } from '../../tokens.js';

	export interface MenuArrowProps extends Omit<BitsMenuArrowProps, 'class'> {
		textColor?: TextColor;
		class?: ClassValue;
	}

	let {
		textColor = 'text-inverse',
		width = 12,
		height = 6,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: MenuArrowProps = $props();
</script>

<BitsMenu.Arrow
	{width}
	{height}
	bind:ref
	data-slot="menu-arrow"
	class={[textColor, className]}
	{...restProps}
	{child}
	{children}
/>
