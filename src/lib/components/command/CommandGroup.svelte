<script lang="ts">
	import {
		Command as BitsCommand,
		type CommandGroupProps as BitsCommandGroupProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CommandGroupProps extends Omit<BitsCommandGroupProps, 'class'> {
		class?: ClassValue;
	}

	let {
		value,
		forceMount = false,
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CommandGroupProps = $props();
</script>

<BitsCommand.Group
	{value}
	{forceMount}
	bind:ref
	data-slot="command-group"
	class={['pad-xs', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsCommand.Group>
