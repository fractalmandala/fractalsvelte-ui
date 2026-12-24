<script lang="ts">
	import { Dialog as BitsDialog, type DialogRootProps as BitsDialogRootProps } from 'bits-ui';
	import { onDestroy } from 'svelte';
	import type { PopupControllerHandle } from '../../internal/controller.svelte.js';
	import { setMobileNavContext } from './context.js';

	export interface MobileNavRootProps extends Omit<BitsDialogRootProps, 'open'> {
		open?: boolean;
		activeId?: string;
		onActiveChange?: (value: string) => void;
		controller?: PopupControllerHandle;
	}

	let {
		open = $bindable(false),
		activeId = $bindable(''),
		onActiveChange,
		controller,
		onOpenChange,
		onOpenChangeComplete,
		children,
		...restProps
	}: MobileNavRootProps = $props();

	onDestroy(() => {
		controller?.handleUnmount();
	});

	function writeOpen(next: boolean) {
		if (controller) {
			controller.syncOpen(next);
		} else {
			open = next;
		}
	}

	function close() {
		writeOpen(false);
	}

	function activate(value: string) {
		activeId = value;
		onActiveChange?.(value);
	}

	function isActive(value: string, fallback: boolean) {
		return activeId ? value === activeId : fallback;
	}

	setMobileNavContext({
		isOpen: () => (controller ? controller.openState : open),
		close,
		isActive,
		activate
	});
</script>

<BitsDialog.Root
	bind:open={
		() => (controller ? controller.openState : open),
		(next) => {
			writeOpen(next);
			onOpenChange?.(next);
		}
	}
	{onOpenChangeComplete}
	{...restProps}
>
	{@render children?.()}
</BitsDialog.Root>
