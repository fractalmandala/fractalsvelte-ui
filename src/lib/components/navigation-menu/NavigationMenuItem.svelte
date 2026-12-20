<script lang="ts">
	import {
		NavigationMenu as BitsNavigationMenu,
		type NavigationMenuItemProps as BitsNavigationMenuItemProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface NavigationMenuItemProps extends Omit<BitsNavigationMenuItemProps, 'class'> {
		class?: ClassValue;
	}

	let {
		value,
		openOnHover = true,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: NavigationMenuItemProps = $props();
</script>

<BitsNavigationMenu.Item
	{value}
	{openOnHover}
	bind:ref
	data-slot="navigation-menu-item"
	class={['relative', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsNavigationMenu.Item>
