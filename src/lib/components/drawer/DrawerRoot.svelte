<script lang="ts">
	import { Dialog as BitsDialog, type DialogRootProps as BitsDialogRootProps } from 'bits-ui';
	import { onDestroy } from 'svelte';
	import type { PopupControllerHandle } from '../../internal/controller.svelte.js';

	export interface DrawerRootProps extends Omit<BitsDialogRootProps, 'open'> {
		open?: boolean;
		controller?: PopupControllerHandle;
	}

	let {
		open = $bindable(false),
		controller,
		onOpenChange,
		onOpenChangeComplete,
		children
	}: DrawerRootProps = $props();

	onDestroy(() => {
		controller?.handleUnmount();
	});
</script>

<BitsDialog.Root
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
</BitsDialog.Root>
