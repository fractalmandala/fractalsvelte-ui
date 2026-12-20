<script lang="ts">
	import {
		Command as BitsCommand,
		type CommandLinkItemProps as BitsCommandLinkItemProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CommandLinkItemProps extends Omit<BitsCommandLinkItemProps, 'class'> {
		class?: ClassValue;
	}

	let {
		value,
		keywords = [],
		disabled = false,
		forceMount = false,
		onSelect,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CommandLinkItemProps = $props();
</script>

<BitsCommand.LinkItem
	{value}
	{keywords}
	{disabled}
	{forceMount}
	{onSelect}
	bind:ref
	data-slot="command-link-item"
	class={[
		'row ycenter gap-sm wfull px-sm py-xs mincurved text-sm text-primary select-none pointer focus-none',
		className
	]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsCommand.LinkItem>
