<script lang="ts">
	import { Menubar as BitsMenubar, type MenubarRootProps as BitsMenubarRootProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ContainerShape, Gap, InlineSurface, Pad } from '../../tokens.js';

	export interface MenubarRootProps extends Omit<BitsMenubarRootProps, 'class'> {
		surface?: InlineSurface;
		shape?: ContainerShape;
		pad?: Pad;
		gap?: Gap;
		class?: ClassValue;
	}

	let {
		value = $bindable(''),
		loop = true,
		dir = 'ltr',
		onValueChange,
		surface = 'outlined',
		shape = 'modern',
		pad = 'pad-xs',
		gap = 'gap-sm',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: MenubarRootProps = $props();
</script>

<BitsMenubar.Root
	bind:value
	{loop}
	{dir}
	{onValueChange}
	bind:ref
	data-slot="menubar"
	data-shape={shape}
	class={['row ycenter wrap wmax', surface, pad, gap, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsMenubar.Root>
