<script lang="ts">
	import {
		Command as BitsCommand,
		type CommandItemProps as BitsCommandItemProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CommandItemProps extends Omit<BitsCommandItemProps, 'class'> {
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
	}: CommandItemProps = $props();
</script>

<BitsCommand.Item
	{value}
	{keywords}
	{disabled}
	{forceMount}
	{onSelect}
	bind:ref
	data-slot="command-item"
	class={[
		'row ycenter gap-sm wfull px-sm py-xs mincurved text-sm text-primary select-none pointer focus-none',
		className
	]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsCommand.Item>
