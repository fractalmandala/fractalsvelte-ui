<script lang="ts">
	import {
		NavigationMenu as BitsNavigationMenu,
		type NavigationMenuLinkProps as BitsNavigationMenuLinkProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ContainerShape, Pad } from '../../tokens.js';

	export interface NavigationMenuLinkProps extends Omit<BitsNavigationMenuLinkProps, 'class'> {
		pad?: Pad;
		shape?: ContainerShape;
		class?: ClassValue;
	}

	let {
		active = false,
		onSelect,
		pad = 'pad-sm',
		shape = 'mincurved',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: NavigationMenuLinkProps = $props();
</script>

<BitsNavigationMenu.Link
	{active}
	{onSelect}
	bind:ref
	data-slot="navigation-menu-link"
	data-variant="ghost"
	data-shape={shape}
	class={['box ta-l select-none pointer focus-ring text-sm text-primary', pad, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsNavigationMenu.Link>
