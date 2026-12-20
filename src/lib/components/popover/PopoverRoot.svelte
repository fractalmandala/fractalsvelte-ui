<script lang="ts">
	import { Popover as BitsPopover, type PopoverRootProps as BitsPopoverRootProps } from 'bits-ui';
	import { onDestroy } from 'svelte';
	import type { PopupControllerHandle } from '../../internal/controller.svelte.js';

	export interface PopoverRootProps extends Omit<BitsPopoverRootProps, 'open'> {
		open?: boolean;
		controller?: PopupControllerHandle;
	}

	let {
		open = $bindable(false),
		controller,
		onOpenChange,
		onOpenChangeComplete,
		children
	}: PopoverRootProps = $props();

	onDestroy(() => {
		controller?.handleUnmount();
	});
</script>

<BitsPopover.Root
	bind:open={
		() => (controller ? controller.openState : open),
		(next) => {
			if (controller) {
				controller.syncOpen(next);
			} else {
				open = next;
			}
		}
	}
	{onOpenChange}
	{onOpenChangeComplete}
>
	{@render children?.()}
</BitsPopover.Root>
