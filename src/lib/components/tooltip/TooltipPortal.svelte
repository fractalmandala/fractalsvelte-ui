<script lang="ts">
	import {
		Tooltip as BitsTooltip,
		type TooltipPortalProps as BitsTooltipPortalProps
	} from 'bits-ui';

	export type TooltipPortalProps = BitsTooltipPortalProps;

	let { children, ...restProps }: TooltipPortalProps = $props();
</script>

<BitsTooltip.Portal {...restProps}>
	{@render children?.()}
</BitsTooltip.Portal>
