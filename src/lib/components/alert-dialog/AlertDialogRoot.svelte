<script lang="ts">
	import {
		AlertDialog as BitsAlertDialog,
		type AlertDialogRootProps as BitsAlertDialogRootProps
	} from 'bits-ui';
	import { onDestroy } from 'svelte';
	import type { PopupControllerHandle } from '../../internal/controller.svelte.js';

	export interface AlertDialogRootProps extends Omit<BitsAlertDialogRootProps, 'open'> {
		open?: boolean;
		controller?: PopupControllerHandle;
	}

	let {
		open = $bindable(false),
		controller,
		onOpenChange,
		onOpenChangeComplete,
		children
	}: AlertDialogRootProps = $props();

	onDestroy(() => {
		controller?.handleUnmount();
	});
</script>

<BitsAlertDialog.Root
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
</BitsAlertDialog.Root>
