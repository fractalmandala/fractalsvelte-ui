<script lang="ts">
	import { Toolbar as BitsToolbar, type ToolbarRootProps as BitsToolbarRootProps } from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ContainerShape, Gap, InlineSurface, Pad } from '../../tokens.js';

	export interface ToolbarRootProps extends Omit<BitsToolbarRootProps, 'class'> {
		surface?: InlineSurface;
		shape?: ContainerShape;
		pad?: Pad;
		gap?: Gap;
		class?: ClassValue;
	}

	let {
		orientation = 'horizontal',
		loop = true,
		surface = 'outlined',
		shape = 'modern',
		pad = 'pad-xs',
		gap = 'gap-sm',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ToolbarRootProps = $props();
</script>

<BitsToolbar.Root
	{orientation}
	{loop}
	bind:ref
	data-slot="toolbar"
	data-shape={shape}
	class={[
		orientation === 'vertical' ? 'box xcenter' : 'row ycenter wrap',
		'wmax',
		surface,
		pad,
		gap,
		className
	]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsToolbar.Root>
