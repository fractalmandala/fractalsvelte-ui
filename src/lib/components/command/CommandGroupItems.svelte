<script lang="ts">
	import {
		Command as BitsCommand,
		type CommandGroupItemsProps as BitsCommandGroupItemsProps
	} from 'bits-ui';
	import type { ClassValue } from 'svelte/elements';

	export interface CommandGroupItemsProps extends Omit<BitsCommandGroupItemsProps, 'class'> {
		class?: ClassValue;
	}

	let {
		ref = $bindable(null),
		class: className,
		children,
		child,
		...restProps
	}: CommandGroupItemsProps = $props();
</script>

<BitsCommand.GroupItems
	bind:ref
	data-slot="command-group-items"
	class={['box', className]}
	{...restProps}
	{child}
>
	{@render children?.()}
</BitsCommand.GroupItems>
