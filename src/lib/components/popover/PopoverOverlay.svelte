<script lang="ts">
	import {
		Popover as BitsPopover,
		type PopoverOverlayProps as BitsPopoverOverlayProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface PopoverOverlayProps extends Omit<BitsPopoverOverlayProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: PopoverOverlayProps = $props();
</script>

<BitsPopover.Overlay
	bind:ref
	data-slot="popover-overlay"
	class={['fixed cover z-modal bg-scrim spring spring-snappy', className]}
	{...restProps}
	{child}
	{children}
/>
