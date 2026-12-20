<script lang="ts">
	import {
		NavigationMenu as BitsNavigationMenu,
		type NavigationMenuIndicatorProps as BitsNavigationMenuIndicatorProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface NavigationMenuIndicatorProps
		extends Omit<BitsNavigationMenuIndicatorProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: NavigationMenuIndicatorProps = $props();
</script>

<BitsNavigationMenu.Indicator
	bind:ref
	data-slot="navigation-menu-indicator"
	class={['row xcenter ybot z-raised overflow-hidden spring spring-snappy', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsNavigationMenu.Indicator>
