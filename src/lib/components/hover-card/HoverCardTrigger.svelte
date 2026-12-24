<script lang="ts">
	import {
		Popover as BitsPopover,
		type PopoverTriggerProps as BitsPopoverTriggerProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';
	import type { TextColor } from '../../tokens.js';
	import { DEFAULT_HOVER_CLOSE_DELAY, DEFAULT_HOVER_OPEN_DELAY, getHoverCardHoverContext } from './context.js';

	export interface HoverCardTriggerProps extends Omit<BitsPopoverTriggerProps, 'class'> {
		openOnHover?: boolean;
		textColor?: TextColor;
		class?: ClassValue;
	}

	let {
		openOnHover,
		openDelay,
		closeDelay,
		disabled = false,
		textColor,
		type = 'button',
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: HoverCardTriggerProps = $props();

	const hover = getHoverCardHoverContext();

	const hoverEnabled = $derived(openOnHover ?? (hover?.openOnHover() ?? true));
	const enterDelay = $derived(openDelay ?? (hover?.openDelay() ?? DEFAULT_HOVER_OPEN_DELAY));
	const leaveDelay = $derived(closeDelay ?? (hover?.closeDelay() ?? DEFAULT_HOVER_CLOSE_DELAY));
</script>

<BitsPopover.Trigger
	{type}
	{disabled}
	openOnHover={hoverEnabled}
	openDelay={enterDelay}
	closeDelay={leaveDelay}
	bind:ref
	data-slot="hover-card-trigger"
	data-variant="link"
	class={['inline weight-500 mincurved focus-ring pointer', textColor, className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsPopover.Trigger>
