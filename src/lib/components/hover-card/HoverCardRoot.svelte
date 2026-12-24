<script lang="ts">
	import { Popover as BitsPopover, type PopoverRootProps as BitsPopoverRootProps } from 'bits-ui';
	import {
		DEFAULT_HOVER_CLOSE_DELAY,
		DEFAULT_HOVER_OPEN_DELAY,
		setHoverCardHoverContext
	} from './context.js';

	export interface HoverCardRootProps extends Omit<BitsPopoverRootProps, 'open'> {
		open?: boolean;
		openOnHover?: boolean;
		openDelay?: number;
		closeDelay?: number;
	}

	let {
		open = $bindable(false),
		openOnHover = true,
		openDelay = DEFAULT_HOVER_OPEN_DELAY,
		closeDelay = DEFAULT_HOVER_CLOSE_DELAY,
		onOpenChange,
		onOpenChangeComplete,
		children
	}: HoverCardRootProps = $props();

	setHoverCardHoverContext({
		openOnHover: () => openOnHover,
		openDelay: () => openDelay,
		closeDelay: () => closeDelay
	});
</script>

<BitsPopover.Root bind:open {onOpenChange} {onOpenChangeComplete}>
	{@render children?.()}
</BitsPopover.Root>
