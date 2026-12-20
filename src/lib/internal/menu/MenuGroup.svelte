<script lang="ts">
	import {
		DropdownMenu as BitsMenu,
		type DropdownMenuGroupProps as BitsMenuGroupProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface MenuGroupProps extends Omit<BitsMenuGroupProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: MenuGroupProps = $props();
</script>

<BitsMenu.Group
	bind:ref
	data-slot="menu-group"
	class={['box', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsMenu.Group>
