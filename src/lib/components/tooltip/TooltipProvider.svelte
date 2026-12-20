<script lang="ts">
	import {
		Tooltip as BitsTooltip,
		type TooltipProviderProps as BitsTooltipProviderProps
	} from 'bits-ui';

	export type TooltipProviderProps = BitsTooltipProviderProps;

	let {
		delayDuration,
		skipDelayDuration,
		disableHoverableContent,
		disableCloseOnTriggerClick,
		disabled,
		ignoreNonKeyboardFocus,
		children
	}: TooltipProviderProps = $props();
</script>

<BitsTooltip.Provider
	{delayDuration}
	{skipDelayDuration}
	{disableHoverableContent}
	{disableCloseOnTriggerClick}
	{disabled}
	{ignoreNonKeyboardFocus}
>
	{@render children?.()}
</BitsTooltip.Provider>
