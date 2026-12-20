<script lang="ts">
	import {
		NavigationMenu as BitsNavigationMenu,
		type NavigationMenuListProps as BitsNavigationMenuListProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { Gap } from '../../tokens.js';

	export interface NavigationMenuListProps extends Omit<BitsNavigationMenuListProps, 'class'> {
		gap?: Gap;
		class?: ClassValue;
	}

	let {
		gap = 'gap-sm',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: NavigationMenuListProps = $props();
</script>

<BitsNavigationMenu.List
	bind:ref
	data-slot="navigation-menu-list"
	class={['row ycenter wrap', gap, className]}
	{...restProps}
	{child}
	{children}
/>
