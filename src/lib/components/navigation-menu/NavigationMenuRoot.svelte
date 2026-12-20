<script lang="ts">
	import {
		NavigationMenu as BitsNavigationMenu,
		type NavigationMenuRootProps as BitsNavigationMenuRootProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface NavigationMenuRootProps extends Omit<BitsNavigationMenuRootProps, 'class'> {
		class?: ClassValue;
	}

	let {
		value = $bindable(''),
		orientation = 'horizontal',
		delayDuration = 150,
		skipDelayDuration = 300,
		dir = 'ltr',
		onValueChange,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: NavigationMenuRootProps = $props();
</script>

<BitsNavigationMenu.Root
	bind:value
	{orientation}
	{delayDuration}
	{skipDelayDuration}
	{dir}
	{onValueChange}
	bind:ref
	data-slot="navigation-menu"
	class={['relative', orientation === 'vertical' ? 'row ytop gap-sm' : 'box xcenter', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsNavigationMenu.Root>
