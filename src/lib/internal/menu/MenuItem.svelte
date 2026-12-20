<script lang="ts">
	import {
		DropdownMenu as BitsMenu,
		type DropdownMenuItemProps as BitsMenuItemProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Tone } from '../../tokens.js';
	import { TONE_TEXT_CLASS } from '../tone-classes.js';

	export interface MenuItemProps extends Omit<BitsMenuItemProps, 'class'> {
		inset?: boolean;
		tone?: Tone;
		class?: ClassValue;
	}

	let {
		inset = false,
		tone,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: MenuItemProps = $props();
</script>

<BitsMenu.Item
	bind:ref
	data-slot="menu-item"
	class={[
		'row ycenter gap-sm wfull px-sm py-xs mincurved text-sm select-none pointer focus-none',
		inset && 'pl-xl',
		tone ? TONE_TEXT_CLASS[tone] : 'text-primary',
		className
	]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsMenu.Item>
