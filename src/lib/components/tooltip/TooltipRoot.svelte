<script lang="ts">
	import { Tooltip as BitsTooltip, type TooltipRootProps as BitsTooltipRootProps } from 'bits-ui';

	export type TooltipRootProps = BitsTooltipRootProps;

	let {
		open = $bindable(false),
		triggerId = $bindable<string | null>(null),
		delayDuration,
		disableHoverableContent,
		disableCloseOnTriggerClick,
		disabled,
		ignoreNonKeyboardFocus,
		tether,
		onOpenChange,
		onOpenChangeComplete,
		children
	}: TooltipRootProps = $props();
</script>

<BitsTooltip.Root
	bind:open
	bind:triggerId
	{delayDuration}
	{disableHoverableContent}
	{disableCloseOnTriggerClick}
	{disabled}
	{ignoreNonKeyboardFocus}
	{tether}
	{onOpenChange}
	{onOpenChangeComplete}
	{children}
/>
