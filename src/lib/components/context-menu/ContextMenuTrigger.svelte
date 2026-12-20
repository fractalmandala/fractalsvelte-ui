<script lang="ts">
	import {
		ContextMenu as BitsContextMenu,
		type ContextMenuTriggerProps as BitsContextMenuTriggerProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { ContainerShape, InlineSurface, Pad } from '../../tokens.js';

	export interface ContextMenuTriggerProps extends Omit<BitsContextMenuTriggerProps, 'class'> {
		surface?: InlineSurface;
		shape?: ContainerShape;
		pad?: Pad;
		class?: ClassValue;
	}

	let {
		surface,
		shape = 'modern',
		pad = 'pad-lg',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: ContextMenuTriggerProps = $props();
</script>

<BitsContextMenu.Trigger
	bind:ref
	data-slot="context-menu-trigger"
	data-shape={shape}
	class={['select-none', surface ?? 'border-dashed bg-panel', pad, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsContextMenu.Trigger>
