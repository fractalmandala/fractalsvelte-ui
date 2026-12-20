<script lang="ts">
	import {
		DropdownMenu as BitsMenu,
		type DropdownMenuSeparatorProps as BitsMenuSeparatorProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface MenuSeparatorProps extends Omit<BitsMenuSeparatorProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: MenuSeparatorProps = $props();
</script>

<BitsMenu.Separator
	bind:ref
	data-slot="menu-separator"
	class={['wfull bt-sub my-xs', className]}
	{...restProps}
	{child}
	{children}
/>
