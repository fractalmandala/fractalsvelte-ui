<script lang="ts">
	import {
		NavigationMenu as BitsNavigationMenu,
		type NavigationMenuViewportProps as BitsNavigationMenuViewportProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import {
		defaultContainerShape,
		defaultOverlaySurface,
		type ContainerShape,
		type OverlaySurface
	} from '../../tokens.js';

	export interface NavigationMenuViewportProps
		extends Omit<BitsNavigationMenuViewportProps, 'class'> {
		surface?: OverlaySurface;
		shape?: ContainerShape;
		class?: ClassValue;
	}

	let {
		surface = defaultOverlaySurface,
		shape = defaultContainerShape,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: NavigationMenuViewportProps = $props();
</script>

<div data-slot="navigation-menu-viewport-wrapper" class="relative wfull row xcenter ytop">
	<BitsNavigationMenu.Viewport
		bind:ref
		data-slot="navigation-menu-viewport"
		data-shape={shape}
		class={['absolute z-modal mt-sm overflow-hidden spring spring-snappy', surface, className]}
		{...restProps}
		{child}
		{children}
	/>
</div>
