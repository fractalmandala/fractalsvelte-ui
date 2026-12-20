<script lang="ts">
	import {
		Popover as BitsPopover,
		type PopoverPortalProps as BitsPopoverPortalProps
	} from 'bits-ui';

	export type PopoverPortalProps = BitsPopoverPortalProps;

	let { children, ...restProps }: PopoverPortalProps = $props();
</script>

<BitsPopover.Portal {...restProps}>
	{@render children?.()}
</BitsPopover.Portal>
