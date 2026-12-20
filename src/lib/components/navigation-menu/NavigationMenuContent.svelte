<script lang="ts">
	import {
		NavigationMenu as BitsNavigationMenu,
		type NavigationMenuContentProps as BitsNavigationMenuContentProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import { resolveWidthClass, type Gap, type Pad, type Width } from '../../tokens.js';

	export interface NavigationMenuContentProps
		extends Omit<BitsNavigationMenuContentProps, 'class'> {
		pad?: Pad;
		width?: Width;
		gap?: Gap;
		class?: ClassValue;
	}

	let {
		pad = 'pad-md',
		width = 'width-md',
		gap = 'gap-sm',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: NavigationMenuContentProps = $props();

	const widthClass = $derived(resolveWidthClass(width));
</script>

<BitsNavigationMenu.Content
	bind:ref
	data-slot="navigation-menu-content"
	class={['box ta-l spring spring-snappy focus-none', pad, gap, widthClass, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsNavigationMenu.Content>
