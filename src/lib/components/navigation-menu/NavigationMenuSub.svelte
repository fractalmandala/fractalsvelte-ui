<script lang="ts">
	import {
		NavigationMenu as BitsNavigationMenu,
		type NavigationMenuSubProps as BitsNavigationMenuSubProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface NavigationMenuSubProps extends Omit<BitsNavigationMenuSubProps, 'class'> {
		class?: ClassValue;
	}

	let {
		value = $bindable(''),
		orientation = 'horizontal',
		onValueChange,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: NavigationMenuSubProps = $props();
</script>

<BitsNavigationMenu.Sub
	bind:value
	{orientation}
	{onValueChange}
	bind:ref
	data-slot="navigation-menu-sub"
	class={['relative', orientation === 'vertical' ? 'box' : 'row ycenter', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsNavigationMenu.Sub>
