<script lang="ts">
	import {
		Popover as BitsPopover,
		type PopoverPortalProps as BitsPopoverPortalProps
	} from 'bits-ui';

	export type HoverCardPortalProps = BitsPopoverPortalProps;

	let { children, ...restProps }: HoverCardPortalProps = $props();
</script>

<BitsPopover.Portal {...restProps}>
	{@render children?.()}
</BitsPopover.Portal>
